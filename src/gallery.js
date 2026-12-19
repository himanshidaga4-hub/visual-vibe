import { SERVICES } from './data.js';
import { makeScreen } from './screens.js';

// Gallery as a bento grid: tiles of different sizes that fill one screen, so nothing needs scrolling.
// Eight tiles fit on a page; with more photos, the arrows turn the page.
// Photos come from the admin panel (/api/gallery). Until some are uploaded, the tiles are drawn
// from the service previews.
const DESK = { cols: 4, rows: 4, per: 8, spans: {
  1: [[4, 4]],
  2: [[2, 4], [2, 4]],
  3: [[2, 4], [2, 2], [2, 2]],
  4: [[2, 2], [2, 2], [2, 2], [2, 2]],
  5: [[2, 2], [2, 2], [1, 2], [1, 2], [2, 2]],
  6: [[2, 2], [1, 2], [1, 2], [2, 1], [2, 1], [4, 1]],
  7: [[2, 2], [1, 1], [1, 1], [2, 1], [1, 2], [3, 1], [3, 1]],
  8: [[2, 2], [1, 1], [1, 1], [2, 1], [1, 2], [2, 1], [1, 1], [3, 1]]
} };
const MOB = { cols: 2, rows: 5, per: 6, spans: {
  1: [[2, 5]],
  2: [[2, 3], [2, 2]],
  3: [[2, 2], [2, 2], [2, 1]],
  4: [[2, 2], [1, 2], [1, 2], [2, 1]],
  5: [[2, 2], [1, 1], [1, 1], [2, 1], [2, 1]],
  6: [[2, 2], [1, 1], [1, 1], [1, 2], [1, 1], [1, 1]]
} };

export function initGallery(ctx) {
  const { gsap, ScrollTrigger, $, H, RM } = ctx;
  const sec = $('#gallery'), track = $('#gTrack'), num = $('#gNum'), pager = $('#gPager'), pageEl = $('#gPage');
  const mobile = innerWidth < 800;
  const L = mobile ? MOB : DESK;
  const pad = n => String(n).padStart(2, '0');
  let items = [], page = 0, entered = RM, busy = false;
  const pages = () => Math.max(1, Math.ceil(items.length / L.per));

  const fill = (box, it, i, span) => {
    if (it.url) {
      const img = new Image();
      img.src = it.url; img.alt = it.title || 'Visual Vibe gallery photo';
      img.loading = 'lazy'; img.decoding = 'async'; img.draggable = false;
      box.append(img);
    } else {
      const sc = makeScreen(it.kind, 640, 400, '');
      box.classList.add('ph');
      box.parentElement && box.parentElement.classList.add('ph');
      sc.draw(2.4);
      sc.canvas.setAttribute('role', 'img'); sc.canvas.setAttribute('aria-label', it.title + ' preview');
      box.append(sc.canvas);
    }
  };

  const draw = () => {
    track.innerHTML = '';
    const slice = items.slice(page * L.per, page * L.per + L.per);
    const sp = L.spans[slice.length] || [];
    track.style.setProperty('--gc', L.cols);
    track.style.setProperty('--gr', L.rows);
    slice.forEach((it, k) => {
      const f = document.createElement('figure');
      f.className = 'g-card';
      f.style.gridColumn = 'span ' + sp[k][0];
      f.style.gridRow = 'span ' + sp[k][1];
      f.innerHTML = '<div class="g-img"></div><figcaption><span class="mono"></span><b></b><small></small></figcaption>';
      $('.mono', f).textContent = pad(page * L.per + k + 1);
      $('b', f).textContent = it.title || '';
      $('small', f).textContent = it.caption || '';
      fill($('.g-img', f), it, k, sp[k]);
      if (!it.url) f.classList.add('ph');
      track.append(f);
    });
    pager.hidden = pages() < 2;
    pageEl.textContent = (page + 1) + ' / ' + pages();
    num.textContent = pad(items.filter(i => i.url).length);
    if (!RM) {
      const cards = [...track.children];
      if (entered) gsap.fromTo(cards, { opacity: 0, y: 30, scale: 0.95 }, { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.06, ease: 'power2.out', clearProps: 'transform,opacity' });
      else gsap.set(cards, { opacity: 0 });
    }
  };

  const turn = d => {
    if (busy || pages() < 2) return;
    busy = true;
    const cards = [...track.children];
    gsap.to(cards, { opacity: 0, y: -20, duration: 0.25, stagger: 0.02, onComplete: () => {
      page = (page + d + pages()) % pages();
      draw();
      setTimeout(() => (busy = false), 450);
    } });
  };
  $('#gNext').addEventListener('click', () => turn(1));
  $('#gPrev').addEventListener('click', () => turn(-1));

  const setItems = list => {
    items = list.length ? list : SERVICES.map(s => ({ kind: s.kind, title: s.title, caption: s.line }));
    page = 0;
    draw();
  };

  setItems([]);
  if (!RM) {
    ScrollTrigger.create({ trigger: sec, start: 'top 75%', once: true, onEnter: () => {
      entered = true;
      gsap.fromTo([...track.children], { opacity: 0, y: 40, scale: 0.95 }, { opacity: 1, y: 0, scale: 1, duration: 0.7, stagger: 0.07, ease: 'power2.out', clearProps: 'transform,opacity' });
    } });
    gsap.fromTo('.g-head', { opacity: 0 }, { opacity: 1, ease: 'none', scrollTrigger: { trigger: sec, start: () => 'top ' + H() * 0.8 + 'px', end: 'top top', scrub: true } });
  }

  let rt;
  addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (!items.some(i => i.url)) draw(); }, 300); });

  fetch('/api/gallery', { headers: { Accept: 'application/json' } })
    .then(r => (r.ok ? r.json() : []))
    .then(list => { if (Array.isArray(list) && list.length) setItems(list); })
    .catch(() => {});
}
