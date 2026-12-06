import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import {
  MAX_GLOBAL_MUSIC_BYTES,
  MAX_DAILY_MUSIC_UPLOADS,
  MAX_MUSIC_FILE_BYTES,
  MAX_USER_MUSIC_BYTES,
  normalizeMusicArtist,
  normalizeMusicMetadata,
  normalizeMusicMoodUpdate,
  normalizeMusicTitle,
  normalizeMusicTrack,
  resolvePublishedTrackMetadata,
} from '../server/music-limits.mjs';

test('auth API imports every music limit referenced by its routes', () => {
  const source = readFileSync(new URL('../server/auth-server.js', import.meta.url), 'utf8');
  const importBlock = source.match(/import\s*\{([^}]+)\}\s*from '\.\/music-limits\.mjs';/s)?.[1];
  assert.ok(importBlock, 'music-limits import must exist');

  const importedLimits = new Set(importBlock.match(/\bMAX_[A-Z_]+\b/g) || []);
  const referencedLimits = new Set(source.match(/\bMAX_[A-Z_]+\b/g) || []);
  assert.deepEqual([...referencedLimits].filter(name => !importedLimits.has(name)), []);
});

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
    moods: ['chill', 'focus'],
  }, 'user-1');

  assert.equal(track.title, 'Test Track');
  assert.equal(track.artist, 'Artist');
  assert.equal(track.sizeBytes, MAX_MUSIC_FILE_BYTES);
  assert.equal(track.mood, 'chill');
  assert.deepEqual(track.moods, ['chill', 'focus']);
});

test('normalizes upload titles and multi-artist credits without using uploader names', () => {
  assert.equal(
    normalizeMusicTitle('Andy_Morris_-_Song_(Piano_Cover).mp3'),
    'Andy Morris - Song',
  );
  assert.equal(normalizeMusicTitle('Song_(Official_MV).mp3'), 'Song');
  assert.equal(normalizeMusicTitle('y2mate-Song_(Karaoke_Version).mp3'), 'Song');
  assert.equal(normalizeMusicArtist('Vũ., và, Low_G'), 'Vũ., Low G');
  const uploadWithoutArtist = normalizeMusicTrack({
    title: 'Unknown Artist Song',
    objectPath: 'community-music/user-1/track.mp3',
    mimeType: 'audio/mpeg',
    sizeBytes: 100,
    moods: ['chill'],
  }, 'user-1');
  assert.equal(uploadWithoutArtist.artist, 'Không rõ nghệ sĩ');
  assert.deepEqual(resolvePublishedTrackMetadata({
    title: 'Andy_Morris_-_Song_(Piano_Cover).mp3',
    artist: 'Administrator',
    uploaderName: 'Administrator',
  }), {
    title: 'Song',
    artist: 'Andy Morris',
  });
  assert.deepEqual(resolvePublishedTrackMetadata({
    title: 'Song.mp3',
    artist: 'Account Name',
    uploaderName: 'Account Name',
  }), {
    title: 'Song',
    artist: 'Không rõ nghệ sĩ',
  });
  assert.deepEqual(resolvePublishedTrackMetadata({
    title: 'Song',
    artist: 'Không rõ nghệ sĩ',
    artist_name: 'Actual Artist',
    artists: ['Other Artist'],
  }), {
    title: 'Song',
    artist: 'Actual Artist',
  });
  assert.deepEqual(resolvePublishedTrackMetadata({
    title: 'Song',
    artist: '',
    artists: ['Artist One', 'Artist Two'],
  }), {
    title: 'Song',
    artist: 'Artist One, Artist Two',
  });
  assert.deepEqual(normalizeMusicMetadata({
    title: '  My_Song_(Karaoke) ',
    artist: 'Artist A & Artist B',
  }), {
    title: 'My Song',
    artist: 'Artist A, Artist B',
  });
  assert.throws(() => normalizeMusicMetadata({ title: 'Song', artist: '' }), /không hợp lệ/);
});

test('normalizes legacy single mood and rejects unsupported mood ids', () => {
  const input = {
    title: 'Track',
    artist: 'Artist',
    objectPath: 'community-music/user-1/track.mp3',
    mimeType: 'audio/mpeg',
    sizeBytes: 100,
    mood: ' SAD ',
  };
  assert.deepEqual(normalizeMusicTrack(input, 'user-1').moods, ['sad']);
  assert.throws(() => normalizeMusicTrack({ ...input, mood: 'calm' }, 'user-1'), /Mood/);
});

test('allows an empty mood update but still validates mood ids and input shape', () => {
  assert.deepEqual(normalizeMusicMoodUpdate([]), []);
  assert.deepEqual(normalizeMusicMoodUpdate([' CHILL ']), ['chill']);
  assert.deepEqual(normalizeMusicMoodUpdate(['relaxing', 'bad']), ['chill', 'sad']);
  assert.throws(() => normalizeMusicMoodUpdate('chill'), /Danh sách mood/);
  assert.throws(() => normalizeMusicMoodUpdate(['calm']), /Mood/);
});

test('requires at least one mood for public uploads', () => {
  const input = {
    title: 'Track',
    artist: 'Artist',
    objectPath: 'community-music/user-1/track.mp3',
    mimeType: 'audio/mpeg',
    sizeBytes: 100,
  };
  assert.throws(() => normalizeMusicTrack(input, 'user-1'), /ít nhất một Mood/);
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
