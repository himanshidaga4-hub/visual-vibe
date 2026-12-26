// Our Clients: client logos (managed in admin) and feedback approved in admin.
// On mobile phones (<= 800px), show the first 5 brands + a "Read more" tile that opens a full-screen
// All Brands page (#all-brands) with a Back button (also works with the phone's native Back button).
export function initClients(ctx) {
  const { gsap, ScrollTrigger, $, $$, H, RM } = ctx;
  const sec = $('#clients'), logos = $('#clLogos'), quotes = $('#clQuotes');
  const mq = matchMedia('(max-width: 800px)');
  let tl = null, allClients = [], allFeedback = [], pageEl = null;

  const makeBrandCard = (c, eager = false) => {
    const card = document.createElement('div');
    card.className = 'cl-item';
    const d = document.createElement('div');
    d.className = 'cl-logo';
    if (c.logo) {
      d.classList.add('has-img');
      const im = new Image();
      im.src = c.logo;
      im.alt = c.name;
      if (!eager) im.loading = 'lazy';
      im.decoding = 'async';
      im.draggable = false;
      d.append(im);
    } else {
      const init = document.createElement('span');
      init.className = 'cl-init';
      init.textContent = c.name.slice(0, 2).toUpperCase();
      d.append(init);
    }
    const nm = document.createElement('span');
    nm.className = 'cl-name';
    nm.textContent = c.name;
    card.append(d, nm);
    return card;
  };

  /* ---- Mobile full-screen "All Brands" page (#all-brands) ---- */
  const closeAllBrands = (fromPop = false) => {
    if (!pageEl || pageEl.hidden) return;
    pageEl.hidden = true;
    document.documentElement.classList.remove('brands-open');
    ctx.lenis?.start();
    if (!fromPop && location.hash === '#all-brands') {
      history.back();
    }
  };

  const ensurePage = () => {
    if (pageEl) return pageEl;
    pageEl = document.createElement('div');
    pageEl.className = 'br-page';
    pageEl.id = 'allBrandsPage';
    pageEl.hidden = true;
    pageEl.setAttribute('data-lenis-prevent', '');
    pageEl.setAttribute('role', 'dialog');
    pageEl.setAttribute('aria-modal', 'true');
    pageEl.setAttribute('aria-label', 'All brands who trust us');
    pageEl.innerHTML = `
      <header class="br-top">
        <button class="br-back" type="button" id="brBackTop" aria-label="Back to home">← Back</button>
        <span class="mono br-count" id="brCount"></span>
      </header>
      <div class="br-inner">
        <p class="lab">Trusted by</p>
        <h1>Brands who <i>trust us</i></h1>
        <div class="br-grid" id="brGrid"></div>
        <div class="br-foot">
          <button class="br-back-btn" type="button" id="brBackFoot">← Back to home</button>
        </div>
      </div>`;
    document.body.append(pageEl);
    pageEl.querySelector('#brBackTop').addEventListener('click', () => closeAllBrands(false));
    pageEl.querySelector('#brBackFoot').addEventListener('click', () => closeAllBrands(false));
    return pageEl;
  };

  const openAllBrands = (pushHash = true) => {
    const p = ensurePage();
    const grid = p.querySelector('#brGrid');
    const count = p.querySelector('#brCount');
    grid.replaceChildren(...allClients.map(c => makeBrandCard(c, true)));
    count.textContent = allClients.length + (allClients.length === 1 ? ' brand' : ' brands');
    p.hidden = false;
    p.scrollTop = 0;
    document.documentElement.classList.add('brands-open');
    ctx.lenis?.stop();
    if (pushHash && location.hash !== '#all-brands') {
      history.pushState({ view: 'all-brands' }, '', '#all-brands');
    }
  };

  addEventListener('popstate', () => {
    if (location.hash === '#all-brands' && allClients.length) openAllBrands(false);
    else closeAllBrands(true);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && pageEl && !pageEl.hidden) closeAllBrands(false);
  });

  const render = (clients, feedback) => {
    allClients = clients;
    allFeedback = feedback;
    const isMob = mq.matches;
    const maxQuotes = isMob ? 2 : 6;

    logos.innerHTML = '';
    logos.hidden = !clients.length;
    logos.removeAttribute('data-lenis-prevent');

    const limitMob = isMob && clients.length > 5;
    const shown = limitMob ? clients.slice(0, 5) : clients;
    shown.forEach(c => logos.append(makeBrandCard(c)));

    if (limitMob) {
      const moreCount = clients.length - 5;
      const more = document.createElement('button');
      more.type = 'button';
      more.className = 'cl-item cl-more';
      more.setAttribute('aria-label', `Read more — view all ${clients.length} brands`);
      const tile = document.createElement('div');
      tile.className = 'cl-logo cl-more-tile';
      const plus = document.createElement('span');
      plus.className = 'cl-more-num';
      plus.textContent = '+' + moreCount;
      const arrow = document.createElement('span');
      arrow.className = 'cl-more-arrow';
      arrow.textContent = '→';
      tile.append(plus, arrow);
      const lbl = document.createElement('span');
      lbl.className = 'cl-name cl-more-lbl';
      lbl.textContent = 'Read more';
      more.append(tile, lbl);
      more.addEventListener('click', () => openAllBrands(true));
      logos.append(more);
    }

    quotes.innerHTML = '';
    if (!feedback.length) {
      const e = document.createElement('article');
      e.className = 'q-card empty';
      e.innerHTML = '<blockquote></blockquote><p class="mono">Visual Vibe</p>';
      $('blockquote', e).textContent = 'Worked with us? Your feedback will appear here.';
      quotes.append(e);
    }
    feedback.slice(0, maxQuotes).forEach(f => {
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
    tl.fromTo('.cl-head', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.16, ease: 'power2.out' }, 0);
    if (!logos.hidden) tl.fromTo(logos, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.18, ease: 'power2.out' }, 0.08);
    tl.fromTo($$('.q-card', sec), { opacity: 0, y: 36, scale: 0.97 }, { opacity: 1, y: 0, scale: 1, duration: 0.18, stagger: 0.05, ease: 'power2.out' }, 0.2);
    tl.fromTo('.cl-cta', { opacity: 0 }, { opacity: 1, duration: 0.12 }, 0.45);
    tl.to({}, { duration: 0.35 }, 0.65);
  };

  const get = u => fetch(u, { headers: { Accept: 'application/json' } }).then(r => (r.ok ? r.json() : [])).catch(() => []);
  render([], []);
  animate();

  // Re-render smoothly if switching between phone/desktop width
  const onMq = () => {
    if (!mq.matches && pageEl && !pageEl.hidden) closeAllBrands(true);
    if (allClients.length || allFeedback.length) {
      render(allClients, allFeedback);
      animate();
      if (!RM) requestAnimationFrame(() => ScrollTrigger.refresh());
    }
  };
  mq.addEventListener?.('change', onMq);

  Promise.all([get('/api/clients'), get('/api/feedback')]).then(([c, f]) => {
    if (!Array.isArray(c) || !Array.isArray(f) || (!c.length && !f.length)) return;
    render(c, f);
    animate();
    if (!RM) requestAnimationFrame(() => ScrollTrigger.refresh());
    if (location.hash === '#all-brands' && mq.matches && c.length) openAllBrands(false);
  });
}
