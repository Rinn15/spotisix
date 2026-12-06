export function selectRandomTrack(tracks, random = Math.random) {
  const queue = Array.isArray(tracks)
    ? Array.from(tracks, (track, index) => track && typeof track === 'object' ? index : -1)
      .filter(index => index >= 0)
    : [];
  if (!queue.length) {
    return { currentIndex: null, playbackQueue: [], queuePosition: 0 };
  }

  const randomPosition = Math.floor(random() * queue.length);
  const queuePosition = Math.max(0, Math.min(queue.length - 1, randomPosition));
  return {
    currentIndex: queue[queuePosition],
    playbackQueue: queue,
    queuePosition,
  };
}

export function prepareRandomStartupTrack(tracks, state, audioPlayer, random = Math.random) {
  const selection = selectRandomTrack(tracks, random);
  state.currentSong = selection.currentIndex ?? 0;
  state.playbackQueue = selection.playbackQueue;
  state.queuePosition = selection.queuePosition;
  state.isPlaying = false;
  state.elapsed = 0;
  state.progress = 0;

  const track = tracks?.[state.currentSong] || null;
  if (audioPlayer) {
    audioPlayer.pause();
    audioPlayer.preload = 'metadata';
    if (track?.audioSrc) audioPlayer.src = track.audioSrc;
    else audioPlayer.removeAttribute('src');
    audioPlayer.load();
  }
  return track;
}
