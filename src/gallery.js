import { SERVICES } from './data.js';
import { makeScreen } from './screens.js';

// Gallery as a mosaic grid (7 columns): tiles of different sizes that fill one screen, so nothing needs scrolling.
// Fourteen tiles fit on a page; with more photos, the arrows turn the page.
// Photos come from the admin panel (/api/gallery). Until some are uploaded, the tiles are drawn
// from the service previews.
const DESK = { cols: 7, rows: 4, per: 14 };
const MOB = { cols: 2, rows: 5, per: 6 };

// Cut the grid (cols x rows) into exactly n rectangles, so every page is a full mosaic with no gaps.
// The largest piece is always cut across its longer side, with a slightly different split each time.
const RATIO = [0.5, 0.42, 0.58, 0.46, 0.54];
function mosaic(cols, rows, n) {
  const rects = [{ c: 1, r: 1, w: cols, h: rows }];
  let k = 0;
  while (rects.length < n) {
    rects.sort((a, b) => b.w * b.h - a.w * a.h);
    const t = rects.find(x => x.w > 1 || x.h > 1);
    if (!t) break;
    rects.splice(rects.indexOf(t), 1);
    const ratio = RATIO[k++ % RATIO.length];
    if (t.w >= t.h || t.h === 1) {
      const cut = Math.min(t.w - 1, Math.max(1, Math.round(t.w * ratio)));
      rects.push({ c: t.c, r: t.r, w: cut, h: t.h }, { c: t.c + cut, r: t.r, w: t.w - cut, h: t.h });
    } else {
      const cut = Math.min(t.h - 1, Math.max(1, Math.round(t.h * ratio)));
      rects.push({ c: t.c, r: t.r, w: t.w, h: cut }, { c: t.c, r: t.r + cut, w: t.w, h: t.h - cut });
    }
  }
  return rects.sort((a, b) => a.r - b.r || a.c - b.c);
}

export function initGallery(ctx) {
  const { gsap, ScrollTrigger, $, H, RM } = ctx;
  const sec = $('#gallery'), track = $('#gTrack'), num = $('#gNum'), pager = $('#gPager'), pageEl = $('#gPage');
  const mobile = innerWidth < 800;
  const L = mobile ? MOB : DESK;
  const pad = n => String(n).padStart(2, '0');
  let items = [], page = 0, entered = RM, busy = false, lbIdx = 0;
  const pages = () => Math.max(1, Math.ceil(items.length / L.per));

  // Full-size Gallery Lightbox modal (reuses ctx.modal)
  const lb = document.createElement('div');
  lb.className = 'modal gal-modal';
  lb.hidden = true;
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-modal', 'true');
  lb.setAttribute('aria-labelledby', 'galLbTitle');
  lb.innerHTML = `<div class="m-back" data-close></div>
    <div class="m-card wide gal-m-card" data-lenis-prevent>
      <button class="m-x" type="button" data-close aria-label="Close">×</button>
      <div class="gal-m-stage" id="galLbStage">
        <button class="gal-nav l" id="galLbPrev" type="button" aria-label="Previous photo">←</button>
        <div class="gal-m-media" id="galLbMedia"></div>
        <button class="gal-nav r" id="galLbNext" type="button" aria-label="Next photo">→</button>
      </div>
      <div class="gal-m-foot">
        <div>
          <p class="mono gal-m-num" id="galLbNum"></p>
          <h2 id="galLbTitle"></h2>
          <p class="m-sub gal-m-cap" id="galLbCap"></p>
        </div>
      </div>
    </div>`;
  document.body.append(lb);
  lb.addEventListener('click', e => { if (e.target.closest('[data-close]')) ctx.modal.close(); });

  const showLb = idx => {
    if (!items.length) return;
    lbIdx = (idx + items.length) % items.length;
    const it = items[lbIdx];
    const media = $('#galLbMedia', lb);
    media.replaceChildren();
    if (it.url) {
      const im = new Image();
      im.src = it.url;
      im.alt = it.title || 'Visual Vibe gallery photo';
      im.decoding = 'async';
      media.append(im);
    } else {
      const sc = makeScreen(it.kind, 960, 600, '');
      sc.draw(2.4);
      sc.canvas.setAttribute('role', 'img');
      sc.canvas.setAttribute('aria-label', (it.title || 'Preview') + ' preview');
      media.append(sc.canvas);
    }
    $('#galLbNum', lb).textContent = pad(lbIdx + 1) + ' / ' + pad(items.length);
    $('#galLbTitle', lb).textContent = it.title || 'Gallery Photo';
    const capEl = $('#galLbCap', lb);
    capEl.textContent = it.caption || '';
    capEl.hidden = !it.caption;
    const single = items.length < 2;
    $('#galLbPrev', lb).hidden = single;
    $('#galLbNext', lb).hidden = single;
  };
  const openLb = idx => { showLb(idx); ctx.modal.open(lb); };
  $('#galLbPrev', lb).addEventListener('click', () => showLb(lbIdx - 1));
  $('#galLbNext', lb).addEventListener('click', () => showLb(lbIdx + 1));
  document.addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'ArrowLeft') showLb(lbIdx - 1);
    else if (e.key === 'ArrowRight') showLb(lbIdx + 1);
  });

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
    const sp = mosaic(L.cols, L.rows, slice.length);
    track.style.setProperty('--gc', L.cols);
    track.style.setProperty('--gr', L.rows);
    slice.forEach((it, k) => {
      const absIdx = page * L.per + k;
      const f = document.createElement('figure');
      f.className = 'g-card';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Open photo: ' + (it.title || 'Gallery photo ' + (absIdx + 1)));
      f.style.gridColumn = sp[k].c + ' / span ' + sp[k].w;
      f.style.gridRow = sp[k].r + ' / span ' + sp[k].h;
      f.innerHTML = '<div class="g-img"></div><figcaption><span class="mono"></span><b></b><small></small></figcaption>';
      $('.mono', f).textContent = pad(absIdx + 1);
      $('b', f).textContent = it.title || '';
      $('small', f).textContent = it.caption || '';
      fill($('.g-img', f), it, k, sp[k]);
      if (!it.url) f.classList.add('ph');
      f.addEventListener('click', () => openLb(absIdx));
      f.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLb(absIdx); } });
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
