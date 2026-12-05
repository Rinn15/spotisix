import test from 'node:test';
import assert from 'node:assert/strict';
import {
  applyMoodOverride,
  resolveMoodTrackReference,
  updateTrackMoodOverride,
} from '../server/music-moods.mjs';

const publishedId = 'c89f1b03-d205-4798-a385-a1b35e1cbcd1';
const catalogTrackId = 'quan-son-tuu';

test('resolves published and catalog track mood references', () => {
  const catalogIds = new Set([catalogTrackId]);

  assert.deepEqual(resolveMoodTrackReference(publishedId, catalogIds), {
    type: 'published',
    id: publishedId,
    key: `published:${publishedId}`,
  });
  assert.deepEqual(resolveMoodTrackReference(`catalog:${catalogTrackId}`, catalogIds), {
    type: 'catalog',
    id: catalogTrackId,
    key: `catalog:${catalogTrackId}`,
  });
  assert.equal(resolveMoodTrackReference('catalog:missing', catalogIds), null);
});

test('an empty mood override removes only mood links and preserves track data', () => {
  const track = { id: 'song-1', title: 'Track', mood: 'chill', moods: ['chill'] };
  const updated = applyMoodOverride(track, { moods: [] });

  assert.deepEqual(updated, { id: 'song-1', title: 'Track', mood: null, moods: [] });
  assert.deepEqual(track.moods, ['chill']);
});

test('authenticated non-owners can update a published track mood association', async () => {
  const sourceTrack = { _id: publishedId, uploader_id: 'owner-1', status: 'published' };
  const writes = [];
  const updated = await updateTrackMoodOverride({
    publishedTracks: {
      findOne: async filter => {
        assert.deepEqual(filter, { _id: publishedId, status: 'published' });
        return sourceTrack;
      },
    },
    trackMoodOverrides: {
      updateOne: async (...args) => writes.push(args),
    },
    reference: { type: 'published', id: publishedId, key: `published:${publishedId}` },
    moods: ['focus'],
    updatedBy: 'other-user',
  });

  assert.deepEqual(updated, { id: `published:${publishedId}`, mood: 'focus', moods: ['focus'] });
  assert.equal(writes.length, 1);
  assert.equal(writes[0][0]._id, `published:${publishedId}`);
  assert.deepEqual(writes[0][1].$set.moods, ['focus']);
  assert.equal(sourceTrack.status, 'published');
});

test('catalog mood overrides persist without a source track document', async () => {
  const writes = [];
  const updated = await updateTrackMoodOverride({
    publishedTracks: { findOne: async () => assert.fail('Catalog tracks are not published track documents.') },
    trackMoodOverrides: { updateOne: async (...args) => writes.push(args) },
    reference: { type: 'catalog', id: catalogTrackId, key: `catalog:${catalogTrackId}` },
    moods: [],
    updatedBy: 'user-1',
  });

  assert.deepEqual(updated, { id: `catalog:${catalogTrackId}`, mood: null, moods: [] });
  assert.deepEqual(writes[0][1].$set.moods, []);
});
