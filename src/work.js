import { SERVICES } from './data.js';
import { makeScreen } from './screens.js';

export function initWork(ctx) {
  const { gsap, ScrollTrigger, $, $$, H, RM } = ctx;
  const sec = $('#work'), reel = $('#reel');
  const mobile = innerWidth < 800;

  const films = SERVICES.map(s => {
    const el = document.createElement('div');
    el.className = 'film';
    el.innerHTML = `<div class="fv"></div><div class="rf"><canvas width="320" height="180"></canvas></div>`;
    reel.append(el);
    const sc = makeScreen(s.kind, mobile ? 480 : 640, mobile ? 270 : 360, '');
    sc.canvas.setAttribute('role', 'img'); sc.canvas.setAttribute('aria-label', s.title + ' preview');
    $('.fv', el).append(sc.canvas);
    const c = $('.rf canvas', el);
    return { el, sc, c, g: c.getContext('2d'), near: false };
  });

  const kind = $('#wKind'), title = $('#wTitle'), line = $('#wLine'), num = $('#wNum'), info = $('.w-info'), link = $('#wWatch');
  let cur = -1;
  const setInfo = i => {
    if (i === cur) return;
    cur = i;
    num.textContent = String(i + 1).padStart(2, '0');
    gsap.killTweensOf(info);
    gsap.to(info, { opacity: 0, y: 8, duration: 0.18, onComplete: () => {
      kind.textContent = 'Service ' + String(i + 1).padStart(2, '0');
      title.textContent = SERVICES[i].title; line.textContent = SERVICES[i].line;
      gsap.to(info, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' });
    } });
  };
  setInfo(0);
  link.addEventListener('click', () => ctx.openEnquiry(SERVICES[Math.max(0, cur)].title));
  const exploreCur = () => ctx.openService(Math.max(0, cur));
  title.addEventListener('click', exploreCur);
  title.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); exploreCur(); } });

  if (RM) { films.forEach((f, i) => { f.sc.draw(2); f.el.addEventListener('click', () => ctx.openService(i)); }); return; }

  const P = { p: 0 };
  const place = () => {
    const fw = films[0].el.offsetWidth, p = P.p;
    films.forEach((f, i) => {
      const d = i - p, a = Math.max(-1, Math.min(1, d)), ad = Math.abs(d);
      f.el.style.transform = `translate3d(${d * fw * 1.14}px,0,${-Math.pow(Math.abs(a), 1.2) * 260}px) rotateY(${a * 56}deg) scale(${1 - Math.abs(a) * 0.1})`;
      f.el.style.opacity = ad > 2.2 ? 0 : 1 - Math.min(1, ad) * 0.5;
      f.el.style.visibility = ad > 2.2 ? 'hidden' : 'visible';
      f.near = ad < 1.4;
    });
    const i = Math.max(0, Math.min(films.length - 1, Math.round(p)));
    setInfo(i);
  };
  place();

  // the reel plays by itself; arrows and swipe move it by hand
  const total = films.length;
  let idx = 0, paused = false, last = performance.now();
  const goTo = (i, dur = 1.2) => {
    idx = ((i % total) + total) % total;
    last = performance.now();
    gsap.to(P, { p: idx, duration: dur, ease: 'power2.inOut', overwrite: true, onUpdate: place });
  };
  $('#wNext').addEventListener('click', () => goTo(idx + 1, 0.9));
  $('#wPrev').addEventListener('click', () => goTo(idx - 1, 0.9));
  const hold = $$('.reel, .w-info, .w-side', sec);
  hold.forEach(el => {
    el.addEventListener('pointerenter', () => { if (matchMedia('(hover:hover)').matches) paused = true; });
    el.addEventListener('pointerleave', () => { paused = false; last = performance.now(); });
  });
  // side to side: drag (mouse or finger), sideways wheel / trackpad; a plain click opens the service
  let sx = null, sy = 0, moved = false;
  reel.addEventListener('pointerdown', e => { sx = e.clientX; sy = e.clientY; moved = false; reel.classList.add('drag'); });
  reel.addEventListener('pointermove', e => { if (sx !== null && Math.abs(e.clientX - sx) > 6) moved = true; });
  const endDrag = e => {
    reel.classList.remove('drag');
    if (sx === null) return;
    const dx = e.clientX - sx; sx = null;
    if (Math.abs(dx) > 45) { goTo(idx + (dx < 0 ? 1 : -1), 0.9); return; }
    if (moved || e.type === 'pointercancel') return;
    const film = e.target.closest && e.target.closest('.film');
    const k = film ? films.findIndex(f => f.el === film) : -1;
    if (k === idx) ctx.openService(idx);
    else if (k >= 0) goTo(k, 0.9);
  };
  reel.addEventListener('pointerup', endDrag);
  reel.addEventListener('pointercancel', endDrag);
  let wheelAt = 0;
  reel.addEventListener('wheel', e => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 8) return;
    e.preventDefault();
    const now = performance.now();
    if (now - wheelAt < 650) return;
    wheelAt = now;
    goTo(idx + (e.deltaX > 0 ? 1 : -1), 0.8);
  }, { passive: false });
  reel.tabIndex = 0;
  reel.setAttribute('aria-label', 'Services. Use the arrow keys, drag sideways, or click a service to explore it.');
  reel.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); goTo(idx + 1, 0.8); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(idx - 1, 0.8); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ctx.openService(idx); }
  });
  const onScreen = () => { const y = scrollY, top = ctx.secTop('work'); return y > top - H() * 0.6 && y < top + H() * 1.1; };
  gsap.ticker.add(() => {
    if (!paused && !document.hidden && onScreen() && performance.now() - last > 4200) goTo(idx + 1);
  });

  gsap.fromTo(reel, { y: () => H() * 0.35, opacity: 0.2 }, { y: 0, opacity: 1, ease: 'power2.out', scrollTrigger: { trigger: sec, start: () => 'top ' + H() * 1.2 + 'px', end: 'top top', scrub: true } });
  gsap.fromTo('.w-head,.w-info', { opacity: 0 }, { opacity: 1, ease: 'none', scrollTrigger: { trigger: sec, start: () => 'top ' + H() * 0.8 + 'px', end: 'top top', scrub: true } });

  let frame = 0, T = 0;
  gsap.ticker.add((t, dt) => {
    const y = scrollY, top = ctx.secTop('work');
    if (y < top - H() * 1.1 || y > top + H() * 1.2) return;
    T += dt / 1000; frame++;
    if (frame & 1) return;
    films.forEach((f, i) => {
      if (!f.near) return;
      f.sc.draw(T + i);
      f.g.drawImage(f.sc.canvas, 0, 0, 320, 180);
    });
  });
}
