import { BRAND, MAP_QUERY } from './data.js';

export function initVisit(ctx) {
  const { ScrollTrigger, $, gsap, H, RM } = ctx;
  $('#vAddr').textContent = BRAND.address;
  const q = encodeURIComponent(MAP_QUERY);
  $('#vLink').href = 'https://www.google.com/maps/search/?api=1&query=' + q;
  const frame = $('#vFrame');
  const load = () => { if (!frame.src || frame.src === location.href) frame.src = `https://maps.google.com/maps?q=${q}&z=15&output=embed`; };
  if (RM) { load(); return; }
  ScrollTrigger.create({ trigger: '#visit', start: () => 'top ' + H() * 3 + 'px', once: true, onEnter: load });
  gsap.fromTo('.v-wrap', { opacity: 0, y: 40 }, { opacity: 1, y: 0, ease: 'none', scrollTrigger: { trigger: '#visit', start: () => 'top ' + H() * 0.95 + 'px', end: () => 'top ' + H() * 0.2 + 'px', scrub: true } });
}
