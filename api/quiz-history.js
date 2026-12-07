const { createHash, randomBytes } = require('node:crypto');
const { Pool } = require('pg');
const { drizzle } = require('drizzle-orm/node-postgres');
const { pgTable, uuid, text, integer, timestamp } = require('drizzle-orm/pg-core');
const { eq, desc } = require('drizzle-orm');

const attempts = pgTable('quiz_attempts', {
  id: uuid('id').primaryKey(),
  ownerHash: text('owner_hash').notNull(),
  subject: integer('subject').notNull(),
  score: integer('score').notNull(),
  correct: integer('correct').notNull(),
  total: integer('total').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull(),
});
let db;
function database() {
  if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is not configured');
  if (!db) db = drizzle(new Pool({ connectionString: process.env.DATABASE_URL }));
  return db;
}
function cookieToken(req) {
  const cookie = (req.headers.cookie || '').split(';').map(part => part.trim()).find(part => part.startsWith('eduverse_quiz='));
  const token = cookie?.slice('eduverse_quiz='.length);
  return /^[a-f0-9]{64}$/.test(token || '') ? token : null;
}
function sameOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) return req.headers['sec-fetch-site'] !== 'cross-site';
  try { return new URL(origin).host === req.headers.host; } catch { return false; }
}
module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (!['GET', 'POST'].includes(req.method)) return res.status(405).json({ error: 'Metode tidak didukung.' });
  if (!sameOrigin(req)) return res.status(403).json({ error: 'Permintaan ditolak.' });
  let token = cookieToken(req);
  const sessionReady = !!token;
  if (req.method === 'POST' && !sessionReady) return res.status(409).json({ error: 'Cookie diperlukan untuk menyimpan riwayat.' });
  if (!token) {
    token = randomBytes(32).toString('hex');
    const secure = req.headers['x-forwarded-proto'] === 'https' || process.env.VERCEL === '1';
    res.setHeader('Set-Cookie', `eduverse_quiz=${token}; Path=/; HttpOnly; Max-Age=31536000; ${secure ? 'SameSite=None; Secure' : 'SameSite=Lax'}`);
  }
  const ownerHash = createHash('sha256').update(token).digest('hex');
  try {
    if (req.method === 'GET') {
      const history = await database().select({ id: attempts.id, subject: attempts.subject, score: attempts.score, correct: attempts.correct, total: attempts.total, createdAt: attempts.createdAt }).from(attempts).where(eq(attempts.ownerHash, ownerHash)).orderBy(desc(attempts.createdAt)).limit(50);
      return res.status(200).json({ history, sessionReady });
    }
    const { id, subject, correct, total } = req.body || {};
    if (typeof id !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id) || !Number.isInteger(subject) || subject < -1 || subject > 9 || !Number.isInteger(correct) || !Number.isInteger(total) || total < 1 || total > 100 || correct < 0 || correct > total) return res.status(400).json({ error: 'Data hasil kuis tidak valid.' });
    const score = Math.round(correct / total * 100);
    await database().insert(attempts).values({ id, ownerHash, subject, score, correct, total, createdAt: new Date() }).onConflictDoNothing();
    return res.status(201).json({ saved: true });
  } catch (error) {
    console.error('Quiz history database error:', error.message);
    return res.status(503).json({ error: 'Riwayat kuis belum tersedia. Coba lagi.' });
  }
};
