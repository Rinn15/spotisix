// ═══════════════════════════════════════════════════════════════
//  SPOTISIX — Spotify-inspired music app logic
// ═══════════════════════════════════════════════════════════════

// ─── Data ────────────────────────────────────────────────────────
// ═══════════════════════════════════════════════════════════════
//  SPOTISIX — Spotify-inspired music app logic (Unified)
// ═══════════════════════════════════════════════════════════════

// ─── Data & Mood Definitions ─────────────────────────────────────
let songs = [
  {
    catalogTrackId: 'quan-son-tuu',
    title: 'Quan Sơn Tửu',
    artist: 'Đẳng Thập Yêu Quân',
    album: 'Nhạc trung',
    duration: 260,
    img: 'quan-son-tu.jpg',
    audioSrc: './music/Quan Sơn Tửu.mp3',
    lrc: './music/Quan Sơn Tửu.lrc',
    mood: 'chill',
    moods: ['chill', 'relaxing', 'focus'],
    tags: ['#Chill', '#Ambient']
  }
];
const moodDefinitions = [
  {
    id: 'chill',
    name: 'Chill & Thư giãn',
    englishName: 'Chill & Relax',
    emoji: '🍃',
    iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1"></path><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"></path><line x1="6" y1="1" x2="6" y2="4"></line><line x1="10" y1="1" x2="10" y2="4"></line><line x1="14" y1="1" x2="14" y2="4"></line></svg>',
    badge: 'BPM 65-80 · Lofi Chill',
    tagline: 'Xoa dịu mệt mỏi với giai điệu êm dịu, nhẹ nhàng',
    description: 'Tuyển tập những bản lofi, acoustic và jazz mộc mạc giúp bạn giải tỏa căng thẳng sau ngày dài học tập và làm việc.',
    gradient: 'linear-gradient(135deg, #0d324d 0%, #177174 50%, #4facfe 100%)',
    accent: '#38ef7d',
    glow: 'rgba(56, 239, 125, 0.35)',
    tags: ['Tất cả', 'Lofi Beats', 'Acoustic', 'Mưa rơi'],
    trackIndices: [1, 0, 6, 4, 11]
  },
  {
    id: 'focus',
    name: 'Tập trung cao độ',
    englishName: 'Deep Focus & Study',
    emoji: '🎧',
    iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"></path><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"></path></svg>',
    badge: 'BPM 60-75 · Deep Work',
    tagline: 'Kích thích sóng não, nâng cao hiệu suất làm việc',
    description: 'Âm thanh không lời, binaural beats và ambient tĩnh tại giúp bạn bước vào trạng thái Deep Work nhanh chóng.',
    gradient: 'linear-gradient(135deg, #09122c 0%, #1e3c72 50%, #2a5298 100%)',
    accent: '#00d2ff',
    glow: 'rgba(0, 210, 255, 0.35)',
    tags: ['Tất cả', 'Ambient', 'Synthwave', 'Binaural'],
    trackIndices: [2, 5, 0, 1, 16]
  },
  {
    id: 'energy',
    name: 'Tràn đầy năng lượng',
    englishName: 'Upbeat & Energy',
    emoji: '⚡',
    iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>',
    badge: 'BPM 120-130 · Bứt phá',
    tagline: 'Giai điệu rộn ràng, tiếp thêm hứng khởi tích cực',
    description: 'Những bản synthwave, electro pop và nhịp trống sôi động thổi bùng ngọn lửa nhiệt huyết ngày mới.',
    gradient: 'linear-gradient(135deg, #780206 0%, #d83a17 50%, #f7b733 100%)',
    accent: '#f5af19',
    glow: 'rgba(245, 175, 25, 0.4)',
    tags: ['Tất cả', 'Electro', 'Synthwave', 'Pop Vui'],
    trackIndices: [3, 8, 10, 17, 2]
  },
  {
    id: 'sad',
    name: 'Tâm trạng & Suy tư',
    englishName: 'Melancholy & Rain',
    emoji: '🌧️',
    iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="16" y1="13" x2="16" y2="21"></line><line x1="8" y1="13" x2="8" y2="21"></line><line x1="12" y1="15" x2="12" y2="23"></line><path d="M20 16.58A5 5 0 0 0 18 7h-1.26A8 8 0 1 0 4 15.25"></path></svg>',
    badge: 'BPM 65-80 · Lắng đọng',
    tagline: 'Đồng điệu với những nốt thăng trầm cảm xúc',
    description: 'Giai điệu piano và jazz sâu lắng, vỗ về những khoảng trống trong lòng giữa những ngày mưa rơi.',
    gradient: 'linear-gradient(135deg, #1f1c2c 0%, #443763 50%, #928dab 100%)',
    accent: '#a78bfa',
    glow: 'rgba(167, 139, 250, 0.35)',
    tags: ['Tất cả', 'Piano', 'Jazz Buồn', 'Nocturne'],
    trackIndices: [7, 13, 1, 4, 11]
  },
  {
    id: 'romantic',
    name: 'Lãng mạn & Ngọt ngào',
    englishName: 'Romance & Love',
    emoji: '💖',
    iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>',
    badge: 'BPM 75-90 · Tình yêu',
    tagline: 'Giai điệu ngọt ngào cho những rung cảm trái tim',
    description: 'Những bản tình ca acoustic du dương và giọng ca ấm áp đồng hành cùng những phút giây tình yêu tuyệt đẹp.',
    gradient: 'linear-gradient(135deg, #650042 0%, #a81c62 50%, #ff758c 100%)',
    accent: '#f472b6',
    glow: 'rgba(244, 114, 182, 0.4)',
    tags: ['Tất cả', 'Acoustic', 'Ballad', 'Duet'],
    trackIndices: [9, 14, 0, 6, 4]
  },
];

let activeMoodId = 'chill';
let activeMoodFilterTag = 'Tất cả';
let activeProfileUserId = null;
let activeMetadataTrackIndex = -1;
let profileLoadSequence = 0;
let ownUploadedTracksRequestId = 0;
const moodShuffleOffsets = new Map();
const moodRecommendationCache = new Map();
window.addEventListener('spotisix:recommendations-updated', () => {
  moodRecommendationCache.clear();
  if (typeof renderPlayerMoodRecs === 'function') renderPlayerMoodRecs(activeMoodId);
});

const playlistStorageKey = 'spotisix.playlists';
const likedSongsStorageKey = 'spotisix.likedSongs';
const deviceAudioDatabaseName = 'spotisix.device-audio';
const deviceAudioStoreName = 'tracks';
const pinnedPlaylistsStorageKey = 'spotisix.pinnedPlaylists';
const removedDefaultPlaylistsStorageKey = 'spotisix.removedDefaultPlaylists';

let pinnedPlaylistIds = new Set();
let removedDefaultPlaylistIds = new Set();
let currentContextMenuTarget = null;
const FAVORITE_PLAYLIST_ID = 'favorite';
const FAVORITE_COVER = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300"><defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23450af5"/><stop offset="100%" stop-color="%238e8ee5"/></linearGradient></defs><rect width="300" height="300" rx="8" fill="url(%23g)"/><path d="M150 220l-14.5-13.2C84 160.8 48 128.2 48 88.5 48 56.4 73.4 31 105.5 31c18.1 0 35.5 8.4 44.5 21.7C159 39.4 176.4 31 194.5 31 226.6 31 252 56.4 252 88.5c0 39.7-36 72.3-87.5 118.3L150 220z" fill="%23ffffff"/></svg>';

function getFavoritePlaylist() {
  const validTracks = [...state.likedSongs]
    .map(Number)
    .filter(idx => Number.isInteger(idx) && idx >= 0 && idx < songs.length);
  return {
    id: FAVORITE_PLAYLIST_ID,
    name: 'Bài hát yêu thích',
    tracks: validTracks,
    cover: FAVORITE_COVER,
    custom: false,
    isFavorite: true,
  };
}

const defaultPlaylists = [
  { id: 'vi', name: 'Thư viện SpotiSix', tracks: [0], cover: 'quan-son-tu.jpg', custom: false },
  { id: 'chill', name: 'Chill Mix', tracks: [0], cover: 'album_lofi.jpg', custom: false },
  { id: 'synth', name: 'Synthwave Drive', tracks: [0], cover: 'album_aurora.jpg', custom: false },
  { id: 'jazz', name: 'Jazz Sessions', tracks: [0], cover: 'album_jazz.jpg', custom: false },
];
let userPlaylists = [];
let activePlaylistId = 'vi';
let playlistSortMode = 'custom';
let activeTrackOrder = null;

// ─── State ───────────────────────────────────────────────────────
let state = {
  currentSong: 0,
  isPlaying: false,
  isShuffle: false,
  repeatMode: 0,
  isMuted: false,
  volume: 0.7,
  previousVolume: 0.7,
  progress: 0,       // 0–1
  elapsed: 0,        // seconds
  likedSongs: new Set(),
  playbackQueue: [0],
  queuePosition: 0,
  isExpanded: false,
};

let timerInterval = null;
let supabaseClient = null;
let authMode = 'signin';
let mongoAuthConfig = null;
const mongoSessionStorageKey = 'spotisix.mongoSession';
const demoAuthEmail = 'demo@spotisix.app';
const demoAuthPassword = 'spotisix123';
const demoSessionStorageKey = 'spotisix.demoSession';
const recentSongsKey = 'spotisix.recentSongs';
const privacyModeKey = 'spotisix.privateSession';
const settingsKey = 'spotisix.settings';
const followedArtistsStorageKey = 'spotisix.followedArtists';
const defaultFollowedArtists = ['Đẳng Thập Yêu Quân'];
let followedArtists = new Set(defaultFollowedArtists);
let spotifyAccessToken = null;
let spotifyTracks = [];
let audioPlayer = null;
let sharedListeningRole = null;
let sharedRemoteAudio = false;
let sharedDirectAudio = false;
let sharedAudioNeedsGesture = false;
let sharedPlaybackDesired = false;
let sharedAudioWatchdog = null;
let sharedAudioStallTimer = null;
let sharedDriftTimer = null;
let sharedAudioBuffering = false;
let sharedLastHardSeekAt = -Infinity;
let sharedForceSeekPending = false;
let sharedRateCorrectionDirection = 0;
let sharedRateCorrectionUntil = 0;
let sharedRateCorrectionCooldownUntil = 0;
let sharedTrackMetadata = null;
let previousSharedTrackId = null;
let sharedFallbackStream = null;
let latestSharedPlaybackSnapshot = null;
let sharedPlayPromise = null;
let sharedPlayRequestId = 0;
let spotifySearchTimeout = null;
let spotifySearchRequestId = 0;
const publishedTrackIndexes = new Map();
let recentSongIds = [];
let privateSession = localStorage.getItem(privacyModeKey) === 'true';
let librarySearchQuery = '';
let seekingPointerId = null;
let volumePointerId = null;
const countPlaylistTracks = window.countAvailablePlaylistTracks;
let hasUserInteractedWithPlayer = false;
let suppressSharedPlaybackUntilUserAction = true;

window.allowSharedPlaybackFromUserAction = function allowSharedPlaybackFromUserAction() {
  hasUserInteractedWithPlayer = true;
  suppressSharedPlaybackUntilUserAction = false;
};

// ─── Music library manifest ───────────────────────────────────────
// Add tracks with a unique catalogTrackId in music/tracks.json; app.js does not need editing.
async function loadMusicManifest() {
  try {
    const response = await fetch('./music/tracks.json', { cache: 'no-store' });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const manifest = await response.json();
    if (!Array.isArray(manifest) || manifest.length === 0) {
      throw new Error('tracks.json must contain a non-empty array of tracks');
    }

    const validTracks = manifest.filter(track =>
      track && typeof track.title === 'string' && track.title.trim() &&
      typeof track.artist === 'string' && typeof track.audioSrc === 'string' && track.audioSrc.trim() &&
      typeof track.catalogTrackId === 'string' && /^[a-z0-9][a-z0-9-]{0,63}$/i.test(track.catalogTrackId)
    ).map(track => ({
      catalogTrackId: track.catalogTrackId.trim(),
      title: track.title.trim(),
      artist: track.artist.trim() || 'Không rõ nghệ sĩ',
      album: typeof track.album === 'string' && track.album.trim() ? track.album.trim() : 'Bài hát của tôi',
      duration: Number.isFinite(Number(track.duration)) && Number(track.duration) > 0 ? Number(track.duration) : 0,
      img: typeof track.img === 'string' && track.img.trim() ? track.img.trim() : 'album_lumina.jpg',
      audioSrc: track.audioSrc.trim(),
      mood: typeof track.mood === 'string' ? track.mood : null,
      moods: Array.isArray(track.moods) ? track.moods : [],
      activity: typeof track.activity === 'string' ? track.activity : null,
      genre: typeof track.genre === 'string' ? track.genre : null,
      tags: Array.isArray(track.tags) ? track.tags : [],
      lrc: typeof track.lrc === 'string' && track.lrc.trim() ? track.lrc.trim() : '',
      lyrics: typeof track.lyrics === 'string' && track.lyrics.trim() ? track.lyrics.trim() : '',
    }));

    if (validTracks.length === 0) throw new Error('No valid tracks found in tracks.json');
    songs = validTracks;
    state.playbackQueue = songs.map((_, index) => index);
    // Keep default playlists valid when the manifest contains fewer than five tracks.
    defaultPlaylists.forEach(playlist => {
      playlist.tracks = playlist.tracks.filter(index => index < songs.length);
    });
    console.info(`SpotiSix loaded ${songs.length} track(s) from music/tracks.json`);
  } catch (error) {
    console.warn('Could not load music/tracks.json; using the built-in fallback list.', error);
  }
}

// ─── Init ─────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', async () => {
  const { prepareRandomStartupTrack } = await import('./js/player-startup.mjs');
  await loadMusicManifest();
  window.getSpotiSixSongs = () => songs;
  window.getSpotiSixCurrentIndex = () => state.currentSong;
  window.getSpotiSixCurrentElapsed = () => audioPlayer?.currentTime || state.elapsed || 0;
  if (window.SpotisixRecommendations) window.SpotisixRecommendations.init();
  const initializeRandomStartupTrack = (render = false) => {
    if (hasUserInteractedWithPlayer) return false;
    const song = prepareRandomStartupTrack(songs, state, audioPlayer);
    clearInterval(timerInterval);

    if (!song) {
      return false;
    }
    if (render) {
      updatePlayerUI();
      window.dispatchEvent(new CustomEvent('spotisix:track-change', { detail: { ...song } }));
      updateTrackHighlight();
      buildUpNext();
      syncPlayIcons();
    }
    return true;
  };
  initializeRandomStartupTrack();
  setGreeting();
  initializePlaylistFeatures();
  audioPlayer = document.getElementById('audio-player');
  if (audioPlayer) {
    audioPlayer.preload = 'metadata';
    if (songs[state.currentSong]?.audioSrc) {
      audioPlayer.src = songs[state.currentSong].audioSrc;
      audioPlayer.load();
    }
  }
  audioPlayer.addEventListener('timeupdate', updateNativeAudioProgress);
  audioPlayer.addEventListener('loadedmetadata', updateNativeAudioDuration);
  audioPlayer.addEventListener('ended', handleNativeAudioEnded);
  const logSharedAudioDiagnostic = (eventName, extra = {}) => {
    if (!sharedListeningRole) return;
    console.debug('[shared-audio]', eventName, {
      role: sharedListeningRole,
      trackId: sharedTrackMetadata?.trackId || songs[state.currentSong]?.id || null,
      desiredPlaying: sharedPlaybackDesired,
      paused: audioPlayer.paused,
      readyState: audioPlayer.readyState,
      networkState: audioPlayer.networkState,
      currentTime: Number.isFinite(audioPlayer.currentTime)
        ? Number(audioPlayer.currentTime.toFixed(2))
        : null,
      ...extra,
    });
  };
  ['play', 'pause', 'waiting', 'stalled', 'error'].forEach(eventName => {
    audioPlayer.addEventListener(eventName, () => {
      logSharedAudioDiagnostic(eventName, eventName === 'error'
        ? { errorCode: audioPlayer.error?.code || null }
        : {});
    });
  });
  ['play', 'pause'].forEach(eventName => {
    audioPlayer.addEventListener(eventName, () => {
      if (sharedListeningRole === 'host') {
        window.dispatchEvent(new CustomEvent('spotisix:playback-change', {
          detail: getSharedPlaybackSnapshot(),
        }));
      }
    });
  });
  window.getSharedPlaybackSnapshot = function getSharedPlaybackSnapshot() {
    const song = songs[state.currentSong];
    const timestamp = Date.now();
    return {
      trackId: song.id || `${song.title}::${song.artist}`,
      title: song.title,
      artist: song.artist,
      album: song.album,
      img: song.img,
      duration: song.duration,
      audioSrc: song.audioSrc || '',
      lrc: song.lrc || '',
      lyrics: song.lyrics || '',
      currentTime: audioPlayer?.currentTime || 0,
      isPlaying: state.isPlaying,
      timestamp,
      serverTimestamp: timestamp,
    };
  };
  window.applySharedPlaybackControl = function applySharedPlaybackControl(control) {
    if (sharedListeningRole !== 'host' || !control) return;
    if (control.action === 'play-track') {
      const requestedId = String(control.trackId || '');
      const index = songs.findIndex(song =>
        String(song.id || `${song.title}::${song.artist}`) === requestedId);
      if (index < 0) {
        showAppToast('Bài hát bạn chọn không có trong thư viện của Host.');
        return;
      }
      playSong(index);
      return;
    }
    if (control.action === 'seek' && Number.isFinite(control.seconds)) {
      const song = songs[state.currentSong];
      const duration = Number.isFinite(audioPlayer?.duration) && audioPlayer.duration > 0
        ? audioPlayer.duration
        : song.duration;
      state.elapsed = Math.max(0, Math.min(control.seconds, duration));
      state.progress = duration ? state.elapsed / duration : 0;
      if (song.audioSrc && audioPlayer && Number.isFinite(audioPlayer.duration)) {
        audioPlayer.currentTime = state.elapsed;
      }
      updateProgress();
      window.dispatchEvent(new CustomEvent('spotisix:playback-change', {
        detail: { ...window.getSharedPlaybackSnapshot(), playbackAction: 'seek' },
      }));
      return;
    }
    if (control.action === 'toggle-play') togglePlay();
    else if (control.action === 'next') nextSong();
    else if (control.action === 'previous') prevSong();
  };
  window.getSharedAudioTrack = function getSharedAudioTrack() {
    const song = songs[state.currentSong];
    const track = sharedTrackMetadata || song;
    if (!track) return null;
    return {
      ...track,
      id: track.trackId || track.id || `${track.title}::${track.artist}`,
      currentTime: sharedRemoteAudio ? state.elapsed : (audioPlayer?.currentTime || 0),
      isPlaying: state.isPlaying,
      audioElement: audioPlayer,
      audioSrc: sharedTrackMetadata?.audioSrc || (sharedTrackMetadata ? '' : song.audioSrc),
    };
  };
  window.restoreSharedListeningPlayback = async function restoreSharedListeningPlayback(snapshot) {
    if (!snapshot?.trackId) return false;
    const index = songs.findIndex(song =>
      String(song.id || `${song.title}::${song.artist}`) === String(snapshot.trackId));
    if (index < 0) return false;

    state.currentSong = index;
    state.playbackQueue = [index, ...songs.map((_, songIndex) => songIndex).filter(songIndex => songIndex !== index)];
    state.queuePosition = 0;
    state.elapsed = Math.max(0, Number(snapshot.currentTime) || 0);
    state.progress = snapshot.duration ? state.elapsed / snapshot.duration : 0;
    state.isPlaying = false;

    const song = songs[index];
    if (audioPlayer && song.audioSrc) {
      if (!audioPlayer.paused) audioPlayer.pause();
      audioPlayer.src = song.audioSrc;
      audioPlayer.load();
      if (audioPlayer.readyState < HTMLMediaElement.HAVE_METADATA) {
        await new Promise((resolve, reject) => {
          const timeout = window.setTimeout(() => {
            cleanup();
            reject(new Error('Hết thời gian chờ tải bài hát đã phát trước đó.'));
          }, 10000);
          const cleanup = () => {
            window.clearTimeout(timeout);
            audioPlayer.removeEventListener('loadedmetadata', onLoaded);
            audioPlayer.removeEventListener('error', onError);
          };
          const onLoaded = () => {
            cleanup();
            resolve();
          };
          const onError = () => {
            cleanup();
            reject(new Error('Không tải được bài hát đã phát trước đó.'));
          };
          audioPlayer.addEventListener('loadedmetadata', onLoaded, { once: true });
          audioPlayer.addEventListener('error', onError, { once: true });
        });
      }
      if (Number.isFinite(audioPlayer.duration)) {
        state.elapsed = Math.min(state.elapsed, audioPlayer.duration);
        audioPlayer.currentTime = state.elapsed;
      }
    }

    state.progress = song.duration ? state.elapsed / song.duration : 0;
    updatePlayerUI();
    window.dispatchEvent(new CustomEvent('spotisix:track-change', { detail: { ...song } }));
    buildUpNext();
    return true;
  };
  window.setSharedListeningRole = function setSharedListeningRole(role) {
    sharedListeningRole = role;
    window.clearInterval(sharedDriftTimer);
    sharedDriftTimer = null;
    if (role === 'guest') {
      sharedDriftTimer = window.setInterval(runSharedPlaybackDriftSync, 500);
      runSharedPlaybackDriftSync();
    }
  };
  window.updateSharedPlaybackClockOffset = function updateSharedPlaybackClockOffset(offsetMs) {
    if (!Number.isFinite(offsetMs) || !latestSharedPlaybackSnapshot) return;
    latestSharedPlaybackSnapshot = { ...latestSharedPlaybackSnapshot, clockOffsetMs: offsetMs };
    if (sharedListeningRole === 'guest') runSharedPlaybackDriftSync();
  };
  function requestSharedAudioPlayback() {
    if (!sharedRemoteAudio || !sharedPlaybackDesired || sharedAudioNeedsGesture || !audioPlayer) return;
    if (!audioPlayer.paused) return;
    if (audioPlayer.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) return;
    if (sharedDirectAudio && sharedAudioWatchdog === null) {
      const trackId = sharedTrackMetadata?.trackId;
      const startingTime = audioPlayer.currentTime;
      sharedAudioWatchdog = window.setTimeout(() => {
        sharedAudioWatchdog = null;
        if (!sharedDirectAudio || !sharedPlaybackDesired || sharedTrackMetadata?.trackId !== trackId ||
            audioPlayer.currentTime > startingTime + 0.25) return;
        const fallbackIsLive = sharedFallbackStream?.getAudioTracks()
          .some(track => track.readyState === 'live');
        if (fallbackIsLive) {
          sharedDirectAudio = false;
          void window.attachSharedAudioStream(sharedFallbackStream);
          return;
        }
        sharedAudioNeedsGesture = true;
        window.dispatchEvent(new CustomEvent('spotisix:shared-audio-blocked', {
          detail: { message: 'Thiết bị chưa tải được tệp nhạc công khai sau 12 giây. Hãy kiểm tra mạng, thử nút bật âm thanh hoặc yêu cầu Host phát lại bài.' },
        }));
      }, 12000);
    }
    void playSharedAudio();
  }
  function publishSharedSyncDiagnostic(stateName, driftSeconds = null) {
    window.dispatchEvent(new CustomEvent('spotisix:shared-sync-diagnostics', {
      detail: {
        role: sharedListeningRole,
        state: stateName,
        driftSeconds: Number.isFinite(driftSeconds) ? driftSeconds : null,
      },
    }));
  }
  function resetSharedRateCorrection(now = Date.now(), startCooldown = false) {
    if (audioPlayer && audioPlayer.playbackRate !== 1) audioPlayer.playbackRate = 1;
    sharedRateCorrectionDirection = 0;
    sharedRateCorrectionUntil = 0;
    sharedRateCorrectionCooldownUntil = startCooldown ? now + 1000 : 0;
  }
  function runSharedPlaybackDriftSync() {
    if (sharedListeningRole !== 'guest' || !sharedRemoteAudio || !audioPlayer) return;
    if (!sharedPlaybackDesired) {
      resetSharedRateCorrection();
      const targetTime = window.getSharedPlaybackTargetTime(latestSharedPlaybackSnapshot, Date.now());
      const drift = targetTime - audioPlayer.currentTime;
      if (sharedForceSeekPending && window.shouldHardSeekSharedPlayback({
        driftSeconds: drift,
        force: true,
        readyState: audioPlayer.readyState,
        seeking: audioPlayer.seeking,
        waiting: sharedAudioBuffering,
        now: Date.now(),
        lastHardSeekAt: sharedLastHardSeekAt,
      })) {
        audioPlayer.currentTime = targetTime;
        sharedLastHardSeekAt = Date.now();
        sharedForceSeekPending = false;
        publishSharedSyncDiagnostic('seeking', drift);
        return;
      }
      publishSharedSyncDiagnostic('paused');
      return;
    }
    if (sharedAudioNeedsGesture) {
      publishSharedSyncDiagnostic('gesture');
      return;
    }
    if (!sharedDirectAudio) {
      if (audioPlayer.paused) requestSharedAudioPlayback();
      publishSharedSyncDiagnostic('stream');
      return;
    }
    if (sharedAudioBuffering || audioPlayer.readyState < HTMLMediaElement.HAVE_CURRENT_DATA ||
        audioPlayer.seeking) {
      resetSharedRateCorrection();
      publishSharedSyncDiagnostic('buffering');
      return;
    }

    const now = Date.now();
    const rawTargetTime = window.getSharedPlaybackTargetTime(latestSharedPlaybackSnapshot, now);
    const targetTime = Number.isFinite(audioPlayer.duration) && audioPlayer.duration > 0
      ? Math.min(rawTargetTime, audioPlayer.duration)
      : rawTargetTime;
    const drift = targetTime - audioPlayer.currentTime;
    const correction = window.getSharedPlaybackCorrection(drift, true);
    state.elapsed = audioPlayer.currentTime;
    state.progress = Number.isFinite(audioPlayer.duration) && audioPlayer.duration > 0
      ? state.elapsed / audioPlayer.duration
      : state.progress;
    updateProgress();

    if (correction.seek || sharedForceSeekPending) {
      if (window.shouldHardSeekSharedPlayback({
        driftSeconds: drift,
        force: sharedForceSeekPending,
        readyState: audioPlayer.readyState,
        seeking: audioPlayer.seeking,
        waiting: sharedAudioBuffering,
        now,
        lastHardSeekAt: sharedLastHardSeekAt,
      })) {
        audioPlayer.currentTime = targetTime;
        sharedLastHardSeekAt = now;
        sharedForceSeekPending = false;
        resetSharedRateCorrection(now, true);
        publishSharedSyncDiagnostic('seeking', drift);
      } else {
        resetSharedRateCorrection();
        publishSharedSyncDiagnostic('catching-up', drift);
      }
    } else if (correction.playbackRate !== 1) {
      const direction = Math.sign(drift);
      if (sharedRateCorrectionDirection === 0 && now < sharedRateCorrectionCooldownUntil) {
        audioPlayer.playbackRate = 1;
        publishSharedSyncDiagnostic('catching-up', drift);
      } else {
        if (direction !== sharedRateCorrectionDirection) {
          sharedRateCorrectionDirection = direction;
          sharedRateCorrectionUntil = now + 3500;
        }
        if (now < sharedRateCorrectionUntil) {
          audioPlayer.playbackRate = correction.playbackRate;
          publishSharedSyncDiagnostic('catching-up', drift);
        } else {
          resetSharedRateCorrection(now, true);
          publishSharedSyncDiagnostic('catching-up', drift);
        }
      }
    } else {
      resetSharedRateCorrection(now);
      publishSharedSyncDiagnostic('synced', drift);
    }

    if (audioPlayer.paused) requestSharedAudioPlayback();
  }
  function playSharedAudio({ requireReady = true, throwOnError = false } = {}) {
    if (!audioPlayer) return Promise.resolve(false);
    if (!sharedPlaybackDesired) return Promise.resolve(false);
    if (!audioPlayer.paused) return Promise.resolve(true);
    if (sharedPlayPromise) {
      return throwOnError
        ? sharedPlayPromise.then(played => played || playSharedAudio({ requireReady, throwOnError }))
        : sharedPlayPromise;
    }
    if (requireReady && audioPlayer.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) {
      return Promise.resolve(false);
    }

    const requestId = ++sharedPlayRequestId;
    const requestedSource = audioPlayer.src;
    const requestedStream = audioPlayer.srcObject;
    let mediaPlayPromise;
    try {
      mediaPlayPromise = audioPlayer.play();
    } catch (error) {
      if (throwOnError) return Promise.reject(error);
      if (error.name !== 'AbortError' && sharedPlaybackDesired) {
        sharedAudioNeedsGesture = true;
        window.dispatchEvent(new CustomEvent('spotisix:shared-audio-blocked', {
          detail: { name: error.name, message: error.message },
        }));
      }
      return Promise.resolve(false);
    }

    const playPromise = Promise.resolve(mediaPlayPromise).then(() => {
      if (requestId !== sharedPlayRequestId || !sharedPlaybackDesired ||
          audioPlayer.src !== requestedSource || audioPlayer.srcObject !== requestedStream) return false;
      sharedAudioNeedsGesture = false;
      window.dispatchEvent(new CustomEvent('spotisix:shared-audio-ready'));
      return true;
    }).catch(error => {
      if (requestId === sharedPlayRequestId && error.name !== 'AbortError' && sharedPlaybackDesired) {
        sharedAudioNeedsGesture = true;
        window.dispatchEvent(new CustomEvent('spotisix:shared-audio-blocked', {
          detail: { name: error.name, message: error.message },
        }));
      }
      if (throwOnError) throw error;
      return false;
    }).finally(() => {
      if (requestId === sharedPlayRequestId) sharedPlayPromise = null;
    });
    sharedPlayPromise = playPromise;
    return playPromise;
  }
  window.applySharedPlaybackSnapshot = function applySharedPlaybackSnapshot(snapshot) {
    if (suppressSharedPlaybackUntilUserAction) return;
    const incomingSnapshot = snapshot;
    const incomingPlaybackAction = incomingSnapshot?.playbackAction;
    snapshot = window.mergeSharedPlaybackSnapshot(latestSharedPlaybackSnapshot, incomingSnapshot);
    if (!snapshot?.trackId) return;
    if (incomingPlaybackAction === undefined) delete snapshot.playbackAction;
    const hasPlaybackStateUpdate = typeof incomingSnapshot?.isPlaying === 'boolean';
    const previousDesiredPlaying = sharedPlaybackDesired;
    sharedTrackMetadata = {
      trackId: snapshot.trackId || null,
      title: snapshot.title,
      artist: snapshot.artist,
      uploaderName: snapshot.uploaderName || null,
      album: snapshot.album,
      lyricsLookup: snapshot.lyricsLookup || null,
      img: snapshot.img || 'album_lumina.jpg',
      duration: snapshot.duration,
      audioSrc: snapshot.audioSrc || '',
      lrc: snapshot.lrc || '',
      lyrics: snapshot.lyrics || '',
    };
    const isNewSharedTrack = previousSharedTrackId !== sharedTrackMetadata.trackId;
    previousSharedTrackId = sharedTrackMetadata.trackId;
    if (isNewSharedTrack) {
      sharedAudioNeedsGesture = false;
      sharedLastHardSeekAt = -Infinity;
      sharedForceSeekPending = true;
      resetSharedRateCorrection();
      window.clearTimeout(sharedAudioWatchdog);
      sharedAudioWatchdog = null;
      window.clearTimeout(sharedAudioStallTimer);
      sharedAudioStallTimer = null;
    }
    const directSource = sharedTrackMetadata.audioSrc;
    const canPlayDirectly = directSource && !/^(blob:|data:)/i.test(directSource);
    if (typeof snapshot.isPlaying === 'boolean') {
      sharedPlaybackDesired = snapshot.isPlaying;
    }
    if (incomingPlaybackAction === 'seek') sharedForceSeekPending = true;
    latestSharedPlaybackSnapshot = snapshot;
    if (isNewSharedTrack || (hasPlaybackStateUpdate && previousDesiredPlaying !== sharedPlaybackDesired)) {
      logSharedAudioDiagnostic('room-state', {
        trackChanged: isNewSharedTrack,
        isPlaying: sharedPlaybackDesired,
        stateUpdated: hasPlaybackStateUpdate,
      });
    }
    if (canPlayDirectly) {
      sharedRemoteAudio = true;
      if (isNewSharedTrack) {
        audioPlayer.removeAttribute('crossorigin');
        const sourceUrl = new URL(directSource, window.location.href).href;
        if (audioPlayer.src !== sourceUrl || audioPlayer.srcObject) {
          sharedPlayRequestId += 1;
          sharedPlayPromise = null;
          if (!audioPlayer.paused) audioPlayer.pause();
          audioPlayer.srcObject = null;
          audioPlayer.src = sourceUrl;
          audioPlayer.load();
          sharedAudioBuffering = true;
        } else {
          sharedAudioBuffering = audioPlayer.readyState < HTMLMediaElement.HAVE_CURRENT_DATA;
        }
      }
      sharedDirectAudio = !audioPlayer.srcObject;
    } else {
      sharedDirectAudio = false;
      if (isNewSharedTrack && !audioPlayer.srcObject) {
        sharedPlayRequestId += 1;
        sharedPlayPromise = null;
        if (!audioPlayer.paused) audioPlayer.pause();
        audioPlayer.removeAttribute('src');
        audioPlayer.load();
        sharedAudioBuffering = true;
      }
    }
    if (isNewSharedTrack) {
      window.dispatchEvent(new CustomEvent('spotisix:track-change', {
        detail: { ...sharedTrackMetadata },
      }));
    }
    if (sharedRemoteAudio && sharedPlaybackDesired) {
      if (sharedDirectAudio) runSharedPlaybackDriftSync();
      else requestSharedAudioPlayback();
    } else if (sharedRemoteAudio && hasPlaybackStateUpdate &&
        snapshot.isPlaying === false && !audioPlayer.paused) {
      audioPlayer.pause();
    }
    if (hasPlaybackStateUpdate && snapshot.isPlaying === false) {
      resetSharedRateCorrection();
      window.clearTimeout(sharedAudioWatchdog);
      sharedAudioWatchdog = null;
      window.clearTimeout(sharedAudioStallTimer);
      sharedAudioStallTimer = null;
      sharedAudioNeedsGesture = false;
      window.dispatchEvent(new CustomEvent('spotisix:shared-audio-ready'));
    }
    state.elapsed = window.getSharedPlaybackTargetTime(snapshot);
    state.progress = snapshot.duration ? state.elapsed / snapshot.duration : 0;
    state.isPlaying = sharedPlaybackDesired;
    window.dispatchEvent(new CustomEvent('spotisix:shared-playback-updated', { detail: sharedTrackMetadata }));
    document.getElementById('npb-title').textContent = snapshot.title;
    document.getElementById('npb-artist').textContent = snapshot.artist;
    document.getElementById('expanded-title').textContent = snapshot.title;
    document.getElementById('expanded-artist').textContent = snapshot.artist;
    document.getElementById('expanded-album').textContent = snapshot.album;
    document.getElementById('queue-current-title').textContent = snapshot.title;
    document.getElementById('queue-current-artist').textContent = snapshot.artist;
    document.getElementById('npb-art').src = sharedTrackMetadata.img;
    document.getElementById('expanded-art-img').src = sharedTrackMetadata.img;
    document.querySelector('.queue-art').src = sharedTrackMetadata.img;
    document.getElementById('total-time').textContent = formatTime(snapshot.duration);
    document.getElementById('exp-total-time').textContent = formatTime(snapshot.duration);
    syncPlayIcons();
    updateProgress();
  };
  window.attachSharedAudioStream = async function attachSharedAudioStream(stream) {
    if (sharedDirectAudio) {
      sharedFallbackStream = stream;
      return;
    }
    if (audioPlayer.srcObject === stream) return;
    const shouldAutoplay = sharedPlaybackDesired && !suppressSharedPlaybackUntilUserAction;
    sharedRemoteAudio = true;
    sharedAudioNeedsGesture = false;
    window.clearTimeout(sharedAudioWatchdog);
    sharedAudioWatchdog = null;
    window.clearTimeout(sharedAudioStallTimer);
    sharedAudioStallTimer = null;
    sharedPlayRequestId += 1;
    sharedPlayPromise = null;
    if (!audioPlayer.paused) audioPlayer.pause();
    audioPlayer.srcObject = stream;
    sharedAudioBuffering = false;
    if (!shouldAutoplay) return;
    await playSharedAudio({ requireReady: false });
  };
  window.resumeSharedAudio = async function resumeSharedAudio() {
    if (!sharedRemoteAudio || !audioPlayer) throw new Error('Bạn chưa tham gia phòng nghe chung.');
    try {
      window.allowSharedPlaybackFromUserAction();
      if (!sharedPlaybackDesired) {
        if (!audioPlayer.paused) audioPlayer.pause();
        return;
      }
      runSharedPlaybackDriftSync();
      sharedAudioNeedsGesture = false;
      const didPlay = await playSharedAudio({ requireReady: false, throwOnError: true });
      if (!didPlay && sharedPlaybackDesired && audioPlayer.paused) {
        throw new Error('Chưa thể phát luồng âm thanh. Hãy thử chạm đồng bộ lại.');
      }
    } catch (error) {
      sharedAudioNeedsGesture = true;
      if (error.name !== 'AbortError') {
        window.dispatchEvent(new CustomEvent('spotisix:shared-audio-blocked', {
          detail: { name: error.name, message: error.message },
        }));
      }
      throw error;
    }
  };
  window.clearSharedAudio = function clearSharedAudio() {
    window.clearInterval(sharedDriftTimer);
    sharedDriftTimer = null;
    sharedPlayRequestId += 1;
    sharedPlayPromise = null;
    if (audioPlayer) {
      if (!audioPlayer.paused) audioPlayer.pause();
      audioPlayer.srcObject = null;
      audioPlayer.playbackRate = 1;
    }
    sharedRemoteAudio = false;
    sharedDirectAudio = false;
    sharedAudioNeedsGesture = false;
    sharedAudioBuffering = false;
    sharedPlaybackDesired = false;
    sharedLastHardSeekAt = -Infinity;
    sharedForceSeekPending = false;
    sharedRateCorrectionDirection = 0;
    sharedRateCorrectionUntil = 0;
    sharedRateCorrectionCooldownUntil = 0;
    window.clearTimeout(sharedAudioWatchdog);
    sharedAudioWatchdog = null;
    window.clearTimeout(sharedAudioStallTimer);
    sharedAudioStallTimer = null;
    sharedTrackMetadata = null;
    previousSharedTrackId = null;
    latestSharedPlaybackSnapshot = null;
    sharedFallbackStream = null;
    sharedListeningRole = null;
    state.isPlaying = false;
    audioPlayer?.setAttribute('crossorigin', 'anonymous');
    if (audioPlayer && songs[state.currentSong]?.audioSrc) audioPlayer.src = songs[state.currentSong].audioSrc;
    updatePlayerUI();
  };
  audioPlayer.addEventListener('error', () => {
    const errorCode = audioPlayer.error?.code;
    if (errorCode === 1) return;
    if (sharedDirectAudio && sharedFallbackStream?.getAudioTracks().some(track => track.readyState === 'live')) {
      sharedDirectAudio = false;
      void window.attachSharedAudioStream(sharedFallbackStream);
      return;
    }
    if (sharedRemoteAudio) {
      const errorMessage = errorCode === 2
        ? 'Lỗi mạng khi tải bài hát. Kiểm tra kết nối hoặc quyền truy cập tệp nhạc công khai.'
        : errorCode === 3
          ? 'Thiết bị không giải mã được định dạng âm thanh này.'
          : errorCode === 4
            ? 'Link nhạc không hợp lệ hoặc tệp chưa được đăng công khai.'
            : 'Không thể tải âm thanh của Host.';
      window.dispatchEvent(new CustomEvent('spotisix:shared-audio-blocked', {
        detail: { message: errorMessage, errorCode },
      }));
      sharedAudioNeedsGesture = true;
      window.clearTimeout(sharedAudioWatchdog);
      sharedAudioWatchdog = null;
      showAppToast(errorMessage);
      return;
    }
    if (songs[state.currentSong]?.audioSrc) showAppToast('Không thể phát tệp âm thanh này. Hãy thử định dạng MP3, WAV hoặc M4A.');
  });
  audioPlayer.addEventListener('playing', () => {
    if (!sharedRemoteAudio) return;
    sharedAudioBuffering = false;
    window.clearTimeout(sharedAudioWatchdog);
    sharedAudioWatchdog = null;
    window.clearTimeout(sharedAudioStallTimer);
    sharedAudioStallTimer = null;
    sharedAudioNeedsGesture = false;
    window.dispatchEvent(new CustomEvent('spotisix:shared-audio-ready'));
    runSharedPlaybackDriftSync();
  });
  audioPlayer.addEventListener('canplay', () => {
    if (!sharedRemoteAudio) return;
    sharedAudioBuffering = false;
    runSharedPlaybackDriftSync();
  });
  ['waiting', 'stalled'].forEach(eventName => {
    audioPlayer.addEventListener(eventName, () => {
      if (sharedRemoteAudio) {
        sharedAudioBuffering = true;
        resetSharedRateCorrection();
        publishSharedSyncDiagnostic('buffering');
      }
      if (!sharedDirectAudio || !sharedPlaybackDesired || sharedAudioStallTimer !== null) return;
      const startingTime = audioPlayer.currentTime;
      const trackId = sharedTrackMetadata?.trackId;
      sharedAudioStallTimer = window.setTimeout(() => {
        sharedAudioStallTimer = null;
        if (!sharedDirectAudio || !sharedPlaybackDesired ||
            sharedTrackMetadata?.trackId !== trackId ||
            (audioPlayer.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA &&
              audioPlayer.currentTime > startingTime + 0.25)) return;
        const fallbackIsLive = sharedFallbackStream?.getAudioTracks()
          .some(track => track.readyState === 'live');
        if (fallbackIsLive) {
          sharedDirectAudio = false;
          void window.attachSharedAudioStream(sharedFallbackStream);
          return;
        }
        sharedAudioNeedsGesture = true;
        window.dispatchEvent(new CustomEvent('spotisix:shared-audio-blocked', {
          detail: { message: 'Nguồn âm thanh đang bị gián đoạn. Hãy bấm để đồng bộ lại.' },
        }));
      }, 4000);
    });
  });
  updatePlayerUI();
  window.dispatchEvent(new CustomEvent('spotisix:track-change', {
    detail: { ...songs[state.currentSong] },
  }));
  songs.forEach((song, index) => {
    if (!Number.isFinite(Number(song.duration)) || Number(song.duration) <= 0) {
      resolveMissingTrackDuration(index);
    }
  });
  buildUpNext();
  const authInitialization = initializeAuth();
  initializeSpotify();
  initializeAccountFeatures();
  buildQueuePanel();
  const deviceAudioInitialization = restoreDeviceAudio().catch(error => {
    console.error('Could not restore locally saved audio files.', error);
    showAppToast(`Không thể khôi phục nhạc trên thiết bị: ${error.message}`);
  });
  document.addEventListener('keydown', handlePlayerShortcuts);
  document.addEventListener('click', closeProfileMenuOnOutsideClick);
  document.getElementById('playlist-dialog').addEventListener('click', event => {
    if (event.target === event.currentTarget) closePlaylistDialog();
  });
  renderHomeDynamicSections();
  renderLibraryAlbumsAndArtists();
  renderCommunityMoodOptions();
  initializeMoodFeatures();
  await Promise.all([authInitialization, deviceAudioInitialization]);
  initializeRandomStartupTrack(true);
  if (window.getSpotiSixUserKey?.()) await window.restoreSharedListeningRoom?.();
});

// ═══════════════════════════════════════════════════════════════════
//  MOOD SELECTOR & RECOMMENDED SONGS LOGIC
// ═══════════════════════════════════════════════════════════════════

function initializeMoodFeatures() {
  const savedMood = localStorage.getItem('spotisix.activeMood');
  if (savedMood && moodDefinitions.some(m => m.id === savedMood)) {
    activeMoodId = savedMood;
  } else {
    activeMoodId = 'chill';
  }
  renderHomeMoodSelector();
  renderMoodRecommendations(activeMoodId);
}

function renderCommunityMoodOptions() {
  const container = document.getElementById('community-mood-options');
  if (!container) return;
  renderMoodCheckboxOptions(container, 'community-mood');
}

function renderMoodCheckboxOptions(container, name, selectedMoods = []) {
  const selected = new Set(selectedMoods);
  container.replaceChildren();
  moodDefinitions.forEach(mood => {
    const label = document.createElement('label');
    label.className = 'community-mood-option';

    const input = document.createElement('input');
    input.type = 'checkbox';
    input.name = name;
    input.value = mood.id;
    input.checked = selected.has(mood.id);

    const text = document.createElement('span');
    text.textContent = `${mood.emoji} ${mood.name}`;
    label.append(input, text);
    container.appendChild(label);
  });
}

function isOwnPublishedTrack(song, session = getMongoSession()) {
  return Boolean(song?.publishedTrackId && song.uploaderId && session?.user?.id
    && String(song.uploaderId) === String(session.user.id));
}

function renderUploadedTrackState(container, message, isError = false) {
  const state = document.createElement('p');
  state.className = `uploaded-track-state${isError ? ' is-error' : ''}`;
  state.setAttribute('role', isError ? 'alert' : 'status');
  state.textContent = message;
  container.replaceChildren(state);
}

function renderUploadedTracks(container, tracks, uploaderId) {
  container.replaceChildren();
  if (!tracks.length) {
    renderUploadedTrackState(container, 'Chưa có bài hát nào được đăng.');
    return;
  }

  const fragment = document.createDocumentFragment();
  tracks.forEach(track => {
    const songIndex = addPublishedTrackToPlayer(track);
    const song = songs[songIndex];
    const row = document.createElement('article');
    row.className = 'uploaded-track-row';
    row.setAttribute('role', 'listitem');

    const cover = document.createElement('img');
    cover.className = 'uploaded-track-cover';
    cover.src = song.img || 'album_lofi.jpg';
    cover.alt = '';
    cover.onerror = () => {
      cover.onerror = null;
      cover.src = 'album_lofi.jpg';
    };

    const details = document.createElement('div');
    details.className = 'uploaded-track-details';
    const title = document.createElement('strong');
    title.className = 'uploaded-track-title';
    title.textContent = song.title;
    const artist = document.createElement('span');
    artist.className = 'uploaded-track-artist';
    artist.textContent = song.artist || 'Người dùng SpotiSix';
    const moods = document.createElement('div');
    moods.className = 'uploaded-track-moods';
    const moodIds = getTrackMoodIds(song);
    if (moodIds.length) {
      moodIds.forEach(moodId => {
        const mood = moodDefinitions.find(definition => definition.id === moodId);
        const tag = document.createElement('span');
        tag.className = 'uploaded-track-mood';
        tag.textContent = mood ? `${mood.emoji} ${mood.name}` : moodId;
        moods.appendChild(tag);
      });
    } else {
      const noMood = document.createElement('span');
      noMood.className = 'uploaded-track-mood';
      noMood.textContent = 'Chưa gắn mood';
      moods.appendChild(noMood);
    }
    details.append(title, artist, moods);

    const duration = document.createElement('span');
    duration.className = 'uploaded-track-duration';
    duration.textContent = formatMoodDuration(song.duration);

    const actions = document.createElement('div');
    actions.className = 'uploaded-track-actions';
    const playButton = document.createElement('button');
    playButton.type = 'button';
    playButton.className = 'uploaded-track-action';
    playButton.textContent = '▶ Phát';
    playButton.setAttribute('aria-label', `Phát ${song.title}`);
    playButton.addEventListener('click', () => playSong(songIndex));
    actions.appendChild(playButton);

    if (uploaderId) {
      const profileButton = document.createElement('button');
      profileButton.type = 'button';
      profileButton.className = 'uploaded-track-action';
      profileButton.textContent = 'Hồ sơ';
      profileButton.setAttribute('aria-label', `Xem hồ sơ của ${song.artist}`);
      profileButton.addEventListener('click', () => openUploaderProfile(uploaderId));
      actions.appendChild(profileButton);
    }

    if (isOwnPublishedTrack(song)) {
      const metadataButton = document.createElement('button');
      metadataButton.type = 'button';
      metadataButton.className = 'uploaded-track-action';
      metadataButton.textContent = 'Sửa tên/nghệ sĩ';
      metadataButton.setAttribute('aria-label', `Sửa tên bài hát và nghệ sĩ cho ${song.title}`);
      metadataButton.addEventListener('click', () => openTrackMetadataDialog(songIndex));
      actions.appendChild(metadataButton);

      const editButton = document.createElement('button');
      editButton.type = 'button';
      editButton.className = 'uploaded-track-action';
      editButton.textContent = 'Sửa mood';
      editButton.setAttribute('aria-label', `Sửa mood cho ${song.title}`);
      editButton.addEventListener('click', () => openTrackMoodDialog(songIndex));
      actions.appendChild(editButton);
    }

    row.append(cover, details, duration, actions);
    fragment.appendChild(row);
  });
  container.appendChild(fragment);
}

function normalizeUploadedTitle(value) {
  return String(value || '')
    .replace(/\.(mp3|m4a|wav|flac|ogg|aac)$/i, '')
    .replace(/^(y2mate(\.\w+)?|savefrom|ytmp3)\s*[-_]\s*/i, '')
    .replace(/_+/g, ' ')
    .replace(/\s*[\[(]\s*(?:piano\s+cover|cover|karaoke(?:\s+version)?|official(?:\s+(?:mv|music video|video|audio))?(?:\s+(?:hd|4k))?|(?:mv|m\/v|music video)|lyrics?(?:\s+video)?|audio|visualizer|hd|4k)\s*[\])]\s*$/i, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeUploadedArtist(value) {
  return String(value || '')
    .replace(/_+/g, ' ')
    .replace(/\s*,\s*(?:và|and|ft\.?|feat\.?|with|x)\s*,?\s*/gi, ', ')
    .replace(/\s+(?:và|and|ft\.?|feat\.?|with|x)\s+/gi, ', ')
    .replace(/\s*&\s*/g, ', ')
    .replace(/\s*[,;/]\s*/g, ', ')
    .replace(/\s+/g, ' ')
    .replace(/(?:,\s*){2,}/g, ', ')
    .trim()
    .replace(/^,|,$/g, '')
    .trim() || 'Không rõ nghệ sĩ';
}

function splitUploadedTitleCredit(title) {
  const match = String(title || '').match(/^(.+?)\s+-\s+(.+)$/);
  return match ? { artist: match[1].trim(), title: match[2].trim() } : null;
}

function resolveUploadedTrackMetadata(track) {
  let title = normalizeUploadedTitle(track?.title);
  const uploaderName = String(track?.uploader_name || '').trim();
  const artistCandidates = [
    track?.artist,
    track?.artist_name,
    Array.isArray(track?.artists) ? track.artists.join(', ') : track?.artists,
  ].map(normalizeUploadedArtist);
  const isUploaderName = value => Boolean(uploaderName)
    && normalizeSearchText(value) === normalizeSearchText(uploaderName);
  const isGenericUploader = value => /^(administrator|người dùng spotisix)$/i.test(value);
  const isUnknownArtist = value => /^không rõ nghệ sĩ$/i.test(value);
  let artist = artistCandidates.find(candidate =>
    !isUploaderName(candidate) && !isGenericUploader(candidate) && !isUnknownArtist(candidate))
    || artistCandidates[0]
    || 'Không rõ nghệ sĩ';
  const artistIsUploader = isUploaderName(artist);
  const artistIsGenericUploader = isGenericUploader(artist);
  const artistIsUnknown = !artist || /^không rõ nghệ sĩ$/i.test(artist);
  const credit = splitUploadedTitleCredit(title);

  if (credit && (artistIsUploader || artistIsGenericUploader || artistIsUnknown)) {
    title = normalizeUploadedTitle(credit.title);
    artist = normalizeUploadedArtist(credit.artist);
  } else if (artistIsUploader || artistIsGenericUploader) {
    artist = 'Không rõ nghệ sĩ';
  }
  return { title: title || 'Bài hát chưa có tên', artist };
}

async function loadOwnUploadedTracks() {
  const section = document.getElementById('community-account-tracks');
  const container = document.getElementById('community-uploaded-tracks');
  const uploaderId = getMongoSession()?.user?.id;
  const requestId = ++ownUploadedTracksRequestId;
  if (!section || !container) return [];
  if (!mongoAuthConfig?.endpoint || !uploaderId) {
    section.hidden = true;
    container.replaceChildren();
    return [];
  }

  section.hidden = Boolean(document.getElementById('search-input')?.value.trim());
  renderUploadedTrackState(container, 'Đang tải bài hát đã đăng…');
  try {
    const params = new URLSearchParams({ uploaderId: String(uploaderId) });
    const payload = await mongoAuthRequest(`/music/tracks?${params}`);
    if (requestId !== ownUploadedTracksRequestId) return null;
    if (!Array.isArray(payload.tracks)) throw new Error('Danh sách bài hát trả về không hợp lệ.');
    renderUploadedTracks(container, payload.tracks, uploaderId);
    return payload.tracks;
  } catch (error) {
    if (requestId !== ownUploadedTracksRequestId) return null;
    renderUploadedTrackState(
      container,
      `Không thể tải bài hát đã đăng: ${error.message || 'Lỗi kết nối máy chủ.'}`,
      true,
    );
    return null;
  }
}

async function loadAccountProfile(uploaderId, navigate = true) {
  const normalizedId = String(uploaderId || '').trim();
  if (!normalizedId) return;
  const requestId = ++profileLoadSequence;
  activeProfileUserId = normalizedId;
  const isOwner = String(getMongoSession()?.user?.id || '') === normalizedId;
  const profileName = document.querySelector('#view-profile .profile-hero .user-name');
  const profileAvatar = document.querySelector('#view-profile .profile-large-avatar');
  const profileEyebrow = document.getElementById('profile-eyebrow');
  const profileSubtitle = document.getElementById('profile-subtitle');
  const profileTracks = document.getElementById('profile-uploaded-tracks');
  const profileTitle = document.getElementById('profile-published-title');

  if (navigate) {
    showView('profile');
    document.querySelector('#view-profile .content-scroll')?.scrollTo(0, 0);
  }
  document.querySelectorAll('#view-profile [data-profile-owner-only]').forEach(section => {
    section.classList.toggle('hidden', !isOwner);
  });
  profileEyebrow.textContent = isOwner ? 'HỒ SƠ CỦA BẠN' : 'HỒ SƠ SPOTISIX';
  profileTitle.textContent = isOwner ? 'Bài hát bạn đã đăng' : 'Bài hát đã đăng';
  profileSubtitle.textContent = isOwner ? 'Thành viên SpotiSix' : 'Nghệ sĩ SpotiSix';
  profileName.textContent = isOwner
    ? getMongoSession()?.user?.user_metadata?.display_name || 'Người dùng SpotiSix'
    : 'Đang tải hồ sơ…';
  profileAvatar.textContent = profileName.textContent.trim().charAt(0).toUpperCase() || 'S';
  renderUploadedTrackState(profileTracks, 'Đang tải bài hát đã đăng…');

  if (!mongoAuthConfig?.endpoint) {
    renderUploadedTrackState(profileTracks, 'Hồ sơ nhạc công khai chưa được cấu hình.', true);
    return;
  }

  try {
    const encodedId = encodeURIComponent(normalizedId);
    const [profilePayload, tracksPayload] = await Promise.all([
      mongoAuthRequest(`/users/${encodedId}/profile`),
      mongoAuthRequest(`/music/tracks?${new URLSearchParams({ uploaderId: normalizedId })}`),
    ]);
    if (requestId !== profileLoadSequence || activeProfileUserId !== normalizedId) return;
    if (!profilePayload.user || !Array.isArray(tracksPayload.tracks)) {
      throw new Error('Dữ liệu hồ sơ hoặc danh sách bài hát không hợp lệ.');
    }
    const displayName = profilePayload.user.displayName || 'Người dùng SpotiSix';
    profileName.textContent = displayName;
    profileAvatar.textContent = displayName.trim().charAt(0).toUpperCase() || 'S';
    renderUploadedTracks(profileTracks, tracksPayload.tracks, normalizedId);
  } catch (error) {
    if (requestId !== profileLoadSequence || activeProfileUserId !== normalizedId) return;
    renderUploadedTrackState(
      profileTracks,
      `Không thể tải hồ sơ: ${error.message || 'Lỗi kết nối máy chủ.'}`,
      true,
    );
  }
}

function openOwnProfile() {
  const userId = getMongoSession()?.user?.id;
  if (userId) {
    void loadAccountProfile(userId);
    return;
  }

  activeProfileUserId = null;
  showView('profile');
  document.querySelectorAll('#view-profile [data-profile-owner-only]').forEach(section => {
    section.classList.remove('hidden');
  });
  renderUploadedTrackState(
    document.getElementById('profile-uploaded-tracks'),
    'Đăng nhập bằng tài khoản SpotiSix để xem bài hát đã đăng.',
  );
}

function openUploaderProfile(uploaderId) {
  void loadAccountProfile(uploaderId);
}

async function refreshOwnUploadedTracks() {
  await loadOwnUploadedTracks();
  const userId = getMongoSession()?.user?.id;
  if (userId && activeProfileUserId === String(userId)) {
    await loadAccountProfile(userId, false);
  }
}

function openTrackMetadataDialog(songIndex) {
  const song = songs[songIndex];
  if (!isOwnPublishedTrack(song)) {
    showAppToast('Chỉ người đăng bài hát mới có thể sửa tên và nghệ sĩ.');
    return;
  }
  activeMetadataTrackIndex = songIndex;
  document.getElementById('track-metadata-title-input').value = song.title;
  document.getElementById('track-metadata-artist-input').value = song.artist;
  const status = document.getElementById('track-metadata-status');
  status.textContent = '';
  status.classList.remove('is-error');
  document.getElementById('track-metadata-dialog').showModal();
}

function closeTrackMetadataDialog() {
  const dialog = document.getElementById('track-metadata-dialog');
  if (dialog.open) dialog.close();
  activeMetadataTrackIndex = -1;
}

async function saveTrackMetadata(event) {
  event.preventDefault();
  const songIndex = activeMetadataTrackIndex;
  const song = songs[songIndex];
  if (!isOwnPublishedTrack(song)) {
    closeTrackMetadataDialog();
    showAppToast('Chỉ người đăng bài hát mới có thể sửa tên và nghệ sĩ.');
    return;
  }

  const status = document.getElementById('track-metadata-status');
  const submitButton = document.querySelector('#track-metadata-form button[type="submit"]');
  const title = document.getElementById('track-metadata-title-input').value;
  const artist = document.getElementById('track-metadata-artist-input').value;
  if (submitButton) submitButton.disabled = true;
  status.textContent = 'Đang lưu thông tin bài hát…';
  try {
    const payload = await mongoAuthRequest(`/music/tracks/${encodeURIComponent(song.publishedTrackId)}`, {
      method: 'PATCH',
      body: JSON.stringify({ title, artist }),
    });
    if (!payload.track) throw new Error('Máy chủ không trả về thông tin bài hát đã cập nhật.');

    song.title = payload.track.title;
    song.artist = payload.track.artist;
    song.uploaderName = payload.track.uploader_name || song.uploaderName;
    song.lyricsLookup = null;
    if (state.currentSong === songIndex) {
      updatePlayerUI();
      window.dispatchEvent(new CustomEvent('spotisix:track-change', { detail: { ...song } }));
    }
    buildUpNext();
    renderLocalLibraryTracks();
    renderHomeDynamicSections();
    renderLibraryAlbumsAndArtists();
    closeTrackMetadataDialog();
    showAppToast('Đã cập nhật tên bài hát và nghệ sĩ.');
    await refreshOwnUploadedTracks();
    const query = document.getElementById('search-input')?.value.trim();
    if (query) handleSearch(query);
  } catch (error) {
    status.textContent = error.message || 'Không thể cập nhật thông tin bài hát.';
    status.classList.add('is-error');
  } finally {
    if (submitButton) submitButton.disabled = false;
  }
}

function getMoodTrackKey(song) {
  if (song?.publishedTrackId) return `published:${song.publishedTrackId}`;
  if (!song?.catalogTrackId || song.localAudioId) return null;
  return `catalog:${song.catalogTrackId}`;
}

function getTrackMoodIds(song) {
  const values = Array.isArray(song?.moods) ? [...song.moods] : [];
  if (song?.mood) values.push(song.mood);
  return [...new Set(values.map(value => {
    const id = String(value || '').trim().toLowerCase();
    if (id === 'bad') return 'sad';
    if (id === 'relaxing') return 'chill';
    return id;
  }).filter(id => ['chill', 'focus', 'energy', 'sad', 'romantic'].includes(id)))];
}

function normalizeOutgoingMoodIds(values) {
  if (!Array.isArray(values)) return [];
  const allowed = new Set(['chill', 'focus', 'energy', 'sad', 'romantic']);
  return [...new Set(values.map(value => {
    const id = String(value || '').trim().toLowerCase();
    if (id === 'bad') return 'sad';
    if (id === 'relaxing') return 'chill';
    return id;
  }).filter(id => allowed.has(id)))];
}

function applyTrackMoodOverrides(overrides) {
  if (!Array.isArray(overrides)) throw new Error('Dữ liệu mood bài hát không hợp lệ.');
  const overridesByTrackId = new Map(
    overrides
      .filter(item => item && typeof item.track_id === 'string')
      .map(item => [item.track_id, item]),
  );

  songs.forEach(song => {
    const override = overridesByTrackId.get(getMoodTrackKey(song));
    if (!override) return;
    if (Array.isArray(override.moods)) {
      song.moods = [...override.moods];
      song.mood = override.moods[0] || null;
    }
    const duration = Number(override.duration_seconds);
    if (duration > 0) song.duration = Math.floor(duration);
  });
  moodRecommendationCache.clear();
}

let currentMoodEditSongIndex = null;

function openTrackMoodDialog(songIndex) {
  const song = songs[songIndex];
  const session = getMongoSession();
  if (!isOwnPublishedTrack(song, session) || !session?.access_token) {
    showAppToast('Chỉ có thể chỉnh mood cho bài bạn đã đăng lên SpotiSix.');
    return;
  }

  currentMoodEditSongIndex = Number(songIndex);
  document.getElementById('track-mood-dialog-track').textContent = `${song.title} · ${song.artist}`;
  document.getElementById('track-mood-status').textContent = '';
  renderMoodCheckboxOptions(
    document.getElementById('track-mood-options'),
    'track-edit-mood',
    Array.isArray(song.moods) ? song.moods : (song.mood ? [song.mood] : []),
  );
  document.getElementById('track-mood-dialog').showModal();
}

function closeTrackMoodDialog() {
  document.getElementById('track-mood-dialog').close();
  currentMoodEditSongIndex = null;
}

async function saveTrackMoods(event) {
  event.preventDefault();
  const song = songs[currentMoodEditSongIndex];
  const status = document.getElementById('track-mood-status');
  const saveButton = document.querySelector('#track-mood-form button[type="submit"]');
  const moods = normalizeOutgoingMoodIds(
    [...document.querySelectorAll('#track-mood-options input:checked')]
      .map(input => input.value)
  );

  if (!song?.publishedTrackId) {
    status.textContent = 'Không tìm thấy bài hát cần chỉnh mood.';
    return;
  }
  if (!moods.length) {
    status.textContent = 'Chọn ít nhất một mood.';
    return;
  }
  const trackKey = getMoodTrackKey(song);
  if (!trackKey) {
    status.textContent = 'Không tìm thấy mã bài hát trên SpotiSix.';
    return;
  }

  saveButton.disabled = true;
  status.textContent = 'Đang lưu mood…';
  try {
    const payload = await mongoAuthRequest(
      `/music/tracks/${encodeURIComponent(trackKey)}/moods`,
      { method: 'PATCH', body: JSON.stringify({ moods }) },
    );
    if (!payload.track) throw new Error('Máy chủ không trả về thông tin bài hát đã cập nhật.');

    song.moods = payload.track.moods;
    song.mood = payload.track.mood;
    closeTrackMoodDialog();
    refreshMoodDisplays();
    await refreshOwnUploadedTracks();
    showAppToast('Đã cập nhật mood cho bài hát.');
  } catch (error) {
    status.textContent = error.message || 'Không thể cập nhật mood.';
    showAppToast(status.textContent);
  } finally {
    saveButton.disabled = false;
  }
}

function refreshMoodDisplays() {
  moodRecommendationCache.clear();
  songs.forEach((song, index) => {
    if (Number(song?.duration) <= 0) resolveMissingTrackDuration(index);
  });
  renderLocalLibraryTracks();
  renderMoodRecommendations(activeMoodId);
  if (typeof renderPlayerMoodRecs === 'function') renderPlayerMoodRecs(activeMoodId);
  if (document.getElementById('view-mood')?.classList.contains('active')) renderMoodView();
  renderHomeDynamicSections();
}

function applyResolvedTrackDuration(songIndex, rawDuration) {
  const song = songs[songIndex];
  const duration = Number(rawDuration);
  if (!song || !Number.isFinite(duration) || duration <= 0) return;

  const normalizedDuration = Math.floor(duration);
  if (normalizedDuration <= 0 || song.duration === normalizedDuration) return;
  song.duration = normalizedDuration;
  if (song.publishedTrackId) {
    const session = getMongoSession();
    if (session?.access_token) {
      void mongoAuthRequest(
        `/music/tracks/${encodeURIComponent(`published:${song.publishedTrackId}`)}/duration`,
        { method: 'PATCH', body: JSON.stringify({ durationSeconds: normalizedDuration }) },
      ).catch(error => console.warn('Không thể lưu thời lượng bài hát:', error));
    }
  }
  renderActivePlaylist();
  refreshMoodDisplays();
}

async function removeTrackFromMood(event, songIndex, moodId) {
  event?.preventDefault();
  event?.stopPropagation();
  event?.stopImmediatePropagation?.();
  const song = songs[songIndex];
  const mood = moodDefinitions.find(item => item.id === moodId);
  if (!mood || !song) {
    showAppToast('Không tìm thấy bài hát trong mood.');
    return;
  }

  const currentMoods = normalizeOutgoingMoodIds(getTrackMoodIds(song));
  const remainingMoods = normalizeOutgoingMoodIds(currentMoods.filter(id => id !== mood.id));
  if (remainingMoods.length === currentMoods.length) return;

  const button = event?.currentTarget;
  if (button) button.disabled = true;
  const previousMoods = [...(Array.isArray(song.moods) ? song.moods : [])];
  const previousMood = song.mood;
  song.moods = remainingMoods;
  song.mood = remainingMoods[0] || null;
  refreshMoodDisplays();

  const session = getMongoSession();
  const trackKey = getMoodTrackKey(song);
  if (!session?.access_token || !trackKey) {
    showAppToast(`Đã xóa “${song.title}” khỏi mood ${mood.name}.`);
    if (button) button.disabled = false;
    return;
  }

  try {
    const payload = await mongoAuthRequest(
      `/music/tracks/${encodeURIComponent(trackKey)}/moods`,
      { method: 'PATCH', body: JSON.stringify({ moods: remainingMoods }) },
    );
    if (!payload.track) throw new Error('Máy chủ không trả về thông tin bài hát đã cập nhật.');

    song.moods = payload.track.moods || [];
    song.mood = payload.track.mood || null;
    refreshMoodDisplays();
    try {
      const refreshed = await mongoAuthRequest('/music/track-moods');
      applyTrackMoodOverrides(refreshed.overrides || []);
      refreshMoodDisplays();
    } catch (refreshError) {
      console.warn('Không thể làm mới mood bài hát sau khi xóa:', refreshError);
    }
    showAppToast(`Đã xóa “${song.title}” khỏi mood ${mood.name}.`);
  } catch (error) {
    song.moods = previousMoods;
    song.mood = previousMood;
    refreshMoodDisplays();
    const isNotDeployed =
      /not found|không tìm thấy/i.test(error.message || '');
    showAppToast(isNotDeployed
      ? 'Máy chủ Render chưa được redeploy phiên bản Mood mới. Hãy redeploy API rồi thử lại.'
      : error.message || 'Không thể xóa bài hát khỏi mood.');
  } finally {
    if (button) button.disabled = false;
  }
}

let currentTrackPickerTarget = null;
let selectedTrackPickerKeys = new Set();
let isSavingTrackPickerSelection = false;

function updateMoodAddTrackSelectionUI() {
  const selectedCount = selectedTrackPickerKeys.size;
  const count = document.getElementById('mood-add-track-selection-count');
  const saveButton = document.querySelector('#mood-add-track-form button[type="submit"]');
  const targetLabel = currentTrackPickerTarget?.type === 'playlist' ? 'playlist' : 'mood';
  if (count) count.textContent = `${selectedCount} bài đã chọn`;
  if (saveButton) {
    saveButton.textContent = isSavingTrackPickerSelection
      ? 'Đang thêm…'
      : selectedCount
        ? `Thêm vào ${targetLabel} (${selectedCount})`
        : `Thêm vào ${targetLabel}`;
    saveButton.disabled = isSavingTrackPickerSelection || selectedCount === 0;
  }
}

function openAddTrackToMoodDialog(moodId) {
  const mood = moodDefinitions.find(item => item.id === moodId);
  const session = getMongoSession();
  if (!mood) return;
  if (!session?.access_token || !session.user?.id) {
    showAppToast('Đăng nhập để thêm bài hát vào mood.');
    return;
  }

  openTrackSelectionDialog({ type: 'mood', id: mood.id, name: mood.name });
}

function openAddTracksToPlaylist(playlistId = activePlaylistId) {
  const playlist = allPlaylists().find(item => item.id === playlistId);
  if (!playlist) {
    showAppToast('Không tìm thấy playlist cần cập nhật.');
    return;
  }
  if (!playlist.custom || playlist.isFavorite || playlist.temporary) {
    showAppToast('Chỉ có thể thêm bài hát vào playlist cá nhân.');
    return;
  }
  openTrackSelectionDialog({ type: 'playlist', id: playlist.id, name: playlist.name });
}

function openTrackSelectionDialog(target) {
  currentTrackPickerTarget = target;
  selectedTrackPickerKeys = new Set();
  isSavingTrackPickerSelection = false;
  document.querySelector('#mood-add-track-dialog .eyebrow').textContent =
    target.type === 'playlist' ? 'SPOTISIX · PLAYLIST' : 'SPOTISIX · MOOD';
  document.getElementById('mood-add-track-title').textContent = target.type === 'playlist'
    ? `Thêm bài hát vào ${target.name}`
    : `Thêm bài hát vào mood ${target.name}`;
  document.getElementById('mood-add-track-description').textContent = target.type === 'playlist'
    ? 'Chọn một hoặc nhiều bài hát. Bài hát đã có trong playlist sẽ được đánh dấu và không thể thêm trùng.'
    : 'Chọn một hoặc nhiều bài hát trên SpotiSix. Các mood hiện có của bài hát sẽ được giữ nguyên.';
  document.getElementById('mood-add-track-label').textContent = target.type === 'playlist'
    ? 'Bài hát trên SpotiSix'
    : 'Bài hát trên SpotiSix chưa có trong mood';
  document.getElementById('mood-add-track-status').textContent = '';
  const options = document.getElementById('mood-add-track-options');
  const search = document.getElementById('mood-add-track-search');
  options.replaceChildren();
  search.value = '';
  if (!search.dataset.handlerAdded) {
    search.addEventListener('input', renderTrackPickerOptions);
    search.dataset.handlerAdded = 'true';
  }
  const dialog = document.getElementById('mood-add-track-dialog');
  if (!dialog.dataset.cancelHandlerAdded) {
    dialog.addEventListener('cancel', event => {
      if (isSavingTrackPickerSelection) {
        event.preventDefault();
        return;
      }
      resetTrackSelectionDialog();
    });
    dialog.dataset.cancelHandlerAdded = 'true';
  }

  renderTrackPickerOptions();
  updateMoodAddTrackSelectionUI();
  dialog.showModal();
  search.focus();
}

function getTrackPickerCandidates() {
  const target = currentTrackPickerTarget;
  if (!target) return [];

  if (target.type === 'mood') {
    const normalizeMoodId = value => {
      const id = String(value || '').trim().toLowerCase();
      return id === 'bad' ? 'sad' : id;
    };
    return songs.map((song, index) => ({
      key: getMoodTrackKey(song),
      song,
      index,
      alreadyAdded: false,
    })).filter(({ key, song }) => key &&
      !getTrackMoodIds(song).some(value => normalizeMoodId(value) === target.id));
  }

  const playlist = allPlaylists().find(item => item.id === target.id);
  if (!playlist) return [];
  const existingTracks = new Set(playlist.tracks);
  return songs.map((song, index) => ({
    key: String(index),
    song,
    index,
    alreadyAdded: existingTracks.has(index),
  })).filter(({ song }) => Boolean(song));
}

function renderTrackPickerOptions() {
  const options = document.getElementById('mood-add-track-options');
  if (!options) return;
  options.replaceChildren();
  const query = document.getElementById('mood-add-track-search').value.trim().toLocaleLowerCase();
  const candidates = getTrackPickerCandidates();
  const filteredCandidates = candidates.filter(({ song }) =>
    `${song.title || ''} ${song.artist || ''} ${song.album || ''}`.toLocaleLowerCase().includes(query));

  if (!filteredCandidates.length) {
    const emptyState = document.createElement('p');
    emptyState.className = 'mood-add-track-empty';
    emptyState.textContent = query
      ? 'Không tìm thấy bài hát phù hợp.'
      : currentTrackPickerTarget?.type === 'playlist'
        ? 'Chưa có bài hát nào trong thư viện.'
        : 'Không còn bài hát nào chưa có trong mood này.';
    options.appendChild(emptyState);
    return;
  }

  filteredCandidates.forEach(({ key, song, alreadyAdded }) => {
    const option = document.createElement('label');
    option.className = `mood-add-track-option${alreadyAdded ? ' is-existing' : ''}`;

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.name = 'mood-add-track-song';
    checkbox.value = key;
    checkbox.checked = selectedTrackPickerKeys.has(key);
    checkbox.disabled = alreadyAdded || isSavingTrackPickerSelection;
    checkbox.addEventListener('change', () => {
      if (checkbox.checked) selectedTrackPickerKeys.add(checkbox.value);
      else selectedTrackPickerKeys.delete(checkbox.value);
      updateMoodAddTrackSelectionUI();
    });

    const cover = document.createElement('img');
    cover.alt = '';
    cover.loading = 'lazy';
    cover.src = song.img || 'album_lumina.jpg';
    cover.addEventListener('error', () => {
      if (cover.dataset.fallbackApplied) return;
      cover.dataset.fallbackApplied = 'true';
      cover.src = 'album_lumina.jpg';
    });

    const details = document.createElement('span');
    details.className = 'mood-add-track-details';
    const title = document.createElement('strong');
    title.textContent = song.title || 'Bài hát không tên';
    const artist = document.createElement('span');
    artist.textContent = song.artist || 'Không rõ nghệ sĩ';
    details.append(title, artist);
    if (alreadyAdded) {
      const status = document.createElement('span');
      status.className = 'playlist-track-status';
      status.textContent = 'Đã có trong playlist';
      details.appendChild(status);
    }
    option.append(checkbox, cover, details);
    options.appendChild(option);
  });
}

function closeAddTrackToMoodDialog() {
  if (isSavingTrackPickerSelection) return;
  const dialog = document.getElementById('mood-add-track-dialog');
  if (dialog.open) dialog.close();
  resetTrackSelectionDialog();
}

function resetTrackSelectionDialog() {
  currentTrackPickerTarget = null;
  selectedTrackPickerKeys = new Set();
  document.getElementById('mood-add-track-search').value = '';
  document.getElementById('mood-add-track-options').replaceChildren();
  document.getElementById('mood-add-track-status').textContent = '';
  updateMoodAddTrackSelectionUI();
}

async function addSelectedTracksFromPicker(event) {
  event.preventDefault();
  const status = document.getElementById('mood-add-track-status');
  const target = currentTrackPickerTarget;
  const selectedKeys = [...selectedTrackPickerKeys];

  if (!target) {
    status.textContent = 'Không tìm thấy mục cần cập nhật. Hãy đóng rồi mở lại danh sách.';
    return;
  }
  if (!selectedKeys.length) {
    status.textContent = 'Chọn ít nhất một bài hát.';
    return;
  }

  if (target.type === 'playlist') {
    addSelectedTracksToPlaylist(target, selectedKeys, status);
    return;
  }

  const mood = moodDefinitions.find(item => item.id === target.id);
  const session = getMongoSession();
  if (!mood || !session?.access_token || !session.user?.id) {
    status.textContent = 'Đăng nhập để thêm bài hát vào mood.';
    return;
  }
  const selectedTracks = selectedKeys.map(key => ({
    key,
    song: songs.find(song => getMoodTrackKey(song) === key),
  })).filter(({ song }) => song);
  if (!selectedTracks.length) {
    status.textContent = 'Không tìm thấy các bài hát đã chọn. Hãy đóng rồi mở lại danh sách.';
    return;
  }

  isSavingTrackPickerSelection = true;
  updateMoodAddTrackSelectionUI();
  document.querySelectorAll('#mood-add-track-options input').forEach(input => {
    input.disabled = true;
  });
  let addedCount = 0;
  let skippedCount = 0;
  const failedTracks = [];
  for (const [position, { key, song }] of selectedTracks.entries()) {
    const moods = normalizeOutgoingMoodIds(getTrackMoodIds(song));
    if (moods.includes(mood.id)) {
      skippedCount++;
      continue;
    }

    status.textContent = `Đang thêm bài hát ${position + 1}/${selectedTracks.length}…`;
    moods.push(mood.id);
    try {
      const payload = await mongoAuthRequest(
        `/music/tracks/${encodeURIComponent(key)}/moods`,
        { method: 'PATCH', body: JSON.stringify({ moods }) },
      );
      if (!payload.track) throw new Error('Máy chủ không trả về thông tin bài hát đã cập nhật.');
      song.moods = payload.track.moods;
      song.mood = payload.track.mood;
      addedCount++;
    } catch (error) {
      failedTracks.push({ key, song, error });
    }
  }

  refreshMoodDisplays();
  isSavingTrackPickerSelection = false;

  if (failedTracks.length) {
    selectedTrackPickerKeys = new Set(failedTracks.map(({ key }) => key));
    renderTrackPickerOptions();
    updateMoodAddTrackSelectionUI();
    const failedTitles = failedTracks.map(({ song }) => song.title).join(', ');
    const failureReason = failedTracks[0].error?.message || 'Lỗi kết nối máy chủ.';
    status.textContent = `Đã thêm ${addedCount}/${selectedTracks.length} bài. Chưa thêm được ${failedTitles}: ${failureReason}`;
    showAppToast(`Đã thêm ${addedCount} bài; ${failedTracks.length} bài chưa thêm được.`);
    return;
  }

  const skippedText = skippedCount ? ` ${skippedCount} bài đã có sẵn trong mood.` : '';
  closeAddTrackToMoodDialog();
  showAppToast(addedCount
    ? `Đã thêm ${addedCount} bài hát vào mood ${mood.name}.${skippedText}`
    : `Các bài đã chọn đã có trong mood ${mood.name}.`);
}

function addSelectedTracksToPlaylist(target, selectedKeys, status) {
  const playlist = userPlaylists.find(item => item.id === target.id);
  if (!playlist || !playlist.custom || playlist.isFavorite || playlist.temporary) {
    status.textContent = 'Không thể cập nhật playlist này. Hãy chọn một playlist cá nhân.';
    return;
  }

  const selectedIndexes = selectedKeys.map(Number);
  const validIndexes = selectedIndexes.filter(index =>
    Number.isInteger(index) && index >= 0 && index < songs.length && Boolean(songs[index]));
  if (!validIndexes.length) {
    status.textContent = 'Không tìm thấy các bài hát đã chọn. Hãy đóng rồi mở lại danh sách.';
    return;
  }

  const previousTracks = [...playlist.tracks];
  isSavingTrackPickerSelection = true;
  updateMoodAddTrackSelectionUI();
  renderTrackPickerOptions();

  let result;
  try {
    result = window.addUniquePlaylistTrackIndexes(playlist.tracks, validIndexes, songs);
    if (result.addedIndexes.length) persistUserPlaylists();
  } catch (error) {
    playlist.tracks = previousTracks;
    isSavingTrackPickerSelection = false;
    renderTrackPickerOptions();
    updateMoodAddTrackSelectionUI();
    status.textContent = `Không thể lưu playlist trên thiết bị này: ${error.message || 'Lỗi lưu trữ.'}`;
    showAppToast('Không thể lưu thay đổi playlist. Hãy kiểm tra dung lượng lưu trữ của trình duyệt.');
    return;
  }

  isSavingTrackPickerSelection = false;
  if (!result.addedIndexes.length) {
    renderTrackPickerOptions();
    updateMoodAddTrackSelectionUI();
    status.textContent = 'Các bài hát đã chọn đã có trong playlist.';
    showAppToast('Các bài hát đã chọn đã có trong playlist.');
    return;
  }

  if (activePlaylistId === playlist.id) {
    activeTrackOrder = null;
    state.playbackQueue = [...playlist.tracks];
    state.queuePosition = Math.max(0, state.playbackQueue.indexOf(state.currentSong));
    renderActivePlaylist();
    buildQueuePanel();
  }
  renderPlaylistCollections();
  closeAddTrackToMoodDialog();
  const skippedText = result.skippedCount
    ? ` ${result.skippedCount} bài đã có sẵn trong playlist.`
    : '';
  showAppToast(`Đã thêm ${result.addedIndexes.length} bài hát vào “${playlist.name}”.${skippedText}`);
}


function getMoodTrackIndices(moodId, filterTag = 'Tất cả') {
  // Return every matching platform track; recommendation cards must not cap the mood library.
  const normalizeMoodId = value => {
    const id = String(value || '').trim().toLowerCase();
    // Một số dữ liệu cũ dùng "bad" để chỉ Mood buồn; ID chuẩn trên web là "sad".
    return id === 'bad' ? 'sad' : id;
  };

  const targetMood = normalizeMoodId(moodId);
  let indices = songs
    .map((song, index) => ({ song, index }))
    .filter(({ song }) => {
      const songMoods = Array.isArray(song.moods) ? [...song.moods] : [];
      if (song.mood) songMoods.push(song.mood);
      return songMoods.some(mood => normalizeMoodId(mood) === targetMood);
    });

  // Lọc thêm theo thể loại hoặc từ khóa nếu người dùng chọn.
  if (filterTag && filterTag !== 'Tất cả' && filterTag !== 'all') {
    const keyword = filterTag.toLowerCase();

    indices = indices.filter(({ song }) => {
      const tags = Array.isArray(song.tags) ? song.tags : [];

      return (
        tags.some(tag => tag.toLowerCase().includes(keyword)) ||
        song.title.toLowerCase().includes(keyword) ||
        song.artist.toLowerCase().includes(keyword) ||
        song.album.toLowerCase().includes(keyword)
      );
    });
  }

  const songCount = songs.length;
  const offset = moodShuffleOffsets.get(moodId) || 0;
  const cacheKey = `${moodId}:${filterTag}:${offset}:${songCount}`;
  if (moodRecommendationCache.has(cacheKey)) return [...moodRecommendationCache.get(cacheKey)];
  const allIndices = indices.map(({ index }) => index);
  const rotation = allIndices.length ? offset % allIndices.length : 0;
  const orderedIndices = [...allIndices.slice(rotation), ...allIndices.slice(0, rotation)];
  moodRecommendationCache.set(cacheKey, orderedIndices);
  return [...orderedIndices];
}

function getMoodTrackAlbumLabel(song) {
  const album = String(song?.album || '').trim();
  return album && album.toLocaleLowerCase('vi') !== 'thư viện spotisix'
    ? album
    : song?.title || 'Bài hát';
}

function setActiveMood(moodId, shouldScroll = false) {
  const mood = moodDefinitions.find(m => m.id === moodId);
  if (!mood) return;
  activeMoodId = moodId;
  activeMoodFilterTag = 'Tất cả';
  localStorage.setItem('spotisix.activeMood', moodId);

  document.querySelectorAll('.mood-card').forEach(card => {
    const isTarget = card.dataset.moodId === moodId;
    card.classList.toggle('active', isTarget);
    card.setAttribute('aria-checked', String(isTarget));
  });

  renderMoodRecommendations(moodId);

  if (document.getElementById('view-mood')?.classList.contains('active')) {
    renderMoodView();
  }

  if (shouldScroll) {
    const panel = document.getElementById('mood-recommendations-panel') || document.getElementById('mood-hub-recommendations-panel');
    if (panel) {
      panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }
}

function scrollMoods(direction) {
  const container = document.getElementById('home-mood-cards');
  if (container) {
    container.scrollBy({ left: direction * 260, behavior: 'smooth' });
  }
}

function shuffleArray(array) {
  const result = [...array];

  // Fisher–Yates shuffle
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}


function playMoodTracks(moodId, shuffle = false) {
  const mood = moodDefinitions.find(m => m.id === moodId);
  if (!mood) return;

  const tracks = getMoodTrackIndices(
    moodId,
    activeMoodFilterTag
  );

  if (tracks.length === 0) {
    showAppToast('Chưa có bài hát phù hợp với Mood này.');
    return;
  }

  // Tạo Queue mới chỉ gồm các bài phù hợp.
  const queue = shuffle
    ? shuffleArray(tracks)
    : [...tracks];

  if (sharedListeningRole === 'guest') {
    playSong(queue[0]);
    showAppToast(`Đang yêu cầu phát: ${mood.name}`);
    return;
  }

  state.playbackQueue = queue;
  state.queuePosition = 0;

  // Phát bài đầu tiên trong Queue.
  playSong(state.playbackQueue[0]);

  // Cập nhật giao diện danh sách chờ.
  buildQueuePanel();
  buildUpNext();

  showAppToast(
    `Đang phát: ${mood.name} (${queue.length} bài hát)`
  );
}


function saveMoodToPlaylist(moodId) {
  const mood = moodDefinitions.find(m => m.id === moodId) || moodDefinitions[0];
  const tracks = getMoodTrackIndices(moodId, 'Tất cả');
  const playlistName = `Tâm trạng: ${mood.name}`;
  const playlist = {
    id: `mood-playlist-${Date.now()}`,
    name: playlistName,
    tracks: [...tracks],
    cover: songs[tracks[0] || 0]?.img || 'album_lumina.jpg',
    custom: true,
  };
  userPlaylists.push(playlist);
  persistUserPlaylists();
  renderPlaylistCollections();
  showAppToast(`Đã lưu danh sách “${playlistName}” vào Thư viện.`);
}

function refreshMoodRecommendations(moodId) {
  const currentOffset = moodShuffleOffsets.get(moodId) || 0;
  moodShuffleOffsets.set(moodId, currentOffset + 1);
  moodRecommendationCache.clear();
  const indices = getMoodTrackIndices(moodId, activeMoodFilterTag);
  if (window.SpotisixRecommendations) {
    const allTracks = window.getSpotiSixSongs?.() || [];
    void window.SpotisixRecommendations.logRecommendations(
      'refresh',
      indices.map(index => ({ track: allTracks[index], index, score: 0 })).filter(item => item.track),
      'player',
    ).catch(error => console.warn('Không thể lưu nhật ký làm mới đề xuất Player.', error));
  }
  renderMoodRecommendations(moodId, activeMoodFilterTag);
  if (typeof renderPlayerMoodRecs === 'function') renderPlayerMoodRecs(moodId);
  const mood = moodDefinitions.find(m => m.id === moodId);
  showAppToast(`Đã làm mới đề xuất cho “${mood?.name || 'Tâm trạng'}”.`);
}

function filterMoodTracks(tag) {
  activeMoodFilterTag = tag;
  renderMoodRecommendations(activeMoodId, tag);
}

function renderHomeMoodSelector() {
  const container = document.getElementById('home-mood-cards');
  if (!container) return;
  container.replaceChildren();

  moodDefinitions.forEach(mood => {
    const isSelected = mood.id === activeMoodId;
    const card = document.createElement('div');
    card.className = `mood-card ${isSelected ? 'active' : ''}`;
    card.dataset.moodId = mood.id;
    card.setAttribute('role', 'radio');
    card.setAttribute('aria-checked', String(isSelected));
    card.setAttribute('tabindex', '0');
    card.style.setProperty('--mood-gradient', mood.gradient);
    card.style.setProperty('--mood-accent', mood.accent);
    card.style.setProperty('--mood-glow', mood.glow);

    card.innerHTML = `
      <div class="mood-card-aura" aria-hidden="true"></div>
      <div class="mood-card-top">
        <div class="mood-card-icon-wrap" style="color: ${mood.accent}">
          ${mood.iconSvg}
        </div>
        <span class="mood-card-badge">${mood.badge}</span>
      </div>
      <div class="mood-card-body">
        <h3 class="mood-card-title">${mood.name}</h3>
        <p class="mood-card-tagline">${mood.tagline}</p>
      </div>
      <div class="mood-card-footer">
        <span class="mood-card-selected-tag">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
          Đang chọn
        </span>
        <button class="mood-card-play-btn" type="button" aria-label="Phát ngay tâm trạng ${mood.name}" title="Phát ngay">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
        </button>
      </div>
    `;

    card.addEventListener('click', () => {
      setActiveMood(mood.id, false);
    });

    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setActiveMood(mood.id, false);
      }
    });

    const playBtn = card.querySelector('.mood-card-play-btn');
    if (playBtn) {
      playBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        setActiveMood(mood.id, false);
        playMoodTracks(mood.id, false);
      });
    }

    container.appendChild(card);
  });
}

function renderMoodRecommendations(moodId, filterTag = activeMoodFilterTag) {
  const panel = document.getElementById('mood-recommendations-panel');
  if (!panel) return;
  const mood = moodDefinitions.find(m => m.id === moodId) || moodDefinitions[0];
  const tracks = getMoodTrackIndices(moodId, filterTag);
  const totalSeconds = tracks.reduce((acc, idx) => acc + (songs[idx]?.duration || 0), 0);
  const totalMin = Math.round(totalSeconds / 60);

  panel.style.setProperty('--active-mood-accent', mood.accent);
  panel.style.setProperty('--active-mood-gradient', mood.gradient);
  panel.style.setProperty('--active-mood-glow', mood.glow);

  panel.innerHTML = `
    <div class="mood-rec-backdrop" aria-hidden="true"></div>
    <div class="mood-rec-header">
      <div class="mood-rec-art" style="background: ${mood.gradient}; box-shadow: 0 10px 30px ${mood.glow};">
        <div class="mood-rec-art-icon" style="color: #fff;">${mood.iconSvg}</div>
        <span class="mood-rec-art-emoji">${mood.emoji}</span>
      </div>
      <div class="mood-rec-info">
        <h2 class="mood-rec-title">Giai Điệu ${mood.name}</h2>
        <p class="mood-rec-desc">${mood.description}</p>
        <div class="mood-rec-meta">
          <span class="meta-item"><strong>${tracks.length}</strong> bài hát</span>
          <span class="meta-dot">·</span>
          <span class="meta-item">khoảng <strong>${totalMin} phút</strong></span>
          <span class="meta-dot">·</span>
          <span class="meta-item match-score"><svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg> Độ khớp cảm xúc 99%</span>
        </div>
      </div>
      <div class="mood-rec-actions">
        <button class="mood-action-btn primary" type="button" onclick="playMoodTracks('${mood.id}', false)">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
          <span>Phát tất cả</span>
        </button>
        <button class="mood-action-btn secondary" type="button" onclick="playMoodTracks('${mood.id}', true)" title="Phát ngẫu nhiên">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M10.59 9.17 5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z"/></svg>
          <span>Trộn bài</span>
        </button>
        <button class="mood-action-btn secondary" type="button" onclick="openAddTrackToMoodDialog('${mood.id}')" title="Thêm bài hát trên SpotiSix vào mood này">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>
          <span>Thêm bài hát</span>
        </button>
        <button class="mood-action-btn secondary" type="button" onclick="saveMoodToPlaylist('${mood.id}')" title="Lưu danh sách đề xuất này">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>
          <span>Lưu playlist</span>
        </button>
        <button class="mood-action-btn ghost" type="button" onclick="refreshMoodRecommendations('${mood.id}')" title="Đổi đề xuất">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/></svg>
          <span>Đổi đề xuất</span>
        </button>
      </div>
    </div>

    <!-- Sub filter tags -->
    <div class="mood-filter-tags-bar" role="tablist" aria-label="Bộ lọc con của tâm trạng">
      ${mood.tags.map(tag => `
        <button class="mood-filter-pill ${tag === filterTag ? 'active' : ''}" type="button" onclick="filterMoodTracks('${tag}')">
          ${tag === 'Tất cả' ? '🎵 ' + tag : tag}
        </button>
      `).join('')}
    </div>

    <!-- Tracklist Table -->
    <div class="mood-track-table">
      <div class="mood-table-head">
        <span class="col-num">#</span>
        <span class="col-title">Tiêu đề bài hát</span>
        <span class="col-album">Album</span>
        <span class="col-vibe">Gắn thẻ</span>
        <span class="col-dur">◷ Thời lượng</span>
        <span class="col-actions">Thao tác</span>
      </div>
      <div class="mood-track-list" id="mood-track-rows"></div>
    </div>
  `;

  const rowsContainer = panel.querySelector('#mood-track-rows');
  tracks.forEach((songIdx, position) => {
    const song = songs[songIdx];
    if (!song) return;
    const isPlayingThis = songIdx === state.currentSong && state.isPlaying;
    const isLiked = state.likedSongs.has(songIdx);
    const row = document.createElement('div');
    row.className = `track-item mood-track-row ${songIdx === state.currentSong ? 'playing' : ''}`;
    row.dataset.songIndex = String(songIdx);
    row.setAttribute('role', 'button');
    row.setAttribute('tabindex', '0');
    row.setAttribute('aria-label', `Phát bài ${song.title} của ${song.artist}`);

    row.innerHTML = `
      <div class="col-num">
        <span class="mood-track-num ${isPlayingThis ? 'hidden' : ''}">${position + 1}</span>
        <div class="mood-track-eq ${isPlayingThis ? '' : 'hidden'}" aria-label="Đang phát">
          <span></span><span></span><span></span>
        </div>
        <button class="mood-row-play-btn" type="button" aria-label="Phát"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></button>
      </div>
      <div class="col-title-area">
        <img class="track-thumb" src="${song.img}" alt="${song.title}"/>
        <div class="track-details">
          <p class="track-name">${song.title}</p>
          <p class="track-artist">${song.artist}</p>
        </div>
      </div>
      <div class="col-album">${getMoodTrackAlbumLabel(song)}</div>
      <div class="col-vibe">
        <span class="mood-tag-chip" style="color: ${mood.accent}; border-color: ${mood.accent}33; background: ${mood.accent}14">
          ${song.tags?.[0] || '#' + mood.name.split(' ')[0]}
        </span>
      </div>
      <div class="col-dur">${formatMoodDuration(song.duration)}</div>
      <div class="col-actions" onclick="event.stopPropagation()">
        <button class="mood-like-btn ${isLiked ? 'liked' : ''}" data-song-index="${songIdx}" type="button" onclick="toggleLike(event, ${songIdx})" aria-label="Yêu thích">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3z"/></svg>
        </button>
        <button class="mood-queue-btn" type="button" onclick="addToQueue(event, ${songIdx})" aria-label="Thêm vào hàng chờ" title="Thêm vào danh sách chờ">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>
        </button>
        <button class="mood-remove-btn" type="button" onclick="removeTrackFromMood(event, ${songIdx}, '${mood.id}')" aria-label="Xóa khỏi mood ${mood.name}" title="Xóa bài hát khỏi mood ${mood.name}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"/></svg>
        </button>
      </div>
    `;

    row.addEventListener('click', () => {
      if (window.SpotisixRecommendations) {
        void window.SpotisixRecommendations.recordRecommendedPlay(song, 'player')
          .catch(error => console.warn('Không thể lưu lượt phát từ đề xuất Player.', error));
      }
      playSong(songIdx);
    });

    row.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (window.SpotisixRecommendations) {
          void window.SpotisixRecommendations.recordRecommendedPlay(song, 'player')
            .catch(error => console.warn('Không thể lưu lượt phát từ đề xuất Player.', error));
        }
        playSong(songIdx);
      }
    });

    rowsContainer.appendChild(row);
  });
}

function renderMoodView() {
  const container = document.getElementById('view-mood-content');
  if (!container) return;
  const activeMood = moodDefinitions.find(m => m.id === activeMoodId) || moodDefinitions[0];

  container.innerHTML = `
    <!-- Mood Hub Hero -->
    <section class="mood-view-hero" style="background: linear-gradient(180deg, ${activeMood.accent}22 0%, transparent 100%)">
      <div class="mood-view-hero-content">
        <span class="mood-section-badge">Khám phá tâm trạng</span>
        <h1>Âm Nhạc Theo Cảm Xúc Của Bạn</h1>
        <p>Bất kể tâm trạng của bạn hôm nay ra sao — thư thái, cháy hết mình trong phòng tập hay cần tập trung cao độ — SpotiSix luôn có playlist hoàn hảo dành cho bạn.</p>
        
        <!-- Mood Quick Category Filter -->
        <div class="mood-hub-pills">
          ${moodDefinitions.map(m => `
            <button class="mood-hub-pill ${m.id === activeMoodId ? 'active' : ''}" style="${m.id === activeMoodId ? `border-color: ${m.accent}; background: ${m.accent}22; color: #fff;` : ''}" onclick="setActiveMood('${m.id}', true)">
              <span>${m.emoji}</span>
              <strong>${m.name}</strong>
            </button>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- All Moods Grid -->
    <section class="mood-grid-section">
      <div class="section-title-row">
        <div>
          <h2>Chọn tâm trạng của bạn</h2>
          <p class="section-subtitle">Chạm vào bất kỳ thẻ tâm trạng nào để cập nhật danh sách đề xuất ngay lập tức</p>
        </div>
      </div>
      <div class="mood-cards-grid">
        ${moodDefinitions.map(mood => {
    const isSelected = mood.id === activeMoodId;
    return `
            <div class="mood-card ${isSelected ? 'active' : ''}" data-mood-id="${mood.id}" tabindex="0" onclick="setActiveMood('${mood.id}', true)" style="--mood-gradient: ${mood.gradient}; --mood-accent: ${mood.accent}; --mood-glow: ${mood.glow};">
              <div class="mood-card-aura" aria-hidden="true"></div>
              <div class="mood-card-top">
                <div class="mood-card-icon-wrap" style="color: ${mood.accent}">${mood.iconSvg}</div>
                <span class="mood-card-badge">${mood.badge}</span>
              </div>
              <div class="mood-card-body">
                <h3 class="mood-card-title">${mood.name}</h3>
                <p class="mood-card-tagline">${mood.tagline}</p>
              </div>
              <div class="mood-card-footer">
                <span class="mood-card-selected-tag">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
                  Đang chọn
                </span>
                <button class="mood-card-play-btn" type="button" aria-label="Phát ngay" onclick="event.stopPropagation(); setActiveMood('${mood.id}', true); playMoodTracks('${mood.id}', false)">
                  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                </button>
              </div>
            </div>
          `;
  }).join('')}
      </div>
    </section>

    <!-- Detailed Recommendations in Mood Hub -->
    <section class="mood-hub-rec-section">
      <div id="mood-hub-recommendations-panel" class="mood-recommendations-panel">
        <!-- Rendered below -->
      </div>
    </section>
  `;

  const hubPanel = container.querySelector('#mood-hub-recommendations-panel');
  if (hubPanel) {
    const tracks = getMoodTrackIndices(activeMoodId, activeMoodFilterTag);
    const totalSeconds = tracks.reduce((acc, idx) => acc + (songs[idx]?.duration || 0), 0);
    const totalMin = Math.round(totalSeconds / 60);

    hubPanel.style.setProperty('--active-mood-accent', activeMood.accent);
    hubPanel.style.setProperty('--active-mood-gradient', activeMood.gradient);
    hubPanel.style.setProperty('--active-mood-glow', activeMood.glow);

    hubPanel.innerHTML = `
      <div class="mood-rec-backdrop" aria-hidden="true"></div>
      <div class="mood-rec-header">
        <div class="mood-rec-art" style="background: ${activeMood.gradient}; box-shadow: 0 10px 30px ${activeMood.glow};">
          <div class="mood-rec-art-icon" style="color: #fff;">${activeMood.iconSvg}</div>
          <span class="mood-rec-art-emoji">${activeMood.emoji}</span>
        </div>
        <div class="mood-rec-info">
          <h2 class="mood-rec-title">Giai Điệu ${activeMood.name}</h2>
          <p class="mood-rec-desc">${activeMood.description}</p>
          <div class="mood-rec-meta">
            <span class="meta-item"><strong>${tracks.length}</strong> bài hát</span>
            <span class="meta-dot">·</span>
            <span class="meta-item">khoảng <strong>${totalMin} phút</strong></span>
            <span class="meta-dot">·</span>
            <span class="meta-item match-score"><svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg> Độ khớp cảm xúc 99%</span>
          </div>
        </div>
        <div class="mood-rec-actions">
          <button class="mood-action-btn primary" type="button" onclick="playMoodTracks('${activeMood.id}', false)">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
            <span>Phát tất cả</span>
          </button>
          <button class="mood-action-btn secondary" type="button" onclick="playMoodTracks('${activeMood.id}', true)">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M10.59 9.17 5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z"/></svg>
            <span>Trộn bài</span>
          </button>
          <button class="mood-action-btn secondary" type="button" onclick="openAddTrackToMoodDialog('${activeMood.id}')" title="Thêm bài hát trên SpotiSix vào mood này">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>
            <span>Thêm bài hát</span>
          </button>
          <button class="mood-action-btn secondary" type="button" onclick="saveMoodToPlaylist('${activeMood.id}')">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>
            <span>Lưu playlist</span>
          </button>
          <button class="mood-action-btn ghost" type="button" onclick="refreshMoodRecommendations('${activeMood.id}')">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/></svg>
            <span>Đổi đề xuất</span>
          </button>
        </div>
      </div>
      <div class="mood-track-table">
        <div class="mood-table-head">
          <span class="col-num">#</span>
          <span class="col-title">Tiêu đề bài hát</span>
          <span class="col-album">Album</span>
          <span class="col-vibe">Gắn thẻ</span>
          <span class="col-dur">◷ Thời lượng</span>
          <span class="col-actions">Thao tác</span>
        </div>
        <div class="mood-track-list">
          ${tracks.map((songIdx, position) => {
      const song = songs[songIdx];
      if (!song) return '';
      const isPlayingThis = songIdx === state.currentSong && state.isPlaying;
      const isLiked = state.likedSongs.has(songIdx);
      return `
              <div class="track-item mood-track-row ${songIdx === state.currentSong ? 'playing' : ''}" data-song-index="${songIdx}" onclick="playSong(${songIdx})">
                <div class="col-num">
                  <span class="mood-track-num ${isPlayingThis ? 'hidden' : ''}">${position + 1}</span>
                  <div class="mood-track-eq ${isPlayingThis ? '' : 'hidden'}" aria-label="Đang phát"><span></span><span></span><span></span></div>
                  <button class="mood-row-play-btn" type="button" aria-label="Phát"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></button>
                </div>
                <div class="col-title-area">
                  <img class="track-thumb" src="${song.img}" alt="${song.title}"/>
                  <div class="track-details">
                    <p class="track-name">${song.title}</p>
                    <p class="track-artist">${song.artist}</p>
                  </div>
                </div>
                <div class="col-album">${getMoodTrackAlbumLabel(song)}</div>
                <div class="col-vibe">
                  <span class="mood-tag-chip" style="color: ${activeMood.accent}; border-color: ${activeMood.accent}33; background: ${activeMood.accent}14">
                    ${song.tags?.[0] || '#' + activeMood.name.split(' ')[0]}
                  </span>
                </div>
                <div class="col-dur">${formatMoodDuration(song.duration)}</div>
                <div class="col-actions" onclick="event.stopPropagation()">
                  <button class="mood-like-btn ${isLiked ? 'liked' : ''}" data-song-index="${songIdx}" type="button" onclick="toggleLike(event, ${songIdx})" aria-label="Yêu thích">
                    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3z"/></svg>
                  </button>
                  <button class="mood-queue-btn" type="button" onclick="addToQueue(event, ${songIdx})" aria-label="Thêm vào hàng chờ">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>
                  </button>
                  <button class="mood-remove-btn" type="button" onclick="removeTrackFromMood(event, ${songIdx}, '${activeMood.id}')" aria-label="Xóa khỏi mood ${activeMood.name}" title="Xóa bài hát khỏi mood ${activeMood.name}">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"/></svg>
                  </button>
                </div>
              </div>
            `;
    }).join('')}
        </div>
      </div>
    `;
  }
}

function initializePlaylistFeatures() {
  try {
    const storedPlaylists = JSON.parse(localStorage.getItem(playlistStorageKey) || '[]');
    if (Array.isArray(storedPlaylists)) {
      userPlaylists = storedPlaylists
        .filter(item => item && typeof item.id === 'string' && typeof item.name === 'string' && Array.isArray(item.tracks) && item.id !== FAVORITE_PLAYLIST_ID)
        .map(item => ({
          id: item.id,
          name: item.name.trim().slice(0, 40),
          tracks: item.tracks.filter(index => Number.isInteger(index) && index >= 0),
          cover: typeof item.cover === 'string' ? item.cover : 'album_lumina.jpg',
          custom: true,
        }))
        .filter(item => item.name);
    }
    const liked = JSON.parse(localStorage.getItem(likedSongsStorageKey) || '[]');
    if (Array.isArray(liked)) {
      state.likedSongs = new Set(liked.map(Number).filter(index => Number.isInteger(index) && index >= 0));
    }
    const storedPinned = JSON.parse(localStorage.getItem(pinnedPlaylistsStorageKey) || '[]');
    if (Array.isArray(storedPinned)) {
      pinnedPlaylistIds = new Set(storedPinned);
    }
    const storedRemoved = JSON.parse(localStorage.getItem(removedDefaultPlaylistsStorageKey) || '[]');
    if (Array.isArray(storedRemoved)) {
      removedDefaultPlaylistIds = new Set(storedRemoved);
    }
  } catch (error) {
    console.error('Không thể đọc playlist hoặc bài hát yêu thích đã lưu.', error);
  }

  // Setup playlist context menu listeners once
  const contextMenu = document.getElementById('playlist-context-menu');
  if (contextMenu && !contextMenu.dataset.initialized) {
    contextMenu.dataset.initialized = 'true';
    contextMenu.querySelectorAll('.context-menu-item').forEach(item => {
      item.addEventListener('click', (e) => {
        e.stopPropagation();
        const action = item.dataset.action;
        handlePlaylistContextAction(action);
      });
    });
    window.addEventListener('click', (e) => {
      if (!e.target.closest('#playlist-context-menu') && !e.target.closest('.playlist-more-btn') && !e.target.closest('.lib-card-more-btn')) {
        closePlaylistContextMenu();
      }
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closePlaylistContextMenu();
      }
    });
    window.addEventListener('scroll', closePlaylistContextMenu, true);
  }

  // Setup track context menu listeners once
  const trackContextMenu = document.getElementById('track-context-menu');
  if (trackContextMenu && !trackContextMenu.dataset.initialized) {
    trackContextMenu.dataset.initialized = 'true';
    trackContextMenu.querySelectorAll('.context-menu-item').forEach(item => {
      item.addEventListener('click', (e) => {
        e.stopPropagation();
        const action = item.dataset.action;
        handleTrackContextAction(action);
      });
    });
    window.addEventListener('click', (e) => {
      if (!e.target.closest('#track-context-menu') && !e.target.closest('.playlist-row-more')) {
        closeTrackContextMenu();
      }
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeTrackContextMenu();
      }
    });
    window.addEventListener('scroll', closeTrackContextMenu, true);
  }

  // Setup playlist dialog form listener
  const playlistForm = document.getElementById('playlist-form');
  if (playlistForm && !playlistForm.dataset.initialized) {
    playlistForm.dataset.initialized = 'true';
    playlistForm.addEventListener('submit', createPlaylist);
  }

  const selected = allPlaylists().find(playlist => playlist.id === activePlaylistId) || allPlaylists()[0] || defaultPlaylists[0];
  state.playbackQueue = [...(selected?.tracks || defaultPlaylists[0].tracks)];
  document.body.classList.remove('playlist-mode');
  document.body.classList.add('home-dashboard');
  const sortLabel = document.querySelector('.playlist-sort-control span');
  if (sortLabel) {
    sortLabel.id = 'playlist-sort-button';
    sortLabel.classList.add('playlist-sort-button');
    sortLabel.setAttribute('role', 'button');
    sortLabel.tabIndex = 0;
    sortLabel.setAttribute('aria-label', 'Sắp xếp bài hát trong playlist');
    sortLabel.addEventListener('click', sortActivePlaylist);
    sortLabel.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        sortActivePlaylist();
      }
    });
  }
  document.querySelectorAll('.library-filter').forEach((button, index) => {
    button.addEventListener('click', () => {
      const type = button.id?.replace('lib-filter-', '') || ['playlists', 'songs', 'artists', 'albums'][index] || 'playlists';
      selectSidebarLibraryFilter(type);
    });
  });
  document.querySelector('.library-sort button:first-child')?.addEventListener('click', () => {
    selectSidebarLibraryFilter('songs');
    toggleLibrarySearch();
  });
  renderPlaylistCollections();
  renderActivePlaylist();
  renderLocalLibraryTracks();
}

let currentSidebarFilter = 'playlists';

window.selectSidebarLibraryFilter = function selectSidebarLibraryFilter(type) {
  currentSidebarFilter = type;
  document.querySelectorAll('.library-filter').forEach(btn => {
    btn.classList.toggle('active', btn.id === `lib-filter-${type}`);
  });
  if (type === 'songs') {
    renderSidebarSongs();
  } else if (type === 'playlists') {
    renderPlaylistCollections();
  } else if (type === 'artists') {
    renderSidebarArtists();
  } else if (type === 'albums') {
    renderSidebarAlbums();
  }
};

function renderSidebarSongs() {
  const sidebar = document.getElementById('sidebar-playlists');
  if (!sidebar) return;
  sidebar.replaceChildren();
  songs.forEach((song, idx) => {
    const isCurrent = idx === state.currentSong;
    const item = document.createElement('div');
    item.className = `playlist-item sidebar-song-item ${isCurrent ? 'active-playlist' : ''}`;
    item.setAttribute('role', 'button');
    item.tabIndex = 0;
    item.addEventListener('click', () => {
      playSong(idx);
      renderSidebarSongs();
    });
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        playSong(idx);
        renderSidebarSongs();
      }
    });

    const cover = document.createElement('img');
    cover.className = 'playlist-thumb';
    cover.src = song.img || 'quan-son-tu.jpg';
    cover.alt = '';

    const info = document.createElement('span');
    info.className = 'playlist-info';
    const title = document.createElement('span');
    title.className = 'playlist-name';
    title.title = song.title;
    title.textContent = song.title;

    const subtitle = document.createElement('span');
    subtitle.className = 'playlist-meta';
    subtitle.textContent = `Bài hát · ${song.artist}`;
    info.append(title, subtitle);

    item.append(cover, info);
    sidebar.appendChild(item);
  });
}

function renderSidebarArtists() {
  const sidebar = document.getElementById('sidebar-playlists');
  if (!sidebar) return;
  sidebar.replaceChildren();
  const seenArtists = new Map();
  songs.forEach((song, idx) => {
    const artistName = song.artist || 'Không rõ';
    if (!seenArtists.has(artistName)) {
      seenArtists.set(artistName, { song, idx });
    }
  });

  seenArtists.forEach(({ song, idx }, artistName) => {
    const item = document.createElement('div');
    item.className = 'playlist-item sidebar-artist-item';
    item.setAttribute('role', 'button');
    item.tabIndex = 0;
    item.onclick = () => playSong(idx);

    const avatar = document.createElement('img');
    avatar.className = 'playlist-thumb artist-avatar';
    avatar.style.borderRadius = '50%';
    avatar.src = song.img || 'quan-son-tu.jpg';
    avatar.alt = '';

    const info = document.createElement('span');
    info.className = 'playlist-info';
    const title = document.createElement('span');
    title.className = 'playlist-name';
    title.textContent = artistName;
    const meta = document.createElement('span');
    meta.className = 'playlist-meta';
    meta.textContent = 'Nghệ sĩ · SpotiSix';

    info.append(title, meta);
    item.append(avatar, info);
    sidebar.appendChild(item);
  });
}

function renderSidebarAlbums() {
  const sidebar = document.getElementById('sidebar-playlists');
  if (!sidebar) return;
  sidebar.replaceChildren();
  const seenAlbums = new Map();
  songs.forEach((song, idx) => {
    const albumName = song.album || 'Khác';
    if (!seenAlbums.has(albumName)) {
      seenAlbums.set(albumName, { song, idx });
    }
  });

  seenAlbums.forEach(({ song, idx }, albumName) => {
    const item = document.createElement('div');
    item.className = 'playlist-item sidebar-album-item';
    item.setAttribute('role', 'button');
    item.tabIndex = 0;
    item.onclick = () => playSong(idx);

    const cover = document.createElement('img');
    cover.className = 'playlist-thumb';
    cover.src = song.img || 'quan-son-tu.jpg';
    cover.alt = '';

    const info = document.createElement('span');
    info.className = 'playlist-info';
    const title = document.createElement('span');
    title.className = 'playlist-name';
    title.textContent = albumName;
    const meta = document.createElement('span');
    meta.className = 'playlist-meta';
    meta.textContent = `Album · ${song.artist}`;

    info.append(title, meta);
    item.append(cover, info);
    sidebar.appendChild(item);
  });
}

function allPlaylists() {
  const favoritePl = getFavoritePlaylist();
  const visibleDefaults = defaultPlaylists.filter(playlist => playlist.id !== FAVORITE_PLAYLIST_ID && !removedDefaultPlaylistIds.has(playlist.id));
  const list = [favoritePl, ...visibleDefaults, ...userPlaylists];
  return list.sort((a, b) => {
    if (a.id === FAVORITE_PLAYLIST_ID) return -1;
    if (b.id === FAVORITE_PLAYLIST_ID) return 1;
    const aPinned = pinnedPlaylistIds.has(a.id) ? 1 : 0;
    const bPinned = pinnedPlaylistIds.has(b.id) ? 1 : 0;
    return bPinned - aPinned;
  });
}

function persistUserPlaylists() {
  localStorage.setItem(playlistStorageKey, JSON.stringify(userPlaylists.filter(playlist => !playlist.temporary)));
}

function persistPinnedPlaylists() {
  localStorage.setItem(pinnedPlaylistsStorageKey, JSON.stringify([...pinnedPlaylistIds]));
}

function persistRemovedDefaultPlaylists() {
  localStorage.setItem(removedDefaultPlaylistsStorageKey, JSON.stringify([...removedDefaultPlaylistIds]));
}

function renderPlaylistCollections() {
  const sidebar = document.getElementById('sidebar-playlists');
  if (sidebar) {
    sidebar.replaceChildren();
    allPlaylists().forEach((playlist) => {
      const isPinned = pinnedPlaylistIds.has(playlist.id);
      const button = document.createElement('div');
      button.className = `playlist-item${playlist.id === activePlaylistId ? ' active-playlist' : ''}`;
      button.dataset.playlistId = playlist.id;
      button.dataset.playlistName = playlist.name.toLowerCase();
      button.setAttribute('role', 'button');
      button.tabIndex = 0;

      button.addEventListener('click', (e) => {
        if (e.target.closest('.playlist-more-btn')) return;
        openPlaylist(playlist.id);
      });
      button.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          if (e.target.closest('.playlist-more-btn')) return;
          e.preventDefault();
          openPlaylist(playlist.id);
        }
      });
      button.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        e.stopPropagation();
        openPlaylistContextMenu(e, playlist, button);
      });

      const cover = document.createElement('img');
      cover.className = 'playlist-thumb';
      cover.src = playlist.cover;
      cover.alt = '';

      const info = document.createElement('span');
      info.className = 'playlist-info';
      const title = document.createElement('span');
      title.className = 'playlist-name';
      title.title = playlist.name;
      if (isPinned) {
        const pinIcon = document.createElement('span');
        pinIcon.className = 'playlist-pinned-badge';
        pinIcon.title = 'Đã ghim';
        pinIcon.innerHTML = `<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><line x1="12" y1="17" x2="12" y2="22" stroke="currentColor" stroke-width="2"></line><path d="M5 17h14v-2l-2-2V5a2 2 0 0 0-2-2h-6a2 2 0 0 0-2 2v8l-2 2v2z" fill="currentColor"></path></svg>`;
        title.appendChild(pinIcon);
      }
      title.appendChild(document.createTextNode(playlist.name));

      const subtitle = document.createElement('span');
      subtitle.className = 'playlist-meta';
      subtitle.textContent = `Danh sách phát · ${countPlaylistTracks(playlist.tracks, songs)} bài`;
      info.append(title, subtitle);

      const moreBtn = document.createElement('button');
      moreBtn.type = 'button';
      moreBtn.className = 'playlist-more-btn';
      moreBtn.setAttribute('aria-label', `Tùy chọn playlist ${playlist.name}`);
      moreBtn.title = 'Tùy chọn';
      moreBtn.innerHTML = `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>`;
      moreBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        openPlaylistContextMenu(e, playlist, moreBtn);
      });

      button.append(cover, info, moreBtn);
      sidebar.append(button);
    });
  }

  const libraryGrid = document.querySelector('#lib-playlists .lib-grid');
  if (libraryGrid) {
    libraryGrid.replaceChildren();
    allPlaylists().forEach(playlist => {
      const isPinned = pinnedPlaylistIds.has(playlist.id);
      const card = document.createElement('div');
      card.className = 'lib-card';
      card.setAttribute('role', 'button');
      card.tabIndex = 0;

      card.addEventListener('click', (e) => {
        if (e.target.closest('.lib-card-more-btn')) return;
        openPlaylist(playlist.id);
      });
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          if (e.target.closest('.lib-card-more-btn')) return;
          e.preventDefault();
          openPlaylist(playlist.id);
        }
      });
      card.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        e.stopPropagation();
        openPlaylistContextMenu(e, playlist, card);
      });

      const cover = document.createElement('img');
      cover.className = 'lib-card-img';
      cover.src = playlist.cover;
      cover.alt = '';

      const title = document.createElement('span');
      title.className = 'lib-card-name';
      if (isPinned) {
        const pinIcon = document.createElement('span');
        pinIcon.className = 'playlist-pinned-badge';
        pinIcon.title = 'Đã ghim';
        pinIcon.innerHTML = `<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><line x1="12" y1="17" x2="12" y2="22" stroke="currentColor" stroke-width="2"></line><path d="M5 17h14v-2l-2-2V5a2 2 0 0 0-2-2h-6a2 2 0 0 0-2 2v8l-2 2v2z" fill="currentColor"></path></svg>`;
        title.appendChild(pinIcon);
      }
      title.appendChild(document.createTextNode(playlist.name));

      const subtitle = document.createElement('span');
      subtitle.className = 'lib-card-sub';
      subtitle.textContent = `Playlist · ${countPlaylistTracks(playlist.tracks, songs)} bài`;

      const moreBtn = document.createElement('button');
      moreBtn.type = 'button';
      moreBtn.className = 'lib-card-more-btn';
      moreBtn.setAttribute('aria-label', `Tùy chọn playlist ${playlist.name}`);
      moreBtn.title = 'Tùy chọn';
      moreBtn.innerHTML = `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>`;
      moreBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        openPlaylistContextMenu(e, playlist, moreBtn);
      });

      card.append(cover, title, subtitle, moreBtn);
      libraryGrid.append(card);
    });
  }

  setupAlbumContextMenu();
  renderProfileCollections();
}

function openPlaylistContextMenu(e, playlist, anchorElement = null) {
  currentContextMenuTarget = playlist;
  const menu = document.getElementById('playlist-context-menu');
  if (!menu) return;

  const isPinned = pinnedPlaylistIds.has(playlist.id);
  const pinLabel = menu.querySelector('[data-action="pin"] .context-menu-label');
  if (pinLabel) {
    pinLabel.textContent = isPinned ? 'Bỏ ghim khỏi thư viện' : (playlist.isAlbum ? 'Ghim album' : 'Ghim album / playlist');
  }

  const deleteBtn = menu.querySelector('[data-action="delete"]');
  if (deleteBtn) {
    deleteBtn.style.display = playlist.id === FAVORITE_PLAYLIST_ID ? 'none' : 'flex';
  }

  document.querySelectorAll('.playlist-item.menu-active, .lib-card.menu-active').forEach(el => el.classList.remove('menu-active'));
  if (anchorElement) {
    const parentItem = anchorElement.closest('.playlist-item, .lib-card');
    if (parentItem) parentItem.classList.add('menu-active');
  }

  menu.classList.remove('hidden');

  let left = 0;
  let top = 0;

  if (e && typeof e.clientX === 'number' && e.clientX > 0 && e.type === 'contextmenu') {
    left = e.clientX;
    top = e.clientY;
  } else if (anchorElement) {
    const rect = anchorElement.getBoundingClientRect();
    left = rect.right - 215;
    top = rect.bottom + 6;
  } else if (e && typeof e.clientX === 'number' && e.clientX > 0) {
    left = e.clientX;
    top = e.clientY;
  } else {
    left = window.innerWidth / 2 - 100;
    top = window.innerHeight / 2 - 100;
  }

  const menuWidth = 220;
  const menuHeight = 220;
  if (left + menuWidth > window.innerWidth - 10) {
    left = window.innerWidth - menuWidth - 10;
  }
  if (left < 10) left = 10;

  if (top + menuHeight > window.innerHeight - 10) {
    top = window.innerHeight - menuHeight - 10;
  }
  if (top < 10) top = 10;

  menu.style.left = `${left}px`;
  menu.style.top = `${top}px`;
}

function closePlaylistContextMenu() {
  const menu = document.getElementById('playlist-context-menu');
  if (menu) {
    menu.classList.add('hidden');
  }
  document.querySelectorAll('.playlist-item.menu-active, .lib-card.menu-active').forEach(el => el.classList.remove('menu-active'));
  currentContextMenuTarget = null;
}

function handlePlaylistContextAction(action) {
  const playlist = currentContextMenuTarget;
  closePlaylistContextMenu();
  if (!playlist) return;

  switch (action) {
    case 'pin': {
      if (pinnedPlaylistIds.has(playlist.id)) {
        pinnedPlaylistIds.delete(playlist.id);
        persistPinnedPlaylists();
        renderPlaylistCollections();
        showAppToast(`Đã bỏ ghim “${playlist.name}”.`);
      } else {
        pinnedPlaylistIds.add(playlist.id);
        persistPinnedPlaylists();
        renderPlaylistCollections();
        showAppToast(`Đã ghim “${playlist.name}” lên đầu thư viện.`);
      }
      break;
    }

    case 'queue': {
      const tracks = playlist.tracks || [];
      if (tracks.length > 0) {
        state.playbackQueue.push(...tracks);
        buildQueuePanel();
        buildUpNext();
        showAppToast(`Đã thêm ${tracks.length} bài hát từ “${playlist.name}” vào hàng chờ.`);
      } else {
        showAppToast(`Playlist “${playlist.name}” không có bài hát nào.`);
      }
      break;
    }

    case 'download': {
      const tracks = playlist.tracks || [];
      const localFiles = tracks.map(idx => songs[idx]).filter(song => song && song.audioSrc);
      if (localFiles.length > 0) {
        localFiles.forEach(song => {
          const a = document.createElement('a');
          a.href = song.audioSrc;
          a.download = `${song.title}.mp3`;
          document.body.appendChild(a);
          a.click();
          a.remove();
        });
        showAppToast(`Đã tải xuống ${localFiles.length} bài hát từ “${playlist.name}”.`);
      } else {
        showAppToast(`Playlist “${playlist.name}” chưa có tệp âm thanh ngoại tuyến để tải.`);
      }
      break;
    }

    case 'share': {
      const url = new URL(window.location.href);
      url.searchParams.set('playlist', playlist.id);
      const shareUrl = url.toString();
      if (navigator.clipboard) {
        navigator.clipboard.writeText(shareUrl).then(() => {
          showAppToast(`Đã sao chép liên kết chia sẻ “${playlist.name}”!`);
        }).catch(() => {
          showAppToast(`Liên kết: ${shareUrl}`);
        });
      } else {
        showAppToast(`Liên kết: ${shareUrl}`);
      }
      break;
    }

    case 'delete': {
      if (playlist.id === FAVORITE_PLAYLIST_ID) {
        showAppToast('Không thể xóa Bài hát yêu thích.');
        return;
      }
      if (!window.confirm(`Bạn có chắc chắn muốn xóa "${playlist.name}" khỏi thư viện?`)) return;
      if (playlist.isAlbum) {
        removedDefaultPlaylistIds.add(playlist.id);
        persistRemovedDefaultPlaylists();
        pinnedPlaylistIds.delete(playlist.id);
        persistPinnedPlaylists();
        const albumEl = document.querySelector(`#lib-albums .lib-card[data-album-id="${playlist.id}"]`);
        if (albumEl) albumEl.remove();
        showAppToast(`Đã xóa album “${playlist.name}” khỏi thư viện.`);
        return;
      }

      if (playlist.custom) {
        userPlaylists = userPlaylists.filter(p => p.id !== playlist.id);
        persistUserPlaylists();
      } else {
        removedDefaultPlaylistIds.add(playlist.id);
        persistRemovedDefaultPlaylists();
      }
      pinnedPlaylistIds.delete(playlist.id);
      persistPinnedPlaylists();

      if (activePlaylistId === playlist.id) {
        const remaining = allPlaylists();
        activePlaylistId = remaining[0]?.id || 'vi';
        openPlaylist(activePlaylistId);
      }
      renderPlaylistCollections();
      showAppToast(`Đã xóa “${playlist.name}” khỏi thư viện.`);
      break;
    }
  }
}

let currentTrackMenuSongIndex = null;

function openTrackContextMenu(e, songIndex, anchorElement = null) {
  currentTrackMenuSongIndex = Number(songIndex);
  const menu = document.getElementById('track-context-menu');
  if (!menu) return;

  const song = songs[songIndex];
  if (!song) return;

  const isLiked = state.likedSongs.has(songIndex);
  const likeLabel = menu.querySelector('[data-action="track-like"] .context-menu-label');
  if (likeLabel) {
    likeLabel.textContent = isLiked ? 'Bỏ yêu thích' : 'Yêu thích';
  }

  const playlist = activePlaylist();
  const removeLabel = menu.querySelector('[data-action="track-remove"] .context-menu-label');
  if (removeLabel) {
    if (playlist.id === FAVORITE_PLAYLIST_ID || playlist.isFavorite) {
      removeLabel.textContent = 'Xóa khỏi Bài hát yêu thích';
    } else {
      removeLabel.textContent = 'Xóa khỏi playlist';
    }
  }
  const editMoodItem = menu.querySelector('[data-action="track-edit-mood"]');
  if (editMoodItem) {
    const sessionUserId = getMongoSession()?.user?.id;
    const canEditMood = song.publishedTrackId
      && song.uploaderId
      && String(song.uploaderId) === String(sessionUserId);
    editMoodItem.classList.toggle('hidden', !canEditMood);
  }

  menu.classList.remove('hidden');

  let left = 0;
  let top = 0;

  if (anchorElement) {
    const rect = anchorElement.getBoundingClientRect();
    left = rect.right - 215;
    top = rect.bottom + 6;
  } else if (e && typeof e.clientX === 'number' && e.clientX > 0) {
    left = e.clientX;
    top = e.clientY;
  } else {
    left = window.innerWidth / 2 - 100;
    top = window.innerHeight / 2 - 100;
  }

  const menuWidth = 220;
  const menuHeight = 205;
  if (left + menuWidth > window.innerWidth - 10) {
    left = window.innerWidth - menuWidth - 10;
  }
  if (left < 10) left = 10;

  if (top + menuHeight > window.innerHeight - 10) {
    top = window.innerHeight - menuHeight - 10;
  }
  if (top < 10) top = 10;

  menu.style.left = `${left}px`;
  menu.style.top = `${top}px`;
}

function closeTrackContextMenu() {
  const menu = document.getElementById('track-context-menu');
  if (menu) menu.classList.add('hidden');
  currentTrackMenuSongIndex = null;
}

function handleTrackContextAction(action) {
  const songIndex = currentTrackMenuSongIndex;
  closeTrackContextMenu();
  if (songIndex === null || songIndex === undefined || isNaN(songIndex)) return;
  const song = songs[songIndex];
  if (!song) return;

  switch (action) {
    case 'track-queue':
      addToQueue(null, songIndex);
      break;
    case 'track-like':
      toggleLike(null, songIndex);
      break;
    case 'track-edit-mood':
      openTrackMoodDialog(songIndex);
      break;
    case 'track-remove':
      removeSongFromPlaylist(null, songIndex);
      break;
  }
}

function setupAlbumContextMenu() {
  const albumCards = document.querySelectorAll('#lib-albums .lib-card');
  albumCards.forEach((card, index) => {
    const titleEl = card.querySelector('.lib-card-name');
    const name = titleEl ? titleEl.textContent.trim() : `Album ${index + 1}`;
    const id = `album-${name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`;
    card.dataset.albumId = id;

    if (removedDefaultPlaylistIds.has(id)) {
      card.remove();
      return;
    }

    const albumTracks = songs
      .map((s, idx) => ({ s, idx }))
      .filter(({ s }) => s.album && s.album.toLowerCase() === name.toLowerCase())
      .map(({ idx }) => idx);

    const albumObj = {
      id,
      name,
      cover: card.querySelector('img')?.src || 'album_lumina.jpg',
      tracks: albumTracks.length > 0 ? albumTracks : [index % songs.length],
      isAlbum: true,
      custom: false
    };

    if (!card.querySelector('.lib-card-more-btn')) {
      const moreBtn = document.createElement('button');
      moreBtn.type = 'button';
      moreBtn.className = 'lib-card-more-btn';
      moreBtn.setAttribute('aria-label', `Tùy chọn cho album ${name}`);
      moreBtn.title = 'Tùy chọn';
      moreBtn.innerHTML = `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>`;
      moreBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        openPlaylistContextMenu(e, albumObj, moreBtn);
      });
      card.appendChild(moreBtn);
    }

    card.oncontextmenu = (e) => {
      e.preventDefault();
      e.stopPropagation();
      openPlaylistContextMenu(e, albumObj, card);
    };
  });
}

renderProfileCollections();

function renderProfileCollections() {
  const stats = document.querySelectorAll('.profile-stats > div strong');
  if (stats[0]) stats[0].textContent = String(allPlaylists().length);
  if (stats[1]) stats[1].textContent = String(followedArtists.size);

  const followedList = document.querySelector('.profile-followed-artists');
  if (followedList) {
    followedList.replaceChildren();
    document.querySelectorAll('#lib-artists .artist-row').forEach(row => {
      const name = row.querySelector('.artist-name').textContent;
      if (!followedArtists.has(name)) return;
      const article = document.createElement('article');
      const image = document.createElement('img');
      image.src = row.querySelector('.artist-avatar').src;
      image.alt = name;
      const title = document.createElement('span');
      title.textContent = name;
      const label = document.createElement('small');
      label.textContent = 'Nghệ sĩ';
      article.append(image, title, label);
      followedList.append(article);
    });
  }

  const profilePlaylists = document.querySelector('.profile-playlists');
  if (profilePlaylists) {
    profilePlaylists.replaceChildren();
    allPlaylists().forEach(playlist => {
      const button = document.createElement('button');
      button.type = 'button';
      button.addEventListener('click', () => {
        openPlaylist(playlist.id);
        playActivePlaylist();
      });
      const name = document.createElement('span');
      name.textContent = playlist.name;
      const count = document.createElement('span');
      count.textContent = `${countPlaylistTracks(playlist.tracks, songs)} bài`;
      button.append(name, count);
      profilePlaylists.append(button);
    });
  }
}

function updateArtistFollowButtons() {
  document.querySelectorAll('#lib-artists .artist-row').forEach(row => {
    const name = row.querySelector('.artist-name').textContent;
    const button = row.querySelector('.follow-btn');
    const isFollowing = followedArtists.has(name);
    button.classList.toggle('following', isFollowing);
    button.textContent = isFollowing ? 'Đang theo dõi' : 'Theo dõi';
    button.setAttribute('aria-pressed', String(isFollowing));
  });
}

function toggleArtistFollow(button) {
  const name = button.closest('.artist-row').querySelector('.artist-name').textContent;
  if (followedArtists.has(name)) {
    followedArtists.delete(name);
  } else {
    followedArtists.add(name);
  }
  localStorage.setItem(followedArtistsStorageKey, JSON.stringify([...followedArtists]));
  updateArtistFollowButtons();
  renderProfileCollections();
}

function activePlaylist() {
  return allPlaylists().find(playlist => playlist.id === activePlaylistId) || defaultPlaylists[0];
}

function openPlaylist(id) {
  const playlist = allPlaylists().find(item => item.id === id);
  if (!playlist) return;
  showView('home');
  activePlaylistId = playlist.id;
  state.playbackQueue = [...playlist.tracks];
  state.queuePosition = 0;
  playlistSortMode = 'custom';
  activeTrackOrder = null;
  document.body.classList.add('playlist-mode');
  document.body.classList.remove('home-dashboard');
  document.querySelectorAll('.playlist-item').forEach(item => {
    item.classList.toggle('active-playlist', item.dataset.playlistId === playlist.id);
  });
  document.querySelectorAll('.playlist-sort-control').forEach(control => {
    control.classList.remove('sort-ascending');
  });
  const sortButton = document.getElementById('playlist-sort-button');
  if (sortButton) sortButton.textContent = 'Thứ tự tùy chỉnh';
  renderActivePlaylist();
  buildQueuePanel();
}

function renderActivePlaylist() {
  const playlist = activePlaylist();
  const tracks = activeTrackOrder || playlist.tracks;
  const heading = document.getElementById('playlist-heading');
  if (heading) heading.textContent = playlist.name;
  const addTracksButton = document.getElementById('playlist-add-tracks');
  if (addTracksButton) {
    addTracksButton.hidden = !playlist.custom || playlist.isFavorite || playlist.temporary;
  }

  const typeLabel = document.querySelector('.playlist-type');
  if (typeLabel) {
    typeLabel.textContent = playlist.isFavorite ? 'Danh sách phát đặc biệt' : (playlist.custom ? 'Danh sách phát cá nhân' : 'Danh sách phát công khai');
  }

  document.querySelectorAll('.playlist-cover-collage img').forEach((image, index) => {
    if (playlist.isFavorite) {
      image.src = playlist.cover;
    } else {
      const songIndex = tracks[index % Math.max(tracks.length, 1)];
      image.src = tracks.length ? (songs[songIndex]?.img || playlist.cover) : playlist.cover;
    }
  });

  const trackRowsContainer = document.getElementById('playlist-track-rows');
  if (trackRowsContainer) {
    trackRowsContainer.replaceChildren();
  }

  const count = tracks.length;
  const totalSeconds = tracks.reduce((total, index) => total + (songs[index]?.duration || 0), 0);
  const owner = document.querySelector('.playlist-owner');
  if (owner) {
    owner.replaceChildren();
    const avatar = document.createElement('span');
    avatar.className = 'owner-avatar';
    avatar.textContent = playlist.isFavorite ? '♥' : 'S';
    const ownerName = document.createElement('strong');
    ownerName.textContent = 'SpotiSix';
    const separator = document.createElement('span');
    separator.textContent = '·';
    owner.append(avatar, ownerName, separator, document.createTextNode(` ${count} bài hát, ${Math.floor(totalSeconds / 60)} phút`));
  }

  if (tracks.length === 0) {
    if (trackRowsContainer) {
      const emptyRow = document.createElement('div');
      emptyRow.className = 'playlist-empty-state';
      emptyRow.style.padding = '48px 20px';
      emptyRow.style.textAlign = 'center';
      emptyRow.style.color = 'rgba(255, 255, 255, 0.6)';
      if (playlist.isFavorite) {
        emptyRow.innerHTML = '<p style="font-size: 16px; font-weight: 600; color: #fff; margin-bottom: 8px;">Chưa có bài hát yêu thích</p><p style="font-size: 13px; color: rgba(255, 255, 255, 0.45);">Nhấn vào biểu tượng trái tim ở bất kỳ bài hát nào để lưu vào đây.</p>';
      } else {
        emptyRow.innerHTML = '<p style="font-size: 16px; font-weight: 600; color: #fff; margin-bottom: 8px;">Danh sách phát này đang trống</p><p style="font-size: 13px; color: rgba(255, 255, 255, 0.45);">Tìm bài hát và nhấn nút + hoặc menu 3 chấm để thêm nhạc vào đây.</p>';
      }
      trackRowsContainer.append(emptyRow);
    }
  } else {
    tracks.forEach((songIndex, position) => {
      const song = songs[songIndex];
      if (!song) return;
      const row = document.createElement('div');
      row.className = 'track-item';
      row.id = `playlist-track-${position}`;
      row.dataset.songIndex = String(songIndex);
      row.tabIndex = 0;
      row.setAttribute('role', 'group');
      row.setAttribute('aria-label', `Phát ${song.title} của ${song.artist}`);
      row.addEventListener('click', () => playSong(songIndex));
      row.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          playSong(songIndex);
        }
      });
      row.addEventListener('contextmenu', event => {
        event.preventDefault();
        event.stopPropagation();
        openTrackContextMenu(event, songIndex, row);
      });

      const number = document.createElement('span');
      number.className = 'track-num';
      number.textContent = String(position + 1);
      const cover = document.createElement('img');
      cover.className = 'track-thumb';
      cover.src = song.img || 'album_lumina.jpg';
      cover.alt = '';
      const details = document.createElement('span');
      details.className = 'track-details';
      const title = document.createElement('span');
      title.className = 'track-name';
      title.textContent = song.title;
      const artist = document.createElement('span');
      artist.className = 'track-artist';
      artist.textContent = `${song.artist} · ${song.album || 'Đơn'}`;
      details.append(title, artist);
      const album = document.createElement('span');
      album.className = 'playlist-album';
      album.textContent = song.album || 'Đơn';
      const date = document.createElement('span');
      date.className = 'playlist-date';
      date.textContent = 'Thêm gần đây';
      const duration = document.createElement('span');
      duration.className = 'track-duration';
      duration.textContent = formatTime(song.duration);

      const like = document.createElement('button');
      like.type = 'button';
      like.className = `playlist-row-action playlist-row-like${state.likedSongs.has(songIndex) ? ' liked' : ''}`;
      like.dataset.songIndex = String(songIndex);
      like.setAttribute('aria-label', state.likedSongs.has(songIndex) ? 'Bỏ yêu thích' : 'Thêm vào bài hát yêu thích');
      like.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3z"/></svg>';
      like.addEventListener('click', event => {
        event.stopPropagation();
        toggleLike(event, songIndex);
      });

      const queue = document.createElement('button');
      queue.type = 'button';
      queue.className = 'playlist-row-action playlist-row-queue';
      queue.setAttribute('aria-label', `Thêm ${song.title} vào danh sách chờ`);
      queue.title = 'Thêm vào danh sách chờ';
      queue.textContent = '+';
      queue.addEventListener('click', event => {
        event.stopPropagation();
        addToQueue(event, songIndex);
      });

      const more = document.createElement('button');
      more.type = 'button';
      more.className = 'playlist-row-action playlist-row-more';
      more.setAttribute('aria-label', `Tùy chọn bài hát ${song.title}`);
      more.title = 'Tùy chọn bài hát';
      more.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>';
      more.addEventListener('click', event => {
        event.stopPropagation();
        openTrackContextMenu(event, songIndex, more);
      });

      row.append(cover, details, album, date, duration, like, queue, more);
      if (trackRowsContainer) {
        trackRowsContainer.append(row);
      }
    });
  }

  const playBtn = document.getElementById('playlist-main-play');
  if (playBtn) playBtn.disabled = count === 0;
  updateTrackHighlight();
}

function openPlaylistDialog() {
  const dialog = document.getElementById('playlist-dialog');
  if (!dialog.open) dialog.showModal();
  document.getElementById('playlist-name-input').focus();
}

function closePlaylistDialog() {
  document.getElementById('playlist-dialog').close();
}

function createPlaylist(event) {
  if (event) {
    event.preventDefault();
    event.stopPropagation();
  }
  const input = document.getElementById('playlist-name-input');
  const name = input ? input.value.trim() : '';
  if (!name) {
    if (input) {
      input.setCustomValidity('Nhập tên danh sách phát.');
      input.reportValidity();
    }
    return;
  }
  if (input) input.setCustomValidity('');

  const cover = (songs.length && songs[userPlaylists.length % songs.length]?.img)
    ? songs[userPlaylists.length % songs.length].img
    : 'album_lumina.jpg';

  const playlist = {
    id: `playlist-${Date.now()}`,
    name,
    tracks: [],
    cover,
    custom: true,
  };
  userPlaylists.push(playlist);
  persistUserPlaylists();
  selectSidebarLibraryFilter('playlists');
  renderPlaylistCollections();
  if (input) input.value = '';
  closePlaylistDialog();
  openPlaylist(playlist.id);
  showAppToast(`Đã tạo playlist “${name}”. Thêm bài bằng nút + hoặc menu 3 chấm.`);
}

function addToQueue(event, songIndex) {
  if (event) event.stopPropagation();
  const insertAt = Math.min(state.queuePosition + 1, state.playbackQueue.length);
  state.playbackQueue.splice(insertAt, 0, songIndex);
  buildQueuePanel();
  showAppToast(`Đã thêm “${songs[songIndex].title}” vào danh sách chờ.`);
}

function addSongToActivePlaylist(event, songIndex) {
  if (event) event.stopPropagation();
  const playlist = activePlaylist();
  if (playlist.id === FAVORITE_PLAYLIST_ID || playlist.isFavorite) {
    if (!state.likedSongs.has(songIndex)) {
      toggleLike(event, songIndex);
    } else {
      showAppToast('Bài hát này đã có trong Bài hát yêu thích.');
    }
    return;
  }
  if (!playlist.custom) {
    showAppToast('Tạo playlist của riêng bạn rồi chọn playlist đó để lưu bài hát.');
    return;
  }
  if (playlist.tracks.includes(songIndex)) {
    showAppToast('Bài hát này đã có trong playlist.');
    return;
  }
  playlist.tracks.push(songIndex);
  activeTrackOrder = null;
  persistUserPlaylists();
  renderPlaylistCollections();
  renderActivePlaylist();
  showAppToast(`Đã lưu “${songs[songIndex].title}” vào “${playlist.name}”.`);
}

function removeSongFromPlaylist(event, songIndex) {
  if (event && event.stopPropagation) event.stopPropagation();
  const playlist = activePlaylist();
  if (playlist.id === FAVORITE_PLAYLIST_ID || playlist.isFavorite) {
    if (state.likedSongs.has(songIndex)) {
      toggleLike(event, songIndex);
    }
    return;
  }
  const trackPosition = playlist.tracks.indexOf(songIndex);
  if (trackPosition < 0) return;
  playlist.tracks.splice(trackPosition, 1);
  activeTrackOrder = null;
  if (state.currentSong === songIndex) {
    state.playbackQueue = [...playlist.tracks];
    state.queuePosition = 0;
    if (state.playbackQueue.length) {
      playSong(state.playbackQueue[0]);
    } else {
      state.isPlaying = false;
      clearInterval(timerInterval);
      if (audioPlayer) audioPlayer.pause();
      syncPlayIcons();
    }
  } else {
    state.playbackQueue = [...playlist.tracks];
    state.queuePosition = Math.max(0, state.playbackQueue.indexOf(state.currentSong));
  }
  if (playlist.custom) {
    persistUserPlaylists();
  }
  renderPlaylistCollections();
  renderActivePlaylist();
  buildQueuePanel();
  showAppToast(`Đã xóa “${songs[songIndex].title}” khỏi playlist.`);
}

function playActivePlaylist() {
  const playlist = activePlaylist();
  if (!playlist.tracks.length) {
    showAppToast(playlist.isFavorite ? 'Chưa có bài hát yêu thích nào. Nhấn tim để thêm.' : 'Playlist đang trống. Tìm bài hát rồi dùng nút + để thêm nhạc.');
    return;
  }
  state.playbackQueue = [...playlist.tracks];
  state.queuePosition = 0;
  playSong(state.playbackQueue[0]);
}

function sortActivePlaylist() {
  const playlist = activePlaylist();
  if (!playlist.tracks || !playlist.tracks.length) return;
  playlistSortMode = playlistSortMode === 'custom' ? 'title' : 'custom';
  if (playlistSortMode === 'title') {
    activeTrackOrder = [...playlist.tracks].sort((a, b) => (songs[a]?.title || '').localeCompare(songs[b]?.title || ''));
    state.playbackQueue = [...activeTrackOrder];
    const sortBtn = document.getElementById('playlist-sort-button');
    if (sortBtn) sortBtn.textContent = 'Tiêu đề A–Z';
  } else {
    activeTrackOrder = null;
    state.playbackQueue = [...playlist.tracks];
    const sortBtn = document.getElementById('playlist-sort-button');
    if (sortBtn) sortBtn.textContent = 'Thứ tự tùy chỉnh';
  }
  state.queuePosition = Math.max(0, state.playbackQueue.indexOf(state.currentSong));
  renderActivePlaylist();
  buildQueuePanel();
}

function toggleLibrarySearch() {
  if (!document.getElementById('view-library').classList.contains('active')) showView('library');
  switchLibTab('songs');
  const librarySort = document.querySelector('.library-sort');
  const host = window.matchMedia('(max-width: 800px)').matches
    ? document.querySelector('#view-library .content-scroll')
    : librarySort;
  let input = document.getElementById('library-search-input');
  if (!input) {
    input = document.createElement('input');
    input.id = 'library-search-input';
    input.className = 'library-search-input';
    input.type = 'search';
    input.placeholder = 'Tìm bài hát trong thư viện';
    input.setAttribute('aria-label', 'Tìm bài hát trong thư viện');
    input.addEventListener('input', () => filterLibraryItems(input.value));
  } else {
    input.classList.toggle('hidden');
  }
  if (input.parentElement !== host) host.prepend(input);
  const isOpen = !input.classList.contains('hidden');
  librarySort.classList.toggle('search-open', isOpen);
  if (isOpen) input.focus();
  else filterLibraryItems('');
}

function filterLibraryItems(query) {
  const normalized = query.trim().toLocaleLowerCase();
  librarySearchQuery = normalized;
  document.querySelectorAll('#sidebar-playlists .playlist-item').forEach(item => {
    const playlist = allPlaylists().find(entry => entry.id === item.dataset.playlistId);
    const includesTrack = playlist?.tracks.some(index => {
      const song = songs[index];
      return song && `${song.title} ${song.artist} ${song.album}`.toLocaleLowerCase().includes(normalized);
    });
    item.classList.toggle('hidden', normalized.length > 0 && !item.dataset.playlistName.includes(normalized) && !includesTrack);
  });
  document.querySelectorAll('#lib-songs .track-item').forEach(item => {
    item.classList.toggle('hidden', normalized.length > 0 && !item.dataset.searchText.includes(normalized));
  });
}

function renderLocalLibraryTracks() {
  const container = document.getElementById('spotify-demo-library');
  container.replaceChildren();
  const sessionUserId = getMongoSession()?.user?.id;
  songs.forEach((song, index) => {
    const row = document.createElement('div');
    row.className = 'track-item';
    row.dataset.searchText = `${song.title} ${song.artist} ${song.album}`.toLocaleLowerCase();
    row.addEventListener('click', () => playSong(index));
    const number = document.createElement('span');
    number.className = 'track-num';
    number.textContent = String(index + 1);
    const cover = document.createElement('img');
    cover.className = 'track-thumb';
    cover.src = song.img;
    cover.alt = '';
    const details = document.createElement('div');
    details.className = 'track-details';
    const title = document.createElement('p');
    title.className = 'track-name';
    title.textContent = song.title;
    const artist = document.createElement('p');
    artist.className = 'track-artist';
    artist.textContent = `${song.artist} · ${song.album}`;
    details.append(title, artist);
    const duration = document.createElement('span');
    duration.className = 'track-duration';
    duration.textContent = formatTime(song.duration);
    row.append(cover, details, duration);
    if (song.publishedTrackId && song.uploaderId && sessionUserId
      && String(song.uploaderId) === String(sessionUserId)) {
      const editMoodButton = document.createElement('button');
      editMoodButton.type = 'button';
      editMoodButton.className = 'track-mood-edit-btn';
      editMoodButton.textContent = 'Mood';
      editMoodButton.setAttribute('aria-label', `Chỉnh mood cho ${song.title}`);
      editMoodButton.addEventListener('click', event => {
        event.stopPropagation();
        openTrackMoodDialog(index);
      });
      row.appendChild(editMoodButton);
    }
    container.appendChild(row);
  });
  filterLibraryItems(librarySearchQuery);
}


function renderHomeFeaturedTracks() {
  const container = document.getElementById('home-featured-tracks');
  if (!container) return;

  container.replaceChildren();
  const recentTracks = recentSongIds
    .map(index => ({ song: songs[index], index }))
    .filter(item => item.song)
    .slice(0, 10);

  if (recentTracks.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'home-recent-empty';
    empty.textContent = 'Những bài hát bạn phát sẽ xuất hiện tại đây.';
    container.appendChild(empty);
    return;
  }

  recentTracks.forEach(({ song, index }) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'album-card home-replay-card';
    card.setAttribute('aria-label', `Phát lại ${song.title || 'bài hát'} của ${song.artist || 'nghệ sĩ chưa rõ'}`);

    const art = document.createElement('span');
    art.className = 'album-card-art';
    const image = document.createElement('img');
    image.src = song.img || 'quan-son-tu.jpg';
    image.alt = song.album || song.title || 'Ảnh bìa bài hát';
    const overlay = document.createElement('span');
    overlay.className = 'album-card-overlay';
    const play = document.createElement('span');
    play.className = 'play-overlay-btn';
    play.setAttribute('aria-hidden', 'true');
    play.textContent = '▶';
    overlay.appendChild(play);
    art.append(image, overlay);

    const title = document.createElement('span');
    title.className = 'album-card-title';
    title.textContent = song.title || 'Bài hát không tên';
    const artist = document.createElement('span');
    artist.className = 'album-card-sub';
    artist.textContent = song.artist || 'Không rõ nghệ sĩ';

    card.append(art, title, artist);
    card.addEventListener('click', () => playSong(index));
    container.appendChild(card);
  });
}

function renderHomeDynamicSections() {
  const featuredContainer = document.getElementById('home-featured-tracks');
  const mixContainer = document.getElementById('home-mix-cards');
  const recentContainer = document.getElementById('home-recent-tracks');

  if (featuredContainer) renderHomeFeaturedTracks();

  if (mixContainer) {
    mixContainer.replaceChildren();
    songs.slice(0, 6).forEach((song, idx) => {
      const card = document.createElement('div');
      card.className = 'mix-card';
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', '0');
      card.onclick = () => playSong(idx);
      card.innerHTML = `
        <div class="mix-art">
          <img src="${song.img || 'quan-son-tu.jpg'}" alt="${song.title}"/>
          <div class="mix-gradient"></div>
          <span class="mix-label">${song.artist} Mix</span>
        </div>
        <p class="mix-desc">Dựa trên: ${song.title}</p>
      `;
      mixContainer.appendChild(card);
    });
  }

  if (recentContainer) {
    recentContainer.replaceChildren();
    songs.slice(0, 10).forEach((song, idx) => {
      const row = document.createElement('div');
      row.className = 'track-item';
      row.id = `track-home-${idx}`;
      row.setAttribute('role', 'button');
      row.setAttribute('tabindex', '0');
      row.onclick = () => playSong(idx);
      row.innerHTML = `
        <span class="track-num">${idx + 1}</span>
        <img src="${song.img || 'quan-son-tu.jpg'}" alt="" class="track-thumb"/>
        <div class="track-details">
          <p class="track-name">${song.title}</p>
          <p class="track-artist">${song.artist} · ${song.album || 'Đơn'}</p>
        </div>
        <div class="track-meta">
          <button class="track-like${state.likedSongs.has(idx) ? ' liked' : ''}" id="like-home-${idx}" type="button" aria-label="Yêu thích">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3z"/></svg>
          </button>
          <span class="track-duration">${song.duration ? formatTime(song.duration) : '--:--'}</span>
        </div>
      `;
      const likeBtn = row.querySelector('.track-like');
      if (likeBtn) {
        likeBtn.onclick = (e) => toggleLike(e, idx);
      }
      recentContainer.appendChild(row);
    });
  }
}

function renderLibraryAlbumsAndArtists() {
  const albumsGrid = document.querySelector('#lib-albums .lib-grid');
  const artistsList = document.querySelector('#lib-artists .artists-list');

  if (albumsGrid) {
    albumsGrid.replaceChildren();
    const seenAlbums = new Map();
    songs.forEach((song, idx) => {
      const albumName = song.album || 'Khác';
      if (!seenAlbums.has(albumName)) {
        seenAlbums.set(albumName, { song, idx });
      }
    });

    seenAlbums.forEach(({ song, idx }, albumName) => {
      const card = document.createElement('div');
      card.className = 'lib-card';
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', '0');
      card.onclick = () => playSong(idx);
      card.innerHTML = `
        <img src="${song.img || 'quan-son-tu.jpg'}" alt="${albumName}" class="lib-card-img"/>
        <p class="lib-card-name">${albumName}</p>
        <p class="lib-card-sub">${song.artist}</p>
      `;
      albumsGrid.appendChild(card);
    });
  }

  if (artistsList) {
    artistsList.replaceChildren();
    const seenArtists = new Map();
    songs.forEach((song, idx) => {
      const artistName = song.artist || 'Không rõ';
      if (!seenArtists.has(artistName)) {
        seenArtists.set(artistName, { song, idx });
      }
    });

    seenArtists.forEach(({ song, idx }, artistName) => {
      const row = document.createElement('div');
      row.className = 'artist-row';
      row.innerHTML = `
        <img src="${song.img || 'quan-son-tu.jpg'}" alt="${artistName}" class="artist-avatar"/>
        <div class="artist-info">
          <p class="artist-name">${artistName}</p>
          <p class="artist-meta">Nghệ sĩ SpotiSix</p>
        </div>
        <button class="follow-btn" type="button">Đã theo dõi</button>
      `;
      artistsList.appendChild(row);
    });
  }
  if (window.SpotisixRecommendations) window.SpotisixRecommendations.render();
}

async function loadCommunityTracksOnStartup() {
  let communityTrackCount = 0;
  try {
    const { tracks } = await mongoAuthRequest('/music/tracks');
    if (!Array.isArray(tracks)) throw new Error('Dịch vụ trả về danh sách bài hát không hợp lệ.');
    tracks.forEach(track => addPublishedTrackToPlayer(track));
    communityTrackCount = tracks.length;
  } catch (err) {
    console.warn('Không thể nạp nhạc cộng đồng:', err);
  }

  try {
    const { overrides } = await mongoAuthRequest('/music/track-moods');
    applyTrackMoodOverrides(overrides);
  } catch (err) {
    console.warn('Không thể nạp mood đã lưu của bài hát:', err);
  }

  if (communityTrackCount > 0) {
    state.playbackQueue = songs.map((_, i) => i);
    defaultPlaylists.forEach(pl => {
      pl.tracks = songs.map((_, i) => i);
    });
  }
  renderPlaylistCollections();
  renderActivePlaylist();
  renderLocalLibraryTracks();
  renderHomeDynamicSections();
  renderLibraryAlbumsAndArtists();
  await loadOwnUploadedTracks();
  renderMoodRecommendations(activeMoodId);
  renderMoodView();
  if (typeof initPlayerMoodUI === 'function') initPlayerMoodUI();
}

function showAppToast(message) {
  const toast = document.getElementById('app-toast');
  toast.textContent = message;
  toast.classList.remove('hidden');
  clearTimeout(showAppToast.timeout);
  showAppToast.timeout = setTimeout(() => toast.classList.add('hidden'), 2800);
}

async function importAudioFiles(fileList) {
  const files = Array.from(fileList || []).filter(file => file.type.startsWith('audio/'));
  if (!files.length) {
    showAppToast('Chọn tệp âm thanh hợp lệ để nhập.');
    return;
  }
  const playlist = getDeviceAudioPlaylist();
  let importedCount = 0;
  let database;
  try {
    database = await openDeviceAudioDatabase();
    for (const file of files) {
      const record = {
        id: crypto.randomUUID(),
        title: file.name.replace(/\.[^.]+$/, ''),
        blob: file,
        mimeType: file.type,
        sizeBytes: file.size,
        addedAt: Date.now(),
      };
      await storeDeviceAudio(database, record);
      addDeviceAudioToLibrary(record);
      importedCount++;
    }
    if (!importedCount) return;
    finishDeviceAudioImport(playlist);
    showAppToast(`Đã lưu ${importedCount} bài trên thiết bị này. Nhạc sẽ còn sau khi tải lại trang.`);
  } catch (error) {
    if (importedCount) finishDeviceAudioImport(playlist);
    showAppToast(`Không thể lưu nhạc trên thiết bị: ${error.message || 'Bộ nhớ trình duyệt không khả dụng.'}`);
  } finally {
    database?.close();
  }
}

function openDeviceAudioDatabase() {
  return new Promise((resolve, reject) => {
    if (!window.indexedDB) {
      reject(new Error('Trình duyệt này không hỗ trợ lưu trữ nhạc lâu dài.'));
      return;
    }
    const request = window.indexedDB.open(deviceAudioDatabaseName, 1);
    request.onupgradeneeded = () => {
      const database = request.result;
      if (!database.objectStoreNames.contains(deviceAudioStoreName)) {
        database.createObjectStore(deviceAudioStoreName, { keyPath: 'id' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('Không mở được bộ nhớ nhạc trên thiết bị.'));
    request.onblocked = () => reject(new Error('Đang có thẻ SpotiSix khác giữ bộ nhớ mở. Hãy tải lại thẻ đó rồi thử lại.'));
  });
}

function storeDeviceAudio(database, record) {
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(deviceAudioStoreName, 'readwrite');
    transaction.objectStore(deviceAudioStoreName).put(record);
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error || new Error('Không thể ghi tệp nhạc vào bộ nhớ trình duyệt.'));
    transaction.onabort = () => reject(transaction.error || new Error('Đã hủy lưu tệp nhạc.'));
  });
}

function loadDeviceAudio(database) {
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(deviceAudioStoreName, 'readonly');
    const request = transaction.objectStore(deviceAudioStoreName).getAll();
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('Không thể đọc thư viện nhạc đã lưu.'));
    transaction.onabort = () => reject(transaction.error || new Error('Đã hủy đọc thư viện nhạc.'));
  });
}

async function restoreDeviceAudio() {
  const database = await openDeviceAudioDatabase();
  try {
    const records = await loadDeviceAudio(database);
    if (!records.length) return;
    records.sort((a, b) => a.addedAt - b.addedAt);
    records.forEach(addDeviceAudioToLibrary);
    getDeviceAudioPlaylist();
    renderPlaylistCollections();
    renderLocalLibraryTracks();
  } finally {
    database.close();
  }
}

function getDeviceAudioPlaylist() {
  let playlist = userPlaylists.find(item => item.id === 'device-audio');
  if (!playlist) {
    playlist = { id: 'device-audio', name: 'Nhạc trên thiết bị', tracks: [], cover: 'album_lumina.jpg', custom: true, temporary: true };
    userPlaylists.push(playlist);
  }
  return playlist;
}

function addDeviceAudioToLibrary(record) {
  const existingIndex = songs.findIndex(song => song.localAudioId === record.id);
  if (existingIndex >= 0) return existingIndex;
  const playlist = getDeviceAudioPlaylist();
  const songIndex = songs.push({
    title: record.title,
    artist: 'Tệp trên thiết bị',
    album: 'Thư viện cục bộ',
    duration: 0,
    img: 'album_lumina.jpg',
    audioSrc: URL.createObjectURL(record.blob),
    localAudioId: record.id,
  }) - 1;
  playlist.tracks.push(songIndex);
  return songIndex;
}

function finishDeviceAudioImport(playlist) {
  renderLocalLibraryTracks();
  activePlaylistId = playlist.id;
  state.playbackQueue = [...playlist.tracks];
  state.queuePosition = playlist.tracks.length - 1;
  renderPlaylistCollections();
  openPlaylist(playlist.id);
  if (state.playbackQueue.length) playSong(state.playbackQueue[state.queuePosition]);
}

async function publishAudioFiles(fileList) {
  const files = Array.from(fileList || []);
  const uploadStatus = document.getElementById('community-upload-status');
  const setUploadStatus = (message, isError = false) => {
    uploadStatus.textContent = message;
    uploadStatus.hidden = false;
    uploadStatus.classList.toggle('is-error', isError);
  };

  const cloudflare = getCloudflareConfig();
  const session = getMongoSession();
  if (!session?.access_token || !session?.user?.id) {
    const message = 'Bạn chưa đăng nhập. Hãy đăng nhập SpotiSix rồi chọn Đăng nhạc lên lần nữa.';
    setUploadStatus(message, true);
    showAppToast(message);
    return;
  }
  if (!cloudflare.enabled || !cloudflare.uploadEndpoint || !cloudflare.publicUrl) {
    const message = 'Tính năng đăng nhạc chưa được cấu hình. Vui lòng thử lại sau.';
    setUploadStatus(message, true);
    showAppToast(message);
    return;
  }

  const validFiles = files.filter(file => file.type.startsWith('audio/'));
  if (!validFiles.length) {
    const message = 'Chọn tệp âm thanh hợp lệ để đăng.';
    setUploadStatus(message, true);
    showAppToast(message);
    return;
  }

  const moods = [...document.querySelectorAll('#community-mood-options input:checked')]
    .map(input => input.value);
  if (!moods.length) {
    const message = 'Chọn ít nhất một mood trước khi đăng nhạc.';
    setUploadStatus(message, true);
    showAppToast(message);
    return;
  }
  const uploadButton = document.getElementById('community-audio-upload-btn');
  if (uploadButton) uploadButton.disabled = true;
  setUploadStatus('Đang tải nhạc lên thư viện công khai…');
  let uploadedCount = 0;
  try {
    for (const file of validFiles) {
      if (file.size > 52428800) {
        throw new Error(`${file.name} vượt quá giới hạn 50 MB.`);
      }
      const safeName = file.name.replace(/[^\w.-]+/g, '-').replace(/^-+|-+$/g, '') || 'audio';
      const metadata = resolveUploadedTrackMetadata({
        title: file.name,
        artist: 'Không rõ nghệ sĩ',
      });
      const durationSeconds = await resolveAudioDurationSeconds(file);
      const track = await uploadAudioToRemoteStorage(file, safeName, session, {
        title: metadata.title,
        artist: metadata.artist,
        durationSeconds,
        moods,
      });
      addPublishedTrackToPlayer(track);
      uploadedCount++;
    }
    renderLocalLibraryTracks();
    renderHomeDynamicSections();
    renderLibraryAlbumsAndArtists();
    await refreshOwnUploadedTracks();
    const message = `Đã đăng ${validFiles.length} bài lên thư viện SpotiSix cho mọi người.`;
    setUploadStatus(message);
    showAppToast(message);
    const query = document.getElementById('search-input').value.trim();
    if (query) handleSearch(query);
  } catch (error) {
    const message = uploadedCount
      ? `Đã đăng ${uploadedCount} bài; gặp lỗi ở bài tiếp theo: ${error.message || 'Không thể đăng nhạc.'}`
      : error.message || 'Không thể đăng nhạc lên SpotiSix.';
    setUploadStatus(message, true);
    showAppToast(message);
  } finally {
    if (uploadButton) uploadButton.disabled = false;
  }
}

function getCloudflareConfig() {
  return window.SPOTISIX_CLOUDFLARE_CONFIG || {};
}

function getCloudflareUploadToken(session = null) {
  const sessionToken = session?.access_token || session?.session?.access_token;
  return sessionToken ? String(sessionToken) : '';
}

function resolvePublishedTrackAudioUrl(track) {
  const cloudflare = getCloudflareConfig();
  if (cloudflare.enabled && cloudflare.publicUrl && track?.object_path) {
    const baseUrl = String(cloudflare.publicUrl).replace(/\/+$/, '');
    const objectKey = String(track.object_path).replace(/^\/+/, '');
    return `${baseUrl}/${objectKey}`;
  }
  if (supabaseClient && track?.object_path) {
    const { data } = supabaseClient.storage.from('community-music').getPublicUrl(track.object_path);
    return data?.publicUrl || '';
  }
  return '';
}

async function uploadAudioToRemoteStorage(file, safeName, session, metadata) {
  const cloudflare = getCloudflareConfig();
  if (cloudflare.enabled && cloudflare.uploadEndpoint && cloudflare.publicUrl) {
    const formData = new FormData();
    formData.append('file', file, safeName);
    formData.append('title', metadata.title);
    formData.append('artist', metadata.artist);
    formData.append('durationSeconds', String(metadata.durationSeconds));
    const moods = Array.isArray(metadata.moods) ? metadata.moods : [];
    moods.forEach(mood => formData.append('moods', mood));
    formData.append('mood', moods[0] || '');

    const authToken = getCloudflareUploadToken(session);
    if (!authToken) throw new Error('Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.');

    const response = await fetch(cloudflare.uploadEndpoint, {
      method: 'POST',
      headers: { Authorization: `Bearer ${authToken}` },
      body: formData,
    });
    const payload = await response.json().catch(() => ({}));

    if (!response.ok || !payload.track) {
      throw new Error(payload.error || 'Không thể tải nhạc lên Cloudflare R2. Kiểm tra cấu hình upload.');
    }
    return payload.track;
  }
  throw new Error('Tính năng đăng nhạc chưa được cấu hình.');
}

async function resolveAudioDurationSeconds(source) {
  if (!source) return 0;

  return new Promise(resolve => {
    const audio = new Audio();
    let settled = false;
    const finish = duration => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timeoutId);
      audio.removeAttribute('src');
      audio.load();
      resolve(duration);
    };
    const onLoaded = () => {
      const duration = Number(audio.duration);
      finish(Number.isFinite(duration) && duration > 0 ? Math.floor(duration) : 0);
    };

    const timeoutId = window.setTimeout(() => finish(0), 15000);
    audio.preload = 'metadata';
    audio.addEventListener('loadedmetadata', onLoaded, { once: true });
    audio.addEventListener('durationchange', onLoaded, { once: true });
    audio.addEventListener('error', () => finish(0), { once: true });
    audio.src = source;
    audio.load();
  });
}

function resolveMissingTrackDuration(songIndex) {
  const song = songs[songIndex];
  if (!song?.audioSrc || Number(song.duration) > 0) return;
  void resolveAudioDurationSeconds(song.audioSrc).then(duration => {
    applyResolvedTrackDuration(songIndex, duration);
  });
}

function addPublishedTrackToPlayer(track) {
  const resolvedMetadata = resolveUploadedTrackMetadata(track);
  const displayOverride = getTrackDisplayOverride(resolvedMetadata.title);
  const existingIndex = publishedTrackIndexes.get(track.id);
  if (existingIndex !== undefined) {
    const existingSong = songs[existingIndex];
    if (existingSong) {
      if (existingSong.title !== resolvedMetadata.title || existingSong.artist !== resolvedMetadata.artist) {
        existingSong.lyricsLookup = null;
      }
      existingSong.title = resolvedMetadata.title;
      existingSong.artist = resolvedMetadata.artist;
      existingSong.img = displayOverride?.img || existingSong.img;
      existingSong.uploaderName = track.uploader_name || existingSong.uploaderName || null;
      existingSong.uploaderId = track.uploader_id || existingSong.uploaderId || null;
    }
    return existingIndex;
  }
  const covers = ['quan-son-tu.jpg', 'album_lofi.jpg', 'album_aurora.jpg', 'album_jazz.jpg', 'album_nova.jpg'];
  const coverImg = displayOverride?.img || covers[songs.length % covers.length];
  const audioUrl = track.public_url || resolvePublishedTrackAudioUrl(track);
  const durationSeconds = Number(track.duration_seconds ?? track.duration ?? 0);
  const rawMoods = track.moods ?? track.mood ?? track.mood_text ?? '';
  let moodValues;
  if (Array.isArray(rawMoods)) {
    moodValues = rawMoods;
  } else {
    const moodText = String(rawMoods).trim();
    try {
      const parsedMoods = JSON.parse(moodText);
      moodValues = Array.isArray(parsedMoods) ? parsedMoods : moodText.split(/[,;|]/);
    } catch {
      moodValues = moodText.split(/[,;|]/);
    }
  }
  const moods = moodValues
    .map(value => String(value).replace(/^[\s"'`\[\]]+|[\s"'`\[\]]+$/g, '').toLowerCase())
    .filter(Boolean)
    .map(value => value === 'bad' ? 'sad' : value);
  const index = songs.push({
    title: displayOverride?.title || resolvedMetadata.title,
    artist: displayOverride?.artist || resolvedMetadata.artist,
    album: track.album || 'Thư viện SpotiSix',
    lyricsLookup: displayOverride?.lyricsLookup || null,
    duration: Number.isFinite(durationSeconds) && durationSeconds > 0 ? durationSeconds : 0,
    img: coverImg,
    audioSrc: audioUrl,
    mood: moods[0] || null,
    moods,
    activity: track.activity || track.activity_text || null,
    genre: track.genre || null,
    tags: Array.isArray(track.tags) ? track.tags : [],
    uploaderId: track.uploader_id || null,
    uploaderName: track.uploader_name || null,
    publishedTrackId: track.id,
  }) - 1;
  publishedTrackIndexes.set(track.id, index);
  resolveMissingTrackDuration(index);

  return index;
}

function showHome() {
  showView('home');
}

function showDiscover() {
  const input = document.getElementById('search-input');
  if (input) input.value = '';
  handleSearch('');
  showView('search');
  const scrollEl = document.querySelector('#view-search .content-scroll');
  if (scrollEl) {
    scrollEl.scrollTop = 0;
  }
}

function manageActivePlaylist() {
  const playlist = activePlaylist();
  const btn = document.querySelector('.playlist-action-icon[onclick="manageActivePlaylist()"]') || document.getElementById('playlist-main-play');
  openPlaylistContextMenu(null, playlist, btn);
}

function downloadActivePlaylist() {
  const tracks = activePlaylist().tracks;
  const localFiles = tracks.map(index => songs[index]).filter(song => song?.audioSrc);
  if (!localFiles.length) {
    showAppToast('Playlist mẫu không có tệp nhạc để tải. Bạn có thể phát tệp cá nhân đã nhập trên thiết bị.');
    return;
  }
  localFiles.forEach(song => {
    const link = document.createElement('a');
    link.href = song.audioSrc;
    link.download = `${song.title}.audio`;
    link.click();
  });
  showAppToast(`Đã tải ${localFiles.length} tệp nhạc cá nhân.`);
}

function shareActivePlaylist() {
  showAppToast('Chia sẻ đồng bộ cần backend; playlist hiện được lưu cục bộ trong trình duyệt này.');
}

function focusHeaderSearch() {
  document.querySelector('.header-search input').focus();
}

// ─── Authentication ──────────────────────────────────────────────
function getDemoSession() {
  const saved = localStorage.getItem(demoSessionStorageKey);
  if (!saved) return null;

  try {
    const parsed = JSON.parse(saved);
    if (parsed?.user?.email && parsed.user.email.toLowerCase() === demoAuthEmail.toLowerCase()) {
      return parsed;
    }
  } catch (error) {
    console.warn('Không thể đọc phiên demo đăng nhập.', error);
  }

  localStorage.removeItem(demoSessionStorageKey);
  return null;
}

function setDemoSession(session) {
  if (session?.user?.email) {
    localStorage.setItem(demoSessionStorageKey, JSON.stringify(session));
  }
}

function clearDemoSession() {
  localStorage.removeItem(demoSessionStorageKey);
}

function isDemoSession(session) {
  return Boolean(
    session && (
      session.access_token === 'demo-access-token' ||
      session.token_type === 'demo' ||
      session.user?.id === 'demo-user-id' ||
      session.user?.email === demoAuthEmail
    )
  );
}

function createDemoSession() {
  const session = {
    access_token: 'demo-access-token',
    refresh_token: 'demo-refresh-token',
    expires_at: Math.floor(Date.now() / 1000) + 60 * 60 * 24,
    expires_in: 60 * 60 * 24,
    token_type: 'demo',
    user: {
      id: 'demo-user-id',
      email: demoAuthEmail,
      email_confirmed_at: new Date().toISOString(),
      user_metadata: {
        display_name: 'Demo User',
      },
    },
  };
  setDemoSession(session);
  return session;
}

function getMongoSessionToken() {
  try {
    return JSON.parse(localStorage.getItem(mongoSessionStorageKey) || 'null')?.access_token || '';
  } catch {
    return '';
  }
}

function getMongoSession() {
  try {
    return JSON.parse(localStorage.getItem(mongoSessionStorageKey) || 'null');
  } catch {
    return null;
  }
}

async function mongoAuthRequest(path, options = {}) {
  if (!mongoAuthConfig?.endpoint) {
    throw new Error('Dịch vụ xác thực SpotiSiX chưa được cấu hình.');
  }
  const headers = new Headers(options.headers || {});
  headers.set('Content-Type', 'application/json');
  const token = getMongoSessionToken();
  if (token) headers.set('Authorization', `Bearer ${token}`);
  const response = await fetch(`${mongoAuthConfig.endpoint.replace(/\/$/, '')}${path}`, {
    ...options,
    headers,
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(payload.error || 'Không thể kết nối dịch vụ xác thực.');
    error.status = response.status;
    throw error;
  }
  return payload;
}

window.spotiSixApiRequest = mongoAuthRequest;

async function initializeMongoAuth() {
  const setupNote = document.getElementById('auth-setup-note');
  setupNote.classList.add('hidden');
  try {
    const token = getMongoSessionToken();
    if (!token) {
      setAuthSession(null);
      setAuthStatus('');
      await loadCommunityTracksOnStartup();
      return;
    }
    const payload = await mongoAuthRequest('/auth/session');
    if (payload.session) {
      localStorage.setItem(mongoSessionStorageKey, JSON.stringify(payload.session));
      setAuthSession(payload.session);
      await loadCommunityTracksOnStartup();
    } else {
      localStorage.removeItem(mongoSessionStorageKey);
      setAuthSession(null);
      await loadCommunityTracksOnStartup();
    }
  } catch (error) {
    setAuthSession(null);
    setAuthStatus(error.message || 'Không thể khôi phục phiên đăng nhập MongoDB.', true);
  }
}

async function initializeAuth() {
  mongoAuthConfig = window.SPOTISIX_MONGO_AUTH_CONFIG || null;
  if (mongoAuthConfig?.enabled && mongoAuthConfig.endpoint) {
    await initializeMongoAuth();
    return;
  }
  document.getElementById('auth-setup-note')?.classList.remove('hidden');
  setAuthStatus('Dịch vụ xác thực MongoDB chưa được cấu hình.', true);
}

function setAuthSession(session) {
  const authenticated = Boolean(session?.user);
  window.getSpotiSixUserKey = () => session?.user?.id || '';
  const uploadedTracksSection = document.getElementById('community-account-tracks');
  const uploadedTracksContainer = document.getElementById('community-uploaded-tracks');
  if (uploadedTracksSection) {
    uploadedTracksSection.hidden = !(authenticated && mongoAuthConfig?.endpoint);
  }
  if (authenticated && mongoAuthConfig?.endpoint && uploadedTracksContainer) {
    renderUploadedTrackState(uploadedTracksContainer, 'Đang tải bài hát đã đăng…');
  }
  if (!authenticated) {
    activeProfileUserId = null;
    profileLoadSequence++;
  }
  const nearbyName = session?.user?.user_metadata?.display_name || session?.user?.email?.split('@')[0] || '';
  window.setNearbyIdentity?.(nearbyName);
  window.getNearbySupabaseClient = () => supabaseClient;
  window.getSpotiSixSupabaseClient = () => supabaseClient;
  const authScreen = document.getElementById('auth-screen');
  if (!authenticated) {
    authScreen?.classList.remove('hidden');
  } else {
    authScreen?.classList.add('hidden');
  }
  document.body.classList.toggle('is-authenticated', authenticated);
  document.getElementById('auth-screen').setAttribute('aria-hidden', String(authenticated));
  ['sidebar', 'main-content', 'now-playing-bar', 'expanded-player'].forEach(id => {
    document.getElementById(id).inert = !authenticated;
  });
  if (authenticated) {
    const displayName = session.user.user_metadata?.display_name || session.user.email;
    document.querySelectorAll('.user-name').forEach(element => {
      element.textContent = displayName;
    });
    document.querySelectorAll('.user-avatar, .topbar-avatar').forEach(element => {
      element.textContent = (displayName || 'S').trim().charAt(0).toUpperCase();
    });
    document.getElementById('auth-password').value = '';
    document.getElementById('auth-confirm-password').value = '';
    document.getElementById('auth-display-name').value = '';
    document.getElementById('account-email').textContent = session.user.email || 'Tài khoản SpotiSix';
    setAuthStatus('');
  }
  if (window.SpotisixRecommendations) {
    void (async () => {
      if (authenticated) {
        try {
          await window.SpotisixRecommendations.loadRecommendationHistory();
        } catch (error) {
          console.warn('Không thể tải lịch sử đề xuất từ Supabase.', error);
        }
      }
      moodRecommendationCache.clear();
      window.dispatchEvent(new CustomEvent('spotisix:recommendations-updated'));
      window.SpotisixRecommendations.render();
      if (authenticated) void window.SpotisixRecommendations.logImpression('home');
    })();
  }
}

function setAuthStatus(message, isError = false) {
  const status = document.getElementById('auth-status');
  status.textContent = message;
  status.classList.toggle('is-error', isError);
}

function formatAuthError(error) {
  const message = String(error?.message || error || '');
  return message || 'Không thể xác thực. Vui lòng thử lại.';
}

function enterDemoMode() {
  const demoSession = createDemoSession();
  setAuthSession(demoSession);
  setAuthStatus('Đang dùng chế độ demo. Dữ liệu nhạc chỉ lưu trong phiên này.');
  showAppToast('Đã mở chế độ demo.');
}

function ensureAuthScreenVisible() {
  const authScreen = document.getElementById('auth-screen');
  if (authScreen) authScreen.classList.remove('hidden');
}

window.openSpotiSixSignIn = function openSpotiSixSignIn() {
  setAuthMode('signin');
  ensureAuthScreenVisible();
  document.getElementById('auth-email')?.focus();
};

function setAuthMode(mode) {
  if (!['signin', 'signup'].includes(mode)) return;
  ensureAuthScreenVisible();
  authMode = mode;
  const signingUp = authMode === 'signup';
  document.getElementById('auth-title').textContent = signingUp ? 'Tạo tài khoản SpotiSix' : 'Đăng nhập SpotiSix';
  document.querySelector('.auth-description').textContent = signingUp
    ? 'Tạo tài khoản để lưu thư viện và khám phá SpotiSix'
    : 'Đăng nhập để tiếp tục đến thư viện và trình phát nhạc của bạn';
  document.getElementById('auth-submit-btn').textContent = signingUp ? 'Tạo tài khoản' : 'Đăng nhập';
  document.getElementById('auth-name-wrap').classList.toggle('hidden', !signingUp);
  document.getElementById('auth-display-name').required = signingUp;
  document.getElementById('auth-confirm-wrap').classList.toggle('hidden', !signingUp);
  document.getElementById('auth-password').setAttribute('autocomplete', signingUp ? 'new-password' : 'current-password');
  document.getElementById('auth-confirm-password').required = signingUp;
  document.getElementById('auth-signin-tab').classList.toggle('is-active', !signingUp);
  document.getElementById('auth-signin-tab').setAttribute('aria-selected', String(!signingUp));
  document.getElementById('auth-signup-tab').classList.toggle('is-active', signingUp);
  document.getElementById('auth-signup-tab').setAttribute('aria-selected', String(signingUp));
  setAuthStatus('');
}

async function submitAuth(event) {
  event.preventDefault();

  const email = document.getElementById('auth-email').value.trim();
  const password = document.getElementById('auth-password').value;
  const displayName = document.getElementById('auth-display-name').value.trim();
  const submitButton = document.getElementById('auth-submit-btn');

  if (mongoAuthConfig?.enabled && mongoAuthConfig.endpoint) {
    if (authMode === 'signup' && password !== document.getElementById('auth-confirm-password').value) {
      setAuthStatus('Mật khẩu xác nhận không khớp.', true);
      return;
    }
    submitButton.disabled = true;
    setAuthStatus(authMode === 'signup' ? 'Đang tạo tài khoản…' : 'Đang đăng nhập…');
    try {
      const payload = await mongoAuthRequest(
        authMode === 'signup' ? '/auth/register' : '/auth/login',
        {
          method: 'POST',
          body: JSON.stringify({
            email,
            password,
            displayName,
          }),
        },
      );
      localStorage.setItem(mongoSessionStorageKey, JSON.stringify(payload.session));
      setAuthSession(payload.session);
      await loadCommunityTracksOnStartup();
      await window.restoreSharedListeningRoom?.();
    } catch (error) {
      setAuthStatus(error.message || 'Không thể xác thực tài khoản MongoDB.', true);
    } finally {
      submitButton.disabled = false;
    }
    return;
  }

  const isDemoLogin = email.toLowerCase() === demoAuthEmail.toLowerCase() && password === demoAuthPassword;
  if (isDemoLogin) {
    const demoSession = createDemoSession();
    setAuthSession(demoSession);
    setAuthStatus('Đăng nhập demo thành công.');
    return;
  }
  setAuthStatus('Dịch vụ xác thực MongoDB chưa sẵn sàng. Hãy cấu hình auth API trên Render.', true);
}

async function signOut() {
  await window.stopNearbyDiscovery?.();
  clearDemoSession();
  if (mongoAuthConfig?.enabled && mongoAuthConfig.endpoint) {
    try {
      await mongoAuthRequest('/auth/logout', { method: 'POST' });
    } catch (error) {
      console.warn('Không thể xoá phiên MongoDB trên máy chủ.', error);
    }
    localStorage.removeItem(mongoSessionStorageKey);
    setAuthSession(null);
    return;
  }
  setAuthSession(null);
  spotifyAccessToken = null;
  spotifyTracks = [];
  spotifySearchRequestId++;
  clearTimeout(spotifySearchTimeout);
  document.getElementById('spotify-library-results').replaceChildren();
  setSpotifyConnected(false);
  setSpotifyStatus('Đã đăng xuất khỏi SpotiSix.');
  state.isPlaying = false;
  clearInterval(timerInterval);
  syncPlayIcons();
}

function initializeAccountFeatures() {
  try {
    const storedHistory = JSON.parse(localStorage.getItem(recentSongsKey) || '[]');
    recentSongIds = Array.isArray(storedHistory)
      ? storedHistory.filter(index => Number.isInteger(index) && index >= 0 && index < songs.length).slice(0, 20)
      : [];
  } catch (error) {
    console.error('Không thể đọc lịch sử nghe gần đây đã lưu.', error);
    recentSongIds = [];
  }
  try {
    const storedArtists = JSON.parse(localStorage.getItem(followedArtistsStorageKey) || 'null');
    if (Array.isArray(storedArtists)) {
      const availableArtists = new Set(
        Array.from(document.querySelectorAll('#lib-artists .artist-name'), artist => artist.textContent)
      );
      followedArtists = new Set(storedArtists.filter(name => typeof name === 'string' && availableArtists.has(name)));
    }
  } catch (error) {
    console.error('Không thể đọc danh sách nghệ sĩ đang theo dõi đã lưu.', error);
  }
  document.querySelectorAll('#lib-artists .follow-btn').forEach(button => {
    button.type = 'button';
    button.addEventListener('click', () => toggleArtistFollow(button));
  });
  updateArtistFollowButtons();
  renderProfileCollections();
  document.querySelectorAll('.setting-switch[data-setting]').forEach(toggle => {
    const stored = localStorage.getItem(`${settingsKey}.${toggle.dataset.setting}`);
    if (stored !== null) setSwitchState(toggle, stored === 'true');
  });
  document.querySelectorAll('.setting-select[data-setting]').forEach(select => {
    const stored = localStorage.getItem(`${settingsKey}.${select.dataset.setting}`);
    if (stored && Array.from(select.options).some(option => option.value === stored)) select.value = stored;
    select.addEventListener('change', () => localStorage.setItem(`${settingsKey}.${select.dataset.setting}`, select.value));
  });
  document.getElementById('privacy-switch').setAttribute('aria-checked', String(privateSession));
  document.getElementById('privacy-switch').classList.toggle('is-on', privateSession);
  updatePrivacyCopy();
}

function toggleProfileMenu(event) {
  event?.stopPropagation();
  const menu = document.getElementById('profile-menu');
  const opening = menu.classList.contains('hidden');
  closeProfileMenu();
  if (!opening) return;
  menu.classList.remove('hidden');
  const trigger = event?.currentTarget;
  const rect = trigger?.getBoundingClientRect();
  if (rect) {
    const menuWidth = Math.min(300, window.innerWidth - 24);
    menu.style.width = `${menuWidth}px`;
    menu.style.left = `${Math.max(12, Math.min(rect.right - menuWidth, window.innerWidth - menuWidth - 12))}px`;
    menu.style.top = `${Math.max(12, Math.min(rect.bottom + 10, window.innerHeight - menu.offsetHeight - 12))}px`;
  }
  document.querySelectorAll('.global-profile-trigger').forEach(button => button.setAttribute('aria-expanded', 'true'));
}

function closeProfileMenu() {
  document.getElementById('profile-menu').classList.add('hidden');
  document.querySelectorAll('.global-profile-trigger').forEach(button => button.setAttribute('aria-expanded', 'false'));
}

function closeProfileMenuOnOutsideClick(event) {
  if (!event.target.closest('#profile-menu, .global-profile-trigger')) closeProfileMenu();
}

function openAccountView() {
  const accountEmail = document.getElementById('account-email');
  if (!accountEmail.textContent || accountEmail.textContent === 'Tài khoản SpotiSix') {
    const email = document.getElementById('auth-email').value.trim();
    if (email) accountEmail.textContent = email;
  }
  showView('account');
}

function showAccountNotice(message, trigger) {
  const card = trigger?.closest('.account-card');
  const notice = card?.querySelector('.account-notice');
  if (!notice) return;

  document.querySelectorAll('.account-notice').forEach(item => {
    item.hidden = true;
    item.textContent = '';
  });
  notice.textContent = `${message}: tính năng hiện chưa được hỗ trợ.`;
  notice.hidden = false;
}

function setSwitchState(toggle, enabled) {
  toggle.setAttribute('aria-checked', String(enabled));
  toggle.classList.toggle('is-on', enabled);
}

function toggleSetting(toggle) {
  const enabled = toggle.getAttribute('aria-checked') !== 'true';
  setSwitchState(toggle, enabled);
  localStorage.setItem(`${settingsKey}.${toggle.dataset.setting}`, String(enabled));
}

function togglePrivacyMode() {
  privateSession = !privateSession;
  localStorage.setItem(privacyModeKey, String(privateSession));
  const toggle = document.getElementById('privacy-switch');
  setSwitchState(toggle, privateSession);
  toggle.setAttribute('aria-label', privateSession ? 'Tắt chế độ riêng tư' : 'Bật chế độ riêng tư');
  updatePrivacyCopy();
}

function updatePrivacyCopy() {
  document.getElementById('privacy-state-title').textContent = `Chế độ riêng tư đang ${privateSession ? 'bật' : 'tắt'}`;
  document.getElementById('privacy-state-description').textContent = privateSession
    ? 'Hoạt động nghe nhạc sẽ không được lưu vào lịch sử gần đây.'
    : 'Chỉ mình bạn biết mình đang nghe gì.';
}

function recordRecentSong(index) {
  if (privateSession) return;
  recentSongIds = [index, ...recentSongIds.filter(songIndex => songIndex !== index)].slice(0, 20);
  localStorage.setItem(recentSongsKey, JSON.stringify(recentSongIds));
  renderHomeFeaturedTracks();
  if (document.getElementById('view-recent')?.classList.contains('active')) renderRecentHistory();
}

function renderRecentHistory() {
  const albumContainer = document.getElementById('recent-albums');
  const trackContainer = document.getElementById('recent-tracks');
  const emptyState = document.getElementById('empty-recent');
  albumContainer.replaceChildren();
  trackContainer.replaceChildren();
  const recentSongs = recentSongIds.map(index => songs[index]).filter(Boolean);
  const seenAlbums = new Set();
  const albums = recentSongs.filter(song => {
    if (seenAlbums.has(song.album)) return false;
    seenAlbums.add(song.album);
    return true;
  });
  albums.forEach(song => {
    const card = document.createElement('button');
    card.className = 'lib-card recent-album-card';
    card.type = 'button';
    card.onclick = () => playSong(songs.indexOf(song));
    const image = document.createElement('img');
    image.className = 'lib-card-img';
    image.src = song.img;
    image.alt = song.album;
    const title = document.createElement('span');
    title.className = 'lib-card-name';
    title.textContent = song.album;
    const artist = document.createElement('span');
    artist.className = 'lib-card-sub';
    artist.textContent = song.artist;
    card.append(image, title, artist);
    albumContainer.appendChild(card);
  });
  recentSongIds.forEach((index, position) => {
    const song = songs[index];
    if (!song) return;
    const row = document.createElement('button');
    row.type = 'button';
    row.className = 'track-item recent-track-item';
    row.onclick = () => playSong(index);
    const number = document.createElement('span');
    number.className = 'track-num';
    number.textContent = String(position + 1);
    const image = document.createElement('img');
    image.className = 'track-thumb';
    image.src = song.img;
    image.alt = song.album;
    const details = document.createElement('span');
    details.className = 'track-details';
    const title = document.createElement('span');
    title.className = 'track-name';
    title.textContent = song.title;
    const artist = document.createElement('span');
    artist.className = 'track-artist';
    artist.textContent = `${song.artist} · ${song.album}`;
    details.append(title, artist);
    row.append(number, image, details);
    trackContainer.appendChild(row);
  });
  emptyState.classList.toggle('hidden', recentSongs.length > 0);
}

// ─── Greeting ──────────────────────────────────────────────────────
function setGreeting() {
  const h = new Date().getHours();
  let g = h < 12 ? 'Buổi sáng tốt lành!' : h < 17 ? 'Buổi chiều vui vẻ!' : 'Buổi tối thư giãn!';
  document.getElementById('greeting-text').textContent = g;
}

// ─── View Navigation ──────────────────────────────────────────────
function showView(name) {
  const view = document.getElementById('view-' + name);
  const navItem = document.getElementById('nav-' + name);
  if (!view) return;
  if (name !== 'account') {
    document.querySelectorAll('.account-notice').forEach(notice => {
      notice.hidden = true;
      notice.textContent = '';
    });
  }
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  view.classList.add('active');
  if (navItem) navItem.classList.add('active');
  document.body.classList.toggle('home-dashboard', name === 'home');
  if (name === 'home') document.body.classList.remove('playlist-mode');
  closeProfileMenu();
  if (name === 'recent') renderRecentHistory();
  if (name === 'mood') renderMoodView();
}

function handleGlobalSearch(query) {
  showView('search');
  handleSearch(query);
}

function switchQueueTab(name) {
  const isRecent = name === 'recent';
  document.getElementById('queue-up-next').classList.toggle('hidden', isRecent);
  document.getElementById('queue-recent').classList.toggle('hidden', !isRecent);
  document.getElementById('queue-tab-up-next').classList.toggle('active', !isRecent);
  document.getElementById('queue-tab-recent').classList.toggle('active', isRecent);
}

function toggleQueuePanel(event) {
  if (event) event.stopPropagation();
  if (window.matchMedia('(max-width: 800px)').matches) {
    document.body.classList.toggle('queue-mobile-open');
    return;
  }
  document.body.classList.toggle('queue-hidden');
}

// ─── Play Song ────────────────────────────────────────────────────
function playSong(idx) {
  if (sharedListeningRole === 'guest') {
    const song = songs[idx];
    if (!song) return;
    window.allowSharedPlaybackFromUserAction();
    requestGuestPlaybackControl({
      action: 'play-track',
      trackId: song.id || `${song.title}::${song.artist}`,
    });
    return;
  }
  if (!Number.isInteger(idx) || idx < 0 || idx >= songs.length) return;
  window.allowSharedPlaybackFromUserAction();
  if (window.SpotisixRecommendations) {
    const previousSong = songs[state.currentSong];
    const previousElapsed = audioPlayer && Number.isFinite(audioPlayer.currentTime) ? audioPlayer.currentTime : state.elapsed;
    window.SpotisixRecommendations.recordSkip(previousSong, previousElapsed);
  }
  const queueIndex = state.playbackQueue.indexOf(idx);
  if (queueIndex === -1) {
    state.playbackQueue = [idx, ...songs.map((_, index) => index).filter(index => index !== idx)];
    state.queuePosition = 0;
  } else {
    state.queuePosition = queueIndex;
  }
  state.currentSong = idx;
  state.isPlaying = true;
  if (window.SpotisixRecommendations) window.SpotisixRecommendations.recordPlay(songs[idx]);
  state.elapsed = 0;
  state.progress = 0;
  startTimer();
  updatePlayerUI();
  window.dispatchEvent(new CustomEvent('spotisix:track-change', {
    detail: { ...songs[idx] },
  }));
  updateTrackHighlight();
  buildUpNext();
  recordRecentSong(idx);
  if (sharedListeningRole === 'host') {
    window.dispatchEvent(new CustomEvent('spotisix:playback-change', {
      detail: window.getSharedPlaybackSnapshot(),
    }));
  }
}

function requestGuestPlaybackControl(control) {
  if (typeof window.requestSharedPlaybackControl !== 'function') {
    showAppToast('Không thể gửi điều khiển tới Host. Hãy thử lại sau.');
    return;
  }
  void window.requestSharedPlaybackControl(control).catch(error => {
    showAppToast(error instanceof Error ? error.message : 'Không thể gửi điều khiển tới Host.');
  });
}

function playPlaylist(idx) {
  const playlist = allPlaylists()[idx % allPlaylists().length];
  if (playlist) {
    openPlaylist(playlist.id);
    playActivePlaylist();
  }
}

// ─── Toggle Play/Pause ────────────────────────────────────────────
function togglePlay(e) {
  if (e) e.stopPropagation();
  window.allowSharedPlaybackFromUserAction();
  if (sharedListeningRole === 'guest') {
    if (sharedRemoteAudio && sharedPlaybackDesired && audioPlayer?.paused) {
      void window.resumeSharedAudio?.().catch(error => {
        showAppToast(`Không thể bật âm thanh phòng: ${error.message}`);
      });
      return;
    }
    requestGuestPlaybackControl({ action: 'toggle-play' });
    return;
  }
  if (songs[state.currentSong].audioSrc && audioPlayer) {
    if (state.isPlaying) {
      if (!audioPlayer.paused) audioPlayer.pause();
      state.isPlaying = false;
      syncPlayIcons();
    } else {
      state.isPlaying = true;
      syncPlayIcons();
      if (audioPlayer.paused) {
        audioPlayer.play().catch(error => {
          state.isPlaying = false;
          syncPlayIcons();
          if (sharedListeningRole === 'host') {
            window.dispatchEvent(new CustomEvent('spotisix:playback-change', {
              detail: window.getSharedPlaybackSnapshot(),
            }));
          }
          showAppToast(`Không thể phát tệp âm thanh: ${error.message}`);
        });
      }
    }
    return;
  }
  state.isPlaying = !state.isPlaying;
  if (state.isPlaying) {
    startTimer();
  } else {
    clearInterval(timerInterval);
  }
  syncPlayIcons();
  if (sharedListeningRole === 'host') {
    window.dispatchEvent(new CustomEvent('spotisix:playback-change', {
      detail: window.getSharedPlaybackSnapshot(),
    }));
  }
}

function startTimer() {
  clearInterval(timerInterval);
  const song = songs[state.currentSong];
  if (song.audioSrc && audioPlayer) {
    audioPlayer.src = song.audioSrc;
    audioPlayer.volume = state.isMuted ? 0 : state.volume;
    audioPlayer.currentTime = 0;
    audioPlayer.play().catch(error => {
      state.isPlaying = false;
      syncPlayIcons();
      showAppToast(`Không thể phát tệp âm thanh: ${error.message}`);
    });
    return;
  }
  let previousTick = performance.now();
  timerInterval = setInterval(() => {
    if (!state.isPlaying) return;
    const now = performance.now();
    state.elapsed = Math.min(song.duration, state.elapsed + (now - previousTick) / 1000);
    previousTick = now;
    if (state.elapsed >= song.duration) {
      if (state.repeatMode === 2) {
        state.elapsed = 0;
        state.progress = 0;
      } else {
        advanceAfterTrackEnd();
        return;
      }
    }
    state.progress = state.elapsed / song.duration;
    updateProgress();
  }, 50);
}

// ─── Previous / Next ──────────────────────────────────────────────
function prevSong(e) {
  if (e) e.stopPropagation();
  if (sharedListeningRole === 'guest') {
    requestGuestPlaybackControl({ action: 'previous' });
    return;
  }
  if (state.elapsed > 3) {
    state.elapsed = 0; state.progress = 0;
    if (songs[state.currentSong].audioSrc && audioPlayer) audioPlayer.currentTime = 0;
    updateProgress();
    if (sharedListeningRole === 'host') {
      window.dispatchEvent(new CustomEvent('spotisix:playback-change', {
        detail: { ...window.getSharedPlaybackSnapshot(), playbackAction: 'seek' },
      }));
    }
    return;
  }
  if (!state.playbackQueue.length) return;
  const next = state.isShuffle
    ? Math.floor(Math.random() * state.playbackQueue.length)
    : (state.queuePosition - 1 + state.playbackQueue.length) % state.playbackQueue.length;
  playSong(state.playbackQueue[next]);
}
function nextSong(e) {
  if (e) e.stopPropagation();
  if (sharedListeningRole === 'guest') {
    requestGuestPlaybackControl({ action: 'next' });
    return;
  }
  if (!state.playbackQueue.length) return;
  if (!state.isShuffle && state.queuePosition >= state.playbackQueue.length - 1) {
    if (state.repeatMode === 1) {
      playSong(state.playbackQueue[0]);
    } else {
      state.isPlaying = false;
      clearInterval(timerInterval);
      if (audioPlayer) audioPlayer.pause();
      syncPlayIcons();
      if (sharedListeningRole === 'host') {
        window.dispatchEvent(new CustomEvent('spotisix:playback-change', {
          detail: window.getSharedPlaybackSnapshot(),
        }));
      }
    }
    return;
  }
  const next = state.isShuffle && state.playbackQueue.length > 1
    ? (state.queuePosition + 1 + Math.floor(Math.random() * (state.playbackQueue.length - 1))) % state.playbackQueue.length
    : state.queuePosition + 1;
  playSong(state.playbackQueue[next]);
}

function advanceAfterTrackEnd() {
  if (!state.playbackQueue.length) {
    state.isPlaying = false;
    syncPlayIcons();
    if (sharedListeningRole === 'host') {
      window.dispatchEvent(new CustomEvent('spotisix:playback-change', {
        detail: window.getSharedPlaybackSnapshot(),
      }));
    }
    return;
  }
  const isLastTrack = state.queuePosition >= state.playbackQueue.length - 1;
  if (isLastTrack && state.repeatMode !== 1) {
    state.isPlaying = false;
    state.progress = 1;
    state.elapsed = songs[state.currentSong].duration;
    clearInterval(timerInterval);
    updatePlayerUI();
    if (sharedListeningRole === 'host') {
      window.dispatchEvent(new CustomEvent('spotisix:playback-change', {
        detail: window.getSharedPlaybackSnapshot(),
      }));
    }
    return;
  }
  nextSong();
}

// ─── Shuffle / Repeat / Mute ──────────────────────────────────────
function toggleShuffle(e) {
  if (e) e.stopPropagation();
  state.isShuffle = !state.isShuffle;
  document.getElementById('shuffle-btn').classList.toggle('active', state.isShuffle);
  document.getElementById('exp-shuffle-btn').classList.toggle('active', state.isShuffle);
  document.getElementById('playlist-shuffle')?.classList.toggle('active', state.isShuffle);
}
function toggleRepeat(e) {
  if (e) e.stopPropagation();
  state.repeatMode = (state.repeatMode + 1) % 3;
  const label = ['Bật lặp lại', 'Lặp lại playlist', 'Lặp lại bài hát'];
  [document.getElementById('repeat-btn'), document.getElementById('exp-repeat-btn')].forEach(button => {
    button.classList.toggle('active', state.repeatMode !== 0);
    button.classList.toggle('repeat-one', state.repeatMode === 2);
    button.setAttribute('aria-label', label[state.repeatMode]);
    button.title = label[state.repeatMode];
  });
}
function toggleMute(e) {
  if (e) e.stopPropagation();
  state.isMuted = !state.isMuted;
  if (state.isMuted) {
    if (state.volume > 0) state.previousVolume = state.volume;
  } else if (state.volume === 0) {
    state.volume = state.previousVolume || 0.7;
  }
  updateVolumeUI();
}

// ─── Seek ────────────────────────────────────────────────────────
function seekFromPointer(event, commit = false) {
  const bar = event.currentTarget.querySelector('.npb-progress-bar, .expanded-progress-bar');
  if (!bar) return;
  const rect = bar.getBoundingClientRect();
  const frac = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
  const song = songs[state.currentSong];
  const duration = sharedListeningRole === 'guest' && Number.isFinite(sharedTrackMetadata?.duration)
    ? sharedTrackMetadata.duration
    : song.audioSrc && audioPlayer && Number.isFinite(audioPlayer.duration)
      ? audioPlayer.duration
      : song.duration;
  state.elapsed = frac * duration;
  state.progress = frac;
  if (sharedListeningRole === 'guest') {
    updateProgress();
    if (commit) requestGuestPlaybackControl({ action: 'seek', seconds: state.elapsed });
    return;
  }
  if (song.audioSrc && audioPlayer && Number.isFinite(audioPlayer.duration)) {
    audioPlayer.currentTime = state.elapsed;
  }
  updateProgress();
  if (sharedListeningRole === 'host' && commit) {
    window.dispatchEvent(new CustomEvent('spotisix:playback-change', {
      detail: { ...window.getSharedPlaybackSnapshot(), playbackAction: 'seek' },
    }));
  }
}

function startSeek(event) {
  event.preventDefault();
  event.stopPropagation();
  seekingPointerId = event.pointerId;
  event.currentTarget.setPointerCapture(event.pointerId);
  seekFromPointer(event);
}

function updateSeek(event) {
  if (event.pointerId !== seekingPointerId) return;
  event.stopPropagation();
  seekFromPointer(event);
}

function finishSeek(event) {
  if (event.pointerId !== seekingPointerId) return;
  event.stopPropagation();
  seekFromPointer(event, true);
  seekingPointerId = null;
}

function handleSeekKeydown(event) {
  const song = songs[state.currentSong];
  const duration = sharedListeningRole === 'guest' && Number.isFinite(sharedTrackMetadata?.duration)
    ? sharedTrackMetadata.duration
    : song.audioSrc && audioPlayer && Number.isFinite(audioPlayer.duration)
      ? audioPlayer.duration
      : song.duration;
  let nextTime = state.elapsed;
  if (event.key === 'ArrowRight' || event.key === 'ArrowUp') nextTime = Math.min(duration, nextTime + 5);
  else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') nextTime = Math.max(0, nextTime - 5);
  else if (event.key === 'Home') nextTime = 0;
  else if (event.key === 'End') nextTime = duration;
  else return;
  event.preventDefault();
  event.stopPropagation();
  state.elapsed = nextTime;
  state.progress = duration ? nextTime / duration : 0;
  if (sharedListeningRole === 'guest') {
    updateProgress();
    requestGuestPlaybackControl({ action: 'seek', seconds: nextTime });
    return;
  }
  if (song.audioSrc && audioPlayer && Number.isFinite(audioPlayer.duration)) audioPlayer.currentTime = nextTime;
  updateProgress();
  if (sharedListeningRole === 'host') {
    window.dispatchEvent(new CustomEvent('spotisix:playback-change', {
      detail: { ...window.getSharedPlaybackSnapshot(), playbackAction: 'seek' },
    }));
  }
}

// ─── Volume ───────────────────────────────────────────────────────
function setVolumeFromPointer(event) {
  const bar = event.currentTarget.matches('.exp-volume-bar')
    ? event.currentTarget
    : event.currentTarget.querySelector('.volume-bar');
  if (!bar) return;
  const rect = bar.getBoundingClientRect();
  const frac = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
  state.volume = frac;
  state.previousVolume = frac || state.previousVolume;
  state.isMuted = frac === 0;
  if (audioPlayer) audioPlayer.volume = state.isMuted ? 0 : state.volume;
  updateVolumeUI();
}

function startVolumeChange(event) {
  event.preventDefault();
  event.stopPropagation();
  volumePointerId = event.pointerId;
  event.currentTarget.setPointerCapture(event.pointerId);
  setVolumeFromPointer(event);
}

function updateVolumeChange(event) {
  if (event.pointerId !== volumePointerId) return;
  event.stopPropagation();
  setVolumeFromPointer(event);
}

function finishVolumeChange(event) {
  if (event.pointerId !== volumePointerId) return;
  event.stopPropagation();
  setVolumeFromPointer(event);
  volumePointerId = null;
}

function handleVolumeKeydown(event) {
  let nextVolume = state.volume;
  if (event.key === 'ArrowRight' || event.key === 'ArrowUp') nextVolume = Math.min(1, state.volume + 0.05);
  else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') nextVolume = Math.max(0, state.volume - 0.05);
  else if (event.key === 'Home') nextVolume = 0;
  else if (event.key === 'End') nextVolume = 1;
  else return;
  event.preventDefault();
  event.stopPropagation();
  state.volume = nextVolume;
  state.previousVolume = nextVolume || state.previousVolume;
  state.isMuted = nextVolume === 0;
  updateVolumeUI();
}

function updateVolumeUI() {
  const volume = state.isMuted ? 0 : state.volume;
  if (audioPlayer) audioPlayer.volume = volume;
  document.getElementById('volume-fill').style.width = (volume * 100) + '%';
  document.getElementById('exp-volume-fill').style.width = (volume * 100) + '%';
  document.querySelectorAll('[data-volume-slider]').forEach(slider => slider.setAttribute('aria-valuenow', String(Math.round(volume * 100))));
  document.getElementById('mute-btn').classList.toggle('active', state.isMuted || volume === 0);
  document.getElementById('mute-btn').setAttribute('aria-label', state.isMuted || volume === 0 ? 'Bật tiếng' : 'Tắt tiếng');
}

function handleNativeAudioEnded() {
  if (state.repeatMode === 2 && songs[state.currentSong]?.audioSrc) {
    audioPlayer.currentTime = 0;
    if (sharedListeningRole === 'host') {
      window.dispatchEvent(new CustomEvent('spotisix:playback-change', {
        detail: { ...window.getSharedPlaybackSnapshot(), playbackAction: 'seek' },
      }));
    }
    audioPlayer.play().catch(error => showAppToast(`Không thể phát lại tệp âm thanh: ${error.message}`));
    return;
  }
  advanceAfterTrackEnd();
}

function handlePlayerShortcuts(event) {
  const target = event.target;
  if (target instanceof HTMLElement &&
    (target.isContentEditable || target.closest('button, a, input, textarea, select, [role="slider"]'))) return;
  if (event.altKey || event.ctrlKey || event.metaKey) return;

  if (event.key === 'Escape' && state.isExpanded) {
    toggleExpanded();
    return;
  }
  if (event.code === 'Space') {
    event.preventDefault();
    togglePlay();
  } else if (event.key === 'ArrowRight') {
    if (sharedListeningRole === 'guest') {
      requestGuestPlaybackControl({
        action: 'seek',
        seconds: Math.min(sharedTrackMetadata?.duration || 0, state.elapsed + 5),
      });
      return;
    }
    state.elapsed = Math.min(songs[state.currentSong].duration, state.elapsed + 5);
    state.progress = state.elapsed / songs[state.currentSong].duration;
    if (songs[state.currentSong].audioSrc && audioPlayer) audioPlayer.currentTime = state.elapsed;
    updateProgress();
    if (sharedListeningRole === 'host') {
      window.dispatchEvent(new CustomEvent('spotisix:playback-change', {
        detail: { ...window.getSharedPlaybackSnapshot(), playbackAction: 'seek' },
      }));
    }
  } else if (event.key === 'ArrowLeft') {
    if (sharedListeningRole === 'guest') {
      requestGuestPlaybackControl({
        action: 'seek',
        seconds: Math.max(0, state.elapsed - 5),
      });
      return;
    }
    state.elapsed = Math.max(0, state.elapsed - 5);
    state.progress = state.elapsed / songs[state.currentSong].duration;
    if (songs[state.currentSong].audioSrc && audioPlayer) audioPlayer.currentTime = state.elapsed;
    updateProgress();
    if (sharedListeningRole === 'host') {
      window.dispatchEvent(new CustomEvent('spotisix:playback-change', {
        detail: { ...window.getSharedPlaybackSnapshot(), playbackAction: 'seek' },
      }));
    }
  } else if (event.key.toLowerCase() === 'm') {
    toggleMute();
  }
}

// ─── Like / Unlike ────────────────────────────────────────────────
function toggleLike(e, idx) {
  if (e && e.stopPropagation) e.stopPropagation();
  if (idx === undefined || idx === null) {
    idx = state.currentSong;
  }
  idx = Number(idx);
  if (isNaN(idx) || idx < 0 || idx >= songs.length) return;

  const wasLiked = state.likedSongs.has(idx);
  if (wasLiked) {
    state.likedSongs.delete(idx);
    showAppToast(`Đã xóa “${songs[idx].title}” khỏi Bài hát yêu thích.`);
  } else {
    state.likedSongs.add(idx);
    showAppToast(`Đã thêm “${songs[idx].title}” vào Bài hát yêu thích.`);
  }

  if (window.SpotisixRecommendations) {
    try {
      window.SpotisixRecommendations.recordLike(songs[idx], !wasLiked);
    } catch (_) {}
  }
  localStorage.setItem(likedSongsStorageKey, JSON.stringify([...state.likedSongs]));

  syncLikeButtons();
  renderActivePlaylist();
  renderPlaylistCollections();
}

function toggleLikeNPB(e) {
  toggleLike(e, state.currentSong);
}

function toggleLikeExpanded(e) {
  toggleLike(e, state.currentSong);
}

function syncLikeButtons() {
  const currentLiked = state.likedSongs.has(Number(state.currentSong));
  const npbBtn = document.getElementById('npb-like-btn');
  if (npbBtn) {
    npbBtn.classList.toggle('liked', currentLiked);
    npbBtn.setAttribute('aria-label', currentLiked ? 'Bỏ yêu thích' : 'Yêu thích');
  }
  const expandedBtn = document.getElementById('expanded-like-btn');
  if (expandedBtn) {
    expandedBtn.classList.toggle('liked', currentLiked);
    expandedBtn.setAttribute('aria-label', currentLiked ? 'Bỏ yêu thích' : 'Yêu thích');
  }

  document.querySelectorAll('.track-like, .playlist-row-like, .mood-like-btn').forEach(btn => {
    let songIdx = btn.dataset.songIndex;
    if (songIdx == null && btn.id && btn.id.startsWith('like-home-')) {
      songIdx = btn.id.replace('like-home-', '');
    }
    if (songIdx == null) {
      const parentRow = btn.closest('[data-song-index]');
      if (parentRow) songIdx = parentRow.dataset.songIndex;
    }
    if (songIdx != null) {
      const isLiked = state.likedSongs.has(Number(songIdx));
      btn.classList.toggle('liked', isLiked);
      btn.setAttribute('aria-label', isLiked ? 'Bỏ yêu thích' : 'Yêu thích');
    }
  });
}

// ─── Expanded Player ──────────────────────────────────────────────
function toggleExpanded() {
  state.isExpanded = !state.isExpanded;
  const player = document.getElementById('expanded-player');
  if (player) {
    player.scrollTop = 0;
    player.classList.toggle('open', state.isExpanded);
    player.setAttribute('aria-hidden', String(!state.isExpanded));
  }
  document.body.classList.toggle('player-expanded', state.isExpanded);
  if (!state.isExpanded) closeExpandedTrackOptions();
}

function toggleExpandedTrackOptions(event) {
  event.stopPropagation();
  const menu = document.getElementById('expanded-track-menu');
  const opening = menu.classList.contains('hidden');
  menu.classList.toggle('hidden', !opening);
  document.getElementById('expanded-options-btn').setAttribute('aria-expanded', String(opening));
}

function closeExpandedTrackOptions() {
  document.getElementById('expanded-track-menu').classList.add('hidden');
  document.getElementById('expanded-options-btn').setAttribute('aria-expanded', 'false');
}

function addCurrentTrackToQueue(event) {
  addToQueue(event, state.currentSong);
  closeExpandedTrackOptions();
}

function saveCurrentTrackToPlaylist(event) {
  addSongToActivePlaylist(event, state.currentSong);
  closeExpandedTrackOptions();
}

window.setExpandedViewMode = function setExpandedViewMode(mode) {
  const player = document.getElementById('expanded-player');
  if (!player || !['art', 'lyrics'].includes(mode)) return;
  player.scrollTop = 0;
  player.classList.remove('mode-art', 'mode-lyrics');
  player.classList.add(`mode-${mode}`);
  document.getElementById('expanded-lyrics-stage')?.setAttribute('aria-hidden', String(mode !== 'lyrics'));

  const tabs = {
    art: document.getElementById('exp-tab-art'),
    lyrics: document.getElementById('exp-tab-lyrics')
  };
  Object.keys(tabs).forEach(k => {
    if (tabs[k]) {
      const active = k === mode;
      tabs[k].classList.toggle('active', active);
      tabs[k].setAttribute('aria-selected', String(active));
    }
  });

  const lyricsQuickBtn = document.getElementById('exp-lyrics-quick-btn');
  if (lyricsQuickBtn) lyricsQuickBtn.classList.toggle('active', mode === 'lyrics');

  // Ensure lyrics are rendered for current song
  if (mode === 'lyrics') {
    if (window.renderExpLyrics) {
      window.renderExpLyrics();
    }
  }
};

window.toggleExpandedLyrics = function toggleExpandedLyrics() {
  const player = document.getElementById('expanded-player');
  const isLyrics = player && player.classList.contains('mode-lyrics');
  window.setExpandedViewMode(isLyrics ? 'art' : 'lyrics');
};

// ─── Update UI ────────────────────────────────────────────────────
function updatePlayerUI() {
  const song = songs[state.currentSong];
  const currentTrack = sharedTrackMetadata || song;
  // NPB
  document.getElementById('npb-art').src = currentTrack.img;
  document.getElementById('npb-title').textContent = currentTrack.title;
  document.getElementById('npb-artist').textContent = currentTrack.artist;
  document.getElementById('total-time').textContent = formatTime(currentTrack.duration);
  document.getElementById('exp-total-time').textContent = formatTime(currentTrack.duration);
  // Expanded
  document.getElementById('expanded-art-img').src = currentTrack.img;
  document.getElementById('expanded-title').textContent = currentTrack.title;
  document.getElementById('expanded-artist').textContent = currentTrack.artist;
  document.getElementById('expanded-album').textContent = currentTrack.album;
  document.getElementById('queue-current-title').textContent = currentTrack.title;
  document.getElementById('queue-current-artist').textContent = currentTrack.artist;
  document.querySelector('.queue-art').src = currentTrack.img;
  if (audioPlayer && !sharedRemoteAudio && audioPlayer.getAttribute('src') !== song.audioSrc) audioPlayer.pause();
  buildQueuePanel();
  // Background blur
  const expBg = document.getElementById('expanded-bg');
  if (expBg) expBg.style.backgroundImage = `url('${currentTrack.img}')`;
  const aura = document.getElementById('art-ambient-aura');
  if (aura) aura.style.backgroundImage = `url('${currentTrack.img}')`;
  syncPlayIcons();
  syncLikeButtons();
  updateProgress();
  updateVolumeUI();
}

function syncPlayIcons() {
  const pp = state.isPlaying;
  // Bottom bar
  const ppBtn = document.getElementById('play-pause-btn');
  ppBtn.querySelector('.icon-play').classList.toggle('hidden', pp);
  ppBtn.querySelector('.icon-pause').classList.toggle('hidden', !pp);
  // Expanded
  const epBtn = document.getElementById('exp-play-btn');
  epBtn.querySelector('.icon-play').classList.toggle('hidden', pp);
  epBtn.querySelector('.icon-pause').classList.toggle('hidden', !pp);
  // Spinning art
  document.querySelector('.npb-art-container').classList.toggle('spinning', pp);
  updateTrackHighlight();
}

function updateProgress() {
  const p = state.progress * 100;
  const t = formatTime(state.elapsed);
  document.getElementById('progress-fill').style.width = p + '%';
  document.getElementById('progress-thumb').style.left = p + '%';
  document.getElementById('expanded-fill').style.width = p + '%';
  document.getElementById('expanded-thumb').style.left = p + '%';
  document.getElementById('current-time').textContent = t;
  document.getElementById('exp-current-time').textContent = t;
  document.querySelectorAll('[aria-label="Tiến độ bài hát"]').forEach(slider => slider.setAttribute('aria-valuenow', String(Math.round(p))));
}

function updateNativeAudioProgress() {
  if (sharedRemoteAudio) {
    if (sharedDirectAudio && sharedListeningRole === 'guest' &&
        Number.isFinite(audioPlayer.duration) && audioPlayer.duration > 0) {
      state.elapsed = audioPlayer.currentTime;
      state.progress = state.elapsed / audioPlayer.duration;
      updateProgress();
    }
    // Guest dùng timeline do Host gửi trong playback snapshot.
    // Không lấy currentTime của MediaStream để ghi đè vị trí bài hát.
    return;
  }
  if (!songs[state.currentSong]?.audioSrc || !Number.isFinite(audioPlayer.duration)) return;
  state.elapsed = audioPlayer.currentTime;
  state.progress = state.elapsed / audioPlayer.duration;
  if (window.SpotisixRecommendations) window.SpotisixRecommendations.recordProgress(songs[state.currentSong], audioPlayer.currentTime);
  updateProgress();
}

function updateNativeAudioDuration() {
  if (sharedRemoteAudio) return;
  const song = songs[state.currentSong];
  if (!song?.audioSrc || !Number.isFinite(audioPlayer.duration) || audioPlayer.duration <= 0) return;
  applyResolvedTrackDuration(state.currentSong, audioPlayer.duration);
  document.getElementById('total-time').textContent = formatTime(song.duration);
  document.getElementById('exp-total-time').textContent = formatTime(song.duration);
}

function updateTrackHighlight() {
  const tracks = activeTrackOrder || activePlaylist().tracks;
  document.querySelectorAll('.playlist-table .track-item').forEach((el, position) => {
    el.classList.toggle('playing', tracks[position] === state.currentSong);
  });
  document.querySelectorAll('.mood-track-row').forEach(el => {
    const idx = Number(el.dataset.songIndex);
    const isCurrent = idx === state.currentSong;
    el.classList.toggle('playing', isCurrent);
    const eq = el.querySelector('.mood-track-eq');
    const num = el.querySelector('.mood-track-num');
    if (eq && num) {
      if (isCurrent && state.isPlaying) {
        eq.classList.remove('hidden');
        num.classList.add('hidden');
      } else {
        eq.classList.add('hidden');
        num.classList.remove('hidden');
      }
    }
  });
}

// ─── Format time ──────────────────────────────────────────────────
function formatTime(secs) {
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

function formatMoodDuration(secs) {
  const duration = Number(secs);
  return Number.isFinite(duration) && duration > 0 ? formatTime(duration) : '--:--';
}

// ─── Build Up Next ────────────────────────────────────────────────
function buildUpNext() {
  const list = document.getElementById('up-next-list');
  list.replaceChildren();
  for (let i = 1; i <= 3; i++) {
    const idx = (state.currentSong + i) % songs.length;
    const song = songs[idx];
    const div = document.createElement('button');
    div.className = 'up-next-item';
    div.type = 'button';
    div.addEventListener('click', () => playSong(idx));
    const image = document.createElement('img');
    image.src = song.img || 'album_lumina.jpg';
    image.alt = '';
    image.className = 'up-next-art';
    image.onerror = function() {
      this.onerror = null;
      this.src = 'album_lumina.jpg';
    };
    const info = document.createElement('span');
    info.className = 'up-next-info';
    const title = document.createElement('span');
    title.className = 'up-next-title';
    title.textContent = song.title;
    const artist = document.createElement('span');
    artist.className = 'up-next-artist';
    artist.textContent = song.artist;
    info.append(title, artist);
    const duration = document.createElement('span');
    duration.className = 'up-next-duration';
    duration.textContent = formatTime(song.duration);
    div.append(image, info, duration);
    list.appendChild(div);
  }

}

function buildQueuePanel() {
  const list = document.getElementById('queue-next-tracks');
  list.replaceChildren();
  for (let offset = 1; offset < state.playbackQueue.length; offset++) {
    const idx = state.playbackQueue[(state.queuePosition + offset) % state.playbackQueue.length];
    const song = songs[idx];
    const button = document.createElement('button');
    button.className = 'queue-track';
    button.type = 'button';
    button.addEventListener('click', () => playSong(idx));
    const image = document.createElement('img');
    image.src = song.img || 'album_lumina.jpg';
    image.alt = '';
    image.onerror = function() {
      this.onerror = null;
      this.src = 'album_lumina.jpg';
    };
    const info = document.createElement('span');
    const title = document.createElement('strong');
    title.textContent = song.title;
    const artist = document.createElement('small');
    artist.textContent = song.artist;
    info.append(title, artist);
    button.append(image, info);
    list.append(button);
  }
  const recent = document.getElementById('queue-recent-tracks');
  recent.replaceChildren();
  recentSongIds.forEach(idx => {
    const song = songs[idx];
    if (!song) return;
    const button = document.createElement('button');
    button.className = 'queue-track';
    button.type = 'button';
    button.addEventListener('click', () => playSong(idx));
    const image = document.createElement('img');
    image.src = song.img || 'album_lumina.jpg';
    image.alt = '';
    image.onerror = function() {
      this.onerror = null;
      this.src = 'album_lumina.jpg';
    };
    const info = document.createElement('span');
    const title = document.createElement('strong');
    title.textContent = song.title;
    const artist = document.createElement('small');
    artist.textContent = song.artist;
    info.append(title, artist);
    button.append(image, info);
    recent.append(button);
  });
}

// ─── Library Tabs ─────────────────────────────────────────────────
function switchLibTab(name) {
  const tabs = ['playlists', 'albums', 'artists', 'songs'];
  tabs.forEach(t => {
    document.getElementById('lib-' + t).classList.toggle('hidden', t !== name);
    document.getElementById('lib-tab-' + t).classList.toggle('active', t === name);
  });
  document.querySelectorAll('.library-filter').forEach((button, index) => {
    button.classList.toggle('active', tabs[index] === name);
  });
}

// ─── Search ───────────────────────────────────────────────────────
function normalizeSearchText(value) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[đĐ]/g, 'd')
    .toLocaleLowerCase();
}

function escapeSearchHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function handleSearch(q) {
  const container = document.getElementById('search-results-container');
  const uploadPanel = document.querySelector('#view-search .community-music-panel');
  const accountTracksSection = document.getElementById('community-account-tracks');
  const results = document.getElementById('search-results');
  q = q.trim();
  if (accountTracksSection) {
    accountTracksSection.hidden = Boolean(q) || !getMongoSession()?.user?.id;
  }
  if (!q) {
    clearTimeout(spotifySearchTimeout);
    spotifySearchRequestId++;
    container.classList.add('hidden');
    if (uploadPanel) uploadPanel.classList.remove('hidden');
    return;
  }
  container.classList.remove('hidden');
  if (uploadPanel) uploadPanel.classList.add('hidden');
  clearTimeout(spotifySearchTimeout);
  const requestId = ++spotifySearchRequestId;
  results.replaceChildren();

  const normalizedQuery = normalizeSearchText(q);
  const matches = songs
    .map((song, index) => ({ song, index }))
    .filter(({ song }) => normalizeSearchText(`${song.title} ${song.artist} ${song.album}`).includes(normalizedQuery));
  if (matches.length > 0) {
    const heading = document.createElement('h3');
    heading.className = 'search-source-heading';
    heading.textContent = 'Trong thư viện của bạn';
    results.appendChild(heading);
    matches.forEach(({ song, index }) => {
      const div = document.createElement('div');
      div.className = 'track-item';
      div.addEventListener('click', () => playSong(index));
      const cover = document.createElement('img');
      cover.src = song.img;
      cover.alt = '';
      cover.className = 'track-thumb';
      const details = document.createElement('div');
      details.className = 'track-details';
      const title = document.createElement('p');
      title.className = 'track-name';
      title.textContent = song.title;
      const artist = document.createElement('p');
      artist.className = 'track-artist';
      artist.textContent = `${song.artist} · ${song.album}`;
      details.append(title, artist);
      const duration = document.createElement('span');
      duration.className = 'track-duration';
      duration.textContent = formatTime(song.duration);
      div.append(cover, details, duration);
      results.appendChild(div);
    });
  }

  searchPublishedTracks(normalizedQuery, requestId, q);
  if (spotifyAccessToken) {
    spotifySearchTimeout = setTimeout(() => searchSpotify(q, requestId), 350);
    return;
  }

  if (matches.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'spotify-empty-state';
    empty.textContent = 'Không tìm thấy kết quả phù hợp trong thư viện của bạn.';
    results.appendChild(empty);
  }
}

async function getSongsByMoodActivity(mood = null, activity = null) {
  if (!supabaseClient) {
    console.error("Supabase chưa được kết nối!");
    return [];
  }
  let query = supabaseClient
    .from("published_tracks")
    .select("*");

  if (mood) {
    query = query.eq("mood", mood);
  }

  if (activity) {
    query = query.eq("activity", activity);
  }
  const { data, error } = await query
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Lỗi truy vấn bài hát:", error.message);
    return [];
  }
  return data;
}

async function searchPublishedTracks(query, requestId, rawQuery = '') {
  const results = document.getElementById('search-results');
  const section = document.createElement('section');
  section.className = 'community-search-results';
  const heading = document.createElement('h3');
  heading.className = 'search-source-heading';
  heading.textContent = 'Nhạc trên SpotiSix';
  section.appendChild(heading);
  results.appendChild(section);

  try {
    const { tracks } = await mongoAuthRequest(`/music/tracks?q=${encodeURIComponent(query)}`);
    if (requestId !== spotifySearchRequestId) return;

    if (!tracks.length) {
      const empty = document.createElement('p');
      empty.className = 'spotify-empty-state';
      empty.textContent = 'Chưa có bài phù hợp trong thư viện SpotiSix.';
      section.appendChild(empty);
      return;
    }
    tracks.forEach(track => {
      const index = addPublishedTrackToPlayer(track);
      const song = songs[index];
      const row = document.createElement('div');
      row.className = 'track-item';
      row.addEventListener('click', () => playSong(index));
      const cover = document.createElement('img');
      cover.src = song.img;
      cover.alt = '';
      cover.className = 'track-thumb';
      const details = document.createElement('div');
      details.className = 'track-details';
      const title = document.createElement('p');
      title.className = 'track-name';
      title.textContent = song.title;
      const artist = document.createElement('p');
      artist.className = 'track-artist';
      artist.textContent = `${song.artist} · ${song.album}`;
      details.append(title, artist);
      const duration = document.createElement('span');
      duration.className = 'track-duration';
      duration.textContent = formatTime(song.duration);
      row.append(cover, details, duration);
      if (track.uploader_id) {
        const profileButton = document.createElement('button');
        profileButton.type = 'button';
        profileButton.className = 'uploaded-track-action search-track-profile';
        profileButton.textContent = 'Hồ sơ người đăng';
        profileButton.addEventListener('click', event => {
          event.stopPropagation();
          openUploaderProfile(track.uploader_id);
        });
        row.appendChild(profileButton);
      }
      section.appendChild(row);
    });
  } catch (error) {
    if (requestId !== spotifySearchRequestId) return;
    const message = document.createElement('p');
    message.className = 'spotify-empty-state is-error';
    message.textContent = `Không thể tìm trong thư viện trực tuyến: ${error.message || 'Lỗi kết nối máy chủ.'}`;
    section.appendChild(message);
  }
}

// ─── Spotify ─────────────────────────────────────────────────────
const spotifyApiBase = 'https://api.spotify.com/v1';
const spotifyDefaultClientId = 'spak_2qmMNK4re2s5UrmtWmq9o9n9bgnBCKR0';
const spotifyClientIdKey = 'musiq.spotify.clientId';
const spotifyVerifierKey = 'musiq.spotify.pkceVerifier';
const spotifyStateKey = 'musiq.spotify.oauthState';

function spotifyRedirectUri() {
  const url = new URL(window.location.href);
  url.search = '';
  url.hash = '';
  return url.toString();
}

function initializeSpotify() {
  if (!document.getElementById('spotify-client-id')) return;
  const clientIdInput = document.getElementById('spotify-client-id');
  const redirectUri = spotifyRedirectUri();
  document.getElementById('spotify-redirect-uri').textContent = redirectUri;
  clientIdInput.value = localStorage.getItem(spotifyClientIdKey) || spotifyDefaultClientId;
  completeSpotifyAuthorization();
}

function setSpotifyStatus(message, isError = false) {
  const status = document.getElementById('spotify-status');
  if (!status) return;
  status.textContent = message;
  status.classList.toggle('is-error', isError);
}

function setSpotifyConnected(connected) {
  if (!document.getElementById('spotify-connect-btn')) return;
  document.getElementById('spotify-connect-btn').classList.toggle('hidden', connected);
  document.getElementById('spotify-sync-btn').classList.toggle('hidden', !connected);
  document.getElementById('spotify-disconnect-btn').classList.toggle('hidden', !connected);
  document.getElementById('spotify-client-id').disabled = connected;
  document.getElementById('spotify-demo-library').classList.toggle('hidden', connected);
}

function randomUrlSafeString(byteLength) {
  const bytes = crypto.getRandomValues(new Uint8Array(byteLength));
  return btoa(String.fromCharCode(...bytes))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

async function createCodeChallenge(verifier) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier));
  return btoa(String.fromCharCode(...new Uint8Array(digest)))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

async function connectSpotify() {
  const clientId = document.getElementById('spotify-client-id').value.trim();
  if (!clientId) {
    setSpotifyStatus('Nhập Spotify Client ID trước khi kết nối.', true);
    return;
  }
  if (!['https:', 'http:'].includes(window.location.protocol) ||
    (window.location.protocol === 'http:' && !['localhost', '127.0.0.1'].includes(window.location.hostname))) {
    setSpotifyStatus('Hãy chạy ứng dụng trên localhost hoặc HTTPS để kết nối Spotify.', true);
    return;
  }
  if (!crypto.subtle) {
    setSpotifyStatus('Trình duyệt cần hỗ trợ Web Crypto trên HTTPS hoặc localhost.', true);
    return;
  }

  try {
    const verifier = randomUrlSafeString(64);
    const oauthState = randomUrlSafeString(16);
    const challenge = await createCodeChallenge(verifier);
    localStorage.setItem(spotifyClientIdKey, clientId);
    sessionStorage.setItem(spotifyVerifierKey, verifier);
    sessionStorage.setItem(spotifyStateKey, oauthState);

    const authorizeUrl = new URL('https://accounts.spotify.com/authorize');
    authorizeUrl.search = new URLSearchParams({
      client_id: clientId,
      response_type: 'code',
      redirect_uri: spotifyRedirectUri(),
      code_challenge_method: 'S256',
      code_challenge: challenge,
      state: oauthState,
      scope: 'user-library-read',
    });
    window.location.assign(authorizeUrl.toString());
  } catch (error) {
    setSpotifyStatus(error.message || 'Không thể bắt đầu đăng nhập Spotify.', true);
  }
}

async function completeSpotifyAuthorization() {
  const callbackUrl = new URL(window.location.href);
  const code = callbackUrl.searchParams.get('code');
  const oauthError = callbackUrl.searchParams.get('error');
  if (!code && !oauthError) return;

  const returnedState = callbackUrl.searchParams.get('state');
  const expectedState = sessionStorage.getItem(spotifyStateKey);
  const verifier = sessionStorage.getItem(spotifyVerifierKey);
  callbackUrl.search = '';
  callbackUrl.hash = '';
  window.history.replaceState({}, document.title, callbackUrl.toString());
  sessionStorage.removeItem(spotifyStateKey);
  sessionStorage.removeItem(spotifyVerifierKey);

  if (oauthError) {
    setSpotifyStatus(`Spotify không cấp quyền truy cập: ${oauthError}.`, true);
    return;
  }
  if (!expectedState || returnedState !== expectedState || !verifier) {
    setSpotifyStatus('Không xác minh được phiên đăng nhập Spotify. Hãy thử kết nối lại.', true);
    return;
  }

  const clientId = document.getElementById('spotify-client-id').value.trim();
  try {
    setSpotifyStatus('Đang xác thực tài khoản Spotify…');
    const response = await fetch('https://accounts.spotify.com/api/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        client_id: clientId,
        grant_type: 'authorization_code',
        code,
        redirect_uri: spotifyRedirectUri(),
        code_verifier: verifier,
      }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error_description || data.error || 'Không thể xác thực với Spotify.');
    spotifyAccessToken = data.access_token;
    setSpotifyConnected(true);
    await loadSpotifyLibrary();
  } catch (error) {
    setSpotifyStatus(error.message || 'Không thể kết nối Spotify.', true);
  }
}

async function spotifyApiRequest(endpoint) {
  if (!spotifyAccessToken) throw new Error('Phiên Spotify đã hết hạn. Hãy kết nối lại.');
  const response = await fetch(endpoint.startsWith('https://')
    ? endpoint
    : `${spotifyApiBase}${endpoint}`, {
    headers: { Authorization: `Bearer ${spotifyAccessToken}` },
  });
  const data = await response.json();
  if (response.status === 401) {
    spotifyAccessToken = null;
    setSpotifyConnected(false);
    setSpotifyStatus('Phiên Spotify đã hết hạn. Hãy kết nối lại để tiếp tục.', true);
  }
  if (!response.ok) {
    throw new Error(data.error?.message || 'Spotify không thể xử lý yêu cầu.');
  }
  return data;
}

async function loadSpotifyLibrary() {
  if (!spotifyAccessToken) {
    setSpotifyStatus('Kết nối Spotify trước khi tải thư viện.', true);
    return;
  }

  try {
    setSpotifyStatus('Đang tải bài hát đã lưu từ Spotify…');
    const tracks = [];
    let offset = 0;
    let nextPage = true;
    while (nextPage) {
      const page = await spotifyApiRequest(`/me/tracks?limit=50&offset=${offset}`);
      page.items.forEach(item => {
        const track = item.track;
        if (track && !track.is_local) tracks.push(normalizeSpotifyTrack(track));
      });
      setSpotifyStatus(`Đã tải ${tracks.length}${page.total ? ` / ${page.total}` : ''} bài hát…`);
      nextPage = Boolean(page.next) && page.items.length > 0;
      offset += page.items.length;
    }

    spotifyTracks = tracks;
    renderSpotifyLibrary();
    setSpotifyConnected(true);
    setSpotifyStatus(`Đã tải ${tracks.length} bài hát đã lưu từ Spotify.`);
  } catch (error) {
    setSpotifyStatus(error.message || 'Không thể tải thư viện Spotify.', true);
  }
}

// Keep LRCLIB's canonical metadata separate from the artist shown in the UI.
const vuTrackLyricsLookups = new Map([
  ['binh yen', {
    title: 'Bình Yên',
    artist: 'Vũ.',
    album: 'Bảo Tàng Của Nuối Tiếc',
    duration: 196,
  }],
  ['nhung loi hua bo quen', {
    title: 'Những Lời Hứa Bỏ Quên',
    artist: 'Vũ.',
    album: 'Những Lời Hứa Bỏ Quên',
    duration: 236,
  }],
  ['vi anh dau co biet', {
    title: 'Vì Anh Đâu Có Biết',
    artist: 'Vũ',
    album: 'Vì Anh Đâu Có Biết',
    duration: 241.88,
  }],
  ['neu nhung tiec nuoi', {
    title: 'Nếu Những Tiếc Nuối / Vũ.',
    artist: 'Vũ Official',
    album: 'Nếu Những Tiếc Nuối / Vũ.',
    duration: 261,
  }],
  ['la lung', {
    title: 'Lạ Lùng',
    artist: 'Vũ., Vũ.',
    album: 'Lạ Lùng',
    duration: 261.616327,
  }],
]);

const trackArtworkOverrides = new Map([
  ['khi em lon', './music/khi-em-lon.png'],
  ['giac mo', './music/tung-song-cover.png'],
  ['dat trai tim len ban', './music/tung-song-cover.png'],
  ['du bao thoi tiet hom nay mua', './music/du-bao-thoi-tiet-hom-nay-mua.png'],
  ['river flows in you', './music/river-flows-in-you.png'],
  ['cau tra loi', './music/cau-tra-loi.png'],
  ['vet mua', './music/vet-mua.png'],
  ['haru haru', './music/haru-haru.png'],
  ['thang dien', './music/thang-dien.png'],
  ['golden hour', './music/golden-hour.png'],
  ['buoc ra di xa', './music/shared-tracks-artwork.png'],
  ['buoc za di xa', './music/shared-tracks-artwork.png'],
  ['tim anh ghen', './music/shared-tracks-artwork.png'],
  ['mua cu roi', './music/shared-tracks-artwork.png'],
  ['loi song', './music/shared-tracks-artwork.png'],
  ['lau dai', './music/shared-tracks-artwork.png'],
]);

function normalizeSpotifyTrack(track) {
  const images = track.album?.images || [];
  const override = getTrackDisplayOverride(track.name);
  return {
    id: track.id,
    title: track.name,
    artist: override?.artist || (track.artists || []).map(artist => artist.name).join(', '),
    album: track.album?.name || '',
    lyricsLookup: override?.lyricsLookup || null,
    duration: Math.floor(track.duration_ms / 1000),
    img: override?.img || images[0]?.url || images[1]?.url || images[2]?.url || 'album_lumina.jpg',
    url: track.external_urls?.spotify || `https://open.spotify.com/track/${encodeURIComponent(track.id)}`,
  };
}

function getTrackDisplayOverride(title) {
  let artworkTitle = String(title || '').trim();
  const artworkSuffix = /\s*(?:(?:\((?:piano\s+(?:version|cover)|cover|karaoke(?:\s+version)?|official(?:\s+(?:mv|music video|video|audio))?|mp3\.pm)\))|\(\d+\)|piano\s+version|mp3\.pm)\s*$/i;
  let previousTitle;
  do {
    previousTitle = artworkTitle;
    artworkTitle = artworkTitle.replace(artworkSuffix, '').trim();
  } while (artworkTitle !== previousTitle);

  const normalizedTitle = artworkTitle
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/gi, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
  const lyricsLookup = vuTrackLyricsLookups.get(normalizedTitle);
  if (!lyricsLookup) {
    const img = trackArtworkOverrides.get(normalizedTitle);
    return img ? { img } : null;
  }
  return {
    artist: 'Vũ.',
    img: './music/vu-bao-tang-cua-nuoi-tiec.jpeg',
    lyricsLookup,
  };
}

function createSpotifyTrackRow(track, index) {
  const row = document.createElement('a');
  row.className = 'track-item spotify-track-item';
  row.href = track.url;
  row.target = '_blank';
  row.rel = 'noopener noreferrer';
  row.setAttribute('aria-label', `Mở ${track.title} trên Spotify`);
  row.dataset.searchText = `${track.title} ${track.artist} ${track.album}`.toLocaleLowerCase();

  const number = document.createElement('span');
  number.className = 'track-num';
  number.textContent = String(index + 1);
  const cover = document.createElement('img');
  cover.className = 'track-thumb';
  cover.src = track.img;
  cover.alt = `Ảnh bìa ${track.album || track.title}`;
  const details = document.createElement('div');
  details.className = 'track-details';
  const title = document.createElement('p');
  title.className = 'track-name';
  title.textContent = track.title;
  const description = document.createElement('p');
  description.className = 'track-artist';
  description.textContent = [track.artist, track.album].filter(Boolean).join(' · ');
  details.append(title, description);
  const meta = document.createElement('div');
  meta.className = 'track-meta';
  const duration = document.createElement('span');
  duration.className = 'track-duration';
  duration.textContent = formatTime(track.duration);
  meta.appendChild(duration);
  row.append(number, cover, details, meta);
  return row;
}

function renderSpotifyLibrary() {
  const container = document.getElementById('spotify-library-results');
  container.replaceChildren();
  if (spotifyTracks.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'spotify-empty-state';
    empty.textContent = 'Thư viện Spotify chưa có bài hát đã lưu.';
    container.appendChild(empty);
    return;
  }
  const fragment = document.createDocumentFragment();
  spotifyTracks.forEach((track, index) => fragment.appendChild(createSpotifyTrackRow(track, index)));
  container.appendChild(fragment);
  filterLibraryItems(librarySearchQuery);
}

async function searchSpotify(query, requestId) {
  const results = document.getElementById('search-results');
  const loading = document.createElement('p');
  loading.className = 'spotify-empty-state spotify-search-loading';
  loading.textContent = 'Đang tìm trên Spotify…';
  results.querySelector('.spotify-search-results')?.remove();
  results.querySelector('.spotify-search-loading')?.remove();
  results.appendChild(loading);

  try {
    const params = new URLSearchParams({ q: query, type: 'track', limit: '20' });
    const response = await spotifyApiRequest(`/search?${params}`);
    if (requestId !== spotifySearchRequestId) return;
    const tracks = response.tracks.items.map(normalizeSpotifyTrack);
    loading.remove();
    const spotifyResults = document.createElement('div');
    spotifyResults.className = 'spotify-search-results';
    const heading = document.createElement('h3');
    heading.className = 'search-source-heading';
    heading.textContent = 'Kết quả trên Spotify';
    spotifyResults.appendChild(heading);
    if (tracks.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'spotify-empty-state';
      empty.textContent = 'Không tìm thấy kết quả trên Spotify.';
      spotifyResults.appendChild(empty);
    } else {
      const fragment = document.createDocumentFragment();
      tracks.forEach((track, index) => fragment.appendChild(createSpotifyTrackRow(track, index)));
      spotifyResults.appendChild(fragment);
    }
    results.appendChild(spotifyResults);
  } catch (error) {
    if (requestId !== spotifySearchRequestId) return;
    const message = document.createElement('p');
    message.className = 'spotify-empty-state is-error';
    message.textContent = error.message || 'Không thể tìm kiếm trên Spotify.';
    loading.remove();
    const spotifyResults = document.createElement('div');
    spotifyResults.className = 'spotify-search-results';
    const heading = document.createElement('h3');
    heading.className = 'search-source-heading';
    heading.textContent = 'Kết quả trên Spotify';
    spotifyResults.append(heading, message);
    results.appendChild(spotifyResults);
  }
}

function disconnectSpotify() {
  spotifyAccessToken = null;
  spotifyTracks = [];
  spotifySearchRequestId++;
  clearTimeout(spotifySearchTimeout);
  document.getElementById('spotify-library-results').replaceChildren();
  setSpotifyConnected(false);
  setSpotifyStatus('Đã ngắt kết nối Spotify. Client ID vẫn được lưu trên thiết bị này.');
  const searchInput = document.getElementById('search-input');
  if (searchInput.value.trim()) handleSearch(searchInput.value);
}

async function updatePublishedTrackMoodActivity(trackId, mood, activity) {
}
async function getPublishedTracksByMoodActivity(
  mood = null,
  activity = null,
  limit = 30
) {
  if (!supabaseClient) {
    throw new Error("Supabase chưa được cấu hình.");
  }

  const safeLimit = Math.min(
    100,
    Math.max(1, Number.parseInt(limit, 10) || 30)
  );

  let query = supabaseClient
    .from("published_tracks")
    .select(
      "id, title, artist, album, object_path, mood, activity, created_at"
    );

  const selectedMood =
    typeof mood === "string" ? mood.trim() : "";

  const selectedActivity =
    typeof activity === "string" ? activity.trim() : "";

  if (selectedMood) {
    query = query.eq("mood", selectedMood);
  }

  if (selectedActivity) {
    query = query.eq("activity", selectedActivity);
  }

  const { data, error } = await query
    .order("created_at", { ascending: false })
    .limit(safeLimit);

  if (error) {
    console.error("Không thể lọc bài hát:", error);
    throw error;
  }

  return data || [];
}

window.getPublishedTracksByMoodActivity =
  getPublishedTracksByMoodActivity;
// dữ liệu api tìm kiếm nhạc youtube
async function searchYouTubeMusic(query) {
  const API_KEY = 'AIzaSyAMtdX5n3nfAVxCO8xoEEQicyNh3cpb9Mw';

  const url = new URL(
    'https://www.googleapis.com/youtube/v3/search'
  );

  url.search = new URLSearchParams({
    part: 'snippet',
    q: query + ' music',
    type: 'video',
    videoEmbeddable: 'true',
    maxResults: '10',
    key: API_KEY
  });

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error('Không thể tìm nhạc trên YouTube');
  }

  const data = await response.json();

  return data.items.map(item => ({
    title: item.snippet.title,
    videoId: item.id.videoId,
    thumbnail: item.snippet.thumbnails.medium.url,
    source: 'youtube'
  }));
}

// ═══════════════════════════════════════════════════════════════
//  SMART PREFERENCE FILTER (BỘ LỌC SỞ THÍCH THÔNG MINH)
// ═══════════════════════════════════════════════════════════════

const smartPreferences = {
  moods: new Set(['chill']),
  activities: new Set(['Học tập']),
  genres: new Set(['indie', 'acoustic']),
  tempo: 2, // 1: êm dịu, 2: cân bằng, 3: sôi động
};

window.openSmartPreferenceControl = function openSmartPreferenceControl() {
  const modal = document.getElementById('smart-preference-modal');
  if (!modal) return;
  if (!modal.open) {
    if (typeof modal.showModal === 'function') {
      modal.showModal();
    } else {
      modal.setAttribute('open', '');
    }
  }
  syncSmartPreferenceUI();
  updateSmartMatchBar();
};

window.closeSmartPreferenceControl = function closeSmartPreferenceControl() {
  const modal = document.getElementById('smart-preference-modal');
  if (!modal) return;
  if (modal.open) {
    if (typeof modal.close === 'function') {
      modal.close();
    } else {
      modal.removeAttribute('open');
    }
  }
};

window.toggleSmartMood = function toggleSmartMood(btn) {
  const mood = btn?.dataset?.mood;
  if (!mood) return;
  if (smartPreferences.moods.has(mood)) {
    if (smartPreferences.moods.size > 1) {
      smartPreferences.moods.delete(mood);
      btn.classList.remove('active');
    }
  } else {
    smartPreferences.moods.add(mood);
    btn.classList.add('active');
  }
  updateSmartMatchBar();
};

window.toggleSmartActivity = function toggleSmartActivity(btn) {
  const act = btn?.dataset?.activity;
  if (!act) return;
  if (smartPreferences.activities.has(act)) {
    if (smartPreferences.activities.size > 1) {
      smartPreferences.activities.delete(act);
      btn.classList.remove('active');
    }
  } else {
    smartPreferences.activities.add(act);
    btn.classList.add('active');
  }
  updateSmartMatchBar();
};

window.toggleSmartGenre = function toggleSmartGenre(btn) {
  const genre = btn?.dataset?.genre;
  if (!genre) return;
  if (smartPreferences.genres.has(genre)) {
    if (smartPreferences.genres.size > 1) {
      smartPreferences.genres.delete(genre);
      btn.classList.remove('active');
    }
  } else {
    smartPreferences.genres.add(genre);
    btn.classList.add('active');
  }
  updateSmartMatchBar();
};

window.updateSmartTempo = function updateSmartTempo(val) {
  smartPreferences.tempo = Number(val);
  const tag = document.getElementById('smart-tempo-tag');
  if (tag) {
    if (smartPreferences.tempo === 1) tag.textContent = '🍃 Êm dịu & Sâu lắng';
    else if (smartPreferences.tempo === 3) tag.textContent = '⚡ Sôi động & Bứt phá';
    else tag.textContent = '⚖️ Cân bằng vừa phải';
  }
  updateSmartMatchBar();
};

function syncSmartPreferenceUI() {
  document.querySelectorAll('#smart-mood-grid .smart-mood-card').forEach(card => {
    card.classList.toggle('active', smartPreferences.moods.has(card.dataset.mood));
  });
  document.querySelectorAll('#smart-activity-chips .smart-chip-pill').forEach(pill => {
    pill.classList.toggle('active', smartPreferences.activities.has(pill.dataset.activity));
  });
  document.querySelectorAll('#smart-genre-chips .smart-genre-pill').forEach(pill => {
    pill.classList.toggle('active', smartPreferences.genres.has(pill.dataset.genre));
  });
  const tempoRange = document.getElementById('smart-tempo-range');
  if (tempoRange) tempoRange.value = smartPreferences.tempo;
  window.updateSmartTempo(smartPreferences.tempo);
}

function computeSmartMatchingTracks() {
  if (!Array.isArray(songs) || songs.length === 0) return [];
  const scores = songs.map((song, index) => {
    let score = 0;
    const songMoods = Array.isArray(song.moods) ? song.moods : (song.mood ? [song.mood] : []);
    const songTags = Array.isArray(song.tags) ? song.tags.map(t => String(t).toLowerCase()) : [];
    const text = `${song.title} ${song.artist} ${song.album} ${songTags.join(' ')}`.toLowerCase();

    // 1. Mood match (40 pts)
    songMoods.forEach(m => {
      if (smartPreferences.moods.has(m)) score += 40;
    });

    // 2. Genre match (30 pts)
    smartPreferences.genres.forEach(g => {
      if (text.includes(g) || songTags.some(t => t.includes(g))) score += 30;
    });

    // 3. Activity match (25 pts)
    smartPreferences.activities.forEach(act => {
      if (act === 'Học tập' && (songMoods.includes('chill') || songMoods.includes('focus'))) score += 25;
      if (act === 'Thể thao' && (songMoods.includes('energy') || songMoods.includes('workout'))) score += 25;
      if (act === 'Cà phê' && (songMoods.includes('chill') || songMoods.includes('romantic'))) score += 25;
      if (act === 'Lái xe' && (songMoods.includes('energy') || songMoods.includes('focus'))) score += 25;
      if (act === 'Thư giãn' && (songMoods.includes('chill') || songMoods.includes('sad'))) score += 25;
      if (act === 'Ngủ' && (songMoods.includes('sleep') || songMoods.includes('chill'))) score += 25;
      if (act === 'Gaming' && (songMoods.includes('energy') || songMoods.includes('focus'))) score += 25;
    });

    // 4. Tempo match (15 pts)
    if (smartPreferences.tempo === 1 && (songMoods.includes('chill') || songMoods.includes('sleep'))) score += 15;
    if (smartPreferences.tempo === 2 && (songMoods.includes('chill') || songMoods.includes('romantic') || songMoods.includes('focus'))) score += 15;
    if (smartPreferences.tempo === 3 && (songMoods.includes('energy') || songMoods.includes('workout') || songMoods.includes('party'))) score += 15;

    return { index, song, score };
  });

  scores.sort((a, b) => b.score - a.score);
  if (!window.SpotisixRecommendations) return scores.slice(0, 8);
  return window.SpotisixRecommendations.getDiverseRanked(scores, { limit: 8 });
}

function updateSmartMatchBar() {
  const scored = computeSmartMatchingTracks();
  const countEl = document.getElementById('smart-match-count');
  const pctEl = document.getElementById('smart-match-pct');
  const previewEl = document.getElementById('smart-match-preview');
  if (!countEl || !previewEl) return;

  const matched = scored.filter(s => s.score > 0);
  const displayList = matched.length > 0 ? matched : scored;
  const matchCount = displayList.length;

  countEl.textContent = `Tìm thấy ${matchCount} bài hát phù hợp`;
  const topScore = displayList[0]?.score || 50;
  const pct = Math.min(99, Math.max(85, 84 + Math.round(topScore / 8)));
  if (pctEl) pctEl.textContent = `${pct}%`;

  previewEl.replaceChildren();
  displayList.slice(0, 4).forEach(({ song }) => {
    const pill = document.createElement('span');
    pill.className = 'smart-match-mini-pill';
    pill.innerHTML = `🎵 <strong>${escapeSearchHtml(song.title)}</strong> · ${escapeSearchHtml(song.artist)}`;
    previewEl.appendChild(pill);
  });
}

window.applyAndPlaySmartMix = function applyAndPlaySmartMix() {
  const scored = computeSmartMatchingTracks();
  const matched = scored.filter(s => s.score > 0);
  const targetIndices = (matched.length > 0 ? matched : scored).map(s => s.index);

  if (targetIndices.length > 0) {
    if (window.SpotisixRecommendations) {
      const allTracks = window.getSpotiSixSongs?.() || [];
      const recommendations = targetIndices.map(index => ({ track: allTracks[index], index, score: 0 })).filter(item => item.track);
      void window.SpotisixRecommendations.logRecommendations('impression', recommendations, 'smart')
        .catch(error => console.warn('Không thể lưu nhật ký Smart Mix.', error));
      void window.SpotisixRecommendations.recordRecommendedPlay(allTracks[targetIndices[0]], 'smart')
        .catch(error => console.warn('Không thể lưu lượt phát từ Smart Mix.', error));
    }
    state.playbackQueue = targetIndices;
    state.queuePosition = 0;
    playSong(targetIndices[0]);
    window.closeSmartPreferenceControl();
    showAppToast(`✨ Đang phát danh sách phối thông minh (${targetIndices.length} bài hát) phù hợp sở thích của bạn!`);
  }
};

window.saveSmartPreferenceToPlaylist = function saveSmartPreferenceToPlaylist() {
  const scored = computeSmartMatchingTracks();
  const matched = scored.filter(s => s.score > 0);
  const targetTracks = (matched.length > 0 ? matched : scored).map(s => s.index);
  if (window.SpotisixRecommendations) {
    const allTracks = window.getSpotiSixSongs?.() || [];
    const recommendations = targetTracks.map(index => ({ track: allTracks[index], index, score: 0 })).filter(item => item.track);
    void window.SpotisixRecommendations.logRecommendations('impression', recommendations, 'smart')
      .catch(error => console.warn('Không thể lưu nhật ký Smart Mix.', error));
  }

  const moodName = [...smartPreferences.moods][0] || 'Mix';
  const actName = [...smartPreferences.activities][0] || 'Âm nhạc';
  const newPl = {
    id: `smart-pref-${Date.now()}`,
    name: `Sở thích: ${moodName} & ${actName}`,
    tracks: targetTracks,
    cover: songs[targetTracks[0]]?.img || 'album_lofi.jpg',
    custom: true
  };
  userPlaylists.push(newPl);
  persistUserPlaylists();
  renderPlaylistCollections();
  showAppToast(`✨ Đã lưu danh sách "${newPl.name}" vào Thư viện của bạn!`);
  window.closeSmartPreferenceControl();
};

window.resetSmartPreferences = function resetSmartPreferences() {
  smartPreferences.moods = new Set(['chill']);
  smartPreferences.activities = new Set(['Học tập']);
  smartPreferences.genres = new Set(['indie', 'acoustic']);
  smartPreferences.tempo = 2;
  syncSmartPreferenceUI();
  updateSmartMatchBar();
  showAppToast('Đã đặt lại bộ lọc sở thích về mặc định.');
};

window.createPlaylist = createPlaylist;
window.openPlaylistDialog = openPlaylistDialog;
window.closePlaylistDialog = closePlaylistDialog;
window.openAddTrackToMoodDialog = openAddTrackToMoodDialog;
window.openAddTracksToPlaylist = openAddTracksToPlaylist;
window.closeAddTrackToMoodDialog = closeAddTrackToMoodDialog;
window.addSelectedTracksFromPicker = addSelectedTracksFromPicker;
window.openPlaylist = openPlaylist;
window.toggleLike = toggleLike;
window.toggleLikeNPB = toggleLikeNPB;
window.toggleLikeExpanded = toggleLikeExpanded;
window.syncLikeButtons = syncLikeButtons;
window.removeSongFromPlaylist = removeSongFromPlaylist;
window.addToQueue = addToQueue;
window.openTrackContextMenu = openTrackContextMenu;
window.closeTrackContextMenu = closeTrackContextMenu;
window.handleTrackContextAction = handleTrackContextAction;
