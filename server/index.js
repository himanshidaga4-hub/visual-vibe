// Visual Vibe backend: serves the built site, receives enquiries and feedback,
// and powers the admin panel at /admin. Data is stored in a JSON file (no database to install).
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
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const ADMIN_USER = process.env.ADMIN_USER || 'admin';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || '';
if (ADMIN_PASSWORD.length < 8) {
  console.error('\nADMIN_PASSWORD is missing or shorter than 8 characters.\nCopy .env.example to .env and set ADMIN_PASSWORD, then start again.\n');
  process.exit(1);
}
let SECRET = process.env.SESSION_SECRET || '';
if (SECRET.length < 16) {
  SECRET = crypto.randomBytes(32).toString('hex');
  console.warn('SESSION_SECRET not set: using a random one (admin will be logged out on every restart).');
}

/* ---------- storage ---------- */
let db = { enquiries: [], feedback: [], gallery: [] };
try { db = { ...db, ...JSON.parse(fs.readFileSync(DB_FILE, 'utf8')) }; } catch (e) { /* first run */ }
let writing = Promise.resolve();
const save = () => {
  writing = writing.then(async () => {
    const tmp = DB_FILE + '.tmp';
    await fsp.writeFile(tmp, JSON.stringify(db, null, 2));
    await fsp.rename(tmp, DB_FILE);
  }).catch(e => console.error('save failed', e));
  return writing;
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
if (process.env.TRUST_PROXY === '1' || process.env.NODE_ENV === 'production') app.set('trust proxy', 1);
app.use((req, res, next) => {
  res.set({ 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'strict-origin-when-cross-origin', 'X-Frame-Options': 'SAMEORIGIN' });
  next();
});
const small = express.json({ limit: '20kb' });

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
  const f = { id: crypto.randomUUID(), createdAt: new Date().toISOString(), name: clean(b.name, 100), rating, message: clean(b.message, 2000, true) };
  if (!(rating >= 1 && rating <= 5)) return res.status(400).json({ ok: false, error: 'Please choose a rating from 1 to 5.' });
  if (!f.message) return res.status(400).json({ ok: false, error: 'Please write a few words of feedback.' });
  db.feedback.push(f); await save();
  res.json({ ok: true });
});

/* public: gallery */
app.get('/api/gallery', (req, res) => {
  res.set('Cache-Control', 'no-cache');
  res.json(db.gallery.map(g => ({ id: g.id, url: '/uploads/' + g.file, title: g.title, caption: g.caption, createdAt: g.createdAt })));
});
app.use('/uploads', express.static(UPLOAD_DIR, { index: false, dotfiles: 'deny', maxAge: '7d' }));

/* admin: auth */
const secureCookie = req => (req.secure || process.env.COOKIE_SECURE === '1' ? '; Secure' : '');
const failedLogins = (req) => recent('login:' + req.ip, 15 * 60e3);
app.post('/api/admin/login', small, (req, res) => {
  res.set('Cache-Control', 'no-store');
  if (failedLogins(req).length >= 5) return res.status(429).json({ ok: false, error: 'Too many failed attempts. Try again in 15 minutes.' });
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
    gallery: db.gallery.map(g => ({ id: g.id, url: '/uploads/' + g.file, title: g.title, caption: g.caption, createdAt: g.createdAt })),
    stats: { enquiries: enquiries.length, newEnquiries: enquiries.filter(e => e.status === 'new').length, feedback: feedback.length, rating: Math.round(avg * 10) / 10, gallery: db.gallery.length }
  });
});
app.patch('/api/admin/enquiries/:id', admin, small, async (req, res) => {
  const e = db.enquiries.find(x => x.id === req.params.id);
  if (!e) return res.status(404).json({ ok: false, error: 'Not found.' });
  const st = req.body && req.body.status;
  if (!['new', 'contacted', 'closed'].includes(st)) return res.status(400).json({ ok: false, error: 'Bad status.' });
  e.status = st; await save(); res.json({ ok: true });
});
const del = (key) => async (req, res) => {
  const i = db[key].findIndex(x => x.id === req.params.id);
  if (i < 0) return res.status(404).json({ ok: false, error: 'Not found.' });
  db[key].splice(i, 1); await save(); res.json({ ok: true });
};
app.delete('/api/admin/enquiries/:id', admin, del('enquiries'));
app.delete('/api/admin/feedback/:id', admin, del('feedback'));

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
  res.send(csv([...db.feedback].reverse(), ['createdAt', 'name', 'rating', 'message']));
});

/* admin: gallery upload (JSON + base64, max 5 MB per image, png / jpg / webp only) */
const sniff = b => {
  if (b.length < 12) return null;
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return 'png';
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'jpg';
  if (b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP') return 'webp';
  return null;
};
app.post('/api/admin/gallery', admin, express.json({ limit: '8mb' }), async (req, res) => {
  const b = req.body || {};
  if (db.gallery.length >= 60) return res.status(400).json({ ok: false, error: 'Gallery is full (60 photos). Delete one first.' });
  if (typeof b.data !== 'string') return res.status(400).json({ ok: false, error: 'No image received.' });
  const buf = Buffer.from(b.data.replace(/^data:image\/[a-z+.-]+;base64,/i, ''), 'base64');
  if (!buf.length || buf.length > 5 * 1024 * 1024) return res.status(400).json({ ok: false, error: 'Image must be under 5 MB.' });
  const ext = sniff(buf);
  if (!ext) return res.status(400).json({ ok: false, error: 'Only PNG, JPG or WebP images are allowed.' });
  const file = crypto.randomBytes(12).toString('hex') + '.' + ext;
  await fsp.writeFile(path.join(UPLOAD_DIR, file), buf);
  const g = { id: crypto.randomUUID(), file, title: clean(b.title, 80), caption: clean(b.caption, 200), createdAt: new Date().toISOString() };
  db.gallery.push(g); await save();
  res.json({ ok: true, id: g.id });
});
app.delete('/api/admin/gallery/:id', admin, async (req, res) => {
  const i = db.gallery.findIndex(x => x.id === req.params.id);
  if (i < 0) return res.status(404).json({ ok: false, error: 'Not found.' });
  const [g] = db.gallery.splice(i, 1);
  await save();
  fsp.unlink(path.join(UPLOAD_DIR, path.basename(g.file))).catch(() => {});
  res.json({ ok: true });
});

/* admin page (not indexed, strict CSP) */
const adminHeaders = (req, res, next) => {
  res.set({
    'X-Robots-Tag': 'noindex, nofollow, noarchive',
    'Cache-Control': 'no-store',
    'Content-Security-Policy': "default-src 'self'; img-src 'self' data: blob:; style-src 'self'; script-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'",
    'X-Frame-Options': 'DENY'
  });
  next();
};
app.get(['/admin', '/admin/'], adminHeaders, (req, res) => res.sendFile(path.join(ADMIN_DIR, 'index.html')));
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

const PORT = +process.env.PORT || 3210;
const HOST = process.env.HOST || (process.env.PORT ? '0.0.0.0' : '127.0.0.1');
app.listen(PORT, HOST, () => console.log(`Visual Vibe running at http://localhost:${PORT}   (admin: http://localhost:${PORT}/admin)`));
