import { createServer } from 'node:http';
import { createHash, randomBytes, randomUUID } from 'node:crypto';
import { MongoClient } from 'mongodb';
import { hashPassword, verifyPassword } from './passwords.mjs';
const port = Number(process.env.PORT) || 3000;
const databaseName = process.env.MONGODB_DATABASE || 'spotisix';
const allowedOrigins = new Set(
  (process.env.CORS_ORIGINS || 'https://rinn15.github.io')
    .split(',')
    .map(origin => origin.trim())
    .filter(Boolean),
);
const sessionLifetimeMs = 30 * 24 * 60 * 60 * 1000;
const maxBodyBytes = 16 * 1024;
const mongoUri = process.env.MONGODB_URI;

if (!mongoUri) {
  throw new Error('MONGODB_URI environment variable is required.');
}

const client = new MongoClient(mongoUri);
const database = client.db(databaseName);
const users = database.collection('users');
const sessions = database.collection('sessions');

await client.connect();
await Promise.all([
  users.createIndex({ email: 1 }, { unique: true }),
  sessions.createIndex({ tokenHash: 1 }, { unique: true }),
  sessions.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
]);
await ensureAdmin();

const server = createServer(async (request, response) => {
  const origin = request.headers.origin || '';
  if (origin && !allowedOrigins.has(origin)) {
    sendJson(response, 403, { error: 'Origin not allowed.' });
    return;
  }
  if (origin) {
    response.setHeader('Access-Control-Allow-Origin', origin);
    response.setHeader('Vary', 'Origin');
  }
  response.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  response.setHeader('Access-Control-Allow-Headers', 'Authorization, Content-Type');
  response.setHeader('Cache-Control', 'no-store');
  response.setHeader('X-Content-Type-Options', 'nosniff');

  if (request.method === 'OPTIONS') {
    response.writeHead(204).end();
    return;
  }

  const { pathname } = new URL(request.url || '/', 'http://localhost');
  try {
    if (pathname === '/health' && request.method === 'GET') {
      sendJson(response, 200, { ok: true });
      return;
    }

    if (pathname === '/auth/register' && request.method === 'POST') {
      const body = await readJson(request);
      const email = normalizeEmail(body.email);
      const password = String(body.password || '');
      const displayName = String(body.displayName || '').trim();
      if (!isValidEmail(email)) {
        sendJson(response, 400, { error: 'Email không hợp lệ.' });
        return;
      }
      if (displayName.length < 2 || displayName.length > 60) {
        sendJson(response, 400, { error: 'Tên hiển thị phải có từ 2 đến 60 ký tự.' });
        return;
      }
      if (password.length < 8) {
        sendJson(response, 400, { error: 'Mật khẩu phải có ít nhất 8 ký tự.' });
        return;
      }

      const passwordRecord = await hashPassword(password);
      const user = {
        _id: randomUUID(),
        email,
        displayName,
        role: 'user',
        ...passwordRecord,
        createdAt: new Date(),
      };
      try {
        await users.insertOne(user);
      } catch (error) {
        if (error?.code === 11000) {
          sendJson(response, 409, { error: 'Email này đã được đăng ký.' });
          return;
        }
        throw error;
      }
      sendJson(response, 201, { session: await createSession(user) });
      return;
    }

    if (pathname === '/auth/login' && request.method === 'POST') {
      const body = await readJson(request);
      const email = normalizeEmail(body.email);
      const password = String(body.password || '');
      if (!email || !password) {
        sendJson(response, 400, { error: 'Nhập email và mật khẩu.' });
        return;
      }
      const user = await users.findOne({ email });
      if (!user || !(await verifyPassword(password, user))) {
        sendJson(response, 401, { error: 'Email hoặc mật khẩu không đúng.' });
        return;
      }
      if (user.passwordAlgorithm !== 'bcrypt') {
        const passwordRecord = await hashPassword(password);
        await users.updateOne(
          { _id: user._id },
          {
            $set: passwordRecord,
            $unset: { passwordSalt: '', passwordIterations: '' },
          },
        );
        Object.assign(user, passwordRecord);
      }
      sendJson(response, 200, { session: await createSession(user) });
      return;
    }

    if (pathname === '/auth/session' && request.method === 'GET') {
      const session = await getSession(request);
      sendJson(response, 200, { session });
      return;
    }

    if (pathname === '/auth/logout' && request.method === 'POST') {
      const token = bearerToken(request);
      if (token) await sessions.deleteOne({ tokenHash: hashToken(token) });
      sendJson(response, 200, { ok: true });
      return;
    }

    sendJson(response, 404, { error: 'Not found.' });
  } catch (error) {
    if (error instanceof SyntaxError || error?.code === 'BODY_TOO_LARGE') {
      sendJson(response, error?.code === 'BODY_TOO_LARGE' ? 413 : 400, {
        error: error?.code === 'BODY_TOO_LARGE' ? 'Request body is too large.' : 'Invalid JSON body.',
      });
      return;
    }
    console.error('Auth API request failed:', error?.name || 'UnknownError');
    sendJson(response, 500, { error: 'Không thể xử lý yêu cầu. Vui lòng thử lại.' });
  }
});

server.listen(port, '0.0.0.0', () => {
  console.log(`SpotiSix auth API listening on port ${port}.`);
});

async function ensureAdmin() {
  const email = normalizeEmail(process.env.ADMIN_EMAIL || 'admin@spotisix.app');
  const password = process.env.ADMIN_PASSWORD || '';
  if (!isValidEmail(email) || password.length < 12) {
    throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD (at least 12 characters) in the host environment.');
  }

  const existing = await users.findOne({ email });
  if (existing) {
    if (existing.role !== 'admin') {
      await users.updateOne({ _id: existing._id }, { $set: { role: 'admin' } });
    }
    return;
  }

  const passwordRecord = await hashPassword(password);
  try {
    await users.insertOne({
      _id: randomUUID(),
      email,
      displayName: 'Administrator',
      role: 'admin',
      ...passwordRecord,
      createdAt: new Date(),
    });
  } catch (error) {
    if (error?.code !== 11000) throw error;
  }
}

async function createSession(user) {
  const token = randomBytes(32).toString('base64url');
  const expiresAt = new Date(Date.now() + sessionLifetimeMs);
  await sessions.insertOne({
    tokenHash: hashToken(token),
    userId: String(user._id),
    email: user.email,
    displayName: user.displayName,
    role: user.role || 'user',
    createdAt: new Date(),
    expiresAt,
  });
  return {
    access_token: token,
    token_type: 'bearer',
    expires_at: Math.floor(expiresAt.getTime() / 1000),
    user: {
      id: String(user._id),
      email: user.email,
      email_confirmed_at: user.createdAt?.toISOString?.() || new Date().toISOString(),
      user_metadata: {
        display_name: user.displayName,
        role: user.role || 'user',
      },
    },
  };
}

async function getSession(request) {
  const token = bearerToken(request);
  if (!token) return null;
  const record = await sessions.findOne({
    tokenHash: hashToken(token),
    expiresAt: { $gt: new Date() },
  });
  if (!record) return null;
  return {
    access_token: token,
    token_type: 'bearer',
    expires_at: Math.floor(record.expiresAt.getTime() / 1000),
    user: {
      id: record.userId,
      email: record.email,
      email_confirmed_at: record.createdAt.toISOString(),
      user_metadata: {
        display_name: record.displayName,
        role: record.role,
      },
    },
  };
}

async function readJson(request) {
  const chunks = [];
  let bytes = 0;
  for await (const chunk of request) {
    bytes += chunk.length;
    if (bytes > maxBodyBytes) {
      const error = new Error('Request body is too large.');
      error.code = 'BODY_TOO_LARGE';
      throw error;
    }
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

function bearerToken(request) {
  const authorization = request.headers.authorization || '';
  return authorization.startsWith('Bearer ') ? authorization.slice(7).trim() : '';
}

function hashToken(token) {
  return createHash('sha256').update(token).digest('hex');
}

function normalizeEmail(value) {
  return String(value || '').trim().toLowerCase();
}

function isValidEmail(email) {
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function sendJson(response, status, payload) {
  response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  response.end(JSON.stringify(payload));
}
