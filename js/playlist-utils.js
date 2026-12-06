function countAvailablePlaylistTracks(trackIndexes, songs) {
  if (!Array.isArray(trackIndexes) || !Array.isArray(songs)) return 0;
  return trackIndexes.filter(index =>
    Number.isInteger(index) && index >= 0 && index < songs.length && Boolean(songs[index]),
  ).length;
}

if (typeof window !== 'undefined') {
  window.countAvailablePlaylistTracks = countAvailablePlaylistTracks;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { countAvailablePlaylistTracks };
}
