import { SALES } from './data.js';

// Sales dial, 0 to 100: a black hand turns to each stage, the white arc fills in,
// the big number in the centre changes and the stage text crossfades.
export function initSales(ctx) {
  const { gsap, $, H, RM } = ctx;
  const sec = $('#sales'), svg = $('#dial'), valEl = $('#sVal'), msBox = $('#sMs');
  const V0 = 0, V1 = 100, A0 = -150, SPAN = 300, R = 200;
  const ang = v => A0 + ((v - V0) / (V1 - V0)) * SPAN;
  const pt = (a, r) => { const t = a * Math.PI / 180; return [r * Math.sin(t), -r * Math.cos(t)]; };
  const arc = (a0, a1, r) => { const [x0, y0] = pt(a0, r), [x1, y1] = pt(a1, r); return `M${x0.toFixed(2)} ${y0.toFixed(2)} A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`; };

  let s = `<path d="${arc(A0, A0 + SPAN, R)}" fill="none" stroke="#0a0f1c" stroke-opacity=".22" stroke-width="2"/>`;
  s += `<path id="sArc" d="${arc(A0, A0 + SPAN, R)}" pathLength="1" fill="none" stroke="#ffffff" stroke-width="10" stroke-linecap="round" stroke-dasharray="1" stroke-dashoffset="1"/>`;
  for (let v = V0; v <= V1; v += 10) {
    const a = ang(v);
    let [x1, y1] = pt(a, R - 18), [x2, y2] = pt(a, R + 4);
    s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#0a0f1c" stroke-width="2"/>`;
    const [lx, ly] = pt(a, R + 30);
    s += `<text x="${lx}" y="${ly}" font-family="Space Mono,monospace" font-size="11" letter-spacing="1" fill="#0a0f1c" text-anchor="middle" dominant-baseline="middle">${v}</text>`;
    if (v < V1) for (let q = 1; q < 4; q++) {
      const aq = ang(v + q * 2.5); [x1, y1] = pt(aq, R - 8); [x2, y2] = pt(aq, R + 2);
      s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#0a0f1c" stroke-opacity=".55" stroke-width="1"/>`;
    }
  }
  s += `<g id="sHand"><line x1="0" y1="-96" x2="0" y2="${-(R - 22)}" stroke="#0a0f1c" stroke-width="3" stroke-linecap="round"/><circle cx="0" cy="${-(R - 22)}" r="6" fill="#0a0f1c"/><circle cy="-96" r="5" fill="#0a0f1c"/></g>`;
  svg.innerHTML = s;
  const hand = $('#sHand'), arcEl = $('#sArc');

  const items = SALES.map(m => {
    const el = document.createElement('div');
    el.className = 'ms';
    el.innerHTML = `<p class="mono">${m.period}</p><h3>${m.title}</h3><p class="place">${m.place}</p><p>${m.line}</p>`;
    msBox.append(el);
    return el;
  });

  const P = { v: V0 };
  const paint = () => {
    const a = ang(P.v);
    hand.setAttribute('transform', `rotate(${a})`);
    arcEl.setAttribute('stroke-dashoffset', 1 - (a - A0) / SPAN);
    valEl.textContent = String(Math.round(P.v));
  };
  paint();

  if (RM) {
    items.forEach(e => (e.style.opacity = 1));
    P.v = V1; paint();
    return;
  }

  // the dial plays by itself: every few seconds the hand turns to the next stage
  const dots = document.createElement('div');
  dots.className = 's-dots';
  msBox.parentElement.append(dots);
  const btns = SALES.map((m, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.setAttribute('aria-label', 'Show stage ' + (i + 1) + ': ' + m.title);
    b.addEventListener('click', () => show(i));
    dots.append(b);
    return b;
  });
  let idx = -1, paused = false, last = performance.now();
  const show = i => {
    const first = idx < 0;
    idx = ((i % SALES.length) + SALES.length) % SALES.length;
    last = performance.now();
    btns.forEach((b, j) => b.classList.toggle('on', j === idx));
    items.forEach((el, j) => {
      gsap.killTweensOf(el);
      if (j === idx) gsap.fromTo(el, { opacity: first ? 1 : 0, y: first ? 0 : 20 }, { opacity: 1, y: 0, duration: 0.6, delay: first ? 0 : 0.25, ease: 'power2.out' });
      else gsap.to(el, { opacity: 0, y: -16, duration: 0.3 });
    });
    gsap.to(P, { v: SALES[idx].v, duration: first ? 0.01 : 1.5, ease: 'power2.inOut', overwrite: true, onUpdate: paint });
  };
  show(0);
  sec.addEventListener('pointerenter', () => { if (matchMedia('(hover:hover)').matches) paused = true; });
  sec.addEventListener('pointerleave', () => { paused = false; last = performance.now(); });
  const onScreen = () => { const y = scrollY, top = ctx.secTop('sales'); return y > top - H() * 0.5 && y < top + H() * 1.1 + ctx.N('sales'); };
  let wasOn = false;
  gsap.ticker.add(() => {
    const on = onScreen();
    if (on && !wasOn) { show(0); }   // start from the first stage when the section arrives
    wasOn = on;
    if (on && !paused && !document.hidden && performance.now() - last > 3800) show(idx + 1);
  });
}
