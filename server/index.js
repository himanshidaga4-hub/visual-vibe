// Visual Vibe backend: serves the built site, receives enquiries and feedback,
// and powers the admin panel at /admin.
// Storage: local JSON file + uploads folder by default; on Vercel (or whenever the
// environment variables below are set) it uses Upstash Redis for data and Vercel Blob for images.
import './env.js';
import express from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SERVICES } from '../src/data.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const ADMIN_DIR = path.join(__dirname, 'admin');
const DATA_DIR = process.env.DATA_DIR ? path.resolve(process.env.DATA_DIR) : path.join(__dirname, 'data');
const UPLOAD_DIR = path.join(DATA_DIR, 'uploads');
const DB_FILE = path.join(DATA_DIR, 'db.json');
const ON_VERCEL = !!process.env.VERCEL;
const REDIS_URL = (process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || '').replace(/\/$/, '');
const REDIS_TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || '';
const CLOUD_DB = !!(REDIS_URL && REDIS_TOKEN);
const CLOUD_FILES = !!process.env.BLOB_READ_WRITE_TOKEN;
if (!CLOUD_DB) { try { fs.mkdirSync(DATA_DIR, { recursive: true }); } catch (e) { /* read-only disk */ } }
if (!CLOUD_FILES) { try { fs.mkdirSync(UPLOAD_DIR, { recursive: true }); } catch (e) { /* read-only disk */ } }

const ADMIN_USER = process.env.ADMIN_USER || 'admin';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || '';
const PASSWORD_OK = ADMIN_PASSWORD.length >= 8;
if (!PASSWORD_OK) {
  console.error('\nADMIN_PASSWORD is missing or shorter than 8 characters.\nCopy .env.example to .env and set ADMIN_PASSWORD (or add it in Vercel > Settings > Environment Variables).\n');
  if (!ON_VERCEL) process.exit(1);
}
if (ON_VERCEL && !CLOUD_DB) console.error('\nNo database connected: add Upstash Redis in Vercel > Storage, or data will not be saved.\n');
let SECRET = process.env.SESSION_SECRET || '';
if (SECRET.length < 16 && ADMIN_PASSWORD) SECRET = crypto.createHash('sha256').update('vv-session:' + ADMIN_PASSWORD).digest('hex'); // stable across serverless instances
else if (SECRET.length < 16) {
  SECRET = crypto.randomBytes(32).toString('hex');
  console.warn('SESSION_SECRET not set: using a random one (admin will be logged out on every restart).');
}

/* ---------- storage ---------- */
const EMPTY = () => ({ enquiries: [], feedback: [], gallery: [], team: [], clients: [], work: [], certificates: [] });
let db = EMPTY();
const AUTO_PUBLISH = process.env.AUTO_PUBLISH_FEEDBACK === '1';
const DB_KEY = process.env.DB_KEY || 'visualvibe:db';
const redis = async cmd => {
  const r = await fetch(REDIS_URL, { method: 'POST', headers: { Authorization: 'Bearer ' + REDIS_TOKEN, 'Content-Type': 'application/json' }, body: JSON.stringify(cmd) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.error) throw new Error('Redis: ' + (j.error || r.status));
  return j.result;
};
// File mode loads once at start; cloud mode reloads before every request (serverless instances share nothing).
const load = async () => {
  if (CLOUD_DB) {
    const raw = await redis(['GET', DB_KEY]);
    db = { ...EMPTY(), ...(raw ? JSON.parse(raw) : {}) };
  }
};
if (!CLOUD_DB) { try { db = { ...EMPTY(), ...JSON.parse(fs.readFileSync(DB_FILE, 'utf8')) }; } catch (e) { /* first run */ } }
let writing = Promise.resolve();
const save = () => {
  if (CLOUD_DB) return redis(['SET', DB_KEY, JSON.stringify(db)]);
  writing = writing.then(async () => {
    const tmp = DB_FILE + '.tmp';
    await fsp.writeFile(tmp, JSON.stringify(db, null, 2));
    await fsp.rename(tmp, DB_FILE);
  }).catch(e => console.error('save failed', e));
  return writing;
};
// Images: Vercel Blob (full https URL kept in `file`) or the local uploads folder (bare file name).
const fileUrl = f => !f ? '' : /^https?:\/\//.test(f) ? f : '/uploads/' + f;
const putFile = async (name, buf, ext) => {
  if (!CLOUD_FILES) { await fsp.writeFile(path.join(UPLOAD_DIR, name), buf); return name; }
  const { put } = await import('@vercel/blob');
  const mime = ext === 'png' ? 'image/png' : ext === 'webp' ? 'image/webp' : ext === 'mp4' ? 'video/mp4' : ext === 'webm' ? 'video/webm' : 'image/jpeg';
  const r = await put('visualvibe/' + name, buf, { access: 'public', addRandomSuffix: false, contentType: mime });
  return r.url;
};
const dropFile = async f => {
  if (!f) return;
  try {
    if (/^https?:\/\//.test(f)) { if (CLOUD_FILES) { const { del } = await import('@vercel/blob'); await del(f); } }
    else await fsp.unlink(path.join(UPLOAD_DIR, path.basename(f)));
  } catch (e) { /* already gone */ }
};

/* ---------- helpers ---------- */
const clean = (v, max, multiline = false) => {
  if (typeof v !== 'string') return '';
  const re = multiline ? /[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g : /[\u0000-\u001F]/g;
  return v.replace(re, '').trim().slice(0, max);
};
const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/;
const SERVICE_LIST = [...SERVICES.map(s => s.title), 'Not sure yet'];
const eq = (a, b) => {
  const x = crypto.createHash('sha256').update(String(a)).digest();
  const y = crypto.createHash('sha256').update(String(b)).digest();
  return crypto.timingSafeEqual(x, y);
};
const sign = v => crypto.createHmac('sha256', SECRET).update(v).digest('base64url');
const makeToken = () => {
  const p = Buffer.from(JSON.stringify({ u: ADMIN_USER, exp: Date.now() + 8 * 3600e3 })).toString('base64url');
  return p + '.' + sign(p);
};
const revoked = new Set();
const verifyToken = tok => {
  if (!tok || revoked.has(tok)) return false;
  const [p, sig] = tok.split('.');
  if (!p || !sig) return false;
  const a = Buffer.from(sig), b = Buffer.from(sign(p));
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;
  try { const o = JSON.parse(Buffer.from(p, 'base64url').toString()); return o.u === ADMIN_USER && o.exp > Date.now(); } catch (e) { return false; }
};
const getCookie = (req, name) => {
  for (const part of (req.headers.cookie || '').split(';')) {
    const i = part.indexOf('=');
    if (i > 0 && part.slice(0, i).trim() === name) return part.slice(i + 1).trim();
  }
  return '';
};

/* ---------- rate limits (in memory) ---------- */
const hits = new Map();
const recent = (k, windowMs) => { const now = Date.now(); const a = (hits.get(k) || []).filter(t => now - t < windowMs); hits.set(k, a); return a; };
const limit = (name, max, windowMs) => (req, res, next) => {
  const a = recent(name + ':' + req.ip, windowMs);
  if (a.length >= max) return res.status(429).json({ ok: false, error: 'Too many attempts. Please try again later.' });
  a.push(Date.now()); next();
};
setInterval(() => { for (const k of hits.keys()) if (!recent(k, 3600e3).length) hits.delete(k); }, 600e3).unref();

/* ---------- app ---------- */
const app = express();
app.disable('x-powered-by');
if (ON_VERCEL || process.env.TRUST_PROXY === '1' || process.env.NODE_ENV === 'production') app.set('trust proxy', 1);
app.use((req, res, next) => {
  res.set({ 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'strict-origin-when-cross-origin', 'X-Frame-Options': 'SAMEORIGIN' });
  next();
});
if (CLOUD_DB) app.use('/api', async (req, res, next) => {
  try { await load(); next(); } catch (e) { console.error(e); res.status(503).json({ ok: false, error: 'Database is not reachable right now.' }); }
});
const small = express.json({ limit: '20kb' });

/* health check (no secrets exposed — verify live DB, blob & admin env setup) */
app.get('/api/health', (req, res) => {
  res.set('Cache-Control', 'no-store');
  res.json({
    ok: true,
    runtime: ON_VERCEL ? 'vercel-serverless' : 'node-server',
    storage: CLOUD_DB ? 'upstash-redis' : 'local-json',
    blobStorage: CLOUD_FILES ? 'vercel-blob' : 'local-uploads',
    adminPasswordConfigured: PASSWORD_OK,
    adminUser: ADMIN_USER,
    autoPublishFeedback: AUTO_PUBLISH
  });
});

/* public: forms */
app.post('/api/enquiries', limit('form', 10, 3600e3), small, async (req, res) => {
  const b = req.body || {};
  if (clean(b.website, 50)) return res.json({ ok: true }); // honeypot: pretend success
  const e = {
    id: crypto.randomUUID(), createdAt: new Date().toISOString(), status: 'new',
    name: clean(b.name, 100), email: clean(b.email, 150), phone: clean(b.phone, 30),
    service: clean(b.service, 80), message: clean(b.message, 2000, true)
  };
  if (!e.name) return res.status(400).json({ ok: false, error: 'Please enter your name.' });
  if (!EMAIL.test(e.email)) return res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
  if (!e.message) return res.status(400).json({ ok: false, error: 'Please write a short message.' });
  if (!SERVICE_LIST.includes(e.service)) e.service = 'Not sure yet';
  db.enquiries.push(e); await save();
  res.json({ ok: true });
});
app.post('/api/feedback', limit('form', 10, 3600e3), small, async (req, res) => {
  const b = req.body || {};
  if (clean(b.website, 50)) return res.json({ ok: true });
  const rating = parseInt(b.rating, 10);
  const f = { id: crypto.randomUUID(), createdAt: new Date().toISOString(), name: clean(b.name, 100), rating, message: clean(b.message, 2000, true), approved: AUTO_PUBLISH };
  if (!(rating >= 1 && rating <= 5)) return res.status(400).json({ ok: false, error: 'Please choose a rating from 1 to 5.' });
  if (!f.message) return res.status(400).json({ ok: false, error: 'Please write a few words of feedback.' });
  db.feedback.push(f); await save();
  res.json({ ok: true, published: f.approved });
});
/* public: approved feedback only (shown in "Our clients") */
app.get('/api/feedback', (req, res) => {
  res.set('Cache-Control', 'no-cache');
  res.json(db.feedback.filter(f => f.approved).slice(-12).reverse()
    .map(f => ({ id: f.id, name: f.name, rating: f.rating, message: f.message.slice(0, 400), createdAt: f.createdAt })));
});
/* public: client logos / names */
app.get('/api/clients', (req, res) => {
  res.set('Cache-Control', 'no-cache');
  res.json(db.clients.map(c => ({ id: c.id, name: c.name, logo: c.file ? fileUrl(c.file) : '' })));
});

/* public: gallery */
app.get('/api/gallery', (req, res) => {
  res.set('Cache-Control', 'no-cache');
  res.json(db.gallery.map(g => ({ id: g.id, url: fileUrl(g.file), title: g.title, caption: g.caption, createdAt: g.createdAt })));
});
if (!CLOUD_FILES) app.use('/uploads', express.static(UPLOAD_DIR, { index: false, dotfiles: 'deny', maxAge: '7d' }));

/* admin: auth */
const secureCookie = req => (req.secure || process.env.COOKIE_SECURE === '1' ? '; Secure' : '');
const failedLogins = (req) => recent('login:' + req.ip, 15 * 60e3);
app.post('/api/admin/login', small, (req, res) => {
  res.set('Cache-Control', 'no-store');
  if (failedLogins(req).length >= 5) return res.status(429).json({ ok: false, error: 'Too many failed attempts. Try again in 15 minutes.' });
  if (!PASSWORD_OK) return res.status(500).json({ ok: false, error: 'Admin password is not set on the server (ADMIN_PASSWORD).' });
  const b = req.body || {};
  const okU = eq(b.username || '', ADMIN_USER), okP = eq(b.password || '', ADMIN_PASSWORD);
  if (!(okU && okP)) { failedLogins(req).push(Date.now()); return res.status(401).json({ ok: false, error: 'Wrong username or password.' }); }
  res.set('Set-Cookie', `vv_admin=${makeToken()}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${8 * 3600}${secureCookie(req)}`);
  res.json({ ok: true });
});
const admin = (req, res, next) => {
  res.set('Cache-Control', 'no-store');
  if (!verifyToken(getCookie(req, 'vv_admin'))) return res.status(401).json({ ok: false, error: 'Please log in.' });
  if (req.method !== 'GET' && req.get('x-requested-with') !== 'vv-admin') return res.status(403).json({ ok: false, error: 'Blocked.' });
  next();
};
app.post('/api/admin/logout', admin, (req, res) => {
  revoked.add(getCookie(req, 'vv_admin'));
  res.set('Set-Cookie', `vv_admin=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0${secureCookie(req)}`);
  res.json({ ok: true });
});
app.get('/api/admin/me', admin, (req, res) => res.json({ ok: true, user: ADMIN_USER }));

/* admin: data */
app.get('/api/admin/data', admin, (req, res) => {
  const enquiries = [...db.enquiries].reverse(), feedback = [...db.feedback].reverse();
  const avg = feedback.length ? feedback.reduce((a, f) => a + f.rating, 0) / feedback.length : 0;
  res.json({
    ok: true, enquiries, feedback,
    gallery: db.gallery.map(g => ({ id: g.id, url: fileUrl(g.file), title: g.title, caption: g.caption, createdAt: g.createdAt })),
    clients: db.clients.map(c => ({ id: c.id, name: c.name, logo: c.file ? fileUrl(c.file) : '' })),
    team: db.team.map(publicTeam),
    work: db.work.map(publicWork),
    certificates: db.certificates.map(publicCertificate),
    stats: { enquiries: enquiries.length, newEnquiries: enquiries.filter(e => e.status === 'new').length, feedback: feedback.length, rating: Math.round(avg * 10) / 10, gallery: db.gallery.length, work: db.work.length, certificates: db.certificates.length }
  });
});
app.patch('/api/admin/enquiries/:id', admin, small, async (req, res) => {
  const e = db.enquiries.find(x => x.id === req.params.id);
  if (!e) return res.status(404).json({ ok: false, error: 'Not found.' });
  const b = req.body || {};
  if ('status' in b) {
    if (!['new', 'contacted', 'closed'].includes(b.status)) return res.status(400).json({ ok: false, error: 'Bad status.' });
    e.status = b.status;
  }
  if ('name' in b) {
    const name = clean(b.name, 100);
    if (!name) return res.status(400).json({ ok: false, error: 'Please enter a name.' });
    e.name = name;
  }
  if ('email' in b) {
    const email = clean(b.email, 150);
    if (!EMAIL.test(email)) return res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
    e.email = email;
  }
  if ('phone' in b) e.phone = clean(b.phone, 30);
  if ('service' in b) {
    const svc = clean(b.service, 80);
    e.service = SERVICE_LIST.includes(svc) ? svc : (svc || 'Not sure yet');
  }
  if ('message' in b) {
    const msg = clean(b.message, 2000, true);
    if (!msg) return res.status(400).json({ ok: false, error: 'Please enter a message.' });
    e.message = msg;
  }
  await save(); res.json({ ok: true });
});
const del = (key) => async (req, res) => {
  const i = db[key].findIndex(x => x.id === req.params.id);
  if (i < 0) return res.status(404).json({ ok: false, error: 'Not found.' });
  db[key].splice(i, 1); await save(); res.json({ ok: true });
};
app.delete('/api/admin/enquiries/:id', admin, del('enquiries'));
app.delete('/api/admin/feedback/:id', admin, del('feedback'));
app.patch('/api/admin/feedback/:id', admin, small, async (req, res) => {
  const f = db.feedback.find(x => x.id === req.params.id);
  if (!f) return res.status(404).json({ ok: false, error: 'Not found.' });
  const b = req.body || {};
  if ('approved' in b) {
    if (typeof b.approved !== 'boolean') return res.status(400).json({ ok: false, error: 'Bad value.' });
    f.approved = b.approved;
  }
  if ('name' in b) f.name = clean(b.name, 100);
  if ('rating' in b) {
    const r = parseInt(b.rating, 10);
    if (!(r >= 1 && r <= 5)) return res.status(400).json({ ok: false, error: 'Rating must be between 1 and 5.' });
    f.rating = r;
  }
  if ('message' in b) {
    const msg = clean(b.message, 2000, true);
    if (!msg) return res.status(400).json({ ok: false, error: 'Please enter feedback message.' });
    f.message = msg;
  }
  await save(); res.json({ ok: true });
});
app.post('/api/admin/clients', admin, express.json({ limit: '8mb' }), async (req, res) => {
  const b = req.body || {};
  const name = clean(b.name, 80);
  if (!name) return res.status(400).json({ ok: false, error: 'Please enter the brand name.' });
  let file = '';
  if (b.data) { const r = await storeImage(b.data, 'png'); if (r.error) return res.status(400).json({ ok: false, error: r.error }); file = r.file; }
  db.clients.push({ id: crypto.randomUUID(), name, file, createdAt: new Date().toISOString() });
  await save(); res.json({ ok: true });
});
app.patch('/api/admin/clients/:id', admin, express.json({ limit: '8mb' }), async (req, res) => {
  const c = db.clients.find(x => x.id === req.params.id);
  if (!c) return res.status(404).json({ ok: false, error: 'Not found.' });
  const b = req.body || {};
  const name = clean(b.name, 80);
  if (!name) return res.status(400).json({ ok: false, error: 'Please enter the brand name.' });
  let oldFile = '';
  if (b.data) {
    const r = await storeImage(b.data, 'png');
    if (r.error) return res.status(400).json({ ok: false, error: r.error });
    oldFile = c.file;
    c.file = r.file;
  }
  c.name = name;
  await save();
  if (oldFile) await dropFile(oldFile);
  res.json({ ok: true });
});
app.delete('/api/admin/clients/:id', admin, async (req, res) => {
  const i = db.clients.findIndex(x => x.id === req.params.id);
  if (i < 0) return res.status(404).json({ ok: false, error: 'Not found.' });
  const [c] = db.clients.splice(i, 1);
  await save();
  await dropFile(c.file);
  res.json({ ok: true });
});

const csvCell = v => {
  let s = v == null ? '' : String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; // stop spreadsheet formula injection
  return '"' + s.replace(/"/g, '""') + '"';
};
const csv = (rows, cols) => '﻿' + [cols.join(','), ...rows.map(r => cols.map(c => csvCell(r[c])).join(','))].join('\r\n');
app.get('/api/admin/enquiries.csv', admin, (req, res) => {
  res.set({ 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': 'attachment; filename="enquiries.csv"' });
  res.send(csv([...db.enquiries].reverse(), ['createdAt', 'status', 'name', 'email', 'phone', 'service', 'message']));
});
app.get('/api/admin/feedback.csv', admin, (req, res) => {
  res.set({ 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': 'attachment; filename="feedback.csv"' });
  res.send(csv([...db.feedback].reverse(), ['createdAt', 'name', 'rating', 'message', 'approved']));
});

/* admin: gallery upload (JSON + base64, max 5 MB per image, png / jpg / webp only) */
const sniff = b => {
  if (b.length < 12) return null;
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return 'png';
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'jpg';
  if (b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP') return 'webp';
  return null;
};
const storeImage = async (data, only) => {
  if (typeof data !== 'string') return { error: 'No image received.' };
  const buf = Buffer.from(data.replace(/^data:image\/[a-z+.-]+;base64,/i, ''), 'base64');
  if (!buf.length || buf.length > 5 * 1024 * 1024) return { error: 'Image must be under 5 MB.' };
  const ext = sniff(buf);
  if (!ext) return { error: 'Only PNG, JPG or WebP images are allowed.' };
  if (only && ext !== only) return { error: 'Please upload a ' + only.toUpperCase() + ' image.' };
  const file = crypto.randomBytes(12).toString('hex') + '.' + ext;
  return { file: await putFile(file, buf, ext) };
};
const sniffVideo = b => {
  if (b.length < 12) return null;
  if (b.toString('ascii', 4, 8) === 'ftyp') return 'mp4';
  if (b[0] === 0x1a && b[1] === 0x45 && b[2] === 0xdf && b[3] === 0xa3) return 'webm';
  return null;
};
const storeVideo = async data => {
  if (typeof data !== 'string') return { error: 'No video received.' };
  const buf = Buffer.from(data.replace(/^data:video\/[a-z0-9+.-]+;base64,/i, ''), 'base64');
  if (!buf.length || buf.length > 4 * 1024 * 1024) return { error: 'Video file must be under 4 MB. For larger videos, paste a YouTube, Vimeo, or direct MP4 URL instead.' };
  const ext = sniffVideo(buf);
  if (!ext) return { error: 'Only MP4 or WebM video files are allowed.' };
  const file = crypto.randomBytes(12).toString('hex') + '.' + ext;
  return { file: await putFile(file, buf, ext) };
};
const publicTeam = t => ({ id: t.id, name: t.name, role: t.role, level: t.level, photo: t.file ? fileUrl(t.file) : null });
app.get('/api/team', (req, res) => {
  res.set('Cache-Control', 'no-cache');
  res.json(db.team.map(publicTeam));
});
app.post('/api/admin/team', admin, express.json({ limit: '8mb' }), async (req, res) => {
  const b = req.body || {};
  const name = clean(b.name, 80), role = clean(b.role, 80);
  if (!name) return res.status(400).json({ ok: false, error: 'Please enter a name.' });
  if (!['manager', 'member'].includes(b.level)) return res.status(400).json({ ok: false, error: 'Choose Manager or Team member.' });
  if (db.team.length >= 40) return res.status(400).json({ ok: false, error: 'Team is full (40 people).' });
  let file = '';
  if (b.data) { const r = await storeImage(b.data); if (r.error) return res.status(400).json({ ok: false, error: r.error }); file = r.file; }
  db.team.push({ id: crypto.randomUUID(), name, role: role || (b.level === 'manager' ? 'Manager' : 'Team member'), level: b.level, file, createdAt: new Date().toISOString() });
  await save(); res.json({ ok: true });
});
app.patch('/api/admin/team/:id', admin, express.json({ limit: '8mb' }), async (req, res) => {
  const t = db.team.find(x => x.id === req.params.id);
  if (!t) return res.status(404).json({ ok: false, error: 'Not found.' });
  const b = req.body || {};
  const name = clean(b.name, 80), role = clean(b.role, 80);
  if (!name) return res.status(400).json({ ok: false, error: 'Please enter a name.' });
  if (!['manager', 'member'].includes(b.level)) return res.status(400).json({ ok: false, error: 'Choose Manager or Team member.' });
  let oldFile = '';
  if (b.data) {
    const r = await storeImage(b.data);
    if (r.error) return res.status(400).json({ ok: false, error: r.error });
    oldFile = t.file;
    t.file = r.file;
  }
  t.name = name;
  t.level = b.level;
  t.role = role || (b.level === 'manager' ? 'Manager' : 'Team member');
  await save();
  if (oldFile) await dropFile(oldFile);
  res.json({ ok: true });
});
app.delete('/api/admin/team/:id', admin, async (req, res) => {
  const i = db.team.findIndex(x => x.id === req.params.id);
  if (i < 0) return res.status(404).json({ ok: false, error: 'Not found.' });
  const [t] = db.team.splice(i, 1);
  await save();
  await dropFile(t.file);
  res.json({ ok: true });
});

app.post('/api/admin/gallery', admin, express.json({ limit: '8mb' }), async (req, res) => {
  const b = req.body || {};
  if (db.gallery.length >= 60) return res.status(400).json({ ok: false, error: 'Gallery is full (60 photos). Delete one first.' });
  const r = await storeImage(b.data);
  if (r.error) return res.status(400).json({ ok: false, error: r.error });
  const file = r.file;
  const g = { id: crypto.randomUUID(), file, title: clean(b.title, 80), caption: clean(b.caption, 200), createdAt: new Date().toISOString() };
  db.gallery.push(g); await save();
  res.json({ ok: true, id: g.id });
});
app.patch('/api/admin/gallery/:id', admin, express.json({ limit: '8mb' }), async (req, res) => {
  const g = db.gallery.find(x => x.id === req.params.id);
  if (!g) return res.status(404).json({ ok: false, error: 'Not found.' });
  const b = req.body || {};
  let oldFile = '';
  if (b.data) {
    const r = await storeImage(b.data);
    if (r.error) return res.status(400).json({ ok: false, error: r.error });
    oldFile = g.file;
    g.file = r.file;
  }
  if ('title' in b) g.title = clean(b.title, 80);
  if ('caption' in b) g.caption = clean(b.caption, 200);
  await save();
  if (oldFile) await dropFile(oldFile);
  res.json({ ok: true });
});
app.delete('/api/admin/gallery/:id', admin, async (req, res) => {
  const i = db.gallery.findIndex(x => x.id === req.params.id);
  if (i < 0) return res.status(404).json({ ok: false, error: 'Not found.' });
  const [g] = db.gallery.splice(i, 1);
  await save();
  await dropFile(g.file);
  res.json({ ok: true });
});

/* Our work: image projects & company videos shown on the dome (managed in the admin panel) */
const publicWork = w => ({
  id: w.id,
  type: w.type === 'video' ? 'video' : 'image',
  title: w.title,
  category: w.category,
  description: w.description,
  link: w.link,
  image: w.file ? fileUrl(w.file) : '',
  video: w.videoFile ? fileUrl(w.videoFile) : (w.videoUrl || ''),
  createdAt: w.createdAt
});
app.get('/api/work', (req, res) => {
  res.set('Cache-Control', 'no-cache');
  res.json(db.work.map(publicWork));
});
app.post('/api/admin/work', admin, express.json({ limit: '10mb' }), async (req, res) => {
  const b = req.body || {};
  const type = b.type === 'video' ? 'video' : 'image';
  const title = clean(b.title, 80);
  if (!title) return res.status(400).json({ ok: false, error: 'Please enter the title.' });
  if (db.work.length >= 100) return res.status(400).json({ ok: false, error: 'Our work is full (100 items). Delete one first.' });
  let link = clean(b.link, 300);
  if (link && !/^https?:\/\/[^\s]+$/i.test(link)) return res.status(400).json({ ok: false, error: 'The link must start with http:// or https://' });
  let videoUrl = clean(b.videoUrl, 500);
  if (videoUrl && !/^https?:\/\/[^\s]+$/i.test(videoUrl)) return res.status(400).json({ ok: false, error: 'The video URL must start with http:// or https://' });

  let file = '', videoFile = '';
  if (type === 'video') {
    if (b.videoData) {
      const vr = await storeVideo(b.videoData);
      if (vr.error) return res.status(400).json({ ok: false, error: vr.error });
      videoFile = vr.file;
      videoUrl = '';
    } else if (!videoUrl) {
      return res.status(400).json({ ok: false, error: 'Upload an MP4/WebM video (under 4 MB) or paste a video URL (YouTube, Vimeo, or direct MP4).' });
    }
    if (b.data) {
      const ir = await storeImage(b.data);
      if (ir.error) { if (videoFile) await dropFile(videoFile); return res.status(400).json({ ok: false, error: ir.error }); }
      file = ir.file;
    }
  } else {
    const r = await storeImage(b.data);
    if (r.error) return res.status(400).json({ ok: false, error: r.error });
    file = r.file;
  }

  db.work.push({
    id: crypto.randomUUID(),
    type,
    title,
    category: clean(b.category, 60),
    description: clean(b.description, 600, true),
    link,
    file,
    videoFile,
    videoUrl,
    createdAt: new Date().toISOString()
  });
  await save(); res.json({ ok: true });
});
app.patch('/api/admin/work/:id', admin, express.json({ limit: '10mb' }), async (req, res) => {
  const w = db.work.find(x => x.id === req.params.id);
  if (!w) return res.status(404).json({ ok: false, error: 'Not found.' });
  const b = req.body || {};
  const type = b.type === 'video' ? 'video' : b.type === 'image' ? 'image' : (w.type === 'video' ? 'video' : 'image');
  const title = clean(b.title, 80);
  if (!title) return res.status(400).json({ ok: false, error: 'Please enter the title.' });
  const link = clean(b.link, 300);
  if (link && !/^https?:\/\/[^\s]+$/i.test(link)) return res.status(400).json({ ok: false, error: 'The link must start with http:// or https://' });
  const videoUrl = 'videoUrl' in b ? clean(b.videoUrl, 500) : (w.videoUrl || '');
  if (videoUrl && !/^https?:\/\/[^\s]+$/i.test(videoUrl)) return res.status(400).json({ ok: false, error: 'The video URL must start with http:// or https://' });

  let oldFile = '', oldVideoFile = '';
  if (b.data) {
    const r = await storeImage(b.data);
    if (r.error) return res.status(400).json({ ok: false, error: r.error });
    oldFile = w.file;
    w.file = r.file;
  }
  if (type === 'video') {
    if (b.videoData) {
      const vr = await storeVideo(b.videoData);
      if (vr.error) return res.status(400).json({ ok: false, error: vr.error });
      oldVideoFile = w.videoFile;
      w.videoFile = vr.file;
      w.videoUrl = '';
    } else if (videoUrl && videoUrl !== w.videoUrl) {
      oldVideoFile = w.videoFile;
      w.videoFile = '';
      w.videoUrl = videoUrl;
    } else if (!w.videoFile && !videoUrl) {
      return res.status(400).json({ ok: false, error: 'Please keep/upload a video file or provide a video URL.' });
    }
  } else {
    if (!w.file) return res.status(400).json({ ok: false, error: 'Please upload a cover image for an image project.' });
    oldVideoFile = w.videoFile;
    w.videoFile = '';
    w.videoUrl = '';
  }
  w.type = type;
  w.title = title;
  w.category = clean(b.category, 60);
  w.description = clean(b.description, 600, true);
  w.link = link;
  await save();
  if (oldFile) await dropFile(oldFile);
  if (oldVideoFile) await dropFile(oldVideoFile);
  res.json({ ok: true });
});
app.delete('/api/admin/work/:id', admin, async (req, res) => {
  const i = db.work.findIndex(x => x.id === req.params.id);
  if (i < 0) return res.status(404).json({ ok: false, error: 'Not found.' });
  const [w] = db.work.splice(i, 1);
  await save();
  await dropFile(w.file);
  await dropFile(w.videoFile);
  res.json({ ok: true });
});

/* Certificates: credentials & achievements shown after Contact and before Footer */
const publicCertificate = c => ({
  id: c.id,
  title: c.title,
  issuer: c.issuer,
  date: c.date,
  credentialId: c.credentialId,
  description: c.description,
  link: c.link,
  image: c.file ? fileUrl(c.file) : '',
  createdAt: c.createdAt
});
app.get('/api/certificates', (req, res) => {
  res.set('Cache-Control', 'no-cache');
  res.json(db.certificates.map(publicCertificate));
});
app.post('/api/admin/certificates', admin, express.json({ limit: '8mb' }), async (req, res) => {
  const b = req.body || {};
  const title = clean(b.title, 100);
  if (!title) return res.status(400).json({ ok: false, error: 'Please enter the certificate title.' });
  if (db.certificates.length >= 60) return res.status(400).json({ ok: false, error: 'Certificates list is full (60). Delete one first.' });
  let link = clean(b.link, 300);
  if (link && !/^https?:\/\/[^\s]+$/i.test(link)) return res.status(400).json({ ok: false, error: 'The verification link must start with http:// or https://' });
  const r = await storeImage(b.data);
  if (r.error) return res.status(400).json({ ok: false, error: r.error });
  db.certificates.push({
    id: crypto.randomUUID(),
    title,
    issuer: clean(b.issuer, 100),
    date: clean(b.date, 40),
    credentialId: clean(b.credentialId, 80),
    description: clean(b.description, 500, true),
    link,
    file: r.file,
    createdAt: new Date().toISOString()
  });
  await save();
  res.json({ ok: true });
});
app.patch('/api/admin/certificates/:id', admin, express.json({ limit: '8mb' }), async (req, res) => {
  const c = db.certificates.find(x => x.id === req.params.id);
  if (!c) return res.status(404).json({ ok: false, error: 'Not found.' });
  const b = req.body || {};
  const title = clean(b.title, 100);
  if (!title) return res.status(400).json({ ok: false, error: 'Please enter the certificate title.' });
  const link = clean(b.link, 300);
  if (link && !/^https?:\/\/[^\s]+$/i.test(link)) return res.status(400).json({ ok: false, error: 'The verification link must start with http:// or https://' });
  let oldFile = '';
  if (b.data) {
    const r = await storeImage(b.data);
    if (r.error) return res.status(400).json({ ok: false, error: r.error });
    oldFile = c.file;
    c.file = r.file;
  }
  c.title = title;
  c.issuer = clean(b.issuer, 100);
  c.date = clean(b.date, 40);
  c.credentialId = clean(b.credentialId, 80);
  c.description = clean(b.description, 500, true);
  c.link = link;
  await save();
  if (oldFile) await dropFile(oldFile);
  res.json({ ok: true });
});
app.delete('/api/admin/certificates/:id', admin, async (req, res) => {
  const i = db.certificates.findIndex(x => x.id === req.params.id);
  if (i < 0) return res.status(404).json({ ok: false, error: 'Not found.' });
  const [c] = db.certificates.splice(i, 1);
  await save();
  await dropFile(c.file);
  res.json({ ok: true });
});

/* admin page (not indexed, strict CSP) */
const adminHeaders = (req, res, next) => {
  res.set({
    'X-Robots-Tag': 'noindex, nofollow, noarchive',
    'Cache-Control': 'no-store',
    'Content-Security-Policy': "default-src 'self'; img-src 'self' data: blob: https://*.public.blob.vercel-storage.com; media-src 'self' data: blob: https://*.public.blob.vercel-storage.com; style-src 'self'; script-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'",
    'X-Frame-Options': 'DENY'
  });
  next();
};
app.get(['/admin', '/admin/', '/admin/index.html'], adminHeaders, (req, res) => res.sendFile(path.join(ADMIN_DIR, 'index.html')));
app.use('/admin', adminHeaders, express.static(ADMIN_DIR, { index: false, dotfiles: 'deny' }));

/* the site itself */
app.use('/api', (req, res) => res.status(404).json({ ok: false, error: 'Not found.' }));
if (fs.existsSync(DIST)) {
  app.use(express.static(DIST, {
    index: 'index.html', dotfiles: 'deny',
    setHeaders: (res, p) => res.set('Cache-Control', /[\\/]assets[\\/]/.test(p) ? 'public, max-age=31536000, immutable' : 'no-cache')
  }));
} else {
  app.get('/', (req, res) => res.status(200).type('text/plain').send('Site not built yet. Run: npm run build'));
}
app.use((req, res) => res.status(404).type('text/plain').send('Not found'));
app.use((err, req, res, next) => {
  if (err && err.type === 'entity.too.large') return res.status(413).json({ ok: false, error: 'That is too large.' });
  if (err && err.type === 'entity.parse.failed') return res.status(400).json({ ok: false, error: 'Bad request.' });
  console.error(err);
  res.status(500).json({ ok: false, error: 'Something went wrong.' });
});

if (!ON_VERCEL) {
  const PORT = +process.env.PORT || 3210;
  const HOST = process.env.HOST || (process.env.PORT ? '0.0.0.0' : '127.0.0.1');
  app.listen(PORT, HOST, () => console.log(`Visual Vibe running at http://localhost:${PORT}   (admin: http://localhost:${PORT}/admin)` + (CLOUD_DB ? '   [cloud database]' : '')));
}
export default app;
