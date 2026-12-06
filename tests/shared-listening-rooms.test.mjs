import assert from 'node:assert/strict';
import test from 'node:test';
import {
  createListeningRoomService,
  ListeningRoomError,
  SharedRoomRealtime,
} from '../server/shared-listening-rooms.mjs';
import { MongoListeningRoomChannel } from '../js/listening-room-channel.mjs';

class MemoryRooms {
  documents = [];

  async insertOne(document) {
    if (this.documents.some(room => room._id === document._id)) {
      const error = new Error('Duplicate room code.');
      error.code = 11000;
      throw error;
    }
    this.documents.push(structuredClone(document));
  }

  async findOne(query) {
    return structuredClone(this.documents.find(room => matches(room, query)) || null);
  }

  async updateMany() {
    return { modifiedCount: 0 };
  }

  async updateOne(query, update) {
    const room = this.documents.find(document => matches(document, query));
    if (!room) return { modifiedCount: 0 };

    if (update.$pull?.members) {
      room.members = room.members.filter(member => !matches(member, update.$pull.members));
    }
    if (update.$push?.members) room.members.push(structuredClone(update.$push.members));
    if (update.$set) {
      for (const [path, value] of Object.entries(update.$set)) {
        if (path === 'members') {
          room.members = structuredClone(value);
        } else if (path.startsWith('members.$.')) {
          const member = room.members.find(item => item.client_id === query['members.client_id']);
          if (member) member[path.split('.').at(-1)] = value;
        } else {
          room[path] = value;
        }
      }
    }
    return { modifiedCount: 1 };
  }
}

function matches(document, query) {
  if (!query) return true;
  for (const [key, condition] of Object.entries(query)) {
    if (key === '$expr') {
      if (condition.$lt[0].$size === '$members' && document.members.length >= condition.$lt[1]) return false;
      continue;
    }
    if (key === 'members') {
      if (!document.members.some(member => matches(member, condition.$elemMatch))) return false;
      continue;
    }
    const value = key.includes('.')
      ? key.split('.').reduce((current, part) => current?.[part], document)
      : document[key];
    if (condition && typeof condition === 'object' && !(condition instanceof Date)) {
      if ('$ne' in condition && value === condition.$ne) return false;
      if ('$gt' in condition && !(value > condition.$gt)) return false;
      if ('$lt' in condition && !(value < condition.$lt)) return false;
      if ('$elemMatch' in condition && !document.members.some(member => matches(member, condition.$elemMatch))) return false;
    } else if (value !== condition) {
      return false;
    }
  }
  return true;
}

function createService() {
  const rooms = new MemoryRooms();
  const realtime = new SharedRoomRealtime();
  const service = createListeningRoomService({
    rooms,
    realtime,
    now: () => new Date('2026-12-06T12:00:00.000Z'),
  });
  return { rooms, realtime, service };
}

const host = {
  id: 'host-user',
  email: 'host@example.com',
  user_metadata: { display_name: 'Host' },
};
const guest = {
  id: 'guest-user',
  email: 'guest@example.com',
  user_metadata: { display_name: 'Guest' },
};

test('creates an authenticated room and joins members through their account session', async () => {
  const { rooms, service } = createService();
  const created = await service.createRoom(host, 'host-client');
  assert.equal(created.serverNow, new Date('2026-12-06T12:00:00.000Z').getTime());
  assert.match(created.room_code, /^[A-Z0-9]{6}$/);
  assert.equal(created.member_count, 1);

  const joined = await service.joinRoom(guest, {
    roomCode: created.room_code,
    clientId: 'guest-client',
    role: 'guest',
  });
  await service.joinRoom(guest, {
    roomCode: created.room_code,
    clientId: 'guest-client-reloaded',
    role: 'guest',
  });
  assert.equal(joined.success, true);
  assert.equal(rooms.documents[0].members.length, 2);
  assert.equal(rooms.documents[0].members.some(member => member.client_id === 'guest-client'), false);
  assert.ok(rooms.documents[0].members.every(member => !('location' in member)));
});

test('keeps location in transient presence and relays authenticated room events', async () => {
  const { realtime, service } = createService();
  const { room_code: roomCode } = await service.createRoom(host, 'host-client');
  await service.joinRoom(guest, { roomCode, clientId: 'guest-client' });

  await service.updatePresence(host, roomCode, 'host-client', {
    displayName: 'Host',
    role: 'host',
    location: { latitude: 10, longitude: 106 },
  });
  await service.updatePresence(guest, roomCode, 'guest-client', {
    displayName: 'Guest',
    role: 'guest',
    location: { latitude: 11, longitude: 107 },
  });
  await service.publishEvent(host, roomCode, 'host-client', 'signal', {
    fromId: 'spoofed-client',
    targetId: 'guest-client',
    description: { type: 'offer', sdp: 'test-sdp' },
  });

  assert.deepEqual(realtime.getPresence(roomCode)['host-client'][0].location, {
    latitude: 10,
    longitude: 106,
  });
  const result = await service.pollRoom(guest, roomCode, 'guest-client', 0);
  assert.equal(result.events[0].payload.fromId, 'host-client');
  assert.equal(result.events[0].event, 'signal');
});

test('retains the newest host playback snapshot for guests who join later', async () => {
  const { service } = createService();
  const { room_code: roomCode } = await service.createRoom(host, 'host-client');
  await service.joinRoom(guest, { roomCode, clientId: 'guest-client' });
  const snapshot = {
    trackId: 'track-1',
    currentTime: 42,
    anchorPosition: 42,
    anchorServerTime: 20_000,
    isPlaying: true,
    serverTimestamp: Date.now(),
  };
  const published = await service.publishEvent(host, roomCode, 'host-client', 'playback-change', { snapshot });
  assert.equal(published.serverNow, new Date('2026-12-06T12:00:00.000Z').getTime());

  const result = await service.pollRoom(guest, roomCode, 'guest-client', Number.MAX_SAFE_INTEGER);

  assert.deepEqual(result.events, []);
  assert.equal(result.serverNow, new Date('2026-12-06T12:00:00.000Z').getTime());
  assert.equal(result.roomState.snapshot.anchorPosition, 42);
  assert.equal(result.roomState.snapshot.anchorServerTime, 20_000);
  assert.equal(result.roomState.snapshot.serverNow, result.serverNow);
  assert.ok(Number.isSafeInteger(result.roomState.snapshot.revision));
});

test('guests cannot overwrite the host playback source of truth', async () => {
  const { service } = createService();
  const { room_code: roomCode } = await service.createRoom(host, 'host-client');
  await service.joinRoom(guest, { roomCode, clientId: 'guest-client' });

  await assert.rejects(
    service.publishEvent(guest, roomCode, 'guest-client', 'playback-state', {
      snapshot: { trackId: 'guest-track', currentTime: 0, isPlaying: true },
    }),
    error => error instanceof ListeningRoomError && error.status === 403,
  );
});

test('late host playback snapshots cannot replace newer room state', async () => {
  const { service } = createService();
  const { room_code: roomCode } = await service.createRoom(host, 'host-client');
  await service.joinRoom(guest, { roomCode, clientId: 'guest-client' });
  await service.publishEvent(host, roomCode, 'host-client', 'playback-state', {
    snapshot: { currentTime: 30, anchorPosition: 30, anchorServerTime: 2000, isPlaying: true },
  });
  await service.publishEvent(host, roomCode, 'host-client', 'playback-state', {
    snapshot: { currentTime: 0, anchorPosition: 0, anchorServerTime: 1000, isPlaying: true },
  });

  const result = await service.pollRoom(guest, roomCode, 'guest-client', 0);

  assert.equal(result.events.length, 1);
  assert.equal(result.events[0].payload.snapshot.currentTime, 30);
  assert.equal(result.roomState.snapshot.currentTime, 30);
  assert.equal(result.events[0].payload.snapshot.revision, result.roomState.snapshot.revision);
  assert.ok(Number.isFinite(result.events[0].serverNow));
});

test('rejects unauthenticated room creation and prevents another account polling a room', async () => {
  const { service } = createService();
  await assert.rejects(
    service.createRoom(null, 'host-client'),
    error => error instanceof ListeningRoomError && error.status === 401,
  );
  const { room_code: roomCode } = await service.createRoom(host, 'host-client');
  await assert.rejects(
    service.pollRoom(guest, roomCode, 'host-client', 0),
    error => error instanceof ListeningRoomError && error.status === 403,
  );
});

test('prevents duplicate active rooms and enforces the six-member limit', async () => {
  const { service } = createService();
  const { room_code: roomCode } = await service.createRoom(host, 'host-client');
  await assert.rejects(
    service.createRoom(host, 'second-host-client'),
    error => error instanceof ListeningRoomError && error.status === 409,
  );

  for (let index = 1; index <= 5; index += 1) {
    await service.joinRoom({
      id: `guest-${index}`,
      email: `guest-${index}@example.com`,
      user_metadata: { display_name: `Guest ${index}` },
    }, {
      roomCode,
      clientId: `guest-client-${index}`,
      role: 'guest',
    });
  }
  await assert.rejects(
    service.joinRoom({
      id: 'guest-6',
      email: 'guest-6@example.com',
      user_metadata: { display_name: 'Guest 6' },
    }, {
      roomCode,
      clientId: 'guest-client-6',
      role: 'guest',
    }),
    error => error instanceof ListeningRoomError && error.status === 409,
  );
});

test('closing a host room prevents guests from joining again', async () => {
  const { rooms, service } = createService();
  const { room_code: roomCode } = await service.createRoom(host, 'host-client');
  await service.joinRoom(guest, { roomCode, clientId: 'guest-client' });

  await service.leaveRoom(host, { roomCode, clientId: 'host-client' });

  assert.equal(rooms.documents[0].status, 'closed');
  assert.deepEqual(rooms.documents[0].members, []);
  await assert.rejects(
    service.joinRoom({
      id: 'late-guest',
      email: 'late@example.com',
      user_metadata: { display_name: 'Late Guest' },
    }, { roomCode, clientId: 'late-client', role: 'guest' }),
    error => error instanceof ListeningRoomError && error.status === 410,
  );
});

test('room channel polls authenticated presence and broadcasts events to peers', async () => {
  const requests = [];
  const channel = new MongoListeningRoomChannel({
    roomCode: 'ABC234',
    clientId: 'guest-client',
    request: async (path, options) => {
      requests.push({ path, options });
      return {
        presence: { 'host-client': [{ displayName: 'Host', role: 'host' }] },
        cursor: 1,
        events: requests.length === 1
          ? [{ id: 1, event: 'room-state', payload: { snapshot: { isPlaying: true } } }]
          : [],
        roomState: { id: 2, snapshot: { isPlaying: true, trackId: 'latest' } },
      };
    },
  });
  let joined;
  let synchronized = false;
  let received;
  channel.on('presence', { event: 'join' }, event => { joined = event.key; });
  channel.on('presence', { event: 'sync' }, () => { synchronized = true; });
  channel.on('broadcast', { event: 'room-state' }, event => { received = event.payload; });

  await channel.poll();

  assert.match(requests[0].path, /^\/listen-rooms\/ABC234\/channel\?/);
  assert.equal(joined, 'host-client');
  assert.equal(synchronized, true);
  assert.deepEqual(received, { snapshot: { isPlaying: true, trackId: 'latest' } });
  let latest;
  channel.on('broadcast', { event: 'room-state' }, event => { latest = event.payload; });
  await channel.poll();
  assert.equal(latest, undefined);
  assert.equal(channel.presenceState()['host-client'][0].role, 'host');
});

test('room channel drops stale playback events when a newer cached snapshot is available', async () => {
  const channel = new MongoListeningRoomChannel({
    roomCode: 'ABC234',
    clientId: 'guest-client',
    request: async () => ({
      presence: {},
      cursor: 2,
      events: [{
        id: 1,
        event: 'playback-state',
        payload: { snapshot: { currentTime: 0, revision: 1 } },
      }],
      roomState: {
        id: 2,
        snapshot: { currentTime: 30, revision: 2 },
      },
    }),
  });
  const received = [];
  channel.on('broadcast', { event: 'playback-state' }, event => received.push(event.payload.snapshot));
  channel.on('broadcast', { event: 'room-state' }, event => received.push(event.payload.snapshot));

  await channel.poll();

  assert.deepEqual(received, [{ currentTime: 30, revision: 2 }]);
});

test('room channel uses server anchors to reject stale snapshots without revisions', async () => {
  const channel = new MongoListeningRoomChannel({
    roomCode: 'ABC234',
    clientId: 'guest-client',
    request: async () => ({
      presence: {},
      cursor: 2,
      events: [{
        id: 1,
        event: 'playback-state',
        payload: { snapshot: { currentTime: 0, anchorServerTime: 1_000 } },
      }],
      roomState: {
        id: 2,
        snapshot: { currentTime: 30, anchorServerTime: 2_000 },
      },
    }),
  });
  const received = [];
  channel.on('broadcast', { event: 'playback-state' }, event => received.push(event.payload.snapshot));
  channel.on('broadcast', { event: 'room-state' }, event => received.push(event.payload.snapshot));

  await channel.poll();

  assert.deepEqual(received, [{ currentTime: 30, anchorServerTime: 2_000 }]);
});

test('room channel samples server time and keeps only one poll in flight', async () => {
  let releaseRequest;
  let requests = 0;
  const channel = new MongoListeningRoomChannel({
    roomCode: 'ABC234',
    clientId: 'guest-client',
    request: () => {
      requests += 1;
      return new Promise(resolve => {
        releaseRequest = () => resolve({ serverNow: 10_000, presence: {}, events: [], cursor: 0 });
      });
    },
  });
  const samples = [];
  channel.on('server-time', { event: 'sync' }, sample => samples.push(sample));

  const firstPoll = channel.poll();
  const overlappingPoll = channel.poll();
  assert.equal(requests, 1);
  releaseRequest();
  await Promise.all([firstPoll, overlappingPoll]);

  assert.equal(samples.length, 1);
  assert.equal(samples[0].serverNow, 10_000);
  assert.ok(Number.isFinite(samples[0].requestStartedAt));
  assert.ok(Number.isFinite(samples[0].responseReceivedAt));
});
