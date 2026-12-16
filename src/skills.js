import { SKILLS } from './data.js';

export function initSkills(ctx) {
  const { gsap, ScrollTrigger, $, H, RM } = ctx;
  const sec = $('#skills'), cv = $('#balls'), g = cv.getContext('2d');
  const TONES = {
    k: { fill: ['#26324d', '#0a0f1c'], text: '#f4f6fa', edge: null },
    b: { fill: ['#a9def5', '#2bace2'], text: '#0a0f1c', edge: null },
    w: { fill: ['#ffffff', '#eef2f7'], text: '#0a0f1c', edge: '#9aa3b5' }
  };
  let W = 0, Hh = 0, dpr = 1, balls = [], running = false, acc = 0, last = 0;
  const GRAV = 1500, DT = 1 / 60;
  const ptr = { x: -999, y: -999, px: -999, py: -999, vx: 0, vy: 0, down: false, held: null, id: null, touch: false };

  const build = (drop) => {
    const rect = cv.getBoundingClientRect();
    W = cv.clientWidth; Hh = cv.clientHeight;
    dpr = Math.min(devicePixelRatio || 1, 2);
    cv.width = W * dpr; cv.height = Hh * dpr;
    // balls fill about half of the area
    const w = SKILLS.map(s => 0.9 + Math.min(s[0].length, 14) * 0.02);
    const sumW = w.reduce((a, b) => a + b * b, 0);
    let base = Math.sqrt((0.5 * W * Hh * 0.6) / (Math.PI * sumW));
    base = Math.min(base, W / 7.5);
    const old = balls;
    balls = SKILLS.map((s, i) => {
      const r = base * w[i];
      const o = old[i];
      return {
        name: s[0], tone: s[1], r, m: r * r,
        x: o && !drop ? Math.min(W - r, o.x) : r + Math.random() * (W - 2 * r),
        y: o && !drop ? Math.min(Hh - r, o.y) : -r - Math.random() * Hh * 1.2 - i * 40,
        vx: 0, vy: 0
      };
    });
  };

  const step = () => {
    const dt = DT;
    for (const b of balls) {
      if (b === ptr.held) continue;
      b.vy += GRAV * dt;
      b.vx *= 0.9995;
      b.x += b.vx * dt; b.y += b.vy * dt;
    }
    // cursor pushes balls aside
    if (!ptr.touch && ptr.x > -500 && !ptr.held) {
      const sp = Math.hypot(ptr.vx, ptr.vy);
      for (const b of balls) {
        const dx = b.x - ptr.x, dy = b.y - ptr.y, d = Math.hypot(dx, dy), rr = b.r + 14;
        if (d < rr && d > 0.001) {
          const nx = dx / d, ny = dy / d, push = (rr - d);
          b.x += nx * push * 0.6; b.y += ny * push * 0.6;
          b.vx += nx * (120 + sp * 0.5) * 0.5 + ptr.vx * 0.25;
          b.vy += ny * (120 + sp * 0.5) * 0.5 + ptr.vy * 0.25;
        }
      }
    }
    // drag spring
    if (ptr.held) {
      const b = ptr.held;
      const tx = ptr.x, ty = ptr.y;
      b.vx = (tx - b.x) * 22; b.vy = (ty - b.y) * 22;
      b.x += b.vx * dt; b.y += b.vy * dt;
    }
    // 6 solver iterations: walls, floor, circle-circle
    for (let it = 0; it < 6; it++) {
      for (const b of balls) {
        if (b.x < b.r) { b.x = b.r; if (b.vx < 0) b.vx *= -0.5; }
        if (b.x > W - b.r) { b.x = W - b.r; if (b.vx > 0) b.vx *= -0.5; }
        if (b.y > Hh - b.r) { b.y = Hh - b.r; if (b.vy > 0) b.vy *= -0.38; b.vx *= 0.985; }
      }
      for (let i = 0; i < balls.length; i++) for (let j = i + 1; j < balls.length; j++) {
        const a = balls[i], c = balls[j];
        const dx = c.x - a.x, dy = c.y - a.y, min = a.r + c.r;
        const d2 = dx * dx + dy * dy;
        if (d2 >= min * min || d2 === 0) continue;
        const d = Math.sqrt(d2), nx = dx / d, ny = dy / d, ov = min - d;
        const ia = a === ptr.held ? 0 : 1 / a.m, ic = c === ptr.held ? 0 : 1 / c.m, s = ia + ic;
        if (!s) continue;
        a.x -= nx * ov * ia / s; a.y -= ny * ov * ia / s;
        c.x += nx * ov * ic / s; c.y += ny * ov * ic / s;
        const rv = (c.vx - a.vx) * nx + (c.vy - a.vy) * ny;
        if (rv < 0) {
          const j2 = -(1 + 0.35) * rv / s;
          a.vx -= j2 * ia * nx; a.vy -= j2 * ia * ny;
          c.vx += j2 * ic * nx; c.vy += j2 * ic * ny;
        }
      }
    }
    ptr.vx *= 0.8; ptr.vy *= 0.8;
  };

  const draw = () => {
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, W, Hh);
    for (const b of balls) {
      const t = TONES[b.tone];
      const gr = g.createRadialGradient(b.x - b.r * 0.38, b.y - b.r * 0.42, b.r * 0.08, b.x, b.y, b.r);
      gr.addColorStop(0, t.fill[0]); gr.addColorStop(1, t.fill[1]);
      g.beginPath(); g.arc(b.x, b.y, b.r, 0, 7); g.fillStyle = gr; g.fill();
      if (t.edge) { g.lineWidth = 1; g.strokeStyle = t.edge; g.stroke(); }
      // gloss
      const gl = g.createRadialGradient(b.x - b.r * 0.35, b.y - b.r * 0.5, 0, b.x - b.r * 0.35, b.y - b.r * 0.5, b.r * 0.55);
      gl.addColorStop(0, b.tone === 'k' ? 'rgba(255,255,255,.28)' : 'rgba(255,255,255,.75)'); gl.addColorStop(1, 'rgba(255,255,255,0)');
      g.beginPath(); g.arc(b.x, b.y, b.r, 0, 7); g.fillStyle = gl; g.fill();
      // label, wrapped to fit
      const words = b.name.split(' ');
      let fs = Math.max(11, b.r * 0.3);
      g.font = `500 ${fs}px "Inter Tight Variable","Inter Tight",system-ui,sans-serif`;
      const widest = Math.max(...words.map(w => g.measureText(w).width));
      if (widest > b.r * 1.62) { fs *= (b.r * 1.62) / widest; g.font = `500 ${fs}px "Inter Tight Variable","Inter Tight",system-ui,sans-serif`; }
      g.fillStyle = t.text; g.textAlign = 'center'; g.textBaseline = 'middle';
      words.forEach((w, i) => g.fillText(w, b.x, b.y + (i - (words.length - 1) / 2) * fs * 1.1));
    }
  };

  if (RM) {
    build(false);
    // static: lay balls out in rows
    let x = 0, y = 0;
    balls.forEach(b => { if (x + b.r * 2 > W) { x = 0; y += b.r * 2.1; } b.x = x + b.r; b.y = y + b.r + 10; x += b.r * 2.1; });
    document.fonts.ready.then(draw);
    return;
  }

  const tick = () => {
    if (!running) return;
    const now = performance.now() / 1000;
    acc += Math.min(0.1, now - last); last = now;
    while (acc >= DT) { step(); acc -= DT; }
    draw();
  };
  gsap.ticker.add(tick);

  const on = (start) => {
    if (start === running) return;
    running = start; last = performance.now() / 1000; acc = 0;
  };
  // run only while the section is on screen; drop the balls when it arrives
  ScrollTrigger.create({
    trigger: sec, start: () => 'top ' + H() * 1.05 + 'px', end: () => '+=' + (H() * (1.05 + ctx.N('skills') / H() + 1)),
    onToggle: s => on(s.isActive),
    onEnter: () => { build(true); },
    onEnterBack: () => { build(true); }
  });
  build(true);
  document.fonts.ready.then(() => build(true));
  addEventListener('resize', () => { if (innerWidth !== W) build(false); });

  // input: mouse pushes, drag + throw with mouse or finger
  const pos = e => { const r = cv.getBoundingClientRect(); const p = e.touches ? e.touches[0] || e.changedTouches[0] : e; return { x: p.clientX - r.left, y: p.clientY - r.top }; };
  const hit = p => { for (let i = balls.length - 1; i >= 0; i--) { const b = balls[i]; if (Math.hypot(p.x - b.x, p.y - b.y) <= b.r) return b; } return null; };
  const move = p => { ptr.vx = (p.x - ptr.x) * 60; ptr.vy = (p.y - ptr.y) * 60; ptr.px = ptr.x; ptr.py = ptr.y; ptr.x = p.x; ptr.y = p.y; };
  const release = () => { if (ptr.held) { ptr.held.vx = Math.max(-2200, Math.min(2200, ptr.vx * 0.6)); ptr.held.vy = Math.max(-2200, Math.min(2200, ptr.vy * 0.6)); ptr.held = null; } ptr.down = false; };
  cv.addEventListener('mousemove', e => { ptr.touch = false; move(pos(e)); });
  cv.addEventListener('mouseleave', () => { ptr.x = ptr.y = -999; release(); });
  cv.addEventListener('mousedown', e => { const p = pos(e); move(p); const b = hit(p); if (b) { ptr.held = b; ptr.down = true; cv.style.cursor = 'grabbing'; } });
  addEventListener('mouseup', () => { release(); cv.style.cursor = ''; });
  cv.addEventListener('touchstart', e => {
    ptr.touch = true; const p = pos(e); move(p); ptr.vx = ptr.vy = 0;
    const b = hit(p);
    if (b) { ptr.held = b; e.preventDefault(); }       // only block page scroll when a ball is grabbed
  }, { passive: false });
  cv.addEventListener('touchmove', e => { if (ptr.held) { e.preventDefault(); move(pos(e)); } }, { passive: false });
  cv.addEventListener('touchend', release);
  cv.addEventListener('touchcancel', release);
}
