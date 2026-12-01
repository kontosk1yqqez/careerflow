// CareerFlow API — Express + PostgreSQL, registration with email verification code
const crypto = require('crypto');
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { pool, init } = require('./db');
const { sendVerificationCode, PROVIDER } = require('./mailer');

const PORT = process.env.PORT || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';
const JWT_SECRET = process.env.JWT_SECRET || (IS_PROD ? null : 'dev-only-secret');
if (!JWT_SECRET) throw new Error('JWT_SECRET is not set');

// ALLOWED_ORIGIN: your Netlify URL, e.g. https://careerflow.netlify.app (comma-separated list, or * for any)
const ORIGINS = (process.env.ALLOWED_ORIGIN || '*').split(',').map((s) => s.trim().replace(/\/$/, '')).filter(Boolean);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PASSWORD_RE = /^(?=.*[A-ZА-ЯІЇЄҐ])(?=.*\d).{8,}$/;
const DATA_KEYS = ['saved', 'viewed', 'apps', 'resume', 'courses', 'steps'];
const CODE_TTL_MS = 15 * 60 * 1000;   // code lives 15 minutes
const RESEND_COOLDOWN_MS = 60 * 1000; // one email per minute
const MAX_ATTEMPTS = 5;
// In local development with EMAIL_PROVIDER=console the code is also returned in the response.
const EXPOSE_DEV_CODE = !IS_PROD && PROVIDER === 'console';

const app = express();
app.set('trust proxy', 1);
app.use(cors({
  origin(origin, cb) {
    if (!origin || ORIGINS.includes('*') || ORIGINS.includes(origin)) return cb(null, true);
    return cb(null, false);
  }
}));
app.use(express.json({ limit: '200kb' }));

/* ---------- simple in-memory rate limit for auth routes ---------- */
const hits = new Map();
function rateLimit(max, windowMs) {
  return (req, res, next) => {
    const key = `${req.path}:${req.ip}`;
    const now = Date.now();
    const entry = hits.get(key);
    if (!entry || now > entry.reset) { hits.set(key, { count: 1, reset: now + windowMs }); return next(); }
    if (++entry.count > max) {
      res.set('Retry-After', Math.ceil((entry.reset - now) / 1000));
      return res.status(429).json({ error: 'Забагато запитів. Спробуйте за кілька хвилин.' });
    }
    return next();
  };
}
setInterval(() => { const now = Date.now(); for (const [k, v] of hits) if (now > v.reset) hits.delete(k); }, 60000).unref();

/* ---------- helpers ---------- */
const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
const publicUser = (row) => ({ email: row.email, first: row.first_name, last: row.last_name, demo: row.is_demo });
const signToken = (row, remember) => jwt.sign({ sub: String(row.id) }, JWT_SECRET, { expiresIn: remember ? '30d' : '1d' });
const parseData = (d) => (typeof d === 'string' ? JSON.parse(d || '{}') : d || {});
const hashCode = (userId, code) => crypto.createHmac('sha256', JWT_SECRET).update(`${userId}:${code}`).digest('hex');
const normEmail = (v) => String(v || '').trim().toLowerCase();

function auth(req, res, next) {
  const header = req.get('authorization') || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return res.status(401).json({ error: 'Потрібна авторизація.' });
  try {
    req.userId = Number(jwt.verify(token, JWT_SECRET).sub);
    return next();
  } catch (e) {
    return res.status(401).json({ error: 'Сесія завершилась. Увійдіть знову.' });
  }
}

async function findByEmail(email) {
  const { rows } = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
  return rows[0] || null;
}

function cooldownLeft(row) {
  if (!row.code_sent_at) return 0;
  const left = new Date(row.code_sent_at).getTime() + RESEND_COOLDOWN_MS - Date.now();
  return Math.max(0, Math.ceil(left / 1000));
}

// Generates a new 6-digit code, stores its hash and emails it.
async function issueCode(row) {
  const code = String(crypto.randomInt(100000, 1000000));
  const now = new Date();
  await pool.query(
    'UPDATE users SET code_hash = $1, code_expires_at = $2, code_attempts = 0, code_sent_at = $3, updated_at = $3 WHERE id = $4',
    [hashCode(row.id, code), new Date(now.getTime() + CODE_TTL_MS), now, row.id]
  );
  await sendVerificationCode({ to: row.email, name: row.first_name, code });
  return code;
}

async function sendCodeResponse(res, status, row, extra) {
  let code;
  try {
    code = await issueCode(row);
  } catch (err) {
    console.error('[mail] failed:', err.message);
    return res.status(502).json({ error: 'Не вдалося надіслати лист із кодом. Спробуйте ще раз трохи пізніше.', needsVerification: true, email: row.email });
  }
  return res.status(status).json({
    needsVerification: true, email: row.email, resendIn: RESEND_COOLDOWN_MS / 1000,
    ...(EXPOSE_DEV_CODE ? { devCode: code } : {}), ...extra
  });
}

/* ---------- routes ---------- */
app.get('/', (req, res) => res.json({ name: 'CareerFlow API', status: 'ok' }));

app.get('/api/health', wrap(async (req, res) => {
  await pool.query('SELECT 1');
  res.json({ status: 'ok', db: 'ok', email: PROVIDER, time: new Date().toISOString() });
}));

// 1) Registration: creates an unverified account and emails a code
app.post('/api/auth/register', rateLimit(20, 15 * 60 * 1000), wrap(async (req, res) => {
  const first = String(req.body.first || '').trim();
  const last = String(req.body.last || '').trim();
  const email = normEmail(req.body.email);
  const password = String(req.body.password || '');
  if (!first || !last) return res.status(400).json({ error: "Вкажіть ім'я та прізвище." });
  if (first.length > 60 || last.length > 60) return res.status(400).json({ error: "Ім'я або прізвище задовге." });
  if (!EMAIL_RE.test(email) || email.length > 120) return res.status(400).json({ error: 'Введіть коректну електронну пошту.' });
  if (!PASSWORD_RE.test(password) || password.length > 72) return res.status(400).json({ error: 'Пароль: щонайменше 8 символів, велика літера та цифра.' });

  const hash = await bcrypt.hash(password, 10);
  let row = await findByEmail(email);
  if (row && row.email_verified) {
    return res.status(409).json({ error: 'Акаунт з такою поштою вже існує. Увійдіть або вкажіть іншу пошту.' });
  }
  if (row) {
    // Unfinished registration: update details and send a fresh code
    const { rows } = await pool.query(
      'UPDATE users SET first_name = $1, last_name = $2, password_hash = $3, updated_at = NOW() WHERE id = $4 RETURNING *',
      [first, last, hash, row.id]
    );
    row = rows[0];
    const wait = cooldownLeft(row);
    if (wait) return res.status(200).json({ needsVerification: true, email, resendIn: wait });
  } else {
    const { rows } = await pool.query(
      'INSERT INTO users (email, first_name, last_name, password_hash) VALUES ($1, $2, $3, $4) RETURNING *',
      [email, first, last, hash]
    );
    row = rows[0];
  }
  return sendCodeResponse(res, 201, row);
}));

// 2) Confirm the code -> account becomes active, user gets a token
app.post('/api/auth/verify', rateLimit(30, 15 * 60 * 1000), wrap(async (req, res) => {
  const email = normEmail(req.body.email);
  const code = String(req.body.code || '').replace(/\D/g, '');
  const row = email ? await findByEmail(email) : null;
  if (!row) return res.status(400).json({ error: 'Невірний код.' });
  if (row.email_verified) return res.status(400).json({ error: 'Пошту вже підтверджено. Увійдіть до акаунта.' });
  if (!row.code_hash || !row.code_expires_at || new Date(row.code_expires_at).getTime() < Date.now()) {
    return res.status(400).json({ error: 'Код прострочено. Надішліть новий код.', expired: true });
  }
  if (row.code_attempts >= MAX_ATTEMPTS) {
    return res.status(429).json({ error: 'Забагато невдалих спроб. Надішліть новий код.', expired: true });
  }
  const ok = code.length === 6 && crypto.timingSafeEqual(Buffer.from(hashCode(row.id, code)), Buffer.from(row.code_hash));
  if (!ok) {
    await pool.query('UPDATE users SET code_attempts = code_attempts + 1 WHERE id = $1', [row.id]);
    const left = MAX_ATTEMPTS - row.code_attempts - 1;
    return res.status(400).json({ error: left > 0 ? `Невірний код. Залишилось спроб: ${left}.` : 'Невірний код. Надішліть новий код.', expired: left <= 0 });
  }
  const { rows } = await pool.query(
    'UPDATE users SET email_verified = TRUE, code_hash = NULL, code_expires_at = NULL, code_attempts = 0, updated_at = NOW() WHERE id = $1 RETURNING *',
    [row.id]
  );
  res.json({ token: signToken(rows[0], true), user: publicUser(rows[0]), data: parseData(rows[0].data) });
}));

// 3) Send the code again (not more often than once a minute)
app.post('/api/auth/resend', rateLimit(10, 15 * 60 * 1000), wrap(async (req, res) => {
  const email = normEmail(req.body.email);
  const row = email ? await findByEmail(email) : null;
  if (!row) return res.status(400).json({ error: 'Спочатку зареєструйтеся.' });
  if (row.email_verified) return res.status(400).json({ error: 'Пошту вже підтверджено. Увійдіть до акаунта.' });
  const wait = cooldownLeft(row);
  if (wait) return res.status(429).json({ error: `Новий код можна надіслати через ${wait} с.`, resendIn: wait });
  return sendCodeResponse(res, 200, row);
}));

app.post('/api/auth/login', rateLimit(30, 15 * 60 * 1000), wrap(async (req, res) => {
  const email = normEmail(req.body.email);
  const password = String(req.body.password || '');
  const row = email ? await findByEmail(email) : null;
  const ok = row ? await bcrypt.compare(password, row.password_hash) : false;
  if (!ok) return res.status(401).json({ error: 'Невірна електронна пошта або пароль.' });
  if (!row.email_verified) {
    const body = { error: 'Підтвердьте електронну пошту — ми надіслали вам код.', needsVerification: true, email: row.email };
    const wait = cooldownLeft(row);
    if (wait) return res.status(403).json({ ...body, resendIn: wait });
    return sendCodeResponse(res, 403, row, { error: body.error });
  }
  res.json({ token: signToken(row, !!req.body.remember), user: publicUser(row), data: parseData(row.data) });
}));

app.get('/api/me', auth, wrap(async (req, res) => {
  const { rows } = await pool.query('SELECT * FROM users WHERE id = $1 AND email_verified = TRUE', [req.userId]);
  if (!rows[0]) return res.status(401).json({ error: 'Акаунт не знайдено. Увійдіть знову.' });
  res.json({ user: publicUser(rows[0]), data: parseData(rows[0].data) });
}));

app.put('/api/me/data', auth, wrap(async (req, res) => {
  const body = req.body;
  if (!body || typeof body !== 'object' || Array.isArray(body)) return res.status(400).json({ error: 'Некоректні дані.' });
  const data = {};
  for (const key of DATA_KEYS) if (key in body) data[key] = body[key];
  const { rowCount } = await pool.query(
    'UPDATE users SET data = $1::jsonb, updated_at = NOW() WHERE id = $2 AND email_verified = TRUE',
    [JSON.stringify(data), req.userId]
  );
  if (!rowCount) return res.status(401).json({ error: 'Акаунт не знайдено. Увійдіть знову.' });
  res.json({ ok: true });
}));

app.use((req, res) => res.status(404).json({ error: 'Не знайдено.' }));

// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Некоректний JSON.' });
  if (err.type === 'entity.too.large') return res.status(413).json({ error: 'Забагато даних.' });
  console.error(err);
  res.status(500).json({ error: 'Помилка сервера. Спробуйте пізніше.' });
});

/* ---------- start ---------- */
// Optional demo account (already verified): set DEMO_EMAIL and DEMO_PASSWORD env vars
async function seedDemo() {
  const email = normEmail(process.env.DEMO_EMAIL);
  const password = process.env.DEMO_PASSWORD;
  if (!email || !password || await findByEmail(email)) return;
  await pool.query(
    'INSERT INTO users (email, first_name, last_name, password_hash, is_demo, email_verified) VALUES ($1, $2, $3, $4, TRUE, TRUE)',
    [email, 'Олена', 'Коваль', await bcrypt.hash(password, 10)]
  );
  console.log(`[seed] demo user created: ${email}`);
}

init()
  .then(seedDemo)
  .then(() => app.listen(PORT, () => console.log(`CareerFlow API on port ${PORT} (email: ${PROVIDER})`)))
  .catch((err) => {
    console.error('Failed to start:', err);
    process.exit(1);
  });
