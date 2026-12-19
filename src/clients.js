// Our Clients: client logos (managed in admin) and feedback approved in admin.
export function initClients(ctx) {
  const { gsap, ScrollTrigger, $, $$, H, RM } = ctx;
  const sec = $('#clients'), logos = $('#clLogos'), quotes = $('#clQuotes');
  const max = innerWidth < 800 ? 2 : 6;
  let tl = null;

  const render = (clients, feedback) => {
    logos.innerHTML = '';
    logos.hidden = !clients.length;
    clients.forEach(c => {
      const d = document.createElement('div');
      d.className = 'cl-logo';
      if (c.logo) { d.classList.add('has-img'); const im = new Image(); im.src = c.logo; im.alt = c.name; im.loading = 'lazy'; im.draggable = false; d.append(im); }
      else d.textContent = c.name;
      logos.append(d);
    });
    quotes.innerHTML = '';
    if (!feedback.length) {
      const e = document.createElement('article');
      e.className = 'q-card empty';
      e.innerHTML = '<blockquote></blockquote><p class="mono">Visual Vibe</p>';
      $('blockquote', e).textContent = 'Worked with us? Your feedback will appear here.';
      quotes.append(e);
    }
    feedback.slice(0, max).forEach(f => {
      const a = document.createElement('article');
      a.className = 'q-card';
      const r = Math.max(1, Math.min(5, +f.rating || 5));
      a.innerHTML = '<div class="q-stars"></div><blockquote></blockquote><p class="mono"></p>';
      const st = $('.q-stars', a);
      st.setAttribute('role', 'img'); st.setAttribute('aria-label', r + ' out of 5');
      st.append('\u2605'.repeat(r));
      const off = document.createElement('span'); off.className = 'off'; off.textContent = '\u2605'.repeat(5 - r); st.append(off);
      $('blockquote', a).textContent = '\u201C' + f.message + '\u201D';
      $('.mono', a).textContent = f.name || 'Anonymous';
      quotes.append(a);
    });
  };

  const animate = () => {
    if (RM) return;
    if (tl) { tl.scrollTrigger?.kill(); tl.kill(); }
    tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: sec, start: 'top top', end: () => '+=' + ctx.N('clients'), scrub: 0.7, invalidateOnRefresh: true }
    });
    tl.fromTo('.cl-head', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.2, ease: 'power2.out' }, 0);
    const lg = $$('.cl-logo', sec);
    if (lg.length) tl.fromTo(lg, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.15, stagger: 0.03, ease: 'power2.out' }, 0.12);
    tl.fromTo($$('.q-card', sec), { opacity: 0, y: 50, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 0.2, stagger: 0.07, ease: 'power2.out' }, 0.25);
    tl.fromTo('.cl-cta', { opacity: 0 }, { opacity: 1, duration: 0.15 }, 0.6);
    tl.to({}, { duration: 0.2 }, 0.8);
  };

  const get = u => fetch(u, { headers: { Accept: 'application/json' } }).then(r => (r.ok ? r.json() : [])).catch(() => []);
  render([], []);
  animate();
  Promise.all([get('/api/clients'), get('/api/feedback')]).then(([c, f]) => {
    if (!Array.isArray(c) || !Array.isArray(f) || (!c.length && !f.length)) return;
    render(c, f);
    animate();
    if (!RM) requestAnimationFrame(() => ScrollTrigger.refresh());
  });
}
