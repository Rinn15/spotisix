import assert from 'node:assert/strict';
import test from 'node:test';
import { ObjectId } from 'mongodb';
import {
  createNearbyPresenceService,
  NearbyPresenceError,
} from '../server/nearby-presence.mjs';

class MemoryCollection {
  documents = [];

  async findOne(query) {
    return this.documents.find(document => matches(document, query)) || null;
  }

  async updateOne(query, update, options = {}) {
    let document = this.documents.find(item => matches(item, query));
    if (!document && options.upsert) {
      document = { _id: query._id };
      this.documents.push(document);
      Object.assign(document, update.$setOnInsert || {});
    }
    if (document) Object.assign(document, update.$set || {});
    return { matchedCount: document ? 1 : 0 };
  }

  async deleteOne(query) {
    const index = this.documents.findIndex(document => matches(document, query));
    if (index >= 0) this.documents.splice(index, 1);
    return { deletedCount: index >= 0 ? 1 : 0 };
  }

  async deleteMany(query) {
    const initialLength = this.documents.length;
    this.documents = this.documents.filter(document => !matches(document, query));
    return { deletedCount: initialLength - this.documents.length };
  }

  find(query, options = {}) {
    let results = this.documents.filter(document => matches(document, query));
    if (options.sort?._id) {
      results = results.sort((left, right) => left._id.toString().localeCompare(right._id.toString()));
    }
    if (options.limit) results = results.slice(0, options.limit);
    return { toArray: async () => results };
  }

  async insertOne(document) {
    const stored = { ...document, _id: document._id || new ObjectId() };
    this.documents.push(stored);
    return { insertedId: stored._id };
  }
}

function matches(document, query) {
  if (!query) return true;
  for (const [key, condition] of Object.entries(query)) {
    if (key === '$or') {
      if (!condition.some(part => matches(document, part))) return false;
      continue;
    }
    const value = key.split('.').reduce((result, part) => result?.[part], document);
    if (condition && typeof condition === 'object' && !(condition instanceof Date) && !(condition instanceof ObjectId)) {
      if ('$ne' in condition && value === condition.$ne) return false;
      if ('$gt' in condition) {
        const comparison = value instanceof ObjectId
          ? value.toString().localeCompare(condition.$gt.toString())
          : value > condition.$gt;
        if (!(comparison > 0)) return false;
      }
      if ('$gte' in condition && !(value >= condition.$gte)) return false;
    } else if (value !== condition) {
      return false;
    }
  }
  return true;
}

function makeService() {
  const presences = new MemoryCollection();
  const events = new MemoryCollection();
  let timestamp = new Date('2026-12-06T12:00:00.000Z');
  const service = createNearbyPresenceService({
    presences,
    events,
    now: () => timestamp,
  });
  return {
    presences,
    events,
    service,
    advanceTime: milliseconds => { timestamp = new Date(timestamp.getTime() + milliseconds); },
  };
}

const userA = { id: 'user-a', email: 'a@example.com', user_metadata: { display_name: 'User A' } };
const userB = { id: 'user-b', email: 'b@example.com', user_metadata: { display_name: 'User B' } };

test('registers, refreshes, lists and removes authenticated nearby presence', async () => {
  const { presences, service, advanceTime } = makeService();
  await service.start(userA, { sessionId: 'session-user-a', displayName: 'User A' });
  await service.start(userB, { sessionId: 'session-user-b', displayName: 'User B' });
  const ownSession = await service.start(userA, { sessionId: 'session-user-a', displayName: 'User A' });
  const result = await service.list(userA, ownSession.session_id);

  assert.deepEqual(result.users.map(user => user.display_name), ['User B']);
  assert.equal(result.events.length, 0);
  assert.equal(presences.documents.length, 2);

  advanceTime(25_000);
  await service.start(userA, { sessionId: 'session-user-a', displayName: 'User A' });
  advanceTime(6_000);
  const afterPeerExpiry = await service.list(userA, 'session-user-a');
  assert.deepEqual(afterPeerExpiry.users, []);

  advanceTime(25_000);
  await assert.rejects(
    service.list(userA, 'session-user-a'),
    error => error instanceof NearbyPresenceError && error.status === 404,
  );
  await service.stop(userA, 'session-user-a');
  assert.equal(presences.documents.length, 1);
});

test('routes listening invitations and responses only to active searching sessions', async () => {
  const { service, events } = makeService();
  await service.start(userA, { sessionId: 'session-user-a', displayName: 'User A' });
  await service.start(userB, { sessionId: 'session-user-b', displayName: 'User B' });
  const startedAt = new Date('2026-12-06T12:00:00.000Z');
  const roomId = 'ABCD23';
  await service.sendEvent(userA, {
    senderSessionId: 'session-user-a',
    targetSessionId: 'session-user-b',
    event: 'listen-invite',
    payload: {
      inviteId: 'invite-123456',
      roomId,
      fromSessionKey: 'spoofed',
      targetSessionKey: 'session-user-b',
      fromName: 'Spoofed Name',
    },
  });
  const invite = await service.list(userB, 'session-user-b');
  assert.equal(invite.events[0].payload.fromName, 'User A');
  assert.equal(invite.events[0].payload.fromSessionKey, 'session-user-a');
  assert.equal(invite.events[0].payload.targetSessionKey, 'session-user-b');

  await service.sendEvent(userB, {
    senderSessionId: 'session-user-b',
    targetSessionId: 'session-user-a',
    event: 'listen-invite-response',
    payload: {
      inviteId: 'invite-123456',
      accepted: true,
      targetSessionKey: 'session-user-a',
      fromSessionKey: 'session-user-b',
    },
  });
  const response = await service.list(userA, 'session-user-a');
  assert.equal(response.events[0].event, 'listen-invite-response');
  assert.equal(response.events[0].payload.accepted, true);
  const nextPoll = await service.list(userA, 'session-user-a', response.cursor);
  assert.deepEqual(nextPoll.events, []);

  const cursor = new ObjectId(response.cursor);
  assert.ok(events.documents.every(event => event._id instanceof ObjectId));
  assert.ok(cursor);
  assert.ok(events.documents.every(event => event.created_at >= startedAt));
  await service.stop(userA, 'session-user-a');
  assert.equal(events.documents.length, 0);
});

test('rejects unauthenticated users, forged sessions, and invalid invites', async () => {
  const { service } = makeService();
  await assert.rejects(
    service.start(null, { sessionId: 'session-user-a', displayName: 'User A' }),
    error => error instanceof NearbyPresenceError && error.status === 401,
  );
  await service.start(userA, { sessionId: 'session-user-a', displayName: 'User A' });
  await service.start(userB, { sessionId: 'session-user-b', displayName: 'User B' });

  await service.sendEvent(userA, {
    senderSessionId: 'session-user-a',
    targetSessionId: 'session-user-b',
    event: 'listen-invite',
    payload: { inviteId: 'invite-123456', roomId: 'ABCD23' },
  });
  await assert.rejects(
    service.sendEvent(userB, {
      senderSessionId: 'session-user-b',
      targetSessionId: 'session-user-a',
      event: 'listen-invite-response',
      payload: { inviteId: 'forged-invite', accepted: true },
    }),
    error => error instanceof NearbyPresenceError && error.status === 404,
  );
  await assert.rejects(
    service.sendEvent(userB, {
      senderSessionId: 'session-user-a',
      targetSessionId: 'session-user-b',
      event: 'listen-invite',
      payload: { inviteId: 'invite-123456', roomId: 'bad-room' },
    }),
    error => error instanceof NearbyPresenceError && error.status === 404,
  );
  await assert.rejects(
    service.sendEvent(userA, {
      senderSessionId: 'session-user-a',
      targetSessionId: 'session-user-b',
      event: 'listen-invite',
      payload: { inviteId: 'bad', roomId: 'bad-room' },
    }),
    error => error instanceof NearbyPresenceError && error.status === 400,
  );
});
