export const MAX_MUSIC_FILE_BYTES = readLimit('MAX_MUSIC_FILE_BYTES', 50 * 1024 * 1024);
export const MAX_USER_MUSIC_BYTES = readLimit('MAX_USER_MUSIC_BYTES', 500 * 1024 * 1024);
export const MAX_GLOBAL_MUSIC_BYTES = readLimit('MAX_GLOBAL_MUSIC_BYTES', 5 * 1024 * 1024 * 1024);
export const MAX_DAILY_MUSIC_UPLOADS = readLimit('MAX_DAILY_MUSIC_UPLOADS', 5);

export const allowedMusicMimeTypes = new Set([
  'audio/mpeg',
  'audio/mp4',
  'audio/x-m4a',
  'audio/wav',
  'audio/x-wav',
  'audio/flac',
  'audio/ogg',
  'audio/aac',
  'audio/webm',
  'audio/m4a',
]);

const allowedMusicMoods = new Set(['chill', 'focus', 'energy', 'sad', 'romantic']);

export function normalizeMusicTitle(value) {
  return String(value || '')
    .replace(/\.(mp3|m4a|wav|flac|ogg|aac)$/i, '')
    .replace(/^(y2mate(\.\w+)?|savefrom|ytmp3)\s*[-_]\s*/i, '')
    .replace(/_+/g, ' ')
    .replace(/\s*[\[(]\s*(?:piano\s+cover|cover|karaoke(?:\s+version)?|official(?:\s+(?:mv|music video|video|audio))?(?:\s+(?:hd|4k))?|(?:mv|m\/v|music video)|lyrics?(?:\s+video)?|audio|visualizer|hd|4k)\s*[\])]\s*$/i, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function normalizeMusicArtist(value) {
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
    .trim();
}

export function normalizeMusicTrack(body, uploaderId) {
  const title = normalizeMusicTitle(body.title);
  const artist = normalizeMusicArtist(body.artist || 'Không rõ nghệ sĩ');
  const objectPath = String(body.objectPath || '');
  const mimeType = String(body.mimeType || '').toLowerCase();
  const sizeBytes = Number(body.sizeBytes);
  const durationSeconds = body.durationSeconds === undefined ? 0 : Number(body.durationSeconds);
  const moods = normalizeMusicMoods(body.moods ?? body.mood);
  const userPrefix = `community-music/${uploaderId}/`;

  if (!uploaderId || uploaderId.length > 128 || /[/\\\s]/.test(uploaderId)) {
    throw new Error('Tài khoản đăng nhạc không hợp lệ.');
  }
  if (!title || title.length > 120 || !artist || artist.length > 60) {
    throw new Error('Tên bài hát hoặc nghệ sĩ không hợp lệ.');
  }
  if (!objectPath.startsWith(userPrefix) || objectPath.includes('..')) {
    throw new Error('Đường dẫn tệp không hợp lệ.');
  }
  if (!allowedMusicMimeTypes.has(mimeType)) {
    throw new Error('Định dạng âm thanh không được hỗ trợ.');
  }
  if (!Number.isSafeInteger(sizeBytes) || sizeBytes <= 0 || sizeBytes > MAX_MUSIC_FILE_BYTES) {
    throw new Error(`Tệp phải có dung lượng từ 1 byte đến ${Math.floor(MAX_MUSIC_FILE_BYTES / 1024 / 1024)} MB.`);
  }
  if (!Number.isFinite(durationSeconds) || durationSeconds < 0 || durationSeconds > 86400) {
    throw new Error('Thời lượng bài hát không hợp lệ.');
  }
  if (!moods.length) throw new Error('Vui lòng chọn ít nhất một Mood.');

  return {
    title,
    artist,
    objectPath,
    mimeType,
    sizeBytes,
    durationSeconds,
    mood: moods[0] || null,
    moods,
    activity: normalizeTag(body.activity),
  };
}

export function normalizeMusicMetadata(body) {
  const title = normalizeMusicTitle(body.title);
  const artist = normalizeMusicArtist(body.artist);
  if (!title || title.length > 120 || !artist || artist.length > 60) {
    throw new Error('Tên bài hát hoặc nghệ sĩ không hợp lệ.');
  }
  return { title, artist };
}

export function resolvePublishedTrackMetadata({
  title: sourceTitle,
  artist: sourceArtist,
  artist_name: artistName,
  artists,
  uploaderName,
}) {
  let title = normalizeMusicTitle(sourceTitle);
  const uploader = normalizeMusicArtist(uploaderName);
  const candidates = [
    sourceArtist,
    artistName,
    Array.isArray(artists) ? artists.join(', ') : artists,
  ].map(normalizeMusicArtist).filter(Boolean);
  const isUploaderName = value => Boolean(uploader)
    && normalizeSearchText(value) === normalizeSearchText(uploader);
  const isGenericUploader = value => /^(administrator|người dùng spotisix)$/i.test(value);
  const isUnknownArtist = value => /^không rõ nghệ sĩ$/i.test(value);
  let artist = candidates.find(candidate =>
    !isUploaderName(candidate) && !isGenericUploader(candidate) && !isUnknownArtist(candidate))
    || candidates[0]
    || '';
  const artistIsUploader = isUploaderName(artist);
  const artistIsGenericUploader = isGenericUploader(artist);
  const artistIsUnknown = !artist || isUnknownArtist(artist);
  const credit = title.match(/^(.+?)\s+[-–—]\s+(.+)$/);

  if (credit && (artistIsUploader || artistIsGenericUploader || artistIsUnknown)) {
    title = normalizeMusicTitle(credit[2]);
    artist = normalizeMusicArtist(credit[1]);
  } else if (artistIsUploader || artistIsGenericUploader || artistIsUnknown) {
    artist = 'Không rõ nghệ sĩ';
  }
  return { title, artist };
}

export function normalizeMusicMoods(value) {
  const values = Array.isArray(value) ? value : value === undefined || value === null || value === '' ? [] : [value];
  const moods = [];
  for (const value of values) {
    let mood = String(value || '').trim().toLowerCase();
    if (mood === 'relaxing') mood = 'chill';
    if (mood === 'bad') mood = 'sad';
    if (!allowedMusicMoods.has(mood)) throw new Error('Mood không hợp lệ.');
    if (!moods.includes(mood)) moods.push(mood);
  }
  return moods;
}

export function normalizeMusicMoodUpdate(value) {
  if (!Array.isArray(value)) throw new Error('Danh sách mood không hợp lệ.');
  return normalizeMusicMoods(value);
}

function normalizeTag(value) {
  const tag = String(value || '').trim();
  return tag && tag.length <= 80 ? tag : null;
}

function readLimit(name, fallback) {
  const value = process.env[name];
  if (value === undefined || value === '') return fallback;
  const limit = Number(value);
  if (!Number.isSafeInteger(limit) || limit <= 0) {
    throw new Error(`${name} must be a positive safe integer.`);
  }
  return limit;
}

function normalizeSearchText(value) {
  return String(value || '').trim().toLowerCase().slice(0, 256);
}
