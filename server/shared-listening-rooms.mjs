import { randomInt } from 'node:crypto';

const ROOM_CODE_CHARACTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const ROOM_LIFETIME_MS = 6 * 60 * 60 * 1000;
const MEMBER_STALE_MS = 30 * 1000;
const ALLOWED_ROOM_EVENTS = new Set([
  'signal',
  'playback-state',
  'playback-change',
  'room-state',
  'control-request',
  'clock-ping',
  'clock-pong',
  'distance-limit',
  'peer-reconnect-request',
]);
const PLAYBACK_EVENTS = new Set(['playback-state', 'playback-change', 'room-state']);

export class ListeningRoomError extends Error {
  constructor(status, message) {
    super(message);
    this.name = 'ListeningRoomError';
    this.status = status;
  }
}

export class SharedRoomRealtime {
  #rooms = new Map();

  setPresence(roomCode, clientId, presence) {
    const room = this.#getRoom(roomCode);
    const displayName = String(presence?.displayName || '').trim().slice(0, 40);
    if (!displayName || !['host', 'guest'].includes(presence?.role)) {
      throw new ListeningRoomError(400, 'Thông tin thành viên phòng không hợp lệ.');
    }

    const location = normalizeLocation(presence.location);
    room.presence.set(clientId, {
      displayName,
      role: presence.role,
      ...(location ? { location } : {}),
      updatedAt: Date.now(),
    });
    return this.getPresence(roomCode);
  }

  removePresence(roomCode, clientId) {
    this.#rooms.get(roomCode)?.presence.delete(clientId);
  }

  clearRoom(roomCode) {
    this.#rooms.delete(roomCode);
  }

  pruneExpired() {
    for (const [roomCode, room] of this.#rooms) this.#prune(roomCode, room);
  }

  getPresence(roomCode) {
    const room = this.#rooms.get(roomCode);
    if (!room) return {};
    this.#prune(roomCode, room);
    return Object.fromEntries(
      [...room.presence].map(([clientId, value]) => [
        clientId,
        [{ displayName: value.displayName, role: value.role, ...(value.location ? { location: value.location } : {}) }],
      ]),
    );
  }

  publish(roomCode, clientId, event, payload, serverNow = Date.now()) {
    if (!ALLOWED_ROOM_EVENTS.has(event)) {
      throw new ListeningRoomError(400, 'Loại sự kiện phòng không hợp lệ.');
    }
    if (!payload || typeof payload !== 'object' || Array.isArray(payload)
      || Buffer.byteLength(JSON.stringify(payload)) > 12_000) {
      throw new ListeningRoomError(413, 'Dữ liệu đồng bộ phòng quá lớn hoặc không hợp lệ.');
    }

    const room = this.#getRoom(roomCode);
    const normalizedPayload = { ...payload };
    normalizedPayload.serverNow = serverNow;
    if (PLAYBACK_EVENTS.has(event) && normalizedPayload.snapshot) {
      const incomingSnapshot = normalizedPayload.snapshot;
      const latestSnapshot = room.latestPlaybackState?.snapshot;
      const incomingAnchorTime = incomingSnapshot.anchorServerTime;
      const latestAnchorTime = latestSnapshot?.anchorServerTime;
      if (Number.isFinite(incomingAnchorTime) && Number.isFinite(latestAnchorTime) &&
          incomingAnchorTime < latestAnchorTime) return 'ok';

      room.nextPlaybackRevision = Math.max(
        room.nextPlaybackRevision + 1,
        serverNow * 1000 + 1,
      );
      const revision = room.nextPlaybackRevision;
      const anchorPosition = Number.isFinite(incomingSnapshot.anchorPosition)
        ? Math.max(0, incomingSnapshot.anchorPosition)
        : Math.max(0, Number(incomingSnapshot.currentTime) || 0);
      normalizedPayload.snapshot = {
        ...incomingSnapshot,
        anchorPosition,
        anchorServerTime: Number.isFinite(incomingAnchorTime) ? incomingAnchorTime : serverNow,
        serverNow,
        revision,
      };
    }
    if (event === 'signal' || event === 'control-request') normalizedPayload.fromId = clientId;
    if (event === 'clock-ping') normalizedPayload.clientId = clientId;
    room.nextEventId = Math.max(serverNow, room.nextEventId + 1);
    room.events.push({
      id: room.nextEventId,
      clientId,
      event,
      payload: normalizedPayload,
      serverNow,
      createdAt: Date.now(),
    });
    if (PLAYBACK_EVENTS.has(event) && normalizedPayload.snapshot) {
      room.latestPlaybackState = {
        id: room.nextEventId,
        snapshot: structuredClone(normalizedPayload.snapshot),
      };
    }
    this.#prune(roomCode, room);
    return 'ok';
  }

  poll(roomCode, clientId, after) {
    const room = this.#getRoom(roomCode);
    this.#prune(roomCode, room);
    const cursor = Number.isSafeInteger(after) && after >= 0 ? after : room.nextEventId;
    return {
      serverNow: Date.now(),
      presence: this.getPresence(roomCode),
      cursor: room.nextEventId,
      roomState: room.latestPlaybackState || null,
      events: room.events
        .filter(event => event.id > cursor && event.clientId !== clientId)
        .map(({ event, payload, id, serverNow }) => ({ id, event, payload, serverNow })),
    };
  }

  #getRoom(roomCode) {
    let room = this.#rooms.get(roomCode);
    if (!room) {
      room = {
        presence: new Map(),
        events: [],
        nextEventId: 0,
        nextPlaybackRevision: 0,
        latestPlaybackState: null,
      };
      this.#rooms.set(roomCode, room);
    }
    return room;
  }

  #prune(roomCode, room) {
    const cutoff = Date.now() - 15_000;
    for (const [clientId, presence] of room.presence) {
      if (presence.updatedAt < cutoff) room.presence.delete(clientId);
    }
    const eventCutoff = Date.now() - 2 * 60 * 1000;
    room.events = room.events.filter(event => event.createdAt >= eventCutoff).slice(-300);
    if (!room.presence.size && !room.events.length) this.#rooms.delete(roomCode);
  }
}

export function createListeningRoomService({ rooms, realtime, now = () => new Date() }) {
  async function createRoom(user, clientId) {
    assertAuthenticatedUser(user);
    assertClientId(clientId);
    await pruneStaleMembers(rooms, now());
    if (await findActiveRoomForUser(rooms, user.id, now())) {
      throw new ListeningRoomError(409, 'Bạn đang ở trong một phòng khác.');
    }

    const createdAt = now();
    const room = {
      _id: generateRoomCode(),
      host_user_id: user.id,
      status: 'waiting',
      created_at: createdAt,
      expires_at: new Date(createdAt.getTime() + ROOM_LIFETIME_MS),
      members: [makeMember(user, clientId, 'host', createdAt)],
    };
    try {
      await rooms.insertOne(room);
    } catch (error) {
      if (error?.code === 11000) return createRoom(user, clientId);
      throw error;
    }

    return {
      success: true,
      room_code: room._id,
      status: room.status,
      member_count: 1,
      max_members: 6,
      invite_url: `https://rinn15.github.io/spotisix/?room=${room._id}`,
      serverNow: createdAt.getTime(),
    };
  }

  async function joinRoom(user, { roomCode, clientId, role = 'guest' }) {
    assertAuthenticatedUser(user);
    assertClientId(clientId);
    const normalizedCode = normalizeRoomCode(roomCode);
    if (!['host', 'guest'].includes(role)) {
      throw new ListeningRoomError(400, 'Vai trò trong phòng không hợp lệ.');
    }

    const timestamp = now();
    await pruneStaleMembers(rooms, timestamp);
    const room = await rooms.findOne({ _id: normalizedCode, expires_at: { $gt: timestamp } });
    if (!room) throw new ListeningRoomError(404, 'Không tìm thấy phòng hoặc phòng đã hết hạn.');
    if (role === 'host' && room.host_user_id !== user.id) {
      throw new ListeningRoomError(403, 'Chỉ chủ phòng mới có thể kết nối với vai trò Host.');
    }
    if (role === 'guest' && room.host_user_id === user.id) {
      throw new ListeningRoomError(409, 'Chủ phòng không thể tham gia phòng của mình với vai trò thành viên.');
    }
    if (room.status !== 'waiting') {
      throw new ListeningRoomError(410, 'Phòng nghe chung đã đóng.');
    }
    const otherRoom = await findActiveRoomForUser(rooms, user.id, timestamp, normalizedCode);
    if (otherRoom) throw new ListeningRoomError(409, 'Bạn đang ở trong một phòng khác.');

    await rooms.updateOne(
      { _id: normalizedCode },
      { $pull: { members: { user_id: user.id, client_id: { $ne: clientId } } } },
    );
    const existing = room.members?.find(member => member.client_id === clientId);
    if (existing) {
      if (existing.user_id !== user.id) {
        throw new ListeningRoomError(403, 'Thành viên phòng không thuộc tài khoản đang đăng nhập.');
      }
      await rooms.updateOne(
        { _id: normalizedCode, 'members.client_id': clientId },
        {
          $set: {
            'members.$.display_name': getDisplayName(user),
            'members.$.last_seen_at': timestamp,
            'members.$.role': role,
          },
        },
      );
      return { success: true, room_code: normalizedCode, status: room.status, serverNow: timestamp.getTime() };
    }

    const result = await rooms.updateOne(
      {
        _id: normalizedCode,
        expires_at: { $gt: timestamp },
        'members.client_id': { $ne: clientId },
        $expr: { $lt: [{ $size: '$members' }, 6] },
      },
      { $push: { members: makeMember(user, clientId, role, timestamp) } },
    );
    if (result.modifiedCount !== 1) {
      const currentRoom = await rooms.findOne({ _id: normalizedCode });
      if (!currentRoom || currentRoom.expires_at <= timestamp) {
        throw new ListeningRoomError(404, 'Không tìm thấy phòng hoặc phòng đã hết hạn.');
      }
      if (currentRoom.status !== 'waiting') {
        throw new ListeningRoomError(410, 'Phòng nghe chung đã đóng.');
      }
      const currentMember = currentRoom.members?.find(member => member.client_id === clientId);
      if (currentMember?.user_id === user.id) {
        return { success: true, room_code: normalizedCode, status: currentRoom.status, serverNow: timestamp.getTime() };
      }
      if (currentMember) {
        throw new ListeningRoomError(403, 'Thành viên phòng không thuộc tài khoản đang đăng nhập.');
      }
      throw new ListeningRoomError(
        409,
        currentRoom.members?.length >= 6 ? 'Phòng đã đủ 6 người.' : 'Không thể tham gia phòng lúc này.',
      );
    }
    return { success: true, room_code: normalizedCode, status: room.status, serverNow: timestamp.getTime() };
  }

  async function leaveRoom(user, { roomCode, clientId }) {
    assertAuthenticatedUser(user);
    assertClientId(clientId);
    const normalizedCode = normalizeRoomCode(roomCode);
    const room = await rooms.findOne({
      _id: normalizedCode,
      members: { $elemMatch: { client_id: clientId, user_id: user.id } },
    });
    if (room?.members?.some(member => member.client_id === clientId && member.user_id === user.id && member.role === 'host')) {
      await rooms.updateOne(
        { _id: normalizedCode },
        { $set: { status: 'closed', members: [] } },
      );
      realtime.clearRoom(normalizedCode);
    } else {
      await rooms.updateOne(
        { _id: normalizedCode },
        { $pull: { members: { client_id: clientId, user_id: user.id } } },
      );
      realtime.removePresence(normalizedCode, clientId);
    }
    return { success: true, serverNow: now().getTime() };
  }

  async function updatePresence(user, roomCode, clientId, presence) {
    const serverTime = now();
    const room = await requireRoomMember(rooms, user, roomCode, clientId, serverTime);
    const role = room.members.find(member => member.client_id === clientId)?.role;
    if (presence?.role !== role) {
      throw new ListeningRoomError(403, 'Vai trò thành viên không khớp với phòng.');
    }
    if (presence.location != null && !normalizeLocation(presence.location)) {
      throw new ListeningRoomError(400, 'Vị trí thành viên không hợp lệ.');
    }
    realtime.setPresence(room._id, clientId, presence);
    await rooms.updateOne(
      { _id: room._id, 'members.client_id': clientId, 'members.user_id': user.id },
      { $set: { 'members.$.last_seen_at': serverTime } },
    );
    return { success: true, serverNow: serverTime.getTime() };
  }

  async function publishEvent(user, roomCode, clientId, event, payload) {
    const serverTime = now();
    const room = await requireRoomMember(rooms, user, roomCode, clientId, serverTime);
    const member = room.members.find(item => item.client_id === clientId);
    if (PLAYBACK_EVENTS.has(event) && member?.role !== 'host') {
      throw new ListeningRoomError(403, 'Chỉ Host mới có thể cập nhật trạng thái phát nhạc.');
    }
    realtime.publish(room._id, clientId, event, payload, serverTime.getTime());
    return { success: true, serverNow: serverTime.getTime() };
  }

  async function pollRoom(user, roomCode, clientId, after) {
    const serverTime = now();
    const room = await requireRoomMember(rooms, user, roomCode, clientId, serverTime);
    return { ...realtime.poll(room._id, clientId, after), serverNow: serverTime.getTime() };
  }

  async function getRoomState(user, roomCode) {
    assertAuthenticatedUser(user);
    const normalizedCode = normalizeRoomCode(roomCode);
    const serverTime = now();
    const room = await rooms.findOne({ _id: normalizedCode, expires_at: { $gt: serverTime } });
    if (!room) throw new ListeningRoomError(404, 'Không tìm thấy phòng hoặc phòng đã hết hạn.');
    return {
      success: true,
      room_code: normalizedCode,
      status: room.status,
      member_count: room.members?.length || 0,
      max_members: 6,
      serverNow: serverTime.getTime(),
    };
  }

  return { createRoom, joinRoom, leaveRoom, updatePresence, publishEvent, pollRoom, getRoomState };
}

function assertAuthenticatedUser(user) {
  if (!user?.id) throw new ListeningRoomError(401, 'Bạn cần đăng nhập tài khoản SpotiSiX.');
}

function assertClientId(clientId) {
  if (typeof clientId !== 'string' || !/^[A-Za-z0-9._:-]{1,128}$/.test(clientId)) {
    throw new ListeningRoomError(400, 'Mã kết nối thành viên không hợp lệ.');
  }
}

function normalizeRoomCode(roomCode) {
  const code = String(roomCode || '').trim().toUpperCase();
  if (!/^[A-Z0-9]{6}$/.test(code)) throw new ListeningRoomError(400, 'Mã phòng phải có 6 ký tự.');
  return code;
}

function getDisplayName(user) {
  return String(user.user_metadata?.display_name || user.email || 'Người nghe').trim().slice(0, 40);
}

function makeMember(user, clientId, role, timestamp) {
  return {
    client_id: clientId,
    user_id: user.id,
    display_name: getDisplayName(user),
    role,
    last_seen_at: timestamp,
  };
}

function generateRoomCode() {
  return Array.from({ length: 6 }, () => ROOM_CODE_CHARACTERS[randomInt(ROOM_CODE_CHARACTERS.length)]).join('');
}

async function pruneStaleMembers(rooms, timestamp) {
  await rooms.updateMany(
    { 'members.last_seen_at': { $lt: new Date(timestamp.getTime() - MEMBER_STALE_MS) } },
    { $pull: { members: { last_seen_at: { $lt: new Date(timestamp.getTime() - MEMBER_STALE_MS) } } } },
  );
}

async function findActiveRoomForUser(rooms, userId, timestamp, exceptCode = null) {
  return rooms.findOne({
    ...(exceptCode ? { _id: { $ne: exceptCode } } : {}),
    expires_at: { $gt: timestamp },
    members: {
      $elemMatch: {
        user_id: userId,
        last_seen_at: { $gt: new Date(timestamp.getTime() - MEMBER_STALE_MS) },
      },
    },
  });
}

async function requireRoomMember(rooms, user, roomCode, clientId, timestamp) {
  assertAuthenticatedUser(user);
  assertClientId(clientId);
  const normalizedCode = normalizeRoomCode(roomCode);
  const room = await rooms.findOne({
    _id: normalizedCode,
    expires_at: { $gt: timestamp },
    members: { $elemMatch: { client_id: clientId, user_id: user.id } },
  });
  if (!room) throw new ListeningRoomError(403, 'Bạn không còn là thành viên của phòng này.');
  return room;
}

function normalizeLocation(location) {
  if (!location || !Number.isFinite(location.latitude) || !Number.isFinite(location.longitude)
    || Math.abs(location.latitude) > 90 || Math.abs(location.longitude) > 180) return null;
  return { latitude: location.latitude, longitude: location.longitude };
}
