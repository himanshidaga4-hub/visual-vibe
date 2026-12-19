import { SERVICES } from './data.js';
import { makeScreen } from './screens.js';

// Gallery as a grid. The section stays pinned while the grid glides up, so every photo is seen.
// Photos come from the admin panel (/api/gallery). Until some are uploaded, tiles are drawn
// from the service previews.
export function initGallery(ctx) {
  const { gsap, ScrollTrigger, $, H, RM } = ctx;
  const sec = $('#gallery'), track = $('#gTrack'), view = $('.g-viewport', sec), num = $('#gNum');
  const mobile = innerWidth < 800;
  const pad = n => String(n).padStart(2, '0');
  let tl = null;

  const card = (i, title, caption) => {
    const f = document.createElement('figure');
    f.className = 'g-card b' + (i % 8);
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
        img.loading = i < 6 ? 'eager' : 'lazy'; img.decoding = 'async'; img.draggable = false;
        box.append(img);
      });
    } else {
      SERVICES.forEach((sv, i) => {
        const box = card(i, sv.title, sv.line);
        const sc = makeScreen(sv.kind, mobile ? 480 : 640, mobile ? 300 : 400, '');
        sc.draw(2.4);
        sc.canvas.setAttribute('role', 'img'); sc.canvas.setAttribute('aria-label', sv.title + ' preview');
        box.append(sc.canvas);
      });
    }
    num.textContent = pad(track.children.length);
  };

  const overflow = () => Math.max(0, track.scrollHeight - view.clientHeight);

  // pin length follows the grid height, so the whole grid scrolls through
  const fit = () => {
    if (RM) return;
    const need = Math.max(70, Math.round(((overflow() + H() * 0.55) / H()) * 100));
    if (+sec.dataset.n === need) return false;
    sec.dataset.n = need;
    const gap = sec._gap;
    if (gap) gap.style.height = `calc(var(--vh) * ${need})`;
    return true;
  };

  const build = () => {
    if (RM) return;
    if (tl) { tl.scrollTrigger?.kill(); tl.kill(); gsap.set(track, { clearProps: 'transform' }); }
    const cards = [...track.children];
    tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: sec, start: 'top top', end: () => '+=' + ctx.N('gallery'), scrub: 0.7, invalidateOnRefresh: true }
    });
    tl.fromTo(cards, { opacity: 0, y: 46, scale: 0.95 }, { opacity: 1, y: 0, scale: 1, duration: 0.18, stagger: { each: Math.min(0.05, 0.3 / cards.length) }, ease: 'power2.out' }, 0);
    tl.to(track, { y: () => -overflow(), duration: 0.8, ease: 'none' }, 0.2);
  };

  render([]);
  if (!RM) { fit(); build(); }

  fetch('/api/gallery', { headers: { Accept: 'application/json' } })
    .then(r => (r.ok ? r.json() : []))
    .then(list => {
      if (!Array.isArray(list) || !list.length) return;
      render(list);
      if (RM) return;
      fit(); build();
      // wait a moment for images so the height is right, then refresh the pin lengths
      requestAnimationFrame(() => ScrollTrigger.refresh());
      setTimeout(() => { if (fit()) { build(); ScrollTrigger.refresh(); } }, 900);
    })
    .catch(() => {});

  if (RM) return;
  setTimeout(() => { if (fit()) { build(); ScrollTrigger.refresh(); } }, 1200);
  let rt;
  addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (fit()) { build(); ScrollTrigger.refresh(); } }, 250); });
  gsap.fromTo('.g-head,.g-viewport,.g-hint', { opacity: 0 }, { opacity: 1, ease: 'none', scrollTrigger: { trigger: sec, start: () => 'top ' + H() * 0.8 + 'px', end: 'top top', scrub: true } });
}
