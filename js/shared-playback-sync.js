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

  function getSharedPlaybackCorrection(driftSeconds, isPlaying) {
    const drift = Number.isFinite(driftSeconds) ? driftSeconds : 0;
    const absoluteDrift = Math.abs(drift);

    if (!isPlaying || absoluteDrift < 0.35) return { seek: false, playbackRate: 1 };
    if (absoluteDrift > 2) return { seek: true, playbackRate: 1 };

    return {
      seek: false,
      playbackRate: drift > 0 ? 1.04 : 0.96,
    };
  }

  function getSharedPlaybackTargetTime(snapshot, now = Date.now()) {
    if (!snapshot || typeof snapshot !== 'object') return 0;
    const anchorPosition = Number.isFinite(snapshot.anchorPosition)
      ? snapshot.anchorPosition
      : Number.isFinite(snapshot.currentTime)
        ? snapshot.currentTime
        : 0;
    const anchorServerTime = Number.isFinite(snapshot.anchorServerTime)
      ? snapshot.anchorServerTime
      : Number.isFinite(snapshot.serverTimestamp)
        ? snapshot.serverTimestamp
        : Number.isFinite(snapshot.timestamp)
          ? snapshot.timestamp
          : now;
    const clockOffsetMs = Number.isFinite(snapshot.clockOffsetMs) ? snapshot.clockOffsetMs : 0;
    const elapsed = snapshot.isPlaying === true
      ? Math.max(0, (now + clockOffsetMs - anchorServerTime) / 1000)
      : 0;
    return Math.max(0, anchorPosition + elapsed);
  }

  function shouldHardSeekSharedPlayback({
    driftSeconds,
    force = false,
    readyState,
    seeking,
    waiting,
    now,
    lastHardSeekAt,
  }) {
    return Number.isFinite(driftSeconds) && (force || Math.abs(driftSeconds) > 2) &&
      readyState >= 2 && !seeking && !waiting && now - lastHardSeekAt >= 3000;
  }

  global.getSharedPlaybackCorrection = getSharedPlaybackCorrection;
  global.mergeSharedPlaybackSnapshot = mergeSharedPlaybackSnapshot;
  global.getSharedPlaybackTargetTime = getSharedPlaybackTargetTime;
  global.shouldHardSeekSharedPlayback = shouldHardSeekSharedPlayback;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = getSharedPlaybackCorrection;
    module.exports.mergeSharedPlaybackSnapshot = mergeSharedPlaybackSnapshot;
    module.exports.getSharedPlaybackTargetTime = getSharedPlaybackTargetTime;
    module.exports.shouldHardSeekSharedPlayback = shouldHardSeekSharedPlayback;
  }
})(globalThis);
