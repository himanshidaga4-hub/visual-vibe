import { SERVICES, BRAND } from './data.js';

// Enquiry form and feedback form (modal dialogs). Both post to the site's own API,
// and the admin panel shows what comes in.
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const arrow = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>';

export function initForms(ctx) {
  const { $ } = ctx;
  let lastFocus = null, current = null;

  // shared submit logic for the pop-up forms and the inline enquiry form
  const wire = (form, err, send, cfg, onOk) => {
    const showErr = t => { err.hidden = false; err.innerHTML = t; };
    form.addEventListener('submit', async e => {
      e.preventDefault();
      err.hidden = true;
      if (!form.reportValidity()) return;
      const data = Object.fromEntries(new FormData(form).entries());
      send.disabled = true; send.classList.add('busy');
      try {
        const r = await fetch(cfg.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
        let j = null; try { j = await r.json(); } catch (x) { /* not json */ }
        if (!r.ok || !j || !j.ok) throw new Error(j && j.error ? j.error : 'unavailable');
        form.reset();
        onOk(j);
      } catch (x) {
        const sub = encodeURIComponent(cfg.mailSubject);
        const body = encodeURIComponent(Object.entries(data).filter(([k, v]) => k !== 'website' && v).map(([k, v]) => k + ': ' + v).join('\n'));
        showErr(x.message && x.message !== 'unavailable' && !/fetch|network|json/i.test(x.message)
          ? esc(x.message)
          : `We couldn't send this right now. Please try again, or <a href="mailto:${BRAND.email}?subject=${sub}&body=${body}">email us directly</a>.`);
      } finally { send.disabled = false; send.classList.remove('busy'); }
    });
  };

  const make = cfg => {
    const m = document.createElement('div');
    m.className = 'modal'; m.hidden = true;
    m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-labelledby', cfg.id + 'T');
    m.innerHTML = `
      <div class="m-back" data-close></div>
      <div class="m-card" data-lenis-prevent>
        <button class="m-x" type="button" data-close aria-label="Close">×</button>
        <div class="m-body">
          <p class="lab">${cfg.label}</p>
          <h2 id="${cfg.id}T">${cfg.title}</h2>
          <p class="m-sub">${cfg.sub}</p>
          <form class="m-form">${cfg.fields}
            <input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
            <p class="m-err" role="alert" hidden></p>
            <button class="pill m-send" type="submit"><span>${cfg.send}</span><b class="arr">${arrow}</b></button>
          </form>
        </div>
        <div class="m-ok" hidden>
          <p class="lab">${cfg.label}</p>
          <h2>${cfg.okTitle}</h2>
          <p class="m-sub">${cfg.okText}</p>
          <button class="pill" type="button" data-close><span>Close</span><b class="arr">${arrow}</b></button>
        </div>
      </div>`;
    document.body.append(m);
    wire($('form', m), $('.m-err', m), $('.m-send', m), cfg, j => {
      $('.m-body', m).hidden = true; $('.m-ok', m).hidden = false;
      $('.m-ok .m-sub', m).textContent = j.published === false && cfg.okPending ? cfg.okPending : cfg.okText;
      $('.m-ok .pill', m).focus();
      m.querySelectorAll('.stars label').forEach(l => l.classList.remove('on'));
    });
    m.addEventListener('click', e => { if (e.target.closest('[data-close]')) close(); });
    return m;
  };

  const services = SERVICES.map(s => `<option>${esc(s.title)}</option>`).join('') + '<option>Not sure yet</option>';
  const enqCfg = {
    id: 'enq', label: 'Enquiry', title: 'Tell us about <i>your idea</i>', sub: 'Share a few details and our team will get back to you.',
    endpoint: '/api/enquiries', send: 'Send enquiry', mailSubject: 'Enquiry',
    okTitle: 'Thank you, <i>we got it</i>', okText: 'Your enquiry has reached the Visual Vibe team. We will get back to you soon.',
    fields: `
      <label><span class="mono">Name</span><input name="name" required maxlength="100" autocomplete="name"></label>
      <label><span class="mono">Email</span><input name="email" type="email" required maxlength="150" autocomplete="email"></label>
      <label><span class="mono">Phone (optional)</span><input name="phone" type="tel" maxlength="30" autocomplete="tel"></label>
      <label><span class="mono">Service</span><select name="service">${services}</select></label>
      <label class="wide"><span class="mono">Message</span><textarea name="message" required maxlength="2000" rows="4"></textarea></label>`
  };
  const enq = make(enqCfg);
  // the inline enquiry form (section after Services): the whole form, no button to open it
  const eqForm = $('#eqForm');
  if (eqForm) {
    eqForm.innerHTML = `${enqCfg.fields}
      <input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
      <p class="m-err" role="alert" hidden></p>
      <button class="pill m-send" type="submit"><span>${enqCfg.send}</span><b class="arr">${arrow}</b></button>`;
    wire(eqForm, $('.m-err', eqForm), $('.m-send', eqForm), enqCfg, () => {
      eqForm.hidden = true; $('#eqOk').hidden = false;
      setTimeout(() => { $('#eqOk').hidden = true; eqForm.hidden = false; }, 9000);
    });
    const info = $('#eqInfo');
    if (info) [
      ['Email', BRAND.email, 'mailto:' + BRAND.email],
      ['Call', BRAND.phone, 'tel:' + BRAND.phone.replace(/[^\d+]/g, '')],
      ['Visit', BRAND.address, 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(BRAND.address)]
    ].forEach(([k, v, href]) => {
      const li = document.createElement('li'); const b = document.createElement('b'); b.className = 'mono'; b.textContent = k;
      const a = document.createElement('a'); a.href = href; a.textContent = v;
      if (href.startsWith('http')) { a.target = '_blank'; a.rel = 'noopener'; }
      li.append(b, a); info.append(li);
    });
  }
  const stars = [1, 2, 3, 4, 5].map(n => `<input type="radio" name="rating" id="st${n}" value="${n}" ${n === 5 ? 'required' : ''}><label for="st${n}" title="${n} out of 5" aria-label="${n} out of 5">★</label>`).join('');
  const fb = make({
    id: 'fb', label: 'Feedback', title: 'How did we <i>do?</i>', sub: 'Tell us about your experience with Visual Vibe.',
    endpoint: '/api/feedback', send: 'Send feedback', mailSubject: 'Feedback',
    okTitle: 'Thank you, <i>truly</i>', okText: 'Your feedback has reached the Visual Vibe team and is now live on the website.', okPending: 'Your feedback has reached the Visual Vibe team. It will appear on the website once it has been approved.',
    fields: `
      <label><span class="mono">Name (optional)</span><input name="name" maxlength="100" autocomplete="name"></label>
      <fieldset class="stars"><legend class="mono">Rating</legend><div>${stars}</div></fieldset>
      <label class="wide"><span class="mono">Your feedback</span><textarea name="message" required maxlength="2000" rows="4"></textarea></label>`
  });
  // star highlight
  const paintStars = m => {
    const v = +(m.querySelector('.stars input:checked')?.value || 0);
    m.querySelectorAll('.stars label').forEach((l, i) => l.classList.toggle('on', i < v));
  };
  fb.addEventListener('change', () => paintStars(fb));

  const focusables = m => [...m.querySelectorAll('button,input:not(.hp):not([type=radio]),select,textarea,a[href],.stars input:checked,.stars input')].filter(e => !e.disabled && e.offsetParent !== null);

  function open(m) {
    if (current) return;
    current = m; lastFocus = document.activeElement;
    m.hidden = false;
    const mb = $('.m-body', m), mo = $('.m-ok', m), me = $('.m-err', m);
    if (mb) mb.hidden = false; if (mo) mo.hidden = true; if (me) me.hidden = true;
    ctx.lenis?.stop();
    document.documentElement.classList.add('m-open');
    requestAnimationFrame(() => { m.classList.add('on'); (m.querySelector('input:not(.hp):not([type=radio]),textarea') || m).focus({ preventScroll: true }); });
  }
  function close() {
    const m = current; if (!m) return;
    m.classList.remove('on'); current = null;
    setTimeout(() => { m.hidden = true; }, 260);
    ctx.lenis?.start();
    document.documentElement.classList.remove('m-open');
    lastFocus?.focus?.({ preventScroll: true });
  }

  ctx.openEnquiry = service => {
    const sel = $('select[name=service]', enq);
    sel.value = [...sel.options].some(o => o.text === service) ? service : 'Not sure yet';
    if (!service) sel.selectedIndex = 0;
    open(enq);
  };
  ctx.openFeedback = () => open(fb);
  ctx.modal = { open, close };

  document.addEventListener('click', e => {
    const a = e.target.closest('[data-enquire]');
    if (a) { e.preventDefault(); ctx.openEnquiry(a.dataset.service || ''); return; }
    const f = e.target.closest('[data-feedback]');
    if (f) { e.preventDefault(); ctx.openFeedback(); }
  });
  document.addEventListener('keydown', e => {
    if (!current) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    if (e.key === 'Tab') {
      const f = focusables(current); if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
}
