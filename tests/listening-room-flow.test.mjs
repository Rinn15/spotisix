import assert from 'node:assert/strict';
import test from 'node:test';
import { shouldCreateRoomInsteadOfJoining } from '../js/listening-room-flow.mjs';

test('creates a new room when the join code is empty or invalid', () => {
  assert.equal(shouldCreateRoomInsteadOfJoining(''), true);
  assert.equal(shouldCreateRoomInsteadOfJoining('abc'), true);
  assert.equal(shouldCreateRoomInsteadOfJoining('ab!123'), true);
});

test('keeps joining valid codes unless the server reports that the room is missing', () => {
  assert.equal(shouldCreateRoomInsteadOfJoining('ab12cd'), false);
  assert.equal(shouldCreateRoomInsteadOfJoining('AB12CD', { status: 404 }), true);
  assert.equal(shouldCreateRoomInsteadOfJoining('AB12CD', { status: 401 }), false);
  assert.equal(shouldCreateRoomInsteadOfJoining('AB12CD', { status: 409 }), false);
});
