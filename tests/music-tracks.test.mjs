import assert from 'node:assert/strict';
import test from 'node:test';
import { buildPublishedTrackFilter } from '../server/music-tracks.mjs';

test('filters published tracks by uploader and search query together', () => {
  assert.deepEqual(buildPublishedTrackFilter({
    uploaderId: 'user-123',
    query: 'A+B',
  }), {
    status: 'published',
    uploader_id: 'user-123',
    $or: [
      { title: { $regex: 'A\\+B', $options: 'i' } },
      { artist: { $regex: 'A\\+B', $options: 'i' } },
    ],
  });
});

test('returns every published track when no uploader or search is provided', () => {
  assert.deepEqual(buildPublishedTrackFilter(), { status: 'published' });
});

test('rejects invalid uploader ids before querying tracks', () => {
  assert.throws(
    () => buildPublishedTrackFilter({ uploaderId: 'other/account' }),
    /Tài khoản đăng nhạc không hợp lệ/,
  );
});
