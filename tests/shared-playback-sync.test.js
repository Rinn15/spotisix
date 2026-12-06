const test = require('node:test');
const assert = require('node:assert/strict');

const getSharedPlaybackCorrection = require('../js/shared-playback-sync.js');

test('small playback drift is corrected gently without seeking', () => {
  assert.deepEqual(getSharedPlaybackCorrection(0.5, true), {
    seek: false,
    playbackRate: 1.005,
  });
  assert.deepEqual(getSharedPlaybackCorrection(-0.5, true), {
    seek: false,
    playbackRate: 0.995,
  });
});

test('drift beyond the threshold seeks, but drift within it stays smooth', () => {
  assert.deepEqual(getSharedPlaybackCorrection(2, true), {
    seek: true,
    playbackRate: 1,
  });
  assert.deepEqual(getSharedPlaybackCorrection(8, true), {
    seek: true,
    playbackRate: 1,
  });
  assert.deepEqual(getSharedPlaybackCorrection(-8, true), {
    seek: true,
    playbackRate: 1,
  });
  assert.deepEqual(getSharedPlaybackCorrection(1.5, true), {
    seek: false,
    playbackRate: 1.03,
  });
});

test('explicit changes seek and paused snapshots only seek beyond the threshold', () => {
  assert.deepEqual(getSharedPlaybackCorrection(3.1, true, true), {
    seek: true,
    playbackRate: 1,
  });
  assert.deepEqual(getSharedPlaybackCorrection(0.5, true, true), {
    seek: true,
    playbackRate: 1,
  });
  assert.deepEqual(getSharedPlaybackCorrection(1, false), {
    seek: false,
    playbackRate: 1,
  });
  assert.deepEqual(getSharedPlaybackCorrection(0.5, false), {
    seek: false,
    playbackRate: 1,
  });
  assert.deepEqual(getSharedPlaybackCorrection(1.6, false), {
    seek: true,
    playbackRate: 1,
  });
});
