(function exposeSharedPlaybackSync(global) {
  function mergeSharedPlaybackSnapshot(previous, incoming) {
    if (!incoming || typeof incoming !== 'object') return previous;

    const hasNewTrack = Boolean(
      incoming.trackId && incoming.trackId !== previous?.trackId,
    );
    const merged = hasNewTrack
      ? (typeof previous?.isPlaying === 'boolean' ? { isPlaying: previous.isPlaying } : {})
      : { ...(previous || {}) };

    for (const [key, value] of Object.entries(incoming)) {
      if (value === undefined || (key === 'isPlaying' && typeof value !== 'boolean')) continue;
      merged[key] = value;
    }

    return merged;
  }

  function getSharedPlaybackCorrection(driftSeconds, isPlaying, allowSeek = false) {
    const drift = Number.isFinite(driftSeconds) ? driftSeconds : 0;
    const absoluteDrift = Math.abs(drift);

    if (allowSeek) return { seek: absoluteDrift > 0.05, playbackRate: 1 };
    if (absoluteDrift > 1.5) return { seek: true, playbackRate: 1 };
    if (!isPlaying || absoluteDrift < 0.3) return { seek: false, playbackRate: 1 };

    return {
      seek: false,
      playbackRate: 1 + Math.sign(drift) * Math.min(0.03, (absoluteDrift - 0.3) * 0.025),
    };
  }

  global.getSharedPlaybackCorrection = getSharedPlaybackCorrection;
  global.mergeSharedPlaybackSnapshot = mergeSharedPlaybackSnapshot;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = getSharedPlaybackCorrection;
    module.exports.mergeSharedPlaybackSnapshot = mergeSharedPlaybackSnapshot;
  }
})(globalThis);
