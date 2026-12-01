// Database connection.
// On Render: DATABASE_URL comes from the Render PostgreSQL instance.
// Locally without DATABASE_URL: an in-memory Postgres (pg-mem) is used, data resets on restart.
const { Pool } = require('pg');

function createPool() {
  const url = process.env.DATABASE_URL;
  if (url) {
    // External Render URLs (*.render.com) require SSL; the internal URL does not.
    const needSsl = process.env.DATABASE_SSL === 'true' || /\.render\.com/.test(url);
    return new Pool({ connectionString: url, ssl: needSsl ? { rejectUnauthorized: false } : false, max: 5 });
  }
  if (process.env.NODE_ENV === 'production') {
    throw new Error('DATABASE_URL is not set');
  }
  const { newDb } = require('pg-mem');
  const mem = newDb();
  const { Pool: MemPool } = mem.adapters.createPg();
  console.warn('[db] DATABASE_URL not set — using in-memory database (data is lost on restart)');
  return new MemPool();
}

const pool = createPool();

const SCHEMA = `
  CREATE TABLE IF NOT EXISTS users (
    id              SERIAL PRIMARY KEY,
    email           TEXT NOT NULL UNIQUE,
    first_name      TEXT NOT NULL,
    last_name       TEXT NOT NULL,
    password_hash   TEXT NOT NULL,
    is_demo         BOOLEAN NOT NULL DEFAULT FALSE,
    email_verified  BOOLEAN NOT NULL DEFAULT FALSE,
    code_hash       TEXT,
    code_expires_at TIMESTAMPTZ,
    code_attempts   INTEGER NOT NULL DEFAULT 0,
    code_sent_at    TIMESTAMPTZ,
    data            JSONB NOT NULL DEFAULT '{}'::jsonb,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
  );
`;

async function init() {
  await pool.query(SCHEMA);
}

module.exports = { pool, init };
