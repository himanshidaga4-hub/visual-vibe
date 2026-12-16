import { SALES } from './data.js';

// Sales dial, 0 to 100: a black hand turns to each stage, the white arc fills in,
// the big number in the centre changes and the stage text crossfades.
export function initSales(ctx) {
  const { gsap, $, RM } = ctx;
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

  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: sec, start: 'top top', end: () => '+=' + ctx.N('sales'), scrub: 0.7, invalidateOnRefresh: true },
    onUpdate: paint
  });
  SALES.forEach((m, i) => {
    if (i > 0) {
      tl.to(items[i - 1], { opacity: 0, y: -16, duration: 0.18 }, i);
      tl.to(P, { v: m.v, duration: 0.5, ease: 'power2.inOut' }, i);
    }
    tl.fromTo(items[i], { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.25, ease: 'power2.out' }, i === 0 ? 0 : i + 0.28);
  });
  tl.to({}, { duration: 0.001 }, SALES.length);
}
