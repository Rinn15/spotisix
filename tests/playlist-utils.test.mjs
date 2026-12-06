import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import test from 'node:test';
const require = createRequire(import.meta.url);
const { countAvailablePlaylistTracks } = require('../js/playlist-utils.js');

test('counts only playlist entries with available tracks', () => {
  const songs = [{ title: 'A' }, { title: 'B' }, null];

  assert.equal(countAvailablePlaylistTracks([0, 1, 1, 3, -1, '2'], songs), 3);
  assert.equal(countAvailablePlaylistTracks([], songs), 0);
  assert.equal(countAvailablePlaylistTracks([0], []), 0);
  assert.equal(countAvailablePlaylistTracks(null, songs), 0);
});
