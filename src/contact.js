import { BRAND } from './data.js';

export function initContact(ctx) {
  const { gsap, $, H, RM } = ctx;
  const links = $('#ctLinks');
  links.innerHTML = [
    `<button type="button" data-enquire>Enquire now ↗</button>`,
    `<button type="button" data-feedback>Give feedback ↗</button>`,
    `<a href="tel:${BRAND.phone.replace(/\s/g, '')}">${BRAND.phone}</a>`,
    `<a href="mailto:${BRAND.email}">Email ↗</a>`,
    `<a href="${BRAND.instagram}" target="_blank" rel="noopener noreferrer" aria-label="Visual Vibe on Instagram">Instagram ↗</a>`,
    `<span class="ct-addr">${BRAND.address}</span>`
  ].join('');
  $('#mailTxt').textContent = BRAND.email;
  $('#yr').textContent = new Date().getFullYear();

  const toast = $('#toast'), mail = $('#mail');
  let tm;
  mail.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(BRAND.email); }
    catch (e) {
      const t = document.createElement('textarea'); t.value = BRAND.email; document.body.append(t); t.select();
      try { document.execCommand('copy'); } catch (e2) {} t.remove();
    }
    toast.textContent = 'Email copied to clipboard';
    toast.classList.add('on'); clearTimeout(tm); tm = setTimeout(() => toast.classList.remove('on'), 2200);
  });

  const clock = $('#clock');
  const f = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
  const tick = () => (clock.textContent = f.format(new Date()));
  tick(); setInterval(tick, 1000);

  if (RM) return;
  gsap.fromTo('.ct-main > *', { opacity: 0, y: 40 }, {
    opacity: 1, y: 0, stagger: 0.08, ease: 'power2.out',
    scrollTrigger: { trigger: '#contact', start: () => 'top ' + H() * 0.95 + 'px', end: () => 'top ' + H() * 0.15 + 'px', scrub: true }
  });
  gsap.fromTo('.foot', { opacity: 0 }, {
    opacity: 1, ease: 'none',
    scrollTrigger: { trigger: '#contact', start: () => 'top ' + H() * 0.4 + 'px', end: 'top top', scrub: true }
  });
}
