import { ObjectId } from 'mongodb';

const PRESENCE_LIFETIME_MS = 30_000;
const EVENT_LIFETIME_MS = 2 * 60_000;
const MAX_LIST_RESULTS = 100;
const MAX_EVENTS_PER_POLL = 100;
const MAX_DISPLAY_NAME_LENGTH = 40;
const SESSION_ID_PATTERN = /^[A-Za-z0-9._:-]{6,128}$/;
const INVITE_ID_PATTERN = /^[A-Za-z0-9._:-]{6,128}$/;
const ROOM_CODE_PATTERN = /^[A-Z0-9]{6}$/;

export class NearbyPresenceError extends Error {
  constructor(status, message) {
    super(message);
    this.name = 'NearbyPresenceError';
    this.status = status;
  }
}

export function createNearbyPresenceService({ presences, events, now = () => new Date() }) {
  async function start(user, { sessionId, displayName }) {
    assertAuthenticatedUser(user);
    const normalizedSessionId = normalizeSessionId(sessionId);
    const normalizedDisplayName = normalizeDisplayName(displayName);
    const timestamp = now();
    const existing = await presences.findOne({
      _id: normalizedSessionId,
      expires_at: { $gt: timestamp },
    });
    if (existing && existing.user_id !== user.id) {
      throw new NearbyPresenceError(409, 'Mã phiên tìm kiếm đang được dùng. Hãy thử lại.');
    }

    await presences.updateOne(
      { _id: normalizedSessionId },
      {
        $set: {
          user_id: user.id,
          display_name: normalizedDisplayName,
          expires_at: new Date(timestamp.getTime() + PRESENCE_LIFETIME_MS),
          updated_at: timestamp,
        },
        $setOnInsert: { created_at: timestamp },
      },
      { upsert: true },
    );
    return { success: true, session_id: normalizedSessionId };
  }

  async function stop(user, sessionId) {
    assertAuthenticatedUser(user);
    const normalizedSessionId = normalizeSessionId(sessionId);
    await presences.deleteOne({ _id: normalizedSessionId, user_id: user.id });
    await events.deleteMany({
      $or: [
        { sender_session_id: normalizedSessionId },
        { recipient_session_id: normalizedSessionId },
      ],
    });
    return { success: true };
  }

  async function list(user, sessionId, after = null) {
    assertAuthenticatedUser(user);
    const normalizedSessionId = normalizeSessionId(sessionId);
    const timestamp = now();
    const presence = await presences.findOne({
      _id: normalizedSessionId,
      user_id: user.id,
      expires_at: { $gt: timestamp },
    });
    if (!presence) {
      throw new NearbyPresenceError(404, 'Phiên tìm kiếm đã hết hạn. Hãy bắt đầu tìm lại.');
    }

    const cursor = normalizeCursor(after);
    const [onlineUsers, pendingEvents] = await Promise.all([
      presences.find({
        _id: { $ne: normalizedSessionId },
        user_id: { $ne: user.id },
        expires_at: { $gt: timestamp },
      }, {
        projection: { _id: 1, display_name: 1, updated_at: 1 },
        sort: { updated_at: -1 },
        limit: MAX_LIST_RESULTS,
      }).toArray(),
      events.find({
        recipient_session_id: normalizedSessionId,
        expires_at: { $gt: timestamp },
        ...(cursor ? { _id: { $gt: cursor } } : { created_at: { $gte: presence.created_at } }),
      }, {
        sort: { _id: 1 },
        limit: MAX_EVENTS_PER_POLL,
      }).toArray(),
    ]);

    return {
      users: onlineUsers.map(({ _id, display_name, updated_at }) => ({
        session_id: _id,
        display_name,
        updated_at,
      })),
      events: pendingEvents.map(({ _id, event, payload }) => ({
        id: String(_id),
        event,
        payload,
      })),
      cursor: pendingEvents.length ? String(pendingEvents.at(-1)._id) : (after || ''),
    };
  }

  async function sendEvent(user, { senderSessionId, targetSessionId, event, payload }) {
    assertAuthenticatedUser(user);
    const senderId = normalizeSessionId(senderSessionId);
    const targetId = normalizeSessionId(targetSessionId);
    if (senderId === targetId) throw new NearbyPresenceError(400, 'Không thể gửi lời mời cho chính mình.');
    if (!['listen-invite', 'listen-invite-response'].includes(event)) {
      throw new NearbyPresenceError(400, 'Loại sự kiện online không hợp lệ.');
    }

    const timestamp = now();
    const [sender, recipient] = await Promise.all([
      presences.findOne({
        _id: senderId,
        user_id: user.id,
        expires_at: { $gt: timestamp },
      }),
      presences.findOne({
        _id: targetId,
        user_id: { $ne: user.id },
        expires_at: { $gt: timestamp },
      }),
    ]);
    if (!sender) throw new NearbyPresenceError(404, 'Phiên tìm kiếm của bạn đã hết hạn.');
    if (!recipient) throw new NearbyPresenceError(404, 'Người dùng này không còn tìm kiếm online.');

    if (event === 'listen-invite-response') {
      const inviteId = String(payload?.inviteId || '');
      const originalInvite = await events.findOne({
        sender_session_id: targetId,
        recipient_session_id: senderId,
        event: 'listen-invite',
        'payload.inviteId': inviteId,
        expires_at: { $gt: timestamp },
      });
      if (!originalInvite) {
        throw new NearbyPresenceError(404, 'Lời mời nghe chung không còn hiệu lực.');
      }
    }

    const safePayload = normalizeEventPayload(event, payload, {
      senderId,
      targetId,
      senderName: sender.display_name,
    });
    await events.insertOne({
      sender_session_id: senderId,
      recipient_session_id: targetId,
      event,
      payload: safePayload,
      created_at: timestamp,
      expires_at: new Date(timestamp.getTime() + EVENT_LIFETIME_MS),
    });
    return { success: true };
  }

  return { start, stop, list, sendEvent };
}

function assertAuthenticatedUser(user) {
  if (!user?.id) throw new NearbyPresenceError(401, 'Bạn cần đăng nhập tài khoản SpotiSiX.');
}

function normalizeSessionId(value) {
  const sessionId = String(value || '').trim();
  if (!SESSION_ID_PATTERN.test(sessionId)) {
    throw new NearbyPresenceError(400, 'Mã phiên tìm kiếm không hợp lệ.');
  }
  return sessionId;
}

function normalizeDisplayName(value) {
  const displayName = String(value || '').trim().slice(0, MAX_DISPLAY_NAME_LENGTH);
  if (displayName.length < 1) throw new NearbyPresenceError(400, 'Tên hiển thị không hợp lệ.');
  return displayName;
}

function normalizeCursor(value) {
  if (value == null || value === '') return null;
  if (typeof value !== 'string' || !ObjectId.isValid(value)) {
    throw new NearbyPresenceError(400, 'Mã sự kiện tìm kiếm không hợp lệ.');
  }
  return new ObjectId(value);
}

function normalizeEventPayload(event, payload, { senderId, targetId, senderName }) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    throw new NearbyPresenceError(400, 'Dữ liệu lời mời không hợp lệ.');
  }
  if (event === 'listen-invite') {
    const inviteId = String(payload.inviteId || '');
    const roomId = String(payload.roomId || '').trim().toUpperCase();
    if (!INVITE_ID_PATTERN.test(inviteId) || !ROOM_CODE_PATTERN.test(roomId)) {
      throw new NearbyPresenceError(400, 'Lời mời nghe chung không hợp lệ.');
    }
    return {
      inviteId,
      roomId,
      targetSessionKey: targetId,
      fromSessionKey: senderId,
      fromName: senderName,
    };
  }

  const inviteId = String(payload.inviteId || '');
  if (!INVITE_ID_PATTERN.test(inviteId) || typeof payload.accepted !== 'boolean') {
    throw new NearbyPresenceError(400, 'Phản hồi lời mời nghe chung không hợp lệ.');
  }
  return {
    inviteId,
    accepted: payload.accepted,
    targetSessionKey: targetId,
    fromSessionKey: senderId,
  };
}
