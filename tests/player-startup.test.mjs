import assert from 'node:assert/strict';
import test from 'node:test';
import { prepareRandomStartupTrack, selectRandomTrack } from '../js/player-startup.mjs';

test('selects a random available track and aligns its queue position', () => {
  const tracks = [{ title: 'A' }, { title: 'B' }, { title: 'C' }];
  const selection = selectRandomTrack(tracks, () => 0.67);

  assert.deepEqual(selection, {
    currentIndex: 2,
    playbackQueue: [0, 1, 2],
    queuePosition: 2,
  });
});

test('skips unavailable entries and safely handles an empty library', () => {
  assert.deepEqual(selectRandomTrack([{ title: 'A' }, null, { title: 'C' }], () => 0.75), {
    currentIndex: 2,
    playbackQueue: [0, 2],
    queuePosition: 1,
  });
  assert.deepEqual(selectRandomTrack([]), {
    currentIndex: null,
    playbackQueue: [],
    queuePosition: 0,
  });
});

test('prepares the selected track paused without calling play', () => {
  const tracks = [{ title: 'A', audioSrc: '/a.mp3' }, { title: 'B', audioSrc: '/b.mp3' }];
  const state = {
    currentSong: 0,
    isPlaying: true,
    elapsed: 12,
    progress: 0.5,
    playbackQueue: [0],
    queuePosition: 0,
  };
  const calls = { pause: 0, load: 0, play: 0 };
  const audioPlayer = {
    pause: () => { calls.pause += 1; },
    load: () => { calls.load += 1; },
    play: () => { calls.play += 1; },
    removeAttribute: () => {},
  };

  const selected = prepareRandomStartupTrack(tracks, state, audioPlayer, () => 0.75);

  assert.equal(selected, tracks[1]);
  assert.equal(state.currentSong, 1);
  assert.deepEqual(state.playbackQueue, [0, 1]);
  assert.equal(state.queuePosition, 1);
  assert.equal(state.isPlaying, false);
  assert.equal(state.elapsed, 0);
  assert.equal(state.progress, 0);
  assert.equal(audioPlayer.src, '/b.mp3');
  assert.equal(audioPlayer.preload, 'metadata');
  assert.deepEqual(calls, { pause: 1, load: 1, play: 0 });
});
