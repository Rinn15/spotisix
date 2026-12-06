function countAvailablePlaylistTracks(trackIndexes, songs) {
  if (!Array.isArray(trackIndexes) || !Array.isArray(songs)) return 0;
  return trackIndexes.filter(index =>
    Number.isInteger(index) && index >= 0 && index < songs.length && Boolean(songs[index]),
  ).length;
}

function addUniquePlaylistTrackIndexes(trackIndexes, selectedIndexes, songs) {
  const addedIndexes = [];
  let skippedCount = 0;
  if (!Array.isArray(trackIndexes) || !Array.isArray(selectedIndexes) || !Array.isArray(songs)) {
    return { addedIndexes, skippedCount };
  }

  selectedIndexes.forEach(value => {
    const index = Number(value);
    if (!Number.isInteger(index) || index < 0 || index >= songs.length || !songs[index]) return;
    if (trackIndexes.includes(index)) {
      skippedCount++;
      return;
    }
    trackIndexes.push(index);
    addedIndexes.push(index);
  });

  return { addedIndexes, skippedCount };
}

if (typeof window !== 'undefined') {
  window.countAvailablePlaylistTracks = countAvailablePlaylistTracks;
  window.addUniquePlaylistTrackIndexes = addUniquePlaylistTrackIndexes;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { countAvailablePlaylistTracks, addUniquePlaylistTrackIndexes };
}
