import { SERVICES } from './data.js';
import { makeScreen } from './screens.js';

// Pinned horizontal gallery. Photos come from the admin panel (/api/gallery).
// Until some are uploaded, tiles are drawn from the service previews.
export function initGallery(ctx) {
  const { gsap, ScrollTrigger, $, H, RM } = ctx;
  const sec = $('#gallery'), track = $('#gTrack'), num = $('#gNum'), tot = $('#gTot');
  const mobile = innerWidth < 800;
  const pad = n => String(n).padStart(2, '0');
  let count = 0;

  const card = (i, title, caption) => {
    const f = document.createElement('figure');
    f.className = 'g-card';
    f.innerHTML = '<div class="g-img"></div><figcaption><span class="mono"></span><b></b><small></small></figcaption>';
    $('.mono', f).textContent = pad(i + 1);
    $('b', f).textContent = title || '';
    $('small', f).textContent = caption || '';
    track.append(f);
    return $('.g-img', f);
  };

  const render = list => {
    track.innerHTML = '';
    if (list.length) {
      list.forEach((it, i) => {
        const box = card(i, it.title, it.caption);
        const img = new Image();
        img.src = it.url; img.alt = it.title || 'Visual Vibe gallery photo';
        img.loading = i < 3 ? 'eager' : 'lazy'; img.decoding = 'async'; img.draggable = false;
        box.append(img);
      });
    } else {
      SERVICES.forEach((sv, i) => {
        const box = card(i, sv.title, sv.line);
        const sc = makeScreen(sv.kind, mobile ? 480 : 640, mobile ? 270 : 360, '');
        sc.draw(2.4);
        sc.canvas.setAttribute('role', 'img'); sc.canvas.setAttribute('aria-label', sv.title + ' preview');
        box.append(sc.canvas);
      });
    }
    count = Math.max(1, track.children.length);
    tot.textContent = ' / ' + pad(count);
    num.textContent = '01';
  };

  render([]);
  fetch('/api/gallery', { headers: { Accept: 'application/json' } })
    .then(r => (r.ok ? r.json() : []))
    .then(list => {
      if (!Array.isArray(list) || !list.length) return;
      render(list);
      if (!RM) requestAnimationFrame(() => ScrollTrigger.refresh());
    })
    .catch(() => {});

  if (RM) return;

  gsap.to(track, {
    x: () => -Math.max(0, track.scrollWidth - innerWidth),
    ease: 'none',
    scrollTrigger: {
      trigger: sec, start: 'top top', end: () => '+=' + ctx.N('gallery'), scrub: 0.7, invalidateOnRefresh: true,
      onUpdate: self => { num.textContent = pad(Math.min(count, Math.round(self.progress * (count - 1)) + 1)); }
    }
  });
  gsap.fromTo('.g-head,.g-viewport,.g-hint', { opacity: 0 }, { opacity: 1, ease: 'none', scrollTrigger: { trigger: sec, start: () => 'top ' + H() * 0.8 + 'px', end: 'top top', scrub: true } });
}
