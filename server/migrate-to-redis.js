// One-time migrator: copies local server/data/db.json into live Upstash Redis.
// Run with:  npm run migrate:redis
// Requires UPSTASH_REDIS_REST_URL (or KV_REST_API_URL) and TOKEN in .env or env vars.
import './env.js';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = process.env.DATA_DIR ? path.resolve(process.env.DATA_DIR) : path.join(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');
const DB_KEY = process.env.DB_KEY || 'visualvibe:db';
const REDIS_URL = (process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || '').replace(/\/$/, '');
const REDIS_TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || '';

if (!REDIS_URL || !REDIS_TOKEN) {
  console.error('Missing Upstash Redis credentials! Set KV_REST_API_URL and KV_REST_API_TOKEN in .env first.');
  process.exit(1);
}

if (!fs.existsSync(DB_FILE)) {
  console.error('No local db.json found at:', DB_FILE);
  process.exit(1);
}

const raw = fs.readFileSync(DB_FILE, 'utf8');
const parsed = JSON.parse(raw);

const redis = async (cmd) => {
  const r = await fetch(REDIS_URL, {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + REDIS_TOKEN, 'Content-Type': 'application/json' },
    body: JSON.stringify(cmd)
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.error) throw new Error('Redis error: ' + (j.error || r.status));
  return j.result;
};

await redis(['SET', DB_KEY, JSON.stringify(parsed)]);
console.log('Migrated local db.json -> Upstash Redis key:', DB_KEY);
console.log({
  enquiries: (parsed.enquiries || []).length,
  feedback: (parsed.feedback || []).length,
  gallery: (parsed.gallery || []).length,
  team: (parsed.team || []).length,
  clients: (parsed.clients || []).length,
  work: (parsed.work || []).length
});
console.log('Note: Local image files inside server/data/uploads/ should be re-uploaded in /admin so they store in Vercel Blob.');
