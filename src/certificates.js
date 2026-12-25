// Certificates section (after Contact, before Footer).
// Managed from the admin panel (/api/certificates). Click any certificate to inspect it full-size.
export function initCertificates(ctx) {
  const { gsap, ScrollTrigger, $, H, RM } = ctx;
  const sec = $('#certificates');
  const grid = $('#certGrid');
  const countEl = $('#certCount');
  if (!sec || !grid) return;

  const pad = n => String(n).padStart(2, '0');

  // Lightbox modal for inspecting a certificate at full size (reuses ctx.modal)
  const modal = document.createElement('div');
  modal.className = 'modal';
  modal.hidden = true;
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-labelledby', 'certModalTitle');
  modal.innerHTML = `<div class="m-back" data-close></div>
    <div class="m-card wide cert-modal" data-lenis-prevent>
      <button class="m-x" type="button" data-close aria-label="Close">×</button>
      <div class="cert-m-img"><img id="certModalImg" alt=""></div>
      <p class="lab" id="certModalIssuer"></p>
      <h2 id="certModalTitle"></h2>
      <p class="mono cert-m-meta" id="certModalMeta"></p>
      <p class="m-sub cert-m-desc" id="certModalDesc"></p>
      <div class="w-acts"><a class="watch" id="certModalLink" href="#" target="_blank" rel="noopener noreferrer" hidden>Verify certificate ↗</a></div>
    </div>`;
  document.body.append(modal);
  modal.addEventListener('click', e => { if (e.target.closest('[data-close]')) ctx.modal.close(); });

  const openCert = c => {
    const img = $('#certModalImg', modal);
    img.src = c.image;
    img.alt = c.title || 'Certificate';
    const issuerEl = $('#certModalIssuer', modal);
    issuerEl.textContent = c.issuer || 'Visual Vibe Certification';
    $('#certModalTitle', modal).textContent = c.title || 'Certificate';
    const meta = [c.date, c.credentialId ? 'ID: ' + c.credentialId : ''].filter(Boolean).join(' · ');
    const metaEl = $('#certModalMeta', modal);
    metaEl.textContent = meta;
    metaEl.hidden = !meta;
    const descEl = $('#certModalDesc', modal);
    descEl.textContent = c.description || '';
    descEl.hidden = !c.description;
    const linkEl = $('#certModalLink', modal);
    if (c.link && /^https?:\/\//i.test(c.link)) {
      linkEl.href = c.link;
      linkEl.hidden = false;
    } else {
      linkEl.hidden = true;
    }
    ctx.modal.open(modal);
    modal.querySelector('.m-card').scrollTop = 0;
  };

  const render = list => {
    grid.replaceChildren();
    if (countEl) countEl.textContent = pad(list.length);
    if (!list.length) {
      const empty = document.createElement('div');
      empty.className = 'cert-empty';
      const q = document.createElement('p');
      q.className = 'cert-empty-title';
      q.textContent = 'Official certificates & recognitions will appear here.';
      const s = document.createElement('span');
      s.className = 'mono';
      s.textContent = 'Add certificates anytime from Admin Panel → Certificates';
      empty.append(q, s);
      grid.append(empty);
      return;
    }
    list.forEach(c => {
      const card = document.createElement('article');
      card.className = 'cert-card';
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', '0');
      card.setAttribute('aria-label', 'View certificate: ' + (c.title || 'Certificate'));

      const frame = document.createElement('div');
      frame.className = 'cert-img';
      const img = new Image();
      img.src = c.image;
      img.alt = c.title || 'Certificate';
      img.loading = 'lazy';
      img.decoding = 'async';
      img.draggable = false;
      frame.append(img);

      const body = document.createElement('div');
      body.className = 'cert-body';
      if (c.issuer || c.date) {
        const meta = document.createElement('p');
        meta.className = 'mono cert-meta';
        meta.textContent = [c.issuer, c.date].filter(Boolean).join(' · ');
        body.append(meta);
      }
      const title = document.createElement('h3');
      title.textContent = c.title || 'Untitled Certificate';
      body.append(title);
      if (c.description) {
        const desc = document.createElement('p');
        desc.className = 'cert-desc';
        desc.textContent = c.description;
        body.append(desc);
      }
      const act = document.createElement('span');
      act.className = 'mono cert-view';
      act.textContent = c.credentialId ? 'ID ' + c.credentialId + ' · View ↗' : 'View certificate ↗';
      body.append(act);

      card.append(frame, body);
      card.addEventListener('click', () => openCert(c));
      card.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openCert(c); }
      });
      grid.append(card);
    });
  };

  render([]);

  if (!RM) {
    gsap.fromTo('.cert-head > *', { opacity: 0, y: 28 }, {
      opacity: 1, y: 0, stagger: 0.08, ease: 'power2.out',
      scrollTrigger: { trigger: sec, start: () => 'top ' + H() * 0.9 + 'px', end: () => 'top ' + H() * 0.35 + 'px', scrub: true }
    });
    gsap.fromTo('.foot', { opacity: 0 }, {
      opacity: 1, ease: 'none',
      scrollTrigger: { trigger: sec, start: () => 'top ' + H() * 0.45 + 'px', end: () => 'top ' + H() * 0.05 + 'px', scrub: true }
    });
  }

  fetch('/api/certificates', { headers: { Accept: 'application/json' } })
    .then(r => (r.ok ? r.json() : []))
    .then(list => {
      if (Array.isArray(list) && list.length) {
        render(list);
        if (!RM) requestAnimationFrame(() => ScrollTrigger.refresh());
      }
    })
    .catch(() => {});
}
