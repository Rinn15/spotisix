import { MongoListeningRoomChannel } from './js/listening-room-channel.mjs';

const banner = document.getElementById('shared-listening-banner');
const bannerLabel = document.getElementById('shared-listening-label');
const syncAudioButton = document.getElementById('shared-listening-sync-audio');
const inviteDialog = document.createElement('dialog');
inviteDialog.className = 'playlist-dialog shared-invite-dialog';
inviteDialog.innerHTML = `
  <form method="dialog">
    <span class="eyebrow">SPOTISIX · NGHE CHUNG</span>
    <h2>Tham gia nghe nhạc chung?</h2>
    <p id="shared-invite-copy"></p>
    <div class="dialog-actions">
      <button class="dialog-cancel" type="button" id="shared-invite-decline">Từ chối</button>
      <button class="dialog-submit" type="button" id="shared-invite-accept">Tham gia</button>
    </div>
  </form>`;
document.body.append(inviteDialog);

const inviteCopy = inviteDialog.querySelector('#shared-invite-copy');
const acceptInviteButton = inviteDialog.querySelector('#shared-invite-accept');
const declineInviteButton = inviteDialog.querySelector('#shared-invite-decline');
const roomIndicator = document.getElementById('shared-room-indicator');
const roomIndicatorMembers = document.getElementById('shared-room-indicator-members');
const roomSessionStorageKey = 'spotisix.sharedListeningRoom';
const clientId = globalThis.crypto?.randomUUID?.() || `client-${Date.now()}-${Math.random().toString(36).slice(2)}`;
const peerConnections = new Map();
const pendingIceCandidates = new Map();
const pendingInviteResponses = new Map();
let discoveryChannel = null;
let ownSessionKey = null;
let roomChannel = null;
let roomId = null;
let pendingRoomId = null;
let roomRole = null;
let roomHostId = null;
let roomHostName = '';
let activeInvite = null;
let hostAudioStream = null;
let hostStateTimer = null;
let hostPersistenceTimer = null;
let hostRoomJoinPromise = null;
let roomLocation = null;
let lastHostPlaybackRevision = 0;
let lastHostPlaybackTimestamp = -Infinity;
let distanceCheckInProgress = false;
let distanceLimitTriggered = false;
const clockSync = { offsetMs: 0, rttMs: null, samples: 0, offsets: [], rtts: [] };
let hostPlaybackAnchor = null;
let roomRestorePromise = null;

window.addEventListener('spotisix:room-transport-error', event => {
  showAppToast(event.detail?.message || 'Mất kết nối với phòng nghe chung.');
  if (event.detail?.status === 401) {
    void window.leaveSharedListening?.();
    window.openSpotiSixSignIn?.();
  }
});

syncAudioButton.addEventListener('click', async () => {
  try {
    await window.resumeSharedAudio?.();
  } catch (error) {
    showAppToast(error instanceof Error ? error.message : 'Không thể đồng bộ âm thanh.');
  }
});
window.addEventListener('spotisix:shared-audio-blocked', () => {
  if (roomRole === 'guest') {
    syncAudioButton.textContent = '▶ Bấm để đồng bộ âm thanh';
    syncAudioButton.classList.remove('hidden');
  }
});
window.addEventListener('spotisix:shared-audio-ready', () => {
  syncAudioButton.classList.add('hidden');
});

function readSavedRoomSession() {
  try {
    const saved = JSON.parse(localStorage.getItem(roomSessionStorageKey) || 'null');
    if (!saved || !/^[A-Z0-9]{6}$/.test(saved.roomCode) ||
        !['host', 'guest'].includes(saved.role)) return null;
    return saved;
  } catch (error) {
    console.warn('Không thể đọc thông tin phòng nghe đã lưu.', error);
    return null;
  }
}

function saveRoomSession(snapshot) {
  if (!roomId || !roomRole) return;
  const savedSnapshot = snapshot
    ? {
        trackId: snapshot.trackId,
        currentTime: snapshot.currentTime,
        duration: snapshot.duration,
        isPlaying: snapshot.isPlaying,
        timestamp: snapshot.timestamp,
      }
    : null;
  const saved = {
    roomCode: roomId,
    role: roomRole,
    ...(savedSnapshot ? { snapshot: savedSnapshot } : {}),
  };
  try {
    localStorage.setItem(roomSessionStorageKey, JSON.stringify(saved));
  } catch (error) {
    console.warn('Không thể lưu thông tin phòng nghe.', error);
  }
}

function saveCurrentHostSnapshot(snapshot) {
  if (roomRole !== 'host' || !snapshot) return;
  const saved = readSavedRoomSession();
  saveRoomSession({ ...saved?.snapshot, ...snapshot });
}

window.setSharedListeningDiscoveryChannel = function setSharedListeningDiscoveryChannel(channel, sessionKey) {
  discoveryChannel = channel;
  ownSessionKey = sessionKey;
};

window.inviteForSharedListening = async function inviteForSharedListening(targetSessionKey, displayName) {
  if (!discoveryChannel || !ownSessionKey) {
    showAppToast('Bật tìm kiếm online trước khi mời người nghe chung.');
    return;
  }
  const isAlreadyInRoom = Boolean(roomChannel && roomId && roomRole);
  if (!isAlreadyInRoom && !getHostAudioStream()) return;

  let inviteRoomId = roomId || pendingRoomId;
  if (!isAlreadyInRoom && !inviteRoomId) {
    try {
      const createdRoom = await callRoomAPI('create_room', { p_client_id: clientId });
      inviteRoomId = createdRoom.room_code;
    } catch (error) {
      showAppToast(error instanceof Error ? error.message : 'Không thể tạo phòng nghe chung.');
      return;
    }
  }
  if (!isAlreadyInRoom) pendingRoomId = inviteRoomId;
  const inviteId = globalThis.crypto?.randomUUID?.() || `invite-${Date.now()}`;
  const timeoutId = window.setTimeout(() => {
    const pending = pendingInviteResponses.get(inviteId);
    if (!pending) return;
    pendingInviteResponses.delete(inviteId);
    pending.reject(new Error(`${displayName} chưa phản hồi lời mời nghe chung.`));
    void releaseUnusedInviteRoom(pending.roomCode);
  }, 30000);
  const responsePromise = new Promise((resolve, reject) => {
    pendingInviteResponses.set(inviteId, {
      targetSessionKey,
      ownSessionKey,
      roomCode: inviteRoomId,
      resolve,
      reject,
      timeoutId,
    });
  });

  try {
    const status = await discoveryChannel.send({
      type: 'broadcast',
      event: 'listen-invite',
      payload: {
        inviteId,
        roomId: inviteRoomId,
        targetSessionKey,
        fromSessionKey: ownSessionKey,
        fromName: getLocalDisplayName(),
      },
    });
    if (status !== 'ok') throw new Error(`Không thể gửi lời mời (${status || 'Realtime'}).`);
    const response = await responsePromise;
    if (!response.accepted) {
      await releaseUnusedInviteRoom(inviteRoomId);
      showAppToast(`${displayName} đã từ chối lời mời nghe chung.`);
      return;
    }
    if (hostRoomJoinPromise) {
      await hostRoomJoinPromise;
      await sendRoomMessage('room-state', { snapshot: getSharedAudioTrackSnapshot() });
    } else if (!roomChannel) {
      hostRoomJoinPromise = joinRoom({
        roomId: inviteRoomId,
        role: 'host',
        hostId: clientId,
        hostName: getLocalDisplayName(),
      }).finally(() => {
        hostRoomJoinPromise = null;
      });
      await hostRoomJoinPromise;
    } else if (roomRole === 'host') {
      await sendRoomMessage('room-state', { snapshot: getSharedAudioTrackSnapshot() });
    }
  } catch (error) {
    window.clearTimeout(timeoutId);
    pendingInviteResponses.delete(inviteId);
    await releaseUnusedInviteRoom(inviteRoomId);
    showAppToast(error instanceof Error ? error.message : 'Không thể mời nghe chung.');
  }
};

async function releaseUnusedInviteRoom(roomCode) {
  if (!roomCode || pendingRoomId !== roomCode || pendingInviteResponses.size || roomChannel) return;
  pendingRoomId = null;
  try {
    await callRoomAPI('leave_room', {
      p_room_code: roomCode,
      p_client_id: clientId,
    });
  } catch (error) {
    console.warn('Không thể dọn phòng sau lời mời nghe chung.', error);
  }
}

window.receiveSharedListeningInvite = function receiveSharedListeningInvite(payload) {
  if (roomRole) {
    void respondToInvite(payload, false);
    showAppToast('Đang ở trong một phòng nghe chung; rời phòng hiện tại để tham gia phòng khác.');
    return;
  }
  activeInvite = payload;
  inviteCopy.textContent = `${payload.fromName || 'Một người dùng SpotiSix'} mời bạn nghe chung bài đang phát.`;
  if (!inviteDialog.open) inviteDialog.showModal();
};

window.receiveSharedListeningInviteResponse = function receiveSharedListeningInviteResponse(payload) {
  const pending = pendingInviteResponses.get(payload.inviteId);
  if (!pending ||
      pending.ownSessionKey !== payload.targetSessionKey ||
      pending.targetSessionKey !== payload.fromSessionKey) return;
  window.clearTimeout(pending.timeoutId);
  pendingInviteResponses.delete(payload.inviteId);
  pending.resolve(payload);
};

acceptInviteButton.addEventListener('click', () => {
  if (!activeInvite) return;
  const invite = activeInvite;
  activeInvite = null;
  inviteDialog.close();
  window.allowSharedPlaybackFromUserAction?.();
  void respondToInvite(invite, true);
  void joinRoom({
    roomId: invite.roomId,
    role: 'guest',
    hostId: null,
    hostName: invite.fromName || 'chủ phòng',
  }).catch(error => {
    showAppToast(error instanceof Error ? error.message : 'Không thể tham gia phòng nghe chung.');
  });
});

declineInviteButton.addEventListener('click', () => {
  if (!activeInvite) return;
  void respondToInvite(activeInvite, false);
  activeInvite = null;
  inviteDialog.close();
});

inviteDialog.addEventListener('click', event => {
  if (event.target === inviteDialog && activeInvite) {
    void respondToInvite(activeInvite, false);
    activeInvite = null;
  }
});

inviteDialog.addEventListener('cancel', event => {
  event.preventDefault();
  if (!activeInvite) return;
  void respondToInvite(activeInvite, false);
  activeInvite = null;
  inviteDialog.close();
});

window.leaveSharedListening = async function leaveSharedListening() {
     
    const leavingRoomCode = roomId;
    try {
      localStorage.removeItem(roomSessionStorageKey);
    } catch (error) {
      console.warn('Không thể xóa thông tin phòng nghe đã lưu.', error);
    }
    if (leavingRoomCode) {
        try {
            await callRoomAPI("leave_room", {
                p_room_code: leavingRoomCode,
                p_client_id: clientId,
            });
        } catch (error) {
            console.error(
                "Không thể cập nhật trạng thái rời phòng:",
                error
            );
        }
    }
  window.clearInterval(hostStateTimer);
  window.clearInterval(hostPersistenceTimer);
  hostStateTimer = null;
  hostPersistenceTimer = null;
  roomLocation = null;
  distanceCheckInProgress = false;
  distanceLimitTriggered = false;
  clockSync.offsetMs = 0;
  clockSync.rttMs = null;
  clockSync.samples = 0;
  clockSync.offsets = [];
  clockSync.rtts = [];
  for (const connection of peerConnections.values()) connection.close();
  peerConnections.clear();
  pendingIceCandidates.clear();
  if (roomChannel) {
    const channel = roomChannel;
    roomChannel = null;
    await channel.unsubscribe();
  }
  roomId = null;
  pendingRoomId = null;
  roomRole = null;
  roomHostId = null;
  roomHostName = '';
  lastHostPlaybackRevision = 0;
  lastHostPlaybackTimestamp = -Infinity;
  hostPlaybackAnchor = null;
  hostAudioStream = null;
  syncAudioButton.classList.add('hidden');
  banner.classList.add('hidden');
  roomIndicator.classList.add('hidden');
  roomIndicatorMembers.textContent = '';
  document.body.classList.remove('has-shared-listening-room');
  window.clearSharedAudio?.();
};

window.isSharedListeningActive = () => Boolean(roomRole);

window.requestSharedPlaybackControl = async function requestSharedPlaybackControl(control) {
  if (roomRole !== 'guest' || !roomChannel) {
    throw new Error('Bạn chưa tham gia phòng nghe chung.');
  }
  const status = await roomChannel.send({
    type: 'broadcast',
    event: 'control-request',
    payload: { ...control, fromId: clientId },
  });
  if (status !== 'ok') {
    throw new Error(`Không thể gửi yêu cầu điều khiển (${status || 'Realtime'}).`);
  }
};

window.addEventListener('spotisix:playback-change', event => {
  if (roomRole === 'host' && roomChannel) {
    hostPlaybackAnchor = createHostPlaybackAnchor(event.detail);
    saveCurrentHostSnapshot(hostPlaybackAnchor);
    if (!hostAudioStream) {
      const track = window.getSharedAudioTrack?.();
      if (track?.audioSrc && track.audioElement?.src) {
        hostAudioStream = getHostAudioStream();
        if (hostAudioStream) {
          for (const [key, entries] of Object.entries(roomChannel.presenceState())) {
            if (key !== clientId && entries.some(entry => entry.role === 'guest')) {
              void createHostPeerConnection(key);
            }
          }
        }
      }
    }
    void sendRoomMessage('playback-change', { snapshot: hostPlaybackAnchor });
  }
});
function makeRoomInviteUrl(roomCode) {

    const url = new URL(window.location.href);

    url.searchParams.set("room", roomCode);

    url.hash = "listen-together";

    return url.toString();
}
function getLocalDisplayName() {
  const name = document.querySelector('.user-name')?.textContent?.trim();
  return name || document.querySelector('.topbar-avatar')?.textContent?.trim() || 'SpotiSix';
}

function getSharedAudioTrackSnapshot() {
  const track = window.getSharedAudioTrack?.();
  if (!track) return null;
  const timestamp = Date.now();
  return {
    trackId: track.id || `${track.title}::${track.artist}`,
    title: track.title,
    artist: track.artist,
    uploaderName: track.uploaderName || track.uploader_name || null,
    album: track.album,
    lyricsLookup: track.lyricsLookup || null,
    img: track.img,
    duration: track.duration,
    audioSrc: track.audioSrc || '',
    lrc: track.lrc || '',
    lyrics: track.lyrics || '',
    currentTime: track.currentTime,
    isPlaying: track.isPlaying,
    timestamp,
  };
}

function createHostPlaybackAnchor(snapshot) {
  const estimatedServerTime = Date.now() + clockSync.offsetMs;
  const previousAnchorTime = Number(hostPlaybackAnchor?.anchorServerTime);
  const anchorServerTime = Number.isFinite(previousAnchorTime)
    ? Math.max(estimatedServerTime, previousAnchorTime + 1)
    : estimatedServerTime;
  return {
    ...snapshot,
    anchorPosition: Math.max(0, Number(snapshot.currentTime) || 0),
    anchorServerTime,
  };
}

function getHostAudioStream({ silent = false } = {}) {
  const track = window.getSharedAudioTrack?.();
  const audio = track?.audioElement;
  if (!track?.audioSrc || !audio?.src) {
    if (!silent) showAppToast('Để chia sẻ âm thanh, hãy phát một bài đã đăng lên thư viện SpotiSix.');
    return null;
  }
  try {
    if (!hostAudioStream) {
      if (typeof audio.captureStream === 'function') {
        hostAudioStream = audio.captureStream();
      } else if (typeof audio.mozCaptureStream === 'function') {
        hostAudioStream = audio.mozCaptureStream();
      } else {
        if (!silent) showAppToast('Trình duyệt này không hỗ trợ truyền âm thanh trực tiếp. Hãy thử Chrome hoặc Firefox.');
        return null;
      }
    }
    if (!hostAudioStream.getAudioTracks().some(track => track.readyState === 'live')) {
      hostAudioStream = null;
      if (!silent) showAppToast('Không lấy được luồng âm thanh của tệp đang phát. Hãy phát lại tệp rồi thử lại.');
      return null;
    }
    return hostAudioStream;
  } catch (error) {
    if (!silent) {
      showAppToast(`Không thể chia sẻ âm thanh: ${error instanceof Error ? error.message : 'lỗi không xác định'}`);
    }
    return null;
  }
}

async function respondToInvite(invite, accepted) {
  if (!discoveryChannel || !ownSessionKey) return;
  const status = await discoveryChannel.send({
    type: 'broadcast',
    event: 'listen-invite-response',
    payload: {
      inviteId: invite.inviteId,
      targetSessionKey: invite.fromSessionKey,
      fromSessionKey: ownSessionKey,
      accepted,
    },
  });
  if (status !== 'ok') showAppToast(`Không thể gửi phản hồi lời mời (${status || 'Realtime'}).`);
}

async function joinRoom({ roomId: requestedRoomId, role, hostId, hostName }) {
  if (roomChannel) await window.leaveSharedListening();
  if (!window.getSpotiSixUserKey?.()) {
    const error = new Error('Bạn cần đăng nhập tài khoản SpotiSiX.');
    error.status = 401;
    throw error;
  }
  const apiRequest = window.spotiSixApiRequest;
  if (typeof apiRequest !== 'function') {
    throw new Error('Dịch vụ phòng nghe chung chưa sẵn sàng. Hãy tải lại trang rồi thử lại.');
  }
  if (role === 'host') hostAudioStream = getHostAudioStream({ silent: true });

  await callRoomAPI('join_room', {
    p_room_code: requestedRoomId,
    p_client_id: clientId,
    p_role: role,
  });
  roomId = requestedRoomId;
  lastHostPlaybackRevision = 0;
  lastHostPlaybackTimestamp = -Infinity;
  clockSync.offsets = [];
  clockSync.rtts = [];
  clockSync.offsetMs = 0;
  clockSync.rttMs = 0;
  clockSync.samples = 0;
  hostPlaybackAnchor = null;
  if (role === 'host') pendingRoomId = null;
  roomRole = role;
  roomHostId = hostId || null;
  roomHostName = hostName;
  const channel = new MongoListeningRoomChannel({
    roomCode: requestedRoomId,
    clientId,
    request: apiRequest,
  });
  roomChannel = channel;
  channel.on('server-time', { event: 'sync' }, recordServerClockSample);
  channel.on('presence', { event: 'sync' }, updateRoomBanner);
  channel.on('presence', { event: 'sync' }, () => { void validateRoomDistances(channel); });
  channel.on('presence', { event: 'join' }, () => { void validateRoomDistances(channel); });
  channel.on('presence', { event: 'sync' }, () => {
    if (roomRole === 'host') {
      for (const [key, entries] of Object.entries(channel.presenceState())) {
        if (key === clientId || !entries.some(entry => entry.role === 'guest')) continue;
        void createHostPeerConnection(key);
      }
    }
  });
  channel.on('presence', { event: 'join' }, ({ key }) => {
    if (roomRole === 'host' && key !== clientId) void createHostPeerConnection(key);
  });
  channel.on('presence', { event: 'leave' }, ({ key }) => {
    peerConnections.get(key)?.close();
    peerConnections.delete(key);
    pendingIceCandidates.delete(key);
    updateRoomBanner();
  });
  channel.on('broadcast', { event: 'signal' }, ({ payload }) => {
    if (payload?.targetId === clientId) void handleSignal(payload);
  });
  channel.on('broadcast', { event: 'playback-state' }, ({ payload }) => {
    if (roomRole === 'guest' && payload?.snapshot) {
      applyGuestPlaybackSnapshot(payload.snapshot, { allowSeek: false });
    }
  });
  channel.on('broadcast', { event: 'playback-change' }, ({ payload }) => {
    if (roomRole === 'guest' && payload?.snapshot) {
      applyGuestPlaybackSnapshot(payload.snapshot, { allowSeek: true });
    }
  });
  channel.on('broadcast', { event: 'room-state' }, ({ payload }) => {
    if (roomRole === 'guest' && payload?.snapshot) {
      applyGuestPlaybackSnapshot(payload.snapshot, { allowSeek: true });
    }
  });
  channel.on('broadcast', { event: 'control-request' }, ({ payload }) => {
    if (roomRole !== 'host' || !payload?.fromId || !payload.action) return;
    const senderPresence = channel.presenceState()[payload.fromId];
    if (!senderPresence?.some(entry => entry.role === 'guest')) return;
    window.applySharedPlaybackControl?.(payload);
  });
  channel.on('broadcast', { event: 'distance-limit' }, ({ payload }) => {
    if (roomRole === 'guest' && payload?.targetId === clientId) {
      showAppToast('Khoảng cách tới chủ phòng vượt quá 600 km. Bạn đã bị đưa ra khỏi phòng.');
      void window.leaveSharedListening();
    }
  });
  channel.on('broadcast', { event: 'peer-reconnect-request' }, ({ payload }) => {
    if (roomRole !== 'host' || !payload?.guestId || !roomChannel) return;
    const oldConnection = peerConnections.get(payload.guestId);
    if (oldConnection) oldConnection.close();
    peerConnections.delete(payload.guestId);
    pendingIceCandidates.delete(payload.guestId);
    void createHostPeerConnection(payload.guestId);
  });
  try {
    await new Promise((resolve, reject) => {
      const timeout = window.setTimeout(() => reject(new Error('Kết nối phòng nghe chung hết thời gian chờ.')), 10000);
      channel.subscribe(status => {
        if (status === 'SUBSCRIBED') {
          window.clearTimeout(timeout);
          resolve();
        } else if (['CHANNEL_ERROR', 'TIMED_OUT', 'CLOSED'].includes(status)) {
          window.clearTimeout(timeout);
          reject(new Error(`Không thể kết nối phòng nghe chung (${status}).`));
        }
      });
    });
    // Chỉ xin vị trí khi người dùng thực sự tham gia phòng nghe chung.
    // Tọa độ chỉ tồn tại tạm thời trong trạng thái Realtime, không ghi vào MongoDB.
    roomLocation = await getCurrentRoomLocation();
    const trackStatus = await channel.track({
      displayName: getLocalDisplayName(),
      role,
      location: roomLocation,
    });
    if (trackStatus !== 'ok') {
      const error = new Error(`Không thể kết nối phòng nghe chung (${trackStatus || 'Realtime'}).`);
      error.status = channel.lastStatus;
      throw error;
    }
    saveRoomSession(role === 'host' ? getSharedAudioTrackSnapshot() : null);
    if (role === 'guest') {
      window.setSharedListeningRole?.('guest');
    } else {
      window.setSharedListeningRole?.('host');
      const snapshot = getSharedAudioTrackSnapshot();
      if (snapshot) {
        hostPlaybackAnchor = createHostPlaybackAnchor(snapshot);
        saveCurrentHostSnapshot(hostPlaybackAnchor);
        await sendRoomMessage('room-state', { snapshot: hostPlaybackAnchor });
      }
      hostStateTimer = window.setInterval(() => {
        if (hostPlaybackAnchor) {
          const stableSnapshot = { ...hostPlaybackAnchor };
          delete stableSnapshot.playbackAction;
          void sendRoomMessage('playback-state', { snapshot: stableSnapshot });
        }
      }, 15_000);
      hostPersistenceTimer = window.setInterval(() => {
        const currentSnapshot = getSharedAudioTrackSnapshot();
        if (currentSnapshot) saveCurrentHostSnapshot(currentSnapshot);
      }, 5000);
    }
    updateRoomBanner();
    await validateRoomDistances(channel);
    if (!roomRole) return; // Guest có thể đã bị từ chối vì vượt quá 600 km.
    showAppToast(role === 'host'
      ? hostAudioStream
        ? 'Đã tạo phòng nghe chung.'
        : 'Đã tạo phòng nghe chung. Phát nhạc để bắt đầu chia sẻ âm thanh.'
      : `Đã tham gia nghe chung với ${hostName}.`);
  } catch (error) {
    window.clearInterval(hostStateTimer);
    window.clearInterval(hostPersistenceTimer);
    hostStateTimer = null;
    hostPersistenceTimer = null;
    for (const connection of peerConnections.values()) connection.close();
    peerConnections.clear();
    pendingIceCandidates.clear();
    roomChannel = null;
    roomId = null;
    roomRole = null;
    roomHostId = null;
    roomHostName = '';
    hostAudioStream = null;
    roomLocation = null;
    banner.classList.add('hidden');
    window.setSharedListeningRole?.(null);
    try {
      await channel.unsubscribe();
      await callRoomAPI('leave_room', {
        p_room_code: requestedRoomId,
        p_client_id: clientId,
      });
    } catch (cleanupError) {
      console.error('Could not clean up a failed shared listening room.', cleanupError);
    }
    throw error;
  }
}


function getCurrentRoomLocation() {
  return new Promise(resolve => {
    if (!navigator.geolocation) {
      showAppToast('Trình duyệt không hỗ trợ vị trí; sẽ bỏ qua kiểm tra giới hạn khoảng cách.');
      resolve(null);
      return;
    }
    let settled = false;
    const timeoutId = window.setTimeout(() => {
      if (settled) return;
      settled = true;
      showAppToast('Vị trí mất quá nhiều thời gian; sẽ bỏ qua kiểm tra giới hạn khoảng cách.');
      resolve(null);
    }, 3000);
    const finish = (location, message = '') => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timeoutId);
      if (message) showAppToast(message);
      resolve(location);
    };
    try {
      navigator.geolocation.getCurrentPosition(
        position => finish({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        }),
        error => {
          const reason = error.code === 1
            ? 'Bạn chưa cấp quyền vị trí.'
            : error.code === 3
              ? 'Lấy vị trí quá thời gian chờ.'
              : 'Không thể xác định vị trí hiện tại.';
          finish(null, `${reason} Sẽ bỏ qua kiểm tra giới hạn khoảng cách.`);
        },
        { enableHighAccuracy: false, maximumAge: 60000, timeout: 3000 },
      );
    } catch (error) {
      console.warn('Không thể yêu cầu vị trí cho phòng nghe chung.', error);
      finish(null, 'Không thể xác định vị trí; sẽ bỏ qua kiểm tra giới hạn khoảng cách.');
    }
  });
}

function distanceInKm(a, b) {
  const toRad = value => value * Math.PI / 180;
  const dLat = toRad(b.latitude - a.latitude);
  const dLon = toRad(b.longitude - a.longitude);
  const lat1 = toRad(a.latitude);
  const lat2 = toRad(b.latitude);
  const h = Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}

async function validateRoomDistances(channel = roomChannel) {
  if (!channel || !roomLocation || distanceCheckInProgress || distanceLimitTriggered) return;
  distanceCheckInProgress = true;
  try {
    const entries = Object.entries(channel.presenceState());
    const hosts = entries.flatMap(([key, values]) =>
      values.filter(value => value.role === 'host' && value.location)
        .map(value => ({ key, location: value.location })));
    const guests = entries.flatMap(([key, values]) =>
      values.filter(value => value.role === 'guest' && value.location)
        .map(value => ({ key, location: value.location })));
    if (roomRole === 'guest') {
      const host = hosts.find(item => item.key !== clientId);
      if (host && distanceInKm(roomLocation, host.location) > 600) {
        distanceLimitTriggered = true;
        showAppToast('Bạn cách chủ phòng hơn 600 km nên không thể tham gia nghe chung.');
        await window.leaveSharedListening();
      }
    } else if (roomRole === 'host') {
      for (const guest of guests) {
        if (guest.key !== clientId && distanceInKm(roomLocation, guest.location) > 600) {
          void sendRoomMessage('distance-limit', { targetId: guest.key });
        }
      }
    }
  } finally {
    distanceCheckInProgress = false;
  }
}

function recordServerClockSample({ serverNow, requestStartedAt, responseReceivedAt }) {
  if (![serverNow, requestStartedAt, responseReceivedAt].every(Number.isFinite)) return;
  const roundTrip = Math.max(0, responseReceivedAt - requestStartedAt);
  if (roundTrip > 3000) return;

  const offset = serverNow - (requestStartedAt + responseReceivedAt) / 2;
  clockSync.offsets.push(offset);
  clockSync.rtts.push(roundTrip);
  if (clockSync.offsets.length > 9) clockSync.offsets.shift();
  if (clockSync.rtts.length > 9) clockSync.rtts.shift();
  clockSync.offsetMs = median(clockSync.offsets);
  clockSync.rttMs = median(clockSync.rtts);
  clockSync.samples += 1;
  window.updateSharedPlaybackClockOffset?.(clockSync.offsetMs);
  if (roomRole === 'host' || clockSync.samples < 3) {
    window.dispatchEvent(new CustomEvent('spotisix:shared-sync-diagnostics', {
      detail: {
        role: roomRole,
        state: clockSync.samples < 3 ? 'syncing' : 'clock-synced',
        offsetMs: clockSync.offsetMs,
        rttMs: clockSync.rttMs,
      },
    }));
  }
}

function median(values) {
  if (!values.length) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2
    ? sorted[middle]
    : (sorted[middle - 1] + sorted[middle]) / 2;
}

function applyGuestPlaybackSnapshot(snapshot, options) {
  const revision = Number.isSafeInteger(snapshot.revision) ? snapshot.revision : null;
  if (revision !== null && revision <= lastHostPlaybackRevision) return;
  const anchorServerTime = Number(snapshot.anchorServerTime ?? snapshot.serverNow);
  if (Number.isFinite(anchorServerTime) && anchorServerTime < lastHostPlaybackTimestamp) return;
  if (revision !== null) lastHostPlaybackRevision = revision;
  if (Number.isFinite(anchorServerTime)) lastHostPlaybackTimestamp = anchorServerTime;
  window.applySharedPlaybackSnapshot?.({
    ...snapshot,
    clockOffsetMs: clockSync.offsetMs,
    estimatedNetworkRttMs: clockSync.rttMs,
  }, options);
}

async function createHostPeerConnection(remoteClientId) {
  if (peerConnections.has(remoteClientId) || !hostAudioStream || !roomChannel) return;
  const connection = new RTCPeerConnection({
    iceServers: [{ urls: 'stun:stun.l.google.com:19302' }],
  });
  peerConnections.set(remoteClientId, connection);
  hostAudioStream.getTracks().forEach(track => connection.addTrack(track, hostAudioStream));
  connection.onicecandidate = event => {
    if (event.candidate) void sendSignal(remoteClientId, { candidate: event.candidate });
  };
  connection.onconnectionstatechange = () => {
    if (['failed', 'closed'].includes(connection.connectionState)) {
      connection.close();
      if (peerConnections.get(remoteClientId) === connection) {
        peerConnections.delete(remoteClientId);
      }
      pendingIceCandidates.delete(remoteClientId);
      if (connection.connectionState === 'failed') {
        // Tạo lại luồng từ thời điểm hiện tại; Host vẫn đang phát bài gốc.
        window.setTimeout(() => {
          if (roomRole === 'host' && roomChannel) {
            void createHostPeerConnection(remoteClientId);
          }
        }, 1500);
      }
    }
  };
  try {
    const offer = await connection.createOffer();
    await connection.setLocalDescription(offer);
    await sendSignal(remoteClientId, { description: connection.localDescription });
  } catch (error) {
    connection.close();
    peerConnections.delete(remoteClientId);
    showAppToast(`Không thể kết nối âm thanh với người nghe: ${error instanceof Error ? error.message : 'lỗi WebRTC'}`);
  }
}

async function handleSignal(payload) {
  if (roomRole === 'host') {
    const connection = peerConnections.get(payload.fromId);
    if (!connection) return;
    try {
      if (payload.description?.type === 'answer') {
        await connection.setRemoteDescription(payload.description);
        await flushPendingIceCandidates(payload.fromId, connection);
      }
      if (payload.candidate) await addOrQueueIceCandidate(payload.fromId, connection, payload.candidate);
    } catch (error) {
      showAppToast(`Lỗi đồng bộ kết nối âm thanh: ${error instanceof Error ? error.message : 'WebRTC'}`);
    }
    return;
  }
  if (roomRole !== 'guest') return;
  let connection = peerConnections.get(payload.fromId);
  if (!connection || ['failed', 'closed'].includes(connection.connectionState) ||
      (payload.description?.type === 'offer' && connection.remoteDescription)) {
    if (connection) connection.close();
    connection = new RTCPeerConnection({
      iceServers: [{ urls: 'stun:stun.l.google.com:19302' }],
    });
    peerConnections.set(payload.fromId, connection);
    connection.onicecandidate = event => {
      if (event.candidate) void sendSignal(payload.fromId, { candidate: event.candidate });
    };
    connection.ontrack = event => {
      void window.attachSharedAudioStream?.(event.streams[0]);
    };
    let reconnectTimer = null;
    let reconnectRequested = false;
    const requestReconnect = () => {
      if (reconnectRequested || roomRole !== 'guest' || !roomChannel ||
          !['disconnected', 'failed'].includes(connection.connectionState)) return;
      reconnectRequested = true;
      window.clearTimeout(reconnectTimer);
      reconnectTimer = null;
      if (peerConnections.get(payload.fromId) === connection) {
        peerConnections.delete(payload.fromId);
        pendingIceCandidates.delete(payload.fromId);
      }
      connection.close();
      void sendRoomMessage('peer-reconnect-request', { guestId: clientId });
    };
    connection.onconnectionstatechange = () => {
      if (connection.connectionState === 'connected') {
        window.clearTimeout(reconnectTimer);
        reconnectTimer = null;
        return;
      }
      if (connection.connectionState === 'failed') {
        requestReconnect();
      } else if (connection.connectionState === 'disconnected' && reconnectTimer === null) {
        reconnectTimer = window.setTimeout(() => {
          reconnectTimer = null;
          requestReconnect();
        }, 3000);
      } else if (connection.connectionState === 'closed') {
        window.clearTimeout(reconnectTimer);
        reconnectTimer = null;
      }
    };
  }
  try {
    if (payload.description?.type === 'offer') {
      await connection.setRemoteDescription(payload.description);
      await flushPendingIceCandidates(payload.fromId, connection);
      const answer = await connection.createAnswer();
      await connection.setLocalDescription(answer);
      await sendSignal(payload.fromId, { description: connection.localDescription });
    }
    if (payload.candidate) await addOrQueueIceCandidate(payload.fromId, connection, payload.candidate);
  } catch (error) {
    showAppToast(`Không thể nhận âm thanh chung: ${error instanceof Error ? error.message : 'WebRTC'}`);
  }
}

async function addOrQueueIceCandidate(remoteId, connection, candidate) {
  if (!connection.remoteDescription) {
    const candidates = pendingIceCandidates.get(remoteId) || [];
    candidates.push(candidate);
    pendingIceCandidates.set(remoteId, candidates);
    return;
  }
  await connection.addIceCandidate(candidate);
}

async function flushPendingIceCandidates(remoteId, connection) {
  const candidates = pendingIceCandidates.get(remoteId) || [];
  pendingIceCandidates.delete(remoteId);
  for (const candidate of candidates) await connection.addIceCandidate(candidate);
}

async function sendSignal(targetId, signal) {
  if (!roomChannel) return;
  const status = await roomChannel.send({
    type: 'broadcast',
    event: 'signal',
    payload: { ...signal, fromId: clientId, targetId },
  });
  if (status !== 'ok') showAppToast(`Lỗi truyền tín hiệu âm thanh (${status || 'Realtime'}).`);
}

async function sendRoomMessage(event, payload) {
  if (!roomChannel) return;
  const status = await roomChannel.send({ type: 'broadcast', event, payload });
  if (status !== 'ok') showAppToast(`Không thể đồng bộ phòng nghe (${status || 'Realtime'}).`);
}

function updateRoomBanner() {
  if (!roomChannel) return;
  const members = Object.entries(roomChannel.presenceState()).flatMap(([key, entries]) => {
    const entry = entries.find(item => typeof item.displayName === 'string' && item.displayName.trim());
    return entry ? [{ key, name: entry.displayName.trim(), role: entry.role }] : [];
  });
  if (!members.some(member => member.key === clientId)) {
    members.push({ key: clientId, name: getLocalDisplayName(), role: roomRole });
  }
  if (roomRole === 'guest' && !members.some(member => member.role === 'host') && roomHostName) {
    members.push({ key: 'host', name: roomHostName, role: 'host' });
  }
  const names = members.map(member => member.name);
  const memberNames = names.join(', ');
  const roomDescription = memberNames || 'đang chờ người tham gia';
  bannerLabel.textContent = `Đang nghe chung · ${roomDescription}`;
  banner.classList.remove('hidden');
  roomIndicatorMembers.textContent = `${names.length} người · ${roomDescription}`;
  roomIndicator.title = `Phòng nghe chung: ${roomDescription}`;
  roomIndicator.classList.remove('hidden');
  document.body.classList.add('has-shared-listening-room');
  window.dispatchEvent(new CustomEvent('spotisix:shared-room-updated', {
  detail: window.getSharedListeningRoomState?.() || { active: false },
}));
}


async function callRoomAPI(functionName, params = {}) {
    const request = window.spotiSixApiRequest;
    if (!window.getSpotiSixUserKey?.()) {
      const error = new Error('Bạn cần đăng nhập tài khoản SpotiSiX.');
      error.status = 401;
      throw error;
    }
    if (typeof request !== 'function') {
      throw new Error('Dịch vụ phòng nghe chung chưa sẵn sàng. Hãy tải lại trang rồi thử lại.');
    }
    const supportedActions = new Set(['create_room', 'join_room', 'leave_room', 'get_room_state']);
    if (!supportedActions.has(functionName)) {
      throw new Error('Thao tác phòng nghe chung không hợp lệ.');
    }

    return request(`/listen-rooms/rpc/${functionName}`, {
      method: 'POST',
      body: JSON.stringify(params),
    });
}


window.createSharedListeningRoom = async function () {

    if (roomChannel && roomRole) {
        throw new Error("Bạn đang ở trong một phòng khác.");
    }

    if (!window.getSpotiSixUserKey?.()) {
        const error = new Error("Bạn cần đăng nhập tài khoản SpotiSiX.");
        error.status = 401;
        throw error;
    }
    const result = await callRoomAPI("create_room", {
        p_client_id: clientId,
    });

    const roomCode = result.room_code;

    try {

        
        await joinRoom({
            roomId: roomCode,
            role: "host",
            hostId: window.getSpotiSixUserKey?.() || clientId,
            hostName: getLocalDisplayName()
        });

        return {
            roomCode: roomCode,
            inviteUrl: makeRoomInviteUrl(roomCode)
        };

    } catch (error) {

      
        try {
            await callRoomAPI("leave_room", {
                p_room_code: roomCode,
                p_client_id: clientId,
            });
        } catch (cleanupError) {
            console.error("Lỗi dọn phòng:", cleanupError);
        }

        throw error;
    }
};



window.joinSharedListeningRoomByCode =
async function (roomCode) {

    const code = String(roomCode || "")
        .trim()
        .toUpperCase();

    if (!/^[A-Z0-9]{6}$/.test(code)) {
        throw new Error("Mã phòng phải có 6 ký tự.");
    }

    if (roomChannel && roomRole) {
        throw new Error(
            "Bạn đang ở trong một phòng khác. Hãy rời phòng trước."
        );
    }

    try {

       
        await joinRoom({
            roomId: code,
            role: "guest",
            hostId: null,
            hostName: "Host"
        });

        return true;

    } catch (error) {

      
        try {
            await callRoomAPI("leave_room", {
                p_room_code: code,
                p_client_id: clientId,
            });
        } catch (cleanupError) {
            console.error("Lỗi dọn thành viên:", cleanupError);
        }

        throw error;
    }
};


window.getPersistedSharedRoomState =
async function (roomCode) {

    return await callRoomAPI("get_room_state", {
        p_room_code: roomCode
    });
};

window.joinSharedListeningRoomByCode =
  async function joinSharedListeningRoomByCode(roomCode) {
    const code = String(roomCode || "")
      .trim()
      .toUpperCase();
    if (!/^[A-Z0-9]{6}$/.test(code)) throw new Error("Mã phòng không hợp lệ.");
    if (roomChannel && roomRole)
      throw new Error("Bạn đang ở trong một phòng khác. Hãy rời phòng trước.");
    window.allowSharedPlaybackFromUserAction?.();
    await joinRoom({
      roomId: code,
      role: "guest",
      hostId: null,
      hostName: "Host",
    });
    return true;
  };

window.restoreSharedListeningRoom = function restoreSharedListeningRoom() {
  if (roomRestorePromise) return roomRestorePromise;
  const saved = readSavedRoomSession();
  if (!saved || roomChannel) return Promise.resolve(false);
  roomRestorePromise = (async () => {
    if (saved.role === 'host' && !window.getSharedAudioTrack?.()) {
      throw new Error('Không có bài hát khả dụng để khôi phục phòng Host.');
    }
    await joinRoom({
      roomId: saved.roomCode,
      role: saved.role,
      hostId: saved.role === 'host' ? clientId : null,
      hostName: saved.role === 'host' ? getLocalDisplayName() : 'Host',
    });
    window.showView?.('listen-together');
    return true;
  })().catch(error => {
    showAppToast(`Không thể khôi phục phòng ${saved.roomCode}: ${error.message}`);
    return false;
  }).finally(() => {
    roomRestorePromise = null;
  });
  return roomRestorePromise;
};

window.getSharedListeningRoomState = function getSharedListeningRoomState() {
  if (!roomChannel || !roomRole || !roomId) return { active: false };
  const members = Object.entries(roomChannel.presenceState()).flatMap(
    ([key, entries]) => {
      const entry = entries.find(
        (item) =>
          typeof item.displayName === "string" && item.displayName.trim(),
      );
      return entry
        ? [
            {
              id: key,
              name: entry.displayName.trim(),
              role: entry.role || (key === clientId ? roomRole : "guest"),
            },
          ]
        : [];
    },
  );
  if (!members.some((member) => member.id === clientId)) {
    members.push({ id: clientId, name: getLocalDisplayName(), role: roomRole });
  }
  return { active: true, roomCode: roomId, role: roomRole, members };
};
