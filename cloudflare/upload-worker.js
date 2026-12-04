const MAX_FILE_BYTES = 50 * 1024 * 1024;
const allowedMimeTypes = new Set([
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

export default {
  async fetch(request, env) {
    const corsHeaders = getCorsHeaders(request, env);
    if (request.method === 'OPTIONS') {
      if (!corsHeaders) return json({ error: 'Origin not allowed' }, 403);
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    if (!corsHeaders) return json({ error: 'Origin not allowed' }, 403);
    if (request.method === 'GET' && new URL(request.url).pathname === '/health') {
      return json({ ok: true }, 200, corsHeaders);
    }
    if (request.method !== 'POST') {
      return json({ error: 'Method not allowed' }, 405, corsHeaders);
    }
    if (!env.AUTH_API_URL || !env.MUSIC_UPLOAD_SECRET || !env.R2_BUCKET || !(env.ALLOWED_ORIGINS || env.ALLOWED_ORIGIN)) {
      return json({ error: 'Upload service is not configured' }, 503, corsHeaders);
    }

    const token = bearerToken(request);
    if (!token) return json({ error: 'Đăng nhập để đăng nhạc.' }, 401, corsHeaders);

    let session;
    try {
      const sessionResponse = await fetch(new URL('/auth/session', env.AUTH_API_URL), {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!sessionResponse.ok) return json({ error: 'Phiên đăng nhập không hợp lệ.' }, 401, corsHeaders);
      session = (await sessionResponse.json()).session;
    } catch (error) {
      console.error('Could not validate upload session:', error?.name || 'UnknownError');
      return json({ error: 'Không thể xác minh đăng nhập. Thử lại sau.' }, 502, corsHeaders);
    }

    if (!session?.user?.id) return json({ error: 'Phiên đăng nhập không hợp lệ.' }, 401, corsHeaders);
    if (!(request.headers.get('Content-Type') || '').includes('multipart/form-data')) {
      return json({ error: 'Upload must be multipart/form-data' }, 400, corsHeaders);
    }

    let formData;
    try {
      formData = await request.formData();
    } catch {
      return json({ error: 'Không đọc được tệp tải lên.' }, 400, corsHeaders);
    }
    const file = formData.get('file');
    if (!(file instanceof File)) return json({ error: 'Không tìm thấy tệp âm thanh.' }, 400, corsHeaders);
    if (file.size <= 0) return json({ error: 'Tệp âm thanh rỗng.' }, 400, corsHeaders);
    if (file.size > MAX_FILE_BYTES) return json({ error: 'Mỗi tệp tối đa 50 MB.' }, 413, corsHeaders);
    if (!allowedMimeTypes.has(file.type)) {
      return json({ error: `Định dạng âm thanh không được hỗ trợ: ${file.type || 'unknown'}` }, 415, corsHeaders);
    }

    const moods = formData.getAll('moods')
      .filter(value => typeof value === 'string')
      .map(value => value.trim())
      .filter(Boolean);
    const legacyMood = formData.get('mood');
    if (moods.length === 0 && typeof legacyMood === 'string' && legacyMood.trim()) {
      moods.push(legacyMood.trim());
    }

    const userId = String(session.user.id);
    try {
      const checkResponse = await fetch(new URL('/music/uploads/check', env.AUTH_API_URL), {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
          'X-Music-Upload-Secret': env.MUSIC_UPLOAD_SECRET,
        },
        body: JSON.stringify({ uploaderId: userId, sizeBytes: file.size }),
      });
      const checkPayload = await checkResponse.json().catch(() => ({}));
      if (!checkResponse.ok) {
        return json({ error: checkPayload.error || 'Không thể xác nhận dung lượng còn trống.' }, checkResponse.status, corsHeaders);
      }
    } catch (error) {
      console.error('Could not check upload quota:', error?.name || 'UnknownError');
      return json({ error: 'Không thể kiểm tra hạn mức upload. Thử lại sau.' }, 502, corsHeaders);
    }

    const safeName = file.name.replace(/[^a-zA-Z0-9._-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 100) || 'audio';
    const objectKey = `community-music/${userId}/${crypto.randomUUID()}-${safeName}`;
    let storedObject = false;

    try {
      const object = await env.R2_BUCKET.put(objectKey, file, {
        httpMetadata: {
          contentType: file.type,
          cacheControl: 'public, max-age=3600',
        },
        customMetadata: { uploaderId: userId },
      });
      if (!object) throw new Error('R2 did not confirm the upload.');
      storedObject = true;

      const title = String(formData.get('title') || safeName.replace(/\.[^.]+$/, '')).trim();
      const metadataResponse = await fetch(new URL('/music/tracks', env.AUTH_API_URL), {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
          'X-Music-Upload-Secret': env.MUSIC_UPLOAD_SECRET,
        },
        body: JSON.stringify({
          uploaderId: userId,
          title,
          artist: session.user.user_metadata?.display_name || session.user.email?.split('@')[0] || 'Người dùng SpotiSix',
          objectPath: objectKey,
          mimeType: file.type,
          sizeBytes: file.size,
          durationSeconds: Number(formData.get('durationSeconds')) || 0,
          moods,
          mood: moods[0] || null,
          activity: formData.get('activity'),
        }),
      });
      const payload = await metadataResponse.json().catch(() => ({}));
      if (!metadataResponse.ok) {
        await env.R2_BUCKET.delete(objectKey);
        storedObject = false;
        return json({ error: payload.error || 'Không thể lưu thông tin bài hát.' }, metadataResponse.status, corsHeaders);
      }

      return json({ ok: true, track: payload.track }, 201, corsHeaders);
    } catch (error) {
      if (storedObject) {
        try {
          await env.R2_BUCKET.delete(objectKey);
        } catch (cleanupError) {
          console.error('Could not clean up an incomplete upload:', cleanupError?.name || 'UnknownError');
        }
      }
      console.error('Music upload failed:', error?.name || 'UnknownError');
      return json({ error: 'Không thể tải nhạc lên. Vui lòng thử lại.' }, 502, corsHeaders);
    }
  },
};

function bearerToken(request) {
  const authorization = request.headers.get('Authorization') || '';
  return authorization.startsWith('Bearer ') ? authorization.slice(7).trim() : '';
}

function getCorsHeaders(request, env) {
  const origin = request.headers.get('Origin') || '';
  const allowedOrigins = (env.ALLOWED_ORIGINS || env.ALLOWED_ORIGIN || '')
    .split(',')
    .map(value => value.trim())
    .filter(Boolean);
  if (origin && allowedOrigins.length && !allowedOrigins.includes(origin)) return null;

  return {
    'Access-Control-Allow-Origin': origin || '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS, GET',
    'Access-Control-Allow-Headers': 'Authorization, Content-Type',
    'Access-Control-Max-Age': '86400',
    'Content-Type': 'application/json; charset=utf-8',
    Vary: 'Origin',
  };
}

function json(payload, status = 200, headers = {}) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { ...headers, 'Content-Type': 'application/json; charset=utf-8' },
  });
}
