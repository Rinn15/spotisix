const test = require('node:test');
const assert = require('node:assert/strict');

const getSharedPlaybackCorrection = require('../js/shared-playback-sync.js');
const {
  getSharedPlaybackTargetTime,
  mergeSharedPlaybackSnapshot,
  shouldHardSeekSharedPlayback,
} = getSharedPlaybackCorrection;

test('drift under 0.35 seconds remains untouched and small drift uses gentle rate correction', () => {
  assert.deepEqual(getSharedPlaybackCorrection(0.34, true), {
    seek: false,
    playbackRate: 1,
  });
  assert.deepEqual(getSharedPlaybackCorrection(0.35, true), {
    seek: false,
    playbackRate: 1.04,
  });
  assert.deepEqual(getSharedPlaybackCorrection(-1.2, true), {
    seek: false,
    playbackRate: 0.96,
  });
  assert.deepEqual(getSharedPlaybackCorrection(2, true), {
    seek: false,
    playbackRate: 1.04,
  });
});

test('only drift greater than two seconds requests a hard seek', () => {
  assert.deepEqual(getSharedPlaybackCorrection(2.01, true), {
    seek: true,
    playbackRate: 1,
  });
  assert.deepEqual(getSharedPlaybackCorrection(-8, true), {
    seek: true,
    playbackRate: 1,
  });
  assert.deepEqual(getSharedPlaybackCorrection(8, false), {
    seek: false,
    playbackRate: 1,
  });
});

test('playback target uses server clock offset and a fixed anchor', () => {
  assert.equal(getSharedPlaybackTargetTime({
    anchorPosition: 42,
    anchorServerTime: 10_000,
    clockOffsetMs: 500,
    isPlaying: true,
  }, 12_500), 45);
  assert.equal(getSharedPlaybackTargetTime({
    anchorPosition: 42,
    anchorServerTime: 10_000,
    clockOffsetMs: 500,
    isPlaying: false,
  }, 12_500), 42);
});

test('hard seek requires ready non-buffering audio and a three-second cooldown', () => {
  const readyState = {
    driftSeconds: 2.1,
    readyState: 2,
    seeking: false,
    waiting: false,
    now: 10_000,
    lastHardSeekAt: 7_000,
  };
  assert.equal(shouldHardSeekSharedPlayback(readyState), true);
  assert.equal(shouldHardSeekSharedPlayback({ ...readyState, waiting: true }), false);
  assert.equal(shouldHardSeekSharedPlayback({ ...readyState, seeking: true }), false);
  assert.equal(shouldHardSeekSharedPlayback({ ...readyState, readyState: 1 }), false);
  assert.equal(shouldHardSeekSharedPlayback({ ...readyState, lastHardSeekAt: 8_000 }), false);
  assert.equal(shouldHardSeekSharedPlayback({ ...readyState, driftSeconds: 2 }), false);
  assert.equal(shouldHardSeekSharedPlayback({ ...readyState, driftSeconds: 0.1, force: true }), true);
  assert.equal(shouldHardSeekSharedPlayback({
    ...readyState,
    driftSeconds: 0.1,
    force: true,
    lastHardSeekAt: 8_000,
  }), false);
});

test('partial playback snapshots preserve the latest authoritative play state', () => {
  const playing = {
    trackId: 'track-a',
    currentTime: 32,
    isPlaying: true,
    audioSrc: '/track-a.mp3',
  };

  assert.deepEqual(
    mergeSharedPlaybackSnapshot(playing, { currentTime: 33 }),
    { ...playing, currentTime: 33 },
  );
  assert.deepEqual(
    mergeSharedPlaybackSnapshot(playing, { isPlaying: undefined }),
    playing,
  );
  assert.equal(mergeSharedPlaybackSnapshot(playing, { isPlaying: false }).isPlaying, false);
});

test('a new track does not inherit the previous track position or source', () => {
  assert.deepEqual(
    mergeSharedPlaybackSnapshot({
      trackId: 'track-a',
      currentTime: 32,
      isPlaying: true,
      audioSrc: '/track-a.mp3',
    }, { trackId: 'track-b', title: 'Track B' }),
    { isPlaying: true, trackId: 'track-b', title: 'Track B' },
  );
});
