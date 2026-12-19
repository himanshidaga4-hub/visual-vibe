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
  $('#wExplore').addEventListener('click', () => ctx.openService(Math.max(0, cur)));

  if (RM) { films.forEach(f => f.sc.draw(2)); return; }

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
  const hold = $$('.reel, .w-info, .w-arrows', sec);
  hold.forEach(el => {
    el.addEventListener('pointerenter', () => { if (matchMedia('(hover:hover)').matches) paused = true; });
    el.addEventListener('pointerleave', () => { paused = false; last = performance.now(); });
  });
  let sx = null;
  reel.addEventListener('pointerdown', e => { sx = e.clientX; });
  reel.addEventListener('pointerup', e => {
    if (sx === null) return;
    const dx = e.clientX - sx; sx = null;
    if (Math.abs(dx) > 45) goTo(idx + (dx < 0 ? 1 : -1), 0.9);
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
