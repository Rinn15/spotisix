const publishedTrackIdPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function resolveMoodTrackReference(encodedReference, catalogTrackIds) {
  let reference;
  try {
    reference = decodeURIComponent(String(encodedReference || ''));
  } catch {
    return null;
  }

  const publishedId = reference.startsWith('published:')
    ? reference.slice('published:'.length)
    : reference;
  if (publishedTrackIdPattern.test(publishedId)) {
    return { type: 'published', id: publishedId, key: `published:${publishedId}` };
  }

  if (reference.startsWith('catalog:')) {
    const catalogTrackId = reference.slice('catalog:'.length);
    if (catalogTrackIds.has(catalogTrackId)) {
      return { type: 'catalog', id: catalogTrackId, key: reference };
    }
  }

  return null;
}

export function applyMoodOverride(track, override) {
  if (!Array.isArray(override?.moods)) return track;
  const moods = [...override.moods];
  return { ...track, mood: moods[0] || null, moods };
}

export async function updateTrackMoodOverride({
  publishedTracks,
  trackMoodOverrides,
  reference,
  moods,
  updatedBy,
}) {
  if (reference.type === 'published') {
    const track = await publishedTracks.findOne({
      _id: reference.id,
      status: 'published',
    }, { projection: { _id: 1 } });
    if (!track) return null;
  }

  await trackMoodOverrides.updateOne(
    { _id: reference.key },
    {
      $set: {
        moods: [...moods],
        updated_at: new Date(),
        updated_by: updatedBy,
      },
    },
    { upsert: true },
  );

  return {
    id: reference.key,
    mood: moods[0] || null,
    moods: [...moods],
  };
}
