import assert from 'node:assert/strict';
import test from 'node:test';
import {
  MAX_GLOBAL_MUSIC_BYTES,
  MAX_DAILY_MUSIC_UPLOADS,
  MAX_MUSIC_FILE_BYTES,
  MAX_USER_MUSIC_BYTES,
  normalizeMusicTrack,
} from '../server/music-limits.mjs';

test('music storage limits stay within the configured free-tier safety caps', () => {
  assert.equal(MAX_MUSIC_FILE_BYTES, 50 * 1024 * 1024);
  assert.equal(MAX_USER_MUSIC_BYTES, 500 * 1024 * 1024);
  assert.equal(MAX_GLOBAL_MUSIC_BYTES, 5 * 1024 * 1024 * 1024);
  assert.equal(MAX_DAILY_MUSIC_UPLOADS, 5);
});

test('normalizes valid track metadata and constrains object ownership', () => {
  const track = normalizeMusicTrack({
    title: '  Test Track ',
    artist: 'Artist',
    objectPath: 'community-music/user-1/track.mp3',
    mimeType: 'audio/mpeg',
    sizeBytes: MAX_MUSIC_FILE_BYTES,
    durationSeconds: 100,
    mood: 'calm',
  }, 'user-1');

  assert.equal(track.title, 'Test Track');
  assert.equal(track.sizeBytes, MAX_MUSIC_FILE_BYTES);
  assert.equal(track.mood, 'calm');
});

test('rejects uploads that exceed the file limit or escape the user path', () => {
  const input = {
    title: 'Track',
    artist: 'Artist',
    objectPath: 'community-music/user-1/track.mp3',
    mimeType: 'audio/mpeg',
    sizeBytes: MAX_MUSIC_FILE_BYTES + 1,
  };
  assert.throws(() => normalizeMusicTrack(input, 'user-1'), /50 MB/);

  assert.throws(() => normalizeMusicTrack({
    ...input,
    sizeBytes: 100,
    objectPath: 'community-music/another-user/track.mp3',
  }, 'user-1'), /Đường dẫn/);
});

test('rejects unsupported audio types and invalid durations', () => {
  const input = {
    title: 'Track',
    artist: 'Artist',
    objectPath: 'community-music/user-1/track.exe',
    mimeType: 'application/octet-stream',
    sizeBytes: 100,
    durationSeconds: 1,
  };
  assert.throws(() => normalizeMusicTrack(input, 'user-1'), /Định dạng/);
  assert.throws(() => normalizeMusicTrack({
    ...input,
    objectPath: 'community-music/user-1/track.mp3',
    mimeType: 'audio/mpeg',
    durationSeconds: 'not-a-number',
  }, 'user-1'), /Thời lượng/);
});
