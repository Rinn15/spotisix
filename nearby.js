const nearbyDialog = document.getElementById('nearby-dialog');
const scanButton = document.getElementById('nearby-scan-button');
const cancelButton = document.getElementById('nearby-cancel-button');
const radar = document.getElementById('nearby-radar');
const nearbyStatus = document.getElementById('nearby-status');
const nearbyList = document.getElementById('nearby-list');
const peers = new Map();
const nearbySignalThreshold = -78;
let displayName = '';
let scanning = false;
let starting = false;
let peerListener = null;
let pruneTimer = null;
let heartbeatTimer = null;
let onlinePollTimer = null;
let cancelButtonTimer = null;
let discoverySession = 0;
let nearbyBluetooth = null;
let pluginLoadPromise = null;
let discoverySessionKey = null;
let eventCursor = '';
let nativeDiscoveryActive = false;
let stopPromise = null;
let presenceWriteQueue = Promise.resolve();

function isNativeApp() {
  return Boolean(window.Capacitor?.isNativePlatform?.() || window.Capacitor?.isNative);
}

async function loadNearbyBluetooth() {
  if (!isNativeApp()) return null;
  if (!pluginLoadPromise) {
    pluginLoadPromise = Promise.all([
      import('@capacitor/core'),
      import('@spotisix/nearby-bluetooth'),
    ]).then(([, pluginModule]) => {
      nearbyBluetooth = pluginModule.NearbyBluetooth;
      return nearbyBluetooth;
    }).catch(error => {
      pluginLoadPromise = null;
      throw error;
    });
  }
  return pluginLoadPromise;
}

window.openNearbyDialog = function openNearbyDialog() {
  if (!scanning && !starting) {
    peers.clear();
    renderPeers();
  }
  nearbyDialog.showModal();
  if (!isNativeApp()) {
    document.getElementById('nearby-title').textContent = 'Người dùng online';
    if (!scanning && !starting) setStatus('Bắt đầu tìm để xem những người đang online.');
    document.querySelector('.nearby-description').textContent = 'Kết nối với người đang mở SpotiSix và chủ động bật tìm kiếm.';
    document.querySelector('.nearby-privacy-note').textContent = 'Khi bật tìm kiếm, tên hiển thị của bạn sẽ được chia sẻ với người dùng SpotiSix khác đang tìm kiếm. Kết nối qua Internet, không giới hạn khoảng cách Bluetooth. Đóng cửa sổ hoặc nhấn “Hủy tìm kiếm” để ngừng chia sẻ.';
    nearbyList.setAttribute('aria-label', 'Người dùng SpotiSix đang tìm kiếm online');
  } else {
    document.getElementById('nearby-title').textContent = 'Người dùng online & ở gần';
    if (!scanning && !starting) setStatus('Bắt đầu tìm để xem người online và thiết bị ở gần.');
    document.querySelector('.nearby-description').textContent = 'Kết nối online với người đang tìm kiếm ở bất kỳ đâu; BLE bổ sung phát hiện thiết bị ở gần.';
    document.querySelector('.nearby-privacy-note').textContent = 'Khi bật tìm kiếm, tên hiển thị của bạn được chia sẻ với người dùng SpotiSix khác đang tìm kiếm. Ứng dụng native cũng phát tên qua Bluetooth để tìm thiết bị ở gần. Đóng cửa sổ hoặc nhấn “Hủy tìm kiếm” để ngừng chia sẻ và quét.';
    nearbyList.setAttribute('aria-label', 'Người dùng SpotiSix đang tìm kiếm');
  }
};

window.closeNearbyDialog = function closeNearbyDialog() {
  nearbyDialog.close();
};

nearbyDialog.addEventListener('click', event => {
  if (event.target === nearbyDialog) nearbyDialog.close();
});

nearbyDialog.addEventListener('close', () => {
  if (scanning || starting) void stopNearbyDiscovery();
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden && (scanning || starting)) void stopNearbyDiscovery();
});

window.addEventListener('pagehide', () => {
  if (scanning || starting) void stopNearbyDiscovery({ keepalive: true, silent: true });
});

window.setNearbyIdentity = function setNearbyIdentity(name) {
  displayName = typeof name === 'string' ? name.trim().slice(0, 40) : '';
  if (!displayName && (scanning || starting)) void stopNearbyDiscovery();
};

window.startNearbyDiscovery = async function startNearbyDiscovery() {
  if (stopPromise) await stopPromise;
  if (starting || scanning) return;
  if (!displayName) {
    setStatus('Đăng nhập để tìm và kết nối với người dùng SpotiSiX.');
    return;
  }
  if (!window.getSpotiSixUserKey?.()) {
    setStatus('Phiên đăng nhập không hợp lệ. Hãy đăng nhập lại rồi thử tìm người dùng.');
    return;
  }
  if (typeof window.spotiSixApiRequest !== 'function') {
    setStatus('Dịch vụ tìm kiếm online chưa sẵn sàng. Hãy tải lại trang rồi thử lại.');
    return;
  }

  const session = ++discoverySession;
  starting = true;
  peers.clear();
  renderPeers();
  setScannerVisibility(true);
  scanButton.disabled = true;
  setStatus('Đang kết nối với người dùng SpotiSix online…');
  cancelButtonTimer = window.setTimeout(() => {
    if (session !== discoverySession) return;
    if (peers.size === 0) {
      cancelButton.classList.remove('hidden');
      setStatus(isNativeApp()
        ? 'Chưa thấy ai; vẫn đang tìm người online và quét Bluetooth ở gần…'
        : 'Chưa thấy người online; vẫn đang tiếp tục tìm kiếm…');
    }
  }, 3000);
  try {
    await startOnlineDiscovery(session);
    if (session !== discoverySession) return;
    if (document.hidden) {
      await stopNearbyDiscovery();
      return;
    }
    if (isNativeApp()) {
      try {
        const plugin = await loadNearbyBluetooth();
        if (session !== discoverySession) return;
        if (!peerListener) peerListener = await plugin.addListener('nearbyPeer', updateNearbyPeer);
        if (session !== discoverySession) return;
        await plugin.startDiscovery({ displayName });
        nativeDiscoveryActive = true;
        pruneTimer = window.setInterval(removeExpiredPeers, 3000);
        if (session !== discoverySession) {
          await stopNativeDiscovery();
          return;
        }
      } catch (error) {
        if (session !== discoverySession) return;
        setStatus(`Tìm online vẫn hoạt động, nhưng không thể bật Bluetooth: ${error instanceof Error ? error.message : 'lỗi không xác định'}`);
      }
    }
  } catch (error) {
    if (session === discoverySession) {
      scanning = false;
      await cleanupOnlineDiscovery({ keepalive: false, silent: true });
      window.clearTimeout(cancelButtonTimer);
      cancelButtonTimer = null;
      cancelButton.classList.add('hidden');
      peers.clear();
      renderPeers();
      setScannerVisibility(false);
      setStatus(error instanceof Error ? error.message : 'Không thể bắt đầu tìm người dùng SpotiSiX.');
    }
  } finally {
    if (session === discoverySession) {
      starting = false;
      scanButton.disabled = false;
    }
  }
};

window.stopNearbyDiscovery = function stopNearbyDiscovery(options = {}) {
  if (stopPromise) return stopPromise;
  if (!scanning && !starting && !discoverySessionKey) return Promise.resolve();
  const wasScanning = scanning;
  const wasStarting = starting;
  discoverySession++;
  scanning = false;
  starting = false;
  window.clearInterval(pruneTimer);
  pruneTimer = null;
  window.clearTimeout(cancelButtonTimer);
  cancelButtonTimer = null;
  setScannerVisibility(false);
  scanButton.disabled = false;
  cancelButton.classList.add('hidden');
  stopPromise = (async () => {
    const stopErrors = [];
    try {
      await cleanupOnlineDiscovery(options);
    } catch (error) {
      stopErrors.push(error instanceof Error ? error.message : 'Không thể ngừng chia sẻ trạng thái online.');
    }
    const bluetoothError = await stopNativeDiscovery();
    if (bluetoothError) stopErrors.push(`Bluetooth: ${bluetoothError}`);
    peers.clear();
    renderPeers();
    if (options.silent) return;
    if (stopErrors.length) {
      setStatus(`Đã dừng tìm kiếm, nhưng chưa thể xác nhận ngừng chia sẻ: ${stopErrors.join(' ')}`);
    } else if (wasScanning || wasStarting) {
      setStatus('Đã hủy tìm kiếm. Tên của bạn không còn được chia sẻ.');
    }
  })().finally(() => {
    stopPromise = null;
  });
  return stopPromise;
};

async function stopNativeDiscovery() {
  if (!nearbyBluetooth || !nativeDiscoveryActive) return null;
  try {
    await nearbyBluetooth.stopDiscovery();
    nativeDiscoveryActive = false;
    return null;
  } catch (error) {
    return error instanceof Error ? error.message : 'Không thể dừng Bluetooth.';
  }
}

async function startOnlineDiscovery(session) {
  const sessionKey = globalThis.crypto?.randomUUID?.() || `web-${Date.now()}-${Math.random().toString(36).slice(2)}`;
  discoverySessionKey = sessionKey;
  eventCursor = '';
  await writeNearbyPresence(sessionKey);
  if (session !== discoverySession) {
    await cleanupOnlineDiscovery({ silent: true });
    return;
  }

  const channel = {
    send: async message => {
      try {
        await sendNearbyEvent(sessionKey, message.event, message.payload);
        return 'ok';
      } catch (error) {
        return error instanceof Error ? error.message : 'Không thể gửi lời mời nghe chung.';
      }
    },
  };
  window.setSharedListeningDiscoveryChannel?.(channel, sessionKey);

  await pollOnlineUsers(session, sessionKey);
  if (session !== discoverySession) return;
  scanning = true;
  cancelButton.classList.remove('hidden');
  onlinePollTimer = window.setInterval(() => {
    void pollOnlineUsers(session, sessionKey).catch(reportOnlineDiscoveryError);
  }, 1500);
  heartbeatTimer = window.setInterval(() => {
    void writeNearbyPresence(sessionKey).catch(reportOnlineDiscoveryError);
  }, 8000);
  setOnlineStatus();
}

async function pollOnlineUsers(session, sessionKey) {
  const query = new URLSearchParams({ session_id: sessionKey });
  if (eventCursor) query.set('after', eventCursor);
  const result = await window.spotiSixApiRequest(`/nearby/presence?${query.toString()}`);
  if (session !== discoverySession || sessionKey !== discoverySessionKey) return;
  syncOnlinePeers(result.users || []);
  for (const item of result.events || []) {
    if (item.event === 'listen-invite') window.receiveSharedListeningInvite?.(item.payload);
    if (item.event === 'listen-invite-response') window.receiveSharedListeningInviteResponse?.(item.payload);
  }
  if (typeof result.cursor === 'string') eventCursor = result.cursor;
  setOnlineStatus();
}

async function sendNearbyEvent(sessionKey, event, payload) {
  const targetSessionId = payload?.targetSessionKey;
  if (typeof targetSessionId !== 'string') {
    throw new Error('Không xác định được người nhận lời mời.');
  }
  await window.spotiSixApiRequest('/nearby/events', {
    method: 'POST',
    body: JSON.stringify({
      sender_session_id: sessionKey,
      target_session_id: targetSessionId,
      event,
      payload,
    }),
  });
}

function syncOnlinePeers(users) {
  for (const [peerId, peer] of peers) {
    if (peer.source !== 'ble') peers.delete(peerId);
  }
  for (const user of users) {
    if (typeof user.session_id !== 'string' || typeof user.display_name !== 'string' || !user.display_name.trim()) continue;
    peers.set(`online:${user.session_id}`, {
      displayName: user.display_name.trim(),
      sessionKey: user.session_id,
      lastSeen: Date.now(),
      source: 'online',
    });
  }
  if (peers.size > 0) cancelButton.classList.remove('hidden');
  renderPeers();
}

function setOnlineStatus() {
  const onlineCount = [...peers.values()].filter(peer => peer.source === 'online').length;
  const bluetoothCount = [...peers.values()].filter(peer => peer.source === 'ble').length;
  if (onlineCount && bluetoothCount) {
    setStatus(`Đang tìm kiếm · ${onlineCount} người online, ${bluetoothCount} thiết bị ở gần.`);
  } else if (onlineCount) {
    setStatus(`Đang tìm kiếm · Đã thấy ${onlineCount} người dùng SpotiSiX.`);
  } else if (bluetoothCount) {
    setStatus(`Đang tìm kiếm · Đã thấy ${bluetoothCount} thiết bị ở gần.`);
  } else {
    setStatus('Đang chờ người dùng SpotiSiX khác bật tìm kiếm…');
  }
}

function reportOnlineDiscoveryError(error) {
  const message = error instanceof Error ? error.message : 'Mất kết nối với dịch vụ tìm kiếm online.';
  if (error?.status === 401 || error?.status === 404) {
    void window.stopNearbyDiscovery({ silent: true }).finally(() => {
      setStatus(error.status === 401
        ? 'Phiên đăng nhập đã hết hạn. Đăng nhập lại để tiếp tục tìm người dùng.'
        : 'Phiên tìm kiếm đã hết hạn. Hãy bắt đầu tìm lại.');
    });
    return;
  }
  setStatus(`Mất kết nối: ${message} Đang thử kết nối lại…`);
}

function writeNearbyPresence(sessionKey) {
  const request = presenceWriteQueue.catch(() => {}).then(() => (
    window.spotiSixApiRequest('/nearby/presence/start', {
      method: 'POST',
      body: JSON.stringify({ session_id: sessionKey, display_name: displayName }),
    })
  ));
  presenceWriteQueue = request;
  return request;
}

async function cleanupOnlineDiscovery({ keepalive = false, silent = false } = {}) {
  window.clearInterval(onlinePollTimer);
  onlinePollTimer = null;
  window.clearInterval(heartbeatTimer);
  heartbeatTimer = null;
  const sessionKey = discoverySessionKey;
  discoverySessionKey = null;
  eventCursor = '';
  window.setSharedListeningDiscoveryChannel?.(null, null);
  if (!sessionKey || typeof window.spotiSixApiRequest !== 'function') return;
  try {
    await presenceWriteQueue.catch(() => {});
    await window.spotiSixApiRequest('/nearby/presence/stop', {
      method: 'POST',
      body: JSON.stringify({ session_id: sessionKey }),
      keepalive,
    });
  } catch (error) {
    if (!silent) throw error;
    console.warn('Không thể xác nhận dừng tìm kiếm online; phiên sẽ tự hết hạn.', error);
  }
}

function updateNearbyPeer(peer) {
  if (!scanning || typeof peer?.peerId !== 'string' || typeof peer.displayName !== 'string') return;
  if (Number.isFinite(peer.rssi) && peer.rssi < nearbySignalThreshold) return;
  const name = peer.displayName.trim();
  if (!name) return;
  peers.set(`ble:${peer.peerId}`, { displayName: name, lastSeen: Date.now(), source: 'ble' });
  cancelButton.classList.remove('hidden');
  setStatus(peers.size === 1 ? 'Đã tìm thấy người dùng SpotiSix.' : `Đã tìm thấy ${peers.size} người dùng SpotiSix.`);
  renderPeers();
}

function removeExpiredPeers() {
  const expiresBefore = Date.now() - 15000;
  for (const [peerId, peer] of peers) {
    if (peer.source === 'ble' && peer.lastSeen < expiresBefore) peers.delete(peerId);
  }
  if (scanning && peers.size === 0) setOnlineStatus();
  renderPeers();
}

function renderPeers() {
  nearbyList.replaceChildren();
  for (const peer of peers.values()) {
    const item = document.createElement('li');
    item.className = 'nearby-peer';
    const avatar = document.createElement('span');
    avatar.className = 'nearby-peer-avatar';
    avatar.setAttribute('aria-hidden', 'true');
    avatar.textContent = peer.displayName.charAt(0).toUpperCase();
    const name = document.createElement('span');
    name.className = 'nearby-peer-name';
    name.textContent = peer.displayName;
    item.append(avatar, name);
    if (peer.source === 'online' && peer.sessionKey) {
      const invite = document.createElement('button');
      invite.type = 'button';
      invite.className = 'nearby-listen-invite';
      invite.textContent = 'Mời nghe chung';
      invite.addEventListener('click', () => {
        window.inviteForSharedListening?.(peer.sessionKey, peer.displayName);
      });
      item.append(invite);
    }
    nearbyList.append(item);
  }
}

function setScannerVisibility(visible) {
  radar.classList.toggle('hidden', !visible);
  scanButton.classList.toggle('hidden', visible);
}

function setStatus(message) {
  nearbyStatus.textContent = message;
}
