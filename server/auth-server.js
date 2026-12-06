import { createServer } from 'node:http';
import { createHash, randomBytes, randomUUID, timingSafeEqual } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { MongoClient } from 'mongodb';
import { hashPassword, verifyPassword } from './passwords.mjs';
import { buildPublishedTrackFilter } from './music-tracks.mjs';
import { applyMoodOverride, resolveMoodTrackReference, updateTrackMoodOverride } from './music-moods.mjs';
import {
  createListeningRoomService,
  ListeningRoomError,
  SharedRoomRealtime,
} from './shared-listening-rooms.mjs';
import {
  createNearbyPresenceService,
  NearbyPresenceError,
} from './nearby-presence.mjs';
import {
  MAX_GLOBAL_MUSIC_BYTES,
  MAX_DAILY_MUSIC_UPLOADS,
  MAX_MUSIC_FILE_BYTES,
  MAX_USER_MUSIC_BYTES,
  normalizeMusicMetadata,
  normalizeMusicMoodUpdate,
  normalizeMusicTrack,
  resolvePublishedTrackMetadata,
} from './music-limits.mjs';
const port = Number(process.env.PORT) || 3000;
const databaseName = process.env.MONGODB_DATABASE || 'spotisix';
const allowedOrigins = new Set(
  (process.env.CORS_ORIGINS || 'https://rinn15.github.io')
    .split(',')
    .map(origin => origin.trim())
    .filter(Boolean),
);
const sessionLifetimeMs = 30 * 24 * 60 * 60 * 1000;
const maxBodyBytes = 16 * 1024;
const mongoUri = process.env.MONGODB_URI;

if (!mongoUri) {
  throw new Error('MONGODB_URI environment variable is required.');
}

const client = new MongoClient(mongoUri);
const database = client.db(databaseName);
const users = database.collection('users');
const sessions = database.collection('sessions');
const publishedTracks = database.collection('published_tracks');
const trackMoodOverrides = database.collection('track_mood_overrides');
const musicUsage = database.collection('music_usage');
const musicUploadAttempts = database.collection('music_upload_attempts');
const sharedListeningRooms = database.collection('shared_listening_rooms');
const nearbyPresences = database.collection('nearby_presences');
const nearbyEvents = database.collection('nearby_events');
const sharedRoomRealtime = new SharedRoomRealtime();
const listeningRoomService = createListeningRoomService({
  rooms: sharedListeningRooms,
  realtime: sharedRoomRealtime,
});
const nearbyPresenceService = createNearbyPresenceService({
  presences: nearbyPresences,
  events: nearbyEvents,
});
const sharedRoomRealtimeSweep = setInterval(() => sharedRoomRealtime.pruneExpired(), 60_000);
sharedRoomRealtimeSweep.unref();
const musicUploadSecret = process.env.MUSIC_UPLOAD_SECRET || '';
const musicManifest = JSON.parse(await readFile(new URL('../music/tracks.json', import.meta.url), 'utf8'));
if (!Array.isArray(musicManifest)) throw new Error('music/tracks.json must contain an array of tracks.');
const catalogTrackIds = new Set(musicManifest.map(track => String(track?.catalogTrackId || '').trim()));
if (catalogTrackIds.size !== musicManifest.length
  || [...catalogTrackIds].some(id => !/^[a-z0-9][a-z0-9-]{0,63}$/i.test(id))) {
  throw new Error('music/tracks.json must contain unique catalogTrackId values.');
}

await client.connect();
await Promise.all([
  users.createIndex({ email: 1 }, { unique: true }),
  sessions.createIndex({ tokenHash: 1 }, { unique: true }),
  sessions.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
  publishedTracks.createIndex({ created_at: -1 }),
  publishedTracks.createIndex({ uploader_id: 1, created_at: -1 }),
  sharedListeningRooms.createIndex({ expires_at: 1 }, { expireAfterSeconds: 0 }),
  sharedListeningRooms.createIndex({ 'members.user_id': 1, 'members.last_seen_at': -1 }),
  nearbyPresences.createIndex({ expires_at: 1 }, { expireAfterSeconds: 0 }),
  nearbyPresences.createIndex({ user_id: 1, expires_at: -1 }),
  nearbyEvents.createIndex({ expires_at: 1 }, { expireAfterSeconds: 0 }),
  nearbyEvents.createIndex({ recipient_session_id: 1, _id: 1 }),
  musicUsage.updateOne({ _id: 'global' }, { $setOnInsert: { usedBytes: 0 } }, { upsert: true }),
  musicUploadAttempts.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
]);
await ensureAdmin();

const server = createServer(async (request, response) => {
  const origin = request.headers.origin || '';
  if (origin && !allowedOrigins.has(origin)) {
    sendJson(response, 403, { error: 'Origin not allowed.' });
    return;
  }
  if (origin) {
    response.setHeader('Access-Control-Allow-Origin', origin);
    response.setHeader('Vary', 'Origin');
  }
  response.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE, OPTIONS');
  response.setHeader('Access-Control-Allow-Headers', 'Authorization, Content-Type');
  response.setHeader('Cache-Control', 'no-store');
  response.setHeader('X-Content-Type-Options', 'nosniff');

  if (request.method === 'OPTIONS') {
    response.writeHead(204).end();
    return;
  }

  const { pathname } = new URL(request.url || '/', 'http://localhost');
  try {
    if (pathname === '/health' && request.method === 'GET') {
      sendJson(response, 200, { ok: true });
      return;
    }

    if (pathname === '/auth/register' && request.method === 'POST') {
      const body = await readJson(request);
      const email = normalizeEmail(body.email);
      const password = String(body.password || '');
      const displayName = String(body.displayName || '').trim();
      if (!isValidEmail(email)) {
        sendJson(response, 400, { error: 'Email không hợp lệ.' });
        return;
      }
      if (displayName.length < 2 || displayName.length > 60) {
        sendJson(response, 400, { error: 'Tên hiển thị phải có từ 2 đến 60 ký tự.' });
        return;
      }
      if (password.length < 8) {
        sendJson(response, 400, { error: 'Mật khẩu phải có ít nhất 8 ký tự.' });
        return;
      }

      const passwordRecord = await hashPassword(password);
      const user = {
        _id: randomUUID(),
        email,
        displayName,
        role: 'user',
        ...passwordRecord,
        createdAt: new Date(),
      };
      try {
        await users.insertOne(user);
      } catch (error) {
        if (error?.code === 11000) {
          sendJson(response, 409, { error: 'Email này đã được đăng ký.' });
          return;
        }
        throw error;
      }
      sendJson(response, 201, { session: await createSession(user) });
      return;
    }

    if (pathname === '/auth/login' && request.method === 'POST') {
      const body = await readJson(request);
      const email = normalizeEmail(body.email);
      const password = String(body.password || '');
      if (!email || !password) {
        sendJson(response, 400, { error: 'Nhập email và mật khẩu.' });
        return;
      }
      const user = await users.findOne({ email });
      if (!user || !(await verifyPassword(password, user))) {
        sendJson(response, 401, { error: 'Email hoặc mật khẩu không đúng.' });
        return;
      }
      if (user.passwordAlgorithm !== 'bcrypt') {
        const passwordRecord = await hashPassword(password);
        await users.updateOne(
          { _id: user._id },
          {
            $set: passwordRecord,
            $unset: { passwordSalt: '', passwordIterations: '' },
          },
        );
        Object.assign(user, passwordRecord);
      }
      sendJson(response, 200, { session: await createSession(user) });
      return;
    }

    if (pathname === '/auth/session' && request.method === 'GET') {
      const session = await getSession(request);
      sendJson(response, 200, { session });
      return;
    }

    const roomRpcPath = pathname.match(/^\/listen-rooms\/rpc\/(create_room|join_room|leave_room|get_room_state)$/);
    if (roomRpcPath && request.method === 'POST') {
      const session = await getSession(request);
      if (!session) {
        sendJson(response, 401, { error: 'Bạn cần đăng nhập tài khoản SpotiSiX.' });
        return;
      }
      const body = await readJson(request);
      let result;
      switch (roomRpcPath[1]) {
        case 'create_room':
          result = await listeningRoomService.createRoom(session.user, body.p_client_id);
          sendJson(response, 201, result);
          return;
        case 'join_room':
          result = await listeningRoomService.joinRoom(session.user, {
            roomCode: body.p_room_code,
            clientId: body.p_client_id,
            role: body.p_role,
          });
          sendJson(response, 200, result);
          return;
        case 'leave_room':
          result = await listeningRoomService.leaveRoom(session.user, {
            roomCode: body.p_room_code,
            clientId: body.p_client_id,
          });
          sendJson(response, 200, result);
          return;
        case 'get_room_state':
          result = await listeningRoomService.getRoomState(session.user, body.p_room_code);
          sendJson(response, 200, result);
          return;
      }
    }

    const roomChannelPath = pathname.match(/^\/listen-rooms\/([A-Z0-9]{6})\/(channel|presence|events)$/i);
    if (roomChannelPath) {
      const session = await getSession(request);
      if (!session) {
        sendJson(response, 401, { error: 'Bạn cần đăng nhập tài khoản SpotiSiX.' });
        return;
      }
      const roomCode = roomChannelPath[1].toUpperCase();
      const channelAction = roomChannelPath[2].toLowerCase();
      const url = new URL(request.url || '/', 'http://localhost');
      if (channelAction === 'channel' && request.method === 'GET') {
        const clientId = url.searchParams.get('client_id');
        const rawCursor = url.searchParams.get('after');
        const cursor = rawCursor === null ? null : Number(rawCursor);
        sendJson(response, 200, await listeningRoomService.pollRoom(
          session.user,
          roomCode,
          clientId,
          cursor,
        ));
        return;
      }
      if (channelAction === 'presence' && request.method === 'POST') {
        const body = await readJson(request);
        sendJson(response, 200, await listeningRoomService.updatePresence(
          session.user,
          roomCode,
          body.client_id,
          body.presence,
        ));
        return;
      }
      if (channelAction === 'events' && request.method === 'POST') {
        const body = await readJson(request);
        sendJson(response, 201, await listeningRoomService.publishEvent(
          session.user,
          roomCode,
          body.client_id,
          body.event,
          body.payload,
        ));
        return;
      }
    }

    if (pathname === '/nearby/presence/start' && request.method === 'POST') {
      const session = await getSession(request);
      if (!session) {
        sendJson(response, 401, { error: 'Bạn cần đăng nhập tài khoản SpotiSiX.' });
        return;
      }
      const body = await readJson(request);
      sendJson(response, 200, await nearbyPresenceService.start(session.user, {
        sessionId: body.session_id,
        displayName: body.display_name,
      }));
      return;
    }

    if (pathname === '/nearby/presence' && request.method === 'GET') {
      const session = await getSession(request);
      if (!session) {
        sendJson(response, 401, { error: 'Bạn cần đăng nhập tài khoản SpotiSiX.' });
        return;
      }
      const url = new URL(request.url || '/', 'http://localhost');
      sendJson(response, 200, await nearbyPresenceService.list(
        session.user,
        url.searchParams.get('session_id'),
        url.searchParams.get('after'),
      ));
      return;
    }

    if (pathname === '/nearby/presence/stop' && request.method === 'POST') {
      const session = await getSession(request);
      if (!session) {
        sendJson(response, 401, { error: 'Bạn cần đăng nhập tài khoản SpotiSiX.' });
        return;
      }
      const body = await readJson(request);
      sendJson(response, 200, await nearbyPresenceService.stop(session.user, body.session_id));
      return;
    }

    if (pathname === '/nearby/events' && request.method === 'POST') {
      const session = await getSession(request);
      if (!session) {
        sendJson(response, 401, { error: 'Bạn cần đăng nhập tài khoản SpotiSiX.' });
        return;
      }
      const body = await readJson(request);
      sendJson(response, 201, await nearbyPresenceService.sendEvent(session.user, {
        senderSessionId: body.sender_session_id,
        targetSessionId: body.target_session_id,
        event: body.event,
        payload: body.payload,
      }));
      return;
    }

    const profilePath = pathname.match(/^\/users\/([^/]+)\/profile$/i);
    if (profilePath && request.method === 'GET') {
      const userId = profilePath[1];
      if (userId.length > 128 || /[/\\\s]/.test(userId)) {
        sendJson(response, 400, { error: 'Tài khoản không hợp lệ.' });
        return;
      }
      const user = await users.findOne(
        { _id: userId },
        { projection: { displayName: 1 } },
      );
      if (!user) {
        sendJson(response, 404, { error: 'Không tìm thấy tài khoản SpotiSix.' });
        return;
      }
      sendJson(response, 200, {
        user: {
          id: String(user._id),
          displayName: user.displayName || 'Người dùng SpotiSix',
        },
      });
      return;
    }

    if (pathname === '/music/track-moods' && request.method === 'GET') {
      const overrides = await trackMoodOverrides.find({}, {
        projection: { moods: 1, duration_seconds: 1 },
      }).toArray();
      sendJson(response, 200, {
        overrides: overrides.map(({ _id, moods, duration_seconds }) => ({
          track_id: _id,
          moods,
          duration_seconds,
        })),
      });
      return;
    }

    if (pathname === '/music/tracks' && request.method === 'GET') {
      const url = new URL(request.url || '/', 'http://localhost');
      let filter;
      try {
        filter = buildPublishedTrackFilter({
          query: url.searchParams.get('q'),
          uploaderId: url.searchParams.get('uploaderId'),
        });
      } catch (error) {
        sendJson(response, 400, { error: error.message });
        return;
      }
      const tracks = await publishedTracks
        .find(filter, {
          projection: {
            _id: 1,
            uploader_id: 1,
            uploader_name: 1,
            title: 1,
            artist: 1,
            artist_name: 1,
            artists: 1,
            album: 1,
            object_path: 1,
            mime_type: 1,
            size_bytes: 1,
            duration_seconds: 1,
            mood: 1,
            moods: 1,
            activity: 1,
            created_at: 1,
          },
        })
        .sort({ created_at: -1 })
        .toArray();
      const uploaderIds = [...new Set(tracks.map(track => String(track.uploader_id || '')).filter(Boolean))];
      const uploaderUsers = uploaderIds.length
        ? await users.find({ _id: { $in: uploaderIds } }, {
          projection: { displayName: 1 },
        }).toArray()
        : [];
      const uploaderNames = new Map(uploaderUsers.map(user => [String(user._id), user.displayName]));
      const overrides = tracks.length
        ? await trackMoodOverrides.find({
          _id: { $in: tracks.map(track => `published:${track._id}`) },
        }, { projection: { moods: 1 } }).toArray()
        : [];
      const overridesById = new Map(overrides.map(override => [override._id, override]));
      sendJson(response, 200, {
        tracks: tracks.map(track => toPublicTrack(
          track,
          overridesById.get(`published:${track._id}`),
          uploaderNames.get(String(track.uploader_id)),
        )),
      });
      return;
    }

    const metadataUpdatePath = pathname.match(/^\/music\/tracks\/([^/]+)$/i);
    if (metadataUpdatePath && request.method === 'PATCH') {
      const session = await getSession(request);
      if (!session) {
        sendJson(response, 401, { error: 'Đăng nhập để sửa thông tin bài hát.' });
        return;
      }

      const reference = resolveMoodTrackReference(metadataUpdatePath[1], catalogTrackIds);
      if (!reference || reference.type !== 'published') {
        sendJson(response, 404, { error: 'Không tìm thấy bài hát đã đăng.' });
        return;
      }

      let metadata;
      try {
        metadata = normalizeMusicMetadata(await readJson(request));
      } catch (error) {
        sendJson(response, 400, { error: error.message });
        return;
      }

      const result = await publishedTracks.updateOne(
        { _id: reference.id, uploader_id: session.user.id, status: 'published' },
        {
          $set: {
            ...metadata,
            search_text: normalizeSearchText(`${metadata.title} ${metadata.artist}`),
            metadata_updated_at: new Date(),
          },
        },
      );
      if (!result.matchedCount) {
        sendJson(response, 404, { error: 'Không tìm thấy bài hát của tài khoản này.' });
        return;
      }

      const track = await publishedTracks.findOne({ _id: reference.id, status: 'published' });
      if (!track) {
        sendJson(response, 404, { error: 'Bài hát không còn trong thư viện.' });
        return;
      }
      sendJson(response, 200, {
        track: toPublicTrack(track, null, session.user.user_metadata?.display_name),
      });
      return;
    }

    const moodUpdatePath = pathname.match(/^\/music\/tracks\/([^/]+)\/moods$/i);
    if (moodUpdatePath && (request.method === 'PATCH' || request.method === 'DELETE')) {
      const session = await getSession(request);
      if (!session) {
        sendJson(response, 401, { error: 'Đăng nhập để chỉnh mood bài hát.' });
        return;
      }

      const body = await readJson(request);
      let moods;
      try {
        moods = normalizeMusicMoodUpdate(body.moods);
      } catch (error) {
        sendJson(response, 400, { error: error.message });
        return;
      }

      const reference = resolveMoodTrackReference(moodUpdatePath[1], catalogTrackIds);
      if (!reference) {
        sendJson(response, 404, { error: 'Không tìm thấy bài hát trên SpotiSix.' });
        return;
      }

      const track = await updateTrackMoodOverride({
        publishedTracks,
        trackMoodOverrides,
        reference,
        moods,
        updatedBy: session.user.id,
      });
      if (!track) {
        sendJson(response, 404, { error: 'Bài hát không còn trong thư viện.' });
        return;
      }
      sendJson(response, 200, { track });
      return;
    }

    const durationUpdatePath = pathname.match(/^\/music\/tracks\/([^/]+)\/duration$/i);
    if (durationUpdatePath && request.method === 'PATCH') {
      const session = await getSession(request);
      if (!session) {
        sendJson(response, 401, { error: 'Đăng nhập để lưu thời lượng bài hát.' });
        return;
      }

      const reference = resolveMoodTrackReference(durationUpdatePath[1], catalogTrackIds);
      if (!reference) {
        sendJson(response, 404, { error: 'Không tìm thấy bài hát trên SpotiSix.' });
        return;
      }

      const body = await readJson(request);
      const durationSeconds = Number(body.durationSeconds);
      if (!Number.isFinite(durationSeconds) || durationSeconds <= 0 || durationSeconds > 86400) {
        sendJson(response, 400, { error: 'Thời lượng bài hát không hợp lệ.' });
        return;
      }
      const normalizedDuration = Math.floor(durationSeconds);

      if (reference.type === 'published') {
        const result = await publishedTracks.updateOne(
          { _id: reference.id, status: 'published' },
          { $set: { duration_seconds: normalizedDuration } },
        );
        if (!result.matchedCount) {
          sendJson(response, 404, { error: 'Bài hát không còn trong thư viện.' });
          return;
        }
      } else {
        await trackMoodOverrides.updateOne(
          { _id: reference.key },
          { $set: { duration_seconds: normalizedDuration, updated_at: new Date(), updated_by: session.user.id } },
          { upsert: true },
        );
      }

      sendJson(response, 200, { durationSeconds: normalizedDuration });
      return;
    }

    if (pathname === '/music/tracks' && request.method === 'POST') {
      if (!musicUploadSecret) {
        sendJson(response, 503, { error: 'Đăng nhạc chưa được cấu hình trên máy chủ.' });
        return;
      }
      if (!hasValidUploadSecret(request)) {
        sendJson(response, 401, { error: 'Không được phép đăng nhạc.' });
        return;
      }

      const body = await readJson(request);
      const uploaderId = String(body.uploaderId || '');
      const session = await getSession(request);
      if (!session || session.user.id !== uploaderId) {
        sendJson(response, 401, { error: 'Phiên đăng nhập không hợp lệ.' });
        return;
      }
      let trackData;
      try {
        trackData = normalizeMusicTrack(body, uploaderId);
      } catch (error) {
        sendJson(response, 400, { error: error.message });
        return;
      }
      const globalReserved = await reserveMusicUsage('global', trackData.sizeBytes, MAX_GLOBAL_MUSIC_BYTES);
      if (!globalReserved) {
        sendJson(response, 507, { error: 'Đã đạt giới hạn lưu trữ miễn phí của thư viện. Hiện không thể nhận thêm nhạc.' });
        return;
      }

      const userUsageId = `user:${uploaderId}`;
      let userReserved;
      try {
        userReserved = await reserveMusicUsage(userUsageId, trackData.sizeBytes, MAX_USER_MUSIC_BYTES);
      } catch (error) {
        await musicUsage.updateOne({ _id: 'global' }, { $inc: { usedBytes: -trackData.sizeBytes } });
        throw error;
      }
      if (!userReserved) {
        await musicUsage.updateOne({ _id: 'global' }, { $inc: { usedBytes: -trackData.sizeBytes } });
        sendJson(response, 413, {
          error: `Tài khoản đã đạt giới hạn lưu trữ nhạc ${Math.floor(MAX_USER_MUSIC_BYTES / 1024 / 1024)} MB.`,
        });
        return;
      }

      const track = {
        _id: randomUUID(),
        uploader_id: uploaderId,
        uploader_name: session.user.user_metadata?.display_name || session.user.email?.split('@')[0] || 'Người dùng SpotiSix',
        title: trackData.title,
        artist: trackData.artist,
        album: 'Thư viện SpotiSix',
        search_text: normalizeSearchText(`${trackData.title} ${trackData.artist}`),
        object_path: trackData.objectPath,
        mime_type: trackData.mimeType,
        size_bytes: trackData.sizeBytes,
        duration_seconds: trackData.durationSeconds,
        mood: trackData.mood,
        moods: trackData.moods,
        activity: trackData.activity,
        status: 'published',
        created_at: new Date(),
      };
      try {
        await publishedTracks.insertOne(track);
      } catch (error) {
        await Promise.all([
          musicUsage.updateOne({ _id: 'global' }, { $inc: { usedBytes: -trackData.sizeBytes } }),
          musicUsage.updateOne({ _id: userUsageId }, { $inc: { usedBytes: -trackData.sizeBytes } }),
        ]);
        throw error;
      }
      sendJson(response, 201, { track: toPublicTrack(track) });
      return;
    }

    if (pathname === '/music/uploads/check' && request.method === 'POST') {
      if (!musicUploadSecret) {
        sendJson(response, 503, { error: 'Đăng nhạc chưa được cấu hình trên máy chủ.' });
        return;
      }
      if (!hasValidUploadSecret(request)) {
        sendJson(response, 401, { error: 'Không được phép đăng nhạc.' });
        return;
      }
      const body = await readJson(request);
      const uploaderId = String(body.uploaderId || '');
      const session = await getSession(request);
      if (!session || session.user.id !== uploaderId) {
        sendJson(response, 401, { error: 'Phiên đăng nhập không hợp lệ.' });
        return;
      }
      const sizeBytes = Number(body.sizeBytes);
      if (!uploaderId || uploaderId.length > 128 || /[/\\\s]/.test(uploaderId)) {
        sendJson(response, 400, { error: 'Tài khoản đăng nhạc không hợp lệ.' });
        return;
      }
      if (!Number.isSafeInteger(sizeBytes) || sizeBytes <= 0) {
        sendJson(response, 400, { error: 'Kích thước tệp không hợp lệ.' });
        return;
      }
      if (sizeBytes > MAX_MUSIC_FILE_BYTES) {
        sendJson(response, 413, { error: `Mỗi tệp tối đa ${Math.floor(MAX_MUSIC_FILE_BYTES / 1024 / 1024)} MB.` });
        return;
      }
      const globalUsed = (await musicUsage.findOne({ _id: 'global' }))?.usedBytes || 0;
      if (globalUsed + sizeBytes > MAX_GLOBAL_MUSIC_BYTES) {
        sendJson(response, 507, { error: 'Đã đạt giới hạn lưu trữ miễn phí của thư viện. Hiện không thể nhận thêm nhạc.' });
        return;
      }
      const userUsed = (await musicUsage.findOne({ _id: `user:${uploaderId}` }))?.usedBytes || 0;
      if (userUsed + sizeBytes > MAX_USER_MUSIC_BYTES) {
        sendJson(response, 413, {
          error: `Tài khoản đã đạt giới hạn lưu trữ nhạc ${Math.floor(MAX_USER_MUSIC_BYTES / 1024 / 1024)} MB.`,
        });
        return;
      }
      if (!(await reserveDailyUpload(uploaderId))) {
        sendJson(response, 429, { error: `Mỗi tài khoản được đăng tối đa ${MAX_DAILY_MUSIC_UPLOADS} bài mỗi ngày.` });
        return;
      }
      sendJson(response, 200, { ok: true });
      return;
    }

    if (pathname === '/auth/logout' && request.method === 'POST') {
      const token = bearerToken(request);
      if (token) await sessions.deleteOne({ tokenHash: hashToken(token) });
      sendJson(response, 200, { ok: true });
      return;
    }

    sendJson(response, 404, { error: 'Not found.' });
  } catch (error) {
    if (error instanceof ListeningRoomError) {
      sendJson(response, error.status, { error: error.message });
      return;
    }
    if (error instanceof NearbyPresenceError) {
      sendJson(response, error.status, { error: error.message });
      return;
    }
    if (error instanceof SyntaxError || error?.code === 'BODY_TOO_LARGE') {
      sendJson(response, error?.code === 'BODY_TOO_LARGE' ? 413 : 400, {
        error: error?.code === 'BODY_TOO_LARGE' ? 'Request body is too large.' : 'Invalid JSON body.',
      });
      return;
    }
    console.error('Auth API request failed:', error?.name || 'UnknownError');
    sendJson(response, 500, { error: 'Không thể xử lý yêu cầu. Vui lòng thử lại.' });
  }
});

server.listen(port, '0.0.0.0', () => {
  console.log(`SpotiSix auth API listening on port ${port}.`);
});

async function ensureAdmin() {
  const email = normalizeEmail(process.env.ADMIN_EMAIL || 'admin@spotisix.app');
  const password = process.env.ADMIN_PASSWORD || '';
  if (!isValidEmail(email) || password.length < 12) {
    throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD (at least 12 characters) in the host environment.');
  }

  const existing = await users.findOne({ email });
  if (existing) {
    if (existing.role !== 'admin') {
      await users.updateOne({ _id: existing._id }, { $set: { role: 'admin' } });
    }
    return;
  }

  const passwordRecord = await hashPassword(password);
  try {
    await users.insertOne({
      _id: randomUUID(),
      email,
      displayName: 'Administrator',
      role: 'admin',
      ...passwordRecord,
      createdAt: new Date(),
    });
  } catch (error) {
    if (error?.code !== 11000) throw error;
  }
}

async function createSession(user) {
  const token = randomBytes(32).toString('base64url');
  const expiresAt = new Date(Date.now() + sessionLifetimeMs);
  await sessions.insertOne({
    tokenHash: hashToken(token),
    userId: String(user._id),
    email: user.email,
    displayName: user.displayName,
    role: user.role || 'user',
    createdAt: new Date(),
    expiresAt,
  });
  return {
    access_token: token,
    token_type: 'bearer',
    expires_at: Math.floor(expiresAt.getTime() / 1000),
    user: {
      id: String(user._id),
      email: user.email,
      email_confirmed_at: user.createdAt?.toISOString?.() || new Date().toISOString(),
      user_metadata: {
        display_name: user.displayName,
        role: user.role || 'user',
      },
    },
  };
}

async function getSession(request) {
  const token = bearerToken(request);
  if (!token) return null;
  const record = await sessions.findOne({
    tokenHash: hashToken(token),
    expiresAt: { $gt: new Date() },
  });
  if (!record) return null;
  return {
    access_token: token,
    token_type: 'bearer',
    expires_at: Math.floor(record.expiresAt.getTime() / 1000),
    user: {
      id: record.userId,
      email: record.email,
      email_confirmed_at: record.createdAt.toISOString(),
      user_metadata: {
        display_name: record.displayName,
        role: record.role,
      },
    },
  };
}

async function readJson(request) {
  const chunks = [];
  let bytes = 0;
  for await (const chunk of request) {
    bytes += chunk.length;
    if (bytes > maxBodyBytes) {
      const error = new Error('Request body is too large.');
      error.code = 'BODY_TOO_LARGE';
      throw error;
    }
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

function bearerToken(request) {
  const authorization = request.headers.authorization || '';
  return authorization.startsWith('Bearer ') ? authorization.slice(7).trim() : '';
}

function hashToken(token) {
  return createHash('sha256').update(token).digest('hex');
}

function hasValidUploadSecret(request) {
  const provided = request.headers['x-music-upload-secret'];
  if (typeof provided !== 'string') return false;
  const expectedHash = createHash('sha256').update(musicUploadSecret).digest();
  const providedHash = createHash('sha256').update(provided).digest();
  return timingSafeEqual(expectedHash, providedHash);
}

async function reserveMusicUsage(id, sizeBytes, limitBytes) {
  try {
    await musicUsage.updateOne({ _id: id }, { $setOnInsert: { usedBytes: 0 } }, { upsert: true });
  } catch (error) {
    if (error?.code !== 11000) throw error;
  }
  const result = await musicUsage.updateOne(
    { _id: id, usedBytes: { $lte: limitBytes - sizeBytes } },
    { $inc: { usedBytes: sizeBytes } },
  );
  return result.modifiedCount === 1;
}

async function reserveDailyUpload(userId) {
  const now = new Date();
  const date = now.toISOString().slice(0, 10);
  const id = `daily:${date}:${userId}`;
  try {
    await musicUploadAttempts.updateOne(
      { _id: id },
      { $setOnInsert: { count: 0, expiresAt: new Date(now.getTime() + 2 * 24 * 60 * 60 * 1000) } },
      { upsert: true },
    );
  } catch (error) {
    if (error?.code !== 11000) throw error;
  }
  const result = await musicUploadAttempts.updateOne(
    { _id: id, count: { $lt: MAX_DAILY_MUSIC_UPLOADS } },
    { $inc: { count: 1 } },
  );
  return result.modifiedCount === 1;
}

function toPublicTrack(track, moodOverride = null, uploaderName = null) {
  const resolvedUploaderName = track.uploader_name || uploaderName || null;
  const { title, artist } = resolvePublishedTrackMetadata({
    title: track.title,
    artist: track.artist,
    artist_name: track.artist_name,
    artists: track.artists,
    uploaderName: resolvedUploaderName,
  });

  const publicTrack = {
    id: track._id,
    uploader_id: track.uploader_id,
    uploader_name: resolvedUploaderName,
    title,
    artist,
    album: track.album,
    object_path: track.object_path,
    mime_type: track.mime_type,
    size_bytes: track.size_bytes,
    duration_seconds: track.duration_seconds,
    mood: track.mood,
    moods: track.moods,
    activity: track.activity,
    created_at: track.created_at,
  };
  return applyMoodOverride(publicTrack, moodOverride);
}

function normalizeSearchText(value) {
  return String(value || '').trim().toLowerCase().slice(0, 256);
}

function normalizeEmail(value) {
  return String(value || '').trim().toLowerCase();
}

function isValidEmail(email) {
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function sendJson(response, status, payload) {
  response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  response.end(JSON.stringify(payload));
}
