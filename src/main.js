import '@fontsource-variable/newsreader/wght.css';
import '@fontsource-variable/newsreader/wght-italic.css';
import '@fontsource-variable/inter-tight/wght.css';
import '@fontsource/space-mono/400.css';
import '@fontsource/space-mono/700.css';
import '@fontsource/mrs-saint-delafield/400.css';
import './style.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { initHero } from './hero.js';
import { initDoor } from './door.js';
import { initWork } from './work.js';
import { initCore } from './core.js';
import { initSkills } from './skills.js';
import { initContact } from './contact.js';
import { initGallery } from './gallery.js';
import { initSales } from './sales.js';
import { initForms } from './forms.js';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
if (RM) document.documentElement.classList.add('rm');

// stable viewport unit (no jumps when mobile toolbars hide)
let lastW = 0;
const setVH = () => {
  if (innerWidth !== lastW || !document.documentElement.style.getPropertyValue('--vh')) {
    lastW = innerWidth;
    document.documentElement.style.setProperty('--vh', innerHeight / 100 + 'px');
  }
};
setVH();
const H = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--vh')) * 100 || innerHeight;

// rise arcs (SVG, wide soft upward curve)
$$('.rise').forEach(r => {
  r.innerHTML = '<svg viewBox="0 0 1440 260" preserveAspectRatio="none" aria-hidden="true"><path d="M0 261 Q720 -262 1440 261 Z"/></svg>';
});

import logoRaw from './logo.svg?raw';
const logoLight = logoRaw.replace(/fill="#fff"/g, 'fill="var(--lf)"').replace(/fill="#231f20"/g, 'fill="var(--ld)"').replace(/stroke="#fff"/g, 'stroke="var(--lf)"');
$$('.logo').forEach(e => (e.innerHTML = logoLight));
$('#heroLogo').innerHTML = logoLight;
$('#frameLogo').innerHTML = logoLight;
const secs = $$('.sec');
const ctx = { gsap, ScrollTrigger, $, $$, H, RM, lenis: null, secs, pins: {}, setTheme: null };

// scroll-length gaps and pins
secs.forEach(sec => {
  const n = +sec.dataset.n;
  if (!RM && n > 0) {
    const g = document.createElement('div');
    g.className = 'gap';
    g.style.height = `calc(var(--vh) * ${n})`;
    sec.after(g);
  }
});

let lenis = null;
if (!RM) {
  lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
ctx.lenis = lenis;
const scrollTo = (y, o = {}) => lenis ? lenis.scrollTo(y, { duration: 1.8, easing: t => 1 - Math.pow(1 - t, 4), ...o }) : scrollTo_(y);
const scrollTo_ = y => window.scrollTo({ top: y, behavior: 'auto' });
ctx.scrollTo = scrollTo;

// pin + rise/sink for each section
const pinFor = (sec) => {
  const n = +sec.dataset.n;
  return {
    start: () => ScrollTrigger.create({ trigger: sec, start: 'top top' }).start,
    n
  };
};
if (!RM) {
  secs.forEach((sec, i) => {
    const n = +sec.dataset.n;
    const last = i === secs.length - 1;
    if (!last) {
      ScrollTrigger.create({
        trigger: sec, start: 'top top', end: () => '+=' + H() * (n / 100 + 1),
        pin: true, pinSpacing: false, anticipatePin: 1, id: 'pin-' + sec.id
      });
    }
    if (i > 0) {
      const prev = secs[i - 1];
      gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: sec, start: () => 'top ' + H() * 1.26 + 'px', end: 'top top', scrub: true }
      }).to($('.stage', prev), { scale: 0.92, transformOrigin: '50% 50%' }, 0)
        .to($('.dim', prev), { opacity: 0.65 }, 0);
    }
  });
}

// section start position in the document (for menu jumps)
const secTop = id => {
  const sec = $('#' + id);
  const prevBottom = (() => {
    let y = 0;
    for (const s of secs) {
      if (s === sec) return y;
      y += H() + (+s.dataset.n / 100) * H();
    }
    return y;
  })();
  return prevBottom;
};
ctx.secTop = secTop;
ctx.N = id => (+$('#' + id).dataset.n / 100) * H();

// theme for the top bar
const bar = $('#bar');
let whyProgress = 0;
ctx.setWhyProgress = p => { whyProgress = p; themeFor(); };
const themeFor = () => {
  const y = scrollY, h = H();
  let cur = secs[0];
  secs.forEach(s => { if (y >= secTop(s.id) - h * 0.92 + 0) cur = s; });
  // the section currently covering the top edge
  let id = secs[0].id;
  secs.forEach(s => { if (y + 60 >= secTop(s.id)) id = s.id; });
  let dark; // true => dark ink text
  if (id === 'why') dark = whyProgress < 0.05 || (whyProgress > 0.62 && whyProgress < 0.86);
  else dark = id === 'skills' || id === 'sales';
  bar.dataset.theme = dark ? 'dark' : 'light';
  $$('.menu a').forEach(a => a.classList.remove('on'));
  const map = { why: whyProgress > 0.62 && whyProgress < 0.86 ? 'about' : '', work: 'services', core: 'expertise', gallery: 'gallery', skills: 'toolbox', sales: 'sales', contact: 'contact' };
  if (map[id]) $(`.menu a[data-go="${map[id]}"]`)?.classList.add('on');
};
if (!RM) ScrollTrigger.create({ start: 0, end: 'max', onUpdate: themeFor });
else bar.dataset.theme = 'light';

// init modules
initForms(ctx);
const mods = [initHero, initDoor, initWork, initCore, initGallery, initSkills, initSales, initContact];
mods.forEach(m => m(ctx));

// menu jumps to the right point inside each pinned section
const targets = () => ({
  top: 0,
  about: secTop('why') + ctx.N('why') * 0.74,
  services: secTop('work') + ctx.N('work') * 0.01,
  expertise: secTop('core') + ctx.N('core') * 0.02,
  gallery: secTop('gallery') + ctx.N('gallery') * 0.02,
  toolbox: secTop('skills') + ctx.N('skills') * 0.5,
  sales: secTop('sales') + ctx.N('sales') * 0.02,
  contact: secTop('contact')
});
ctx.targets = targets;
document.addEventListener('click', e => {
  const a = e.target.closest('[data-go]');
  if (!a) return;
  e.preventDefault();
  if (RM) {
    const idm = { about: 'why', services: 'work', expertise: 'core', gallery: 'gallery', toolbox: 'skills', sales: 'sales', contact: 'contact', top: 'hero' }[a.dataset.go];
    document.getElementById(idm)?.scrollIntoView();
    return;
  }
  scrollTo(targets()[a.dataset.go]);
});

addEventListener('resize', () => { setVH(); });
document.fonts.ready.then(() => {
  ScrollTrigger.refresh();
  document.body.classList.remove('loading');
  ctx.onReady?.();
});
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
scrollTo_(0);
