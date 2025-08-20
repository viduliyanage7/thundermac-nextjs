// lib/db.ts
import mysql from 'mysql2/promise';

declare global {
  // Avoid "Cannot redeclare block-scoped variable" in dev
  // eslint-disable-next-line no-var
  var _pool: mysql.Pool | undefined;
}

// Use const (not reassigning)
const pool: mysql.Pool = global._pool ?? mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Assign to global to reuse
if (!global._pool) {
  global._pool = pool;
}

export default pool;
