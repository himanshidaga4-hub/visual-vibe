import { EXPERTISE } from './data.js';

export function initCore(ctx) {
  const { gsap, $, $$, RM } = ctx;
  const sec = $('#core'), stageEl = $('#cStage'), tabs = $('#cTabs');

  EXPERTISE.forEach((p, k) => {
    const el = document.createElement('article');
    el.className = 'proj';
    const all = p.groups.flatMap(g => g[1]);
    el.innerHTML = `
      <div class="p-left">
        <p class="mono kind">${p.kind}</p>
        <h3 class="name${p.name.length > 20 ? ' long' : ''}">${p.name}</h3>
        <p class="hook">${p.hook}</p>
        <div class="beats">${p.groups.map(g => `<div class="beat"><p class="mono">${g[0]}</p><p>${g[1].join(' · ')}</p></div>`).join('')}</div>
        <div class="dots">${p.groups.map(() => '<i></i>').join('')}</div>
        <p class="stack">${all.join(' · ')}</p>
        <button class="pill blue" type="button" data-enquire><span>Enquire now</span><b class="arr"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg></b></button>
      </div>
      <div class="p-right"><div class="win-glow"></div><div class="win"><div class="win-bar"><b></b><b></b><b></b><span class="url">${p.url}</span></div><div class="win-body">
        ${p.groups.map((g, j) => `<div class="g g${j + 1}"><p class="m-t">${g[0]}</p><div class="tools">${g[1].map(t => `<span class="tool">${t}</span>`).join('')}</div><div class="meter"><i></i></div></div>`).join('')}
        <p class="win-note">${p.desc}</p>
      </div></div></div>`;
    stageEl.append(el);
    const t = document.createElement('button');
    t.type = 'button';
    t.innerHTML = `<em>0${k + 1}</em>${p.name}`;
    t.addEventListener('click', () => {
      if (RM) return $$('.proj')[k].scrollIntoView();
      ctx.scrollTo(ctx.secTop('core') + ctx.N('core') * (k / EXPERTISE.length + 0.02));
    });
    tabs.append(t);
  });
  const projs = $$('.proj', stageEl), tabEls = $$('button', tabs), num = $('#cNum');
  if (RM) { tabEls.forEach(t => (t.style.display = 'none')); $('#cArrows').style.display = 'none'; return; }

  let curK = 0;
  const setTab = i => { curK = i; tabEls.forEach((t, j) => t.classList.toggle('on', i === j)); num.textContent = '0' + (i + 1); };
  setTab(0);
  const go = k => {
    const n = EXPERTISE.length;
    k = ((k % n) + n) % n;
    ctx.scrollTo(ctx.secTop('core') + ctx.N('core') * (k / n + 0.02));
  };
  $('#cPrev').addEventListener('click', () => go(curK - 1));
  $('#cNext').addEventListener('click', () => go(curK + 1));

  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: sec, start: 'top top', end: () => '+=' + ctx.N('core'), scrub: 0.7, invalidateOnRefresh: true },
    onUpdate: () => setTab(Math.min(EXPERTISE.length - 1, Math.max(0, Math.floor(tl.time() + 0.06))))
  });

  projs.forEach((el, k) => {
    const t0 = k;
    const beats = $$('.beat', el), dots = $$('.dots i', el);
    const g = $$('.g', el), glow = $('.win-glow', el);
    gsap.set(el, { transformPerspective: 1400 });
    if (k === 0) gsap.set(el, { opacity: 1 });
    else tl.fromTo(el, { opacity: 0, y: 90, rotateX: -12, rotateY: 8 }, { opacity: 1, y: 0, rotateX: 0, rotateY: 0, duration: 0.14, ease: 'power3.out' }, t0 - 0.02);
    if (k < projs.length - 1) tl.to(el, { opacity: 0, y: -110, rotateX: 6, duration: 0.11, ease: 'power2.in' }, t0 + 0.9);

    const bt = g.length === 2 ? [t0 + 0.06, t0 + 0.52] : [t0 + 0.06, t0 + 0.38, t0 + 0.68];
    beats.forEach((b, j) => {
      tl.fromTo(b, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.07 }, bt[j]);
      if (j < g.length - 1) tl.to(b, { opacity: 0, y: -10, duration: 0.06 }, bt[j + 1] - 0.07);
      tl.to(dots[j], { width: 26, backgroundColor: '#2bace2', duration: 0.05 }, bt[j]);
      // the mock builds itself to match each beat
      tl.fromTo(g[j], { opacity: 0 }, { opacity: 1, duration: 0.07 }, bt[j]);
      if (j < g.length - 1) tl.to(g[j], { opacity: 0, duration: 0.06 }, bt[j + 1] - 0.04);
      tl.from($$('.tool', g[j]), { opacity: 0, y: 26, scale: 0.8, stagger: 0.04, duration: 0.07 }, bt[j] + 0.02);
      tl.fromTo($('.meter i', g[j]), { scaleX: 0 }, { scaleX: 1, duration: 0.2 }, bt[j] + 0.03);
    });
    tl.fromTo(glow, { opacity: 0.55 }, { opacity: 1, duration: 0.5 }, t0 + 0.1);
  });
  tl.to({}, { duration: 0.001 }, projs.length);
}
