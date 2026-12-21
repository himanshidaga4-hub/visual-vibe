// Animated "screens" drawn live on canvas (no video files needed).
const C = { cy: '#2bace2', cyb: '#5cc3ee', cyl: '#a9def5', cym: '#1d8fc4', cyd: '#146a96', ink: '#0a0f1c', panel: '#101728', bg: '#060913', tx: '#f4f6fa', dim: '#9aa3b5' };
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h); };
const fillRR = (g, x, y, w, h, r, c) => { rr(g, x, y, w, h, r); g.fillStyle = c; g.fill(); };
const ease = x => x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x);

function base(g, w, h, label) {
  const bg = g.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#0d162b'); bg.addColorStop(1, C.bg);
  g.fillStyle = bg; g.fillRect(0, 0, w, h);
  const s = w / 640;
  // chrome
  [0.9, 0.55, 0.3].forEach((a, i) => { g.beginPath(); g.arc((18 + i * 16) * s, 18 * s, 4.5 * s, 0, 7); g.fillStyle = `rgba(244,246,250,${a})`; g.fill(); });
  if (label) {
    g.font = `700 ${15 * s}px "Space Mono",monospace`; g.fillStyle = C.cy; g.textAlign = 'right';
    g.fillText(label, w - 20 * s, 23 * s); g.textAlign = 'left';
  }
  return s;
}

const D = {
  full(g, w, h, t, label) {
    const s = base(g, w, h, label);
    const lines = ['import express from "express";', 'const app = express();', 'app.get("/api/services", async (req, res) => {', '  const data = await db.find();', '  res.json(data);', '});', 'app.listen(3000);'];
    const total = lines.reduce((a, l) => a + l.length, 0);
    let n = Math.floor((t * 22) % (total + 36));
    fillRR(g, 20 * s, 44 * s, 36 * s, h - 64 * s, 6 * s, 'rgba(255,255,255,.05)');
    g.font = `${14 * s}px "Space Mono",monospace`;
    lines.forEach((l, i) => {
      const part = l.slice(0, Math.max(0, n)); n -= l.length;
      g.fillStyle = i % 3 === 0 ? C.cy : i % 3 === 1 ? C.cyl : C.tx;
      g.fillText(part, 70 * s, (70 + i * 26) * s);
    });
    // preview card
    const x = 360 * s, y = 215 * s, pw = 250 * s, ph = 120 * s;
    fillRR(g, x, y, pw, ph, 10 * s, C.panel);
    fillRR(g, x + 14 * s, y + 14 * s, pw * 0.5, 9 * s, 4 * s, C.cy);
    for (let i = 0; i < 3; i++) fillRR(g, x + 14 * s, y + (38 + i * 18) * s, (pw - 28 * s) * (0.9 - i * 0.2), 7 * s, 3 * s, 'rgba(255,255,255,.18)');
    if (((t * 2) | 0) % 2 === 0) { g.fillStyle = C.cy; g.fillRect(70 * s + 8 * s * ((t * 22) % 30), 292 * s, 2 * s, 16 * s); }
  },
  digital(g, w, h, t, label) {
    const s = base(g, w, h, label);
    const bars = 9, bw = 38 * s, gx = 20 * s, x0 = 40 * s, yb = h - 50 * s;
    for (let i = 0; i < bars; i++) {
      const v = 0.25 + 0.55 * ease(((t * 0.5 + i * 0.07) % 1)) * (0.5 + i / (bars * 1.2));
      const bh = (h - 150 * s) * v;
      const gr = g.createLinearGradient(0, yb - bh, 0, yb); gr.addColorStop(0, C.cyb); gr.addColorStop(1, C.cyd);
      fillRR(g, x0 + i * (bw + gx), yb - bh, bw, bh, 6 * s, gr);
    }
    g.beginPath();
    for (let i = 0; i <= 40; i++) { const x = x0 + (i / 40) * (bars * (bw + gx)); const y = 110 * s + Math.sin(i * 0.5 - t * 2) * 12 * s - i * 1.6 * s; i ? g.lineTo(x, y) : g.moveTo(x, y); }
    g.strokeStyle = C.tx; g.lineWidth = 3 * s; g.stroke();
    for (let i = 0; i < 5; i++) { const p = (t * 0.4 + i / 5) % 1; g.beginPath(); g.arc((80 + i * 110) * s, (h - 80 * s) - p * 200 * s, 5 * s, 0, 7); g.fillStyle = `rgba(169,222,245,${1 - p})`; g.fill(); }
  },
  perf(g, w, h, t, label) {
    const s = base(g, w, h, label);
    const cx = 180 * s, cy = 220 * s, r = 100 * s;
    g.lineWidth = 16 * s; g.lineCap = 'round';
    g.beginPath(); g.arc(cx, cy, r, Math.PI, 2 * Math.PI); g.strokeStyle = 'rgba(255,255,255,.1)'; g.stroke();
    const v = 0.55 + 0.4 * Math.sin(t * 1.3) * 0.5 + 0.2 * ease((t % 4) / 4);
    g.beginPath(); g.arc(cx, cy, r, Math.PI, Math.PI + Math.PI * Math.min(1, v)); g.strokeStyle = C.cy; g.stroke();
    const a = Math.PI + Math.PI * Math.min(1, v);
    g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a) * (r - 24 * s), cy + Math.sin(a) * (r - 24 * s)); g.lineWidth = 4 * s; g.strokeStyle = C.tx; g.stroke();
    for (let i = 0; i < 4; i++) { const fw = (250 - i * 50) * s * (0.85 + 0.15 * Math.sin(t * 2 + i)); fillRR(g, 400 * s - fw / 2 + 60 * s, (80 + i * 46) * s, fw, 36 * s, 8 * s, `rgba(43,172,226,${0.95 - i * 0.18})`); }
    g.beginPath();
    for (let i = 0; i <= 30; i++) { const x = (40 + i * 10) * s, y = (330 - i * 2.2 + Math.sin(i * 0.6 + t * 2) * 8) * s; i ? g.lineTo(x, y) : g.moveTo(x, y); }
    g.lineWidth = 3 * s; g.strokeStyle = C.cyl; g.stroke();
  },
  agent(g, w, h, t, label) {
    const s = base(g, w, h, label);
    const cx = 400 * s, cy = 200 * s;
    const nodes = Array.from({ length: 6 }, (_, i) => { const a = i / 6 * Math.PI * 2 + t * 0.25; return [cx + Math.cos(a) * 130 * s, cy + Math.sin(a) * 100 * s]; });
    nodes.forEach(([x, y], i) => {
      g.beginPath(); g.moveTo(cx, cy); g.lineTo(x, y); g.strokeStyle = 'rgba(43,172,226,.35)'; g.lineWidth = 1.5 * s; g.stroke();
      const p = (t * 0.7 + i / 6) % 1; g.beginPath(); g.arc(cx + (x - cx) * p, cy + (y - cy) * p, 4 * s, 0, 7); g.fillStyle = C.cyl; g.fill();
      g.beginPath(); g.arc(x, y, 12 * s, 0, 7); g.fillStyle = C.panel; g.fill(); g.strokeStyle = C.cy; g.stroke();
    });
    const pulse = 1 + 0.12 * Math.sin(t * 4);
    g.beginPath(); g.arc(cx, cy, 30 * s * pulse, 0, 7); g.fillStyle = C.cy; g.fill();
    g.fillStyle = C.ink; g.font = `700 ${16 * s}px "Space Mono",monospace`; g.textAlign = 'center'; g.fillText('AI', cx, cy + 6 * s); g.textAlign = 'left';
    fillRR(g, 24 * s, 60 * s, 170 * s, 44 * s, 14 * s, C.panel);
    fillRR(g, 24 * s, 120 * s, 190 * s, 56 * s, 14 * s, C.cym);
    const d = (t * 3) % 4 | 0;
    for (let i = 0; i < 3; i++) { g.beginPath(); g.arc((50 + i * 18) * s, 148 * s, 4 * s, 0, 7); g.fillStyle = i < d ? C.tx : 'rgba(255,255,255,.35)'; g.fill(); }
    fillRR(g, 24 * s, 196 * s, 150 * s, 44 * s, 14 * s, C.panel);
  },
  video(g, w, h, t, label) {
    const s = base(g, w, h, label);
    fillRR(g, 150 * s, 44 * s, 340 * s, 150 * s, 10 * s, C.panel);
    g.beginPath(); g.moveTo(300 * s, 90 * s); g.lineTo(300 * s, 150 * s); g.lineTo(350 * s, 120 * s); g.closePath(); g.fillStyle = C.cy; g.fill();
    const tracks = [[0, 150, C.cy], [120, 200, C.cym], [60, 120, C.cyd], [250, 120, C.cyb], [20, 260, C.cym]];
    tracks.forEach(([x, wd, c], i) => fillRR(g, (40 + x) * s, (220 + (i % 3) * 32) * s, wd * s, 24 * s, 5 * s, c));
    const px = (40 + ((t * 60) % 540)) * s;
    g.fillStyle = C.tx; g.fillRect(px, 210 * s, 2 * s, 110 * s);
  },
  uiux(g, w, h, t, label) {
    const s = base(g, w, h, label);
    fillRR(g, 40 * s, 52 * s, 560 * s, 34 * s, 8 * s, C.panel);
    [[40, 110, 160, 110], [220, 110, 160, 110], [400, 110, 200, 110]].forEach(([x, y, ww, hh], i) => { fillRR(g, x * s, y * s, ww * s, hh * s, 10 * s, C.panel); fillRR(g, (x + 12) * s, (y + 12) * s, ww * 0.5 * s, 8 * s, 4 * s, i === 1 ? C.cy : 'rgba(255,255,255,.2)'); });
    fillRR(g, 40 * s, 240 * s, 560 * s, 90 * s, 10 * s, C.panel);
    const k = (t * 0.5) % 3, i0 = Math.floor(k), f = ease(k - i0);
    const pts = [[120, 170], [300, 170], [480, 170], [120, 170]];
    const x = pts[i0][0] + (pts[i0 + 1][0] - pts[i0][0]) * f, y = pts[i0][1] + (pts[i0 + 1][1] - pts[i0][1]) * f;
    g.strokeStyle = C.cy; g.lineWidth = 2 * s; g.setLineDash([6 * s, 4 * s]); g.strokeRect((i0 === 1 ? 220 : i0 === 2 ? 400 : 40) * s - 4 * s, 106 * s, (i0 === 2 ? 208 : 168) * s, 118 * s); g.setLineDash([]);
    g.beginPath(); g.moveTo(x * s, y * s); g.lineTo(x * s + 14 * s, y * s + 22 * s); g.lineTo(x * s + 5 * s, y * s + 19 * s); g.closePath(); g.fillStyle = C.tx; g.fill();
  },
  poster(g, w, h, t, label) {
    const s = base(g, w, h, label);
    const pw = 210 * s, ph = 290 * s, px = w / 2 - pw / 2, py = 40 * s;
    g.save(); g.translate(w / 2, py + ph / 2); g.rotate(Math.sin(t * 0.8) * 0.06); g.translate(-w / 2, -(py + ph / 2));
    fillRR(g, px, py, pw, ph, 10 * s, C.tx);
    g.beginPath(); g.arc(px + pw * 0.62, py + ph * 0.34, 62 * s * (1 + 0.05 * Math.sin(t * 2)), 0, 7); g.fillStyle = C.cy; g.fill();
    g.beginPath(); g.moveTo(px, py + ph * 0.7); g.lineTo(px + pw, py + ph * 0.45); g.lineTo(px + pw, py + ph); g.lineTo(px, py + ph); g.closePath(); g.fillStyle = C.ink; g.fill();
    fillRR(g, px + 18 * s, py + ph * 0.8, pw * 0.5, 10 * s, 4 * s, C.cy); fillRR(g, px + 18 * s, py + ph * 0.88, pw * 0.32, 7 * s, 3 * s, 'rgba(255,255,255,.4)');
    g.restore();
    [C.cy, C.cyb, C.cyl, C.cyd, C.tx].forEach((c, i) => { g.beginPath(); g.arc((70 + i * 22) * s, (330 + Math.sin(t * 2 + i) * 4) * s, 8 * s, 0, 7); g.fillStyle = c; g.fill(); });
  },
  cube(g, w, h, t, label) {
    const s = base(g, w, h, label);
    const v = [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]];
    const ay = t * 0.8, ax = 0.6 + Math.sin(t * 0.5) * 0.2;
    const P = v.map(([x, y, z]) => {
      let X = x * Math.cos(ay) + z * Math.sin(ay), Z = -x * Math.sin(ay) + z * Math.cos(ay);
      let Y = y * Math.cos(ax) - Z * Math.sin(ax); Z = y * Math.sin(ax) + Z * Math.cos(ax);
      const k = 4 / (4 + Z); return [w / 2 + X * 100 * s * k, h / 2 + 10 * s + Y * 100 * s * k];
    });
    g.strokeStyle = C.cy; g.lineWidth = 2.5 * s;
    [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]].forEach(([a, b]) => { g.beginPath(); g.moveTo(...P[a]); g.lineTo(...P[b]); g.stroke(); });
    P.forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 4 * s, 0, 7); g.fillStyle = C.tx; g.fill(); });
    g.strokeStyle = 'rgba(255,255,255,.12)'; g.lineWidth = 1; for (let i = 0; i < 7; i++) { g.beginPath(); g.moveTo(40 * s, (300 + i * 8) * s); g.lineTo(w - 40 * s, (300 + i * 8) * s); g.stroke(); }
  },
  android(g, w, h, t, label) {
    const s = base(g, w, h, label);
    const pw = 150 * s, ph = 300 * s, x = w / 2 - pw / 2, y = 44 * s;
    fillRR(g, x, y, pw, ph, 22 * s, C.panel); g.strokeStyle = C.cy; g.lineWidth = 2 * s; rr(g, x, y, pw, ph, 22 * s); g.stroke();
    g.save(); rr(g, x + 8 * s, y + 8 * s, pw - 16 * s, ph - 16 * s, 16 * s); g.clip();
    const off = (t * 40) % (60 * s);
    for (let i = -1; i < 7; i++) { const yy = y + 20 * s + i * 60 * s + off; fillRR(g, x + 16 * s, yy, pw - 32 * s, 46 * s, 10 * s, i % 2 ? 'rgba(255,255,255,.08)' : 'rgba(43,172,226,.35)'); fillRR(g, x + 26 * s, yy + 12 * s, (pw - 60 * s) * 0.6, 7 * s, 3 * s, C.tx); fillRR(g, x + 26 * s, yy + 27 * s, (pw - 60 * s) * 0.4, 6 * s, 3 * s, 'rgba(255,255,255,.3)'); }
    g.restore();
  },
  billing(g, w, h, t, label) {
    const s = base(g, w, h, label);
    const x = 40 * s, y = 46 * s, pw = 300 * s, ph = 292 * s;
    fillRR(g, x, y, pw, ph, 12 * s, C.tx);
    fillRR(g, x + 18 * s, y + 18 * s, 100 * s, 12 * s, 4 * s, C.ink);
    fillRR(g, x + pw - 78 * s, y + 18 * s, 60 * s, 12 * s, 4 * s, C.cy);
    const k = (t * 0.7) % 6;
    for (let i = 0; i < 4; i++) {
      const a = ease(k - i * 0.7);
      g.globalAlpha = a;
      fillRR(g, x + 18 * s, y + (56 + i * 36) * s, (130 - i * 12) * s, 9 * s, 4 * s, '#c5ccd8');
      fillRR(g, x + pw - 78 * s, y + (56 + i * 36) * s, 60 * s, 9 * s, 4 * s, C.ink);
      fillRR(g, x + 18 * s, y + (72 + i * 36) * s, 80 * s, 6 * s, 3 * s, '#e3e7ee');
      g.globalAlpha = 1;
    }
    g.fillStyle = '#c5ccd8'; g.fillRect(x + 18 * s, y + 208 * s, pw - 36 * s, 1 * s);
    const tot = Math.round(48000 * ease(k / 3.2));
    g.font = `700 ${22 * s}px "Space Mono",monospace`; g.fillStyle = C.ink; g.textAlign = 'right';
    g.fillText('₹' + tot.toLocaleString('en-IN'), x + pw - 18 * s, y + 244 * s); g.textAlign = 'left';
    if (k > 4) { g.save(); g.translate(x + 70 * s, y + 244 * s); g.rotate(-0.16); const sc = 1 + 0.06 * Math.sin(t * 6); g.scale(sc, sc);
      g.strokeStyle = C.cy; g.lineWidth = 3 * s; rr(g, -42 * s, -20 * s, 84 * s, 36 * s, 6 * s); g.stroke();
      g.font = `700 ${18 * s}px "Space Mono",monospace`; g.fillStyle = C.cy; g.textAlign = 'center'; g.fillText('PAID', 0, 6 * s); g.restore(); g.textAlign = 'left'; }
    const rx = 372 * s;
    fillRR(g, rx, 46 * s, 230 * s, 96 * s, 12 * s, C.panel);
    g.font = `${11 * s}px "Space Mono",monospace`; g.fillStyle = C.dim; g.fillText('TODAY', rx + 16 * s, 70 * s);
    g.font = `700 ${26 * s}px "Space Mono",monospace`; g.fillStyle = C.tx; g.fillText('₹' + (12000 + Math.round(ease(k / 5) * 6400)).toLocaleString('en-IN'), rx + 16 * s, 108 * s);
    fillRR(g, rx, 156 * s, 230 * s, 182 * s, 12 * s, C.panel);
    g.beginPath();
    for (let i = 0; i <= 24; i++) { const px = rx + 16 * s + i * 8.4 * s, py = (306 - i * 4.6 - Math.sin(i * 0.7 + t * 2) * 9) * s; i ? g.lineTo(px, py) : g.moveTo(px, py); }
    g.strokeStyle = C.cy; g.lineWidth = 3 * s; g.lineJoin = 'round'; g.stroke();
  },
  logo(g, w, h, t, label) {
    const s = base(g, w, h, label);
    const p = ease(((t * 0.35) % 1.4) / 1.0);
    g.lineWidth = 10 * s; g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = C.tx;
    const pts = [[230, 90], [320, 290], [410, 90]];
    const len = [Math.hypot(90, 200), Math.hypot(90, 200)], tot = len[0] + len[1];
    let d = p * tot; g.beginPath(); g.moveTo(pts[0][0] * s, pts[0][1] * s);
    const a = Math.min(d, len[0]) / len[0]; g.lineTo((pts[0][0] + (pts[1][0] - pts[0][0]) * a) * s, (pts[0][1] + (pts[1][1] - pts[0][1]) * a) * s);
    if (d > len[0]) { const b = (d - len[0]) / len[1]; g.lineTo((pts[1][0] + (pts[2][0] - pts[1][0]) * b) * s, (pts[1][1] + (pts[2][1] - pts[1][1]) * b) * s); }
    g.stroke();
    g.strokeStyle = C.cy; g.lineWidth = 4 * s; g.beginPath(); g.moveTo(440 * s, 120 * s); g.lineTo((440 + 130 * Math.min(1, p)) * s, 120 * s); g.stroke();
    [C.cy, C.cyb, C.cyl, C.cym, C.ink].forEach((c, i) => { fillRR(g, (200 + i * 50) * s, 320 * s, 38 * s, 22 * s, 6 * s, c); g.strokeStyle = 'rgba(255,255,255,.3)'; g.lineWidth = 1; rr(g, (200 + i * 50) * s, 320 * s, 38 * s, 22 * s, 6 * s); g.stroke(); });
  }
};

D.web = D.full;
export function makeScreen(kind, w, h, label) {
  const canvas = document.createElement('canvas');
  canvas.width = w; canvas.height = h;
  const g = canvas.getContext('2d');
  const draw = t => { g.setTransform(1, 0, 0, 1, 0, 0); D[kind](g, w, h, t, label); };
  draw(0);
  return { canvas, draw };
}
