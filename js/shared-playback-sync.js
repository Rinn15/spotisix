(function exposeSharedPlaybackSync(global) {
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
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = getSharedPlaybackCorrection;
  }
})(globalThis);
