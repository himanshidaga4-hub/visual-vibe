export function initDoor(ctx) {
  const { gsap, $, $$, H, RM } = ctx;
  const sec = $('#why');
  const stage = $('.stage', sec);
  const leafL = $('#leafL'), leafR = $('#leafR'), inside = $('#inside'), aboutC = $('#aboutC');
  const inShade = $('.in-shade', inside);
  const tpl = $('#panelT');
  leafL.append(tpl.content.cloneNode(true));
  leafR.append(tpl.content.cloneNode(true));
  const cnts = $$('.cnt', stage);
  const lines = $$('#lines path');
  const hint = $('.hint', stage);

  const fmt = (el, v) => {
    const to = +el.dataset.to;
    el.textContent = (el.dataset.pre || '') + Math.round(v).toLocaleString('en-US') + (el.dataset.suf || '');
  };

  if (RM) {
    cnts.forEach(c => fmt($('.num', c), +$('.num', c).dataset.to));
    $$('.arch-c').forEach(e => (e.style.opacity = 1));
    return;
  }

  const mobile = () => innerWidth < 800;
  const A = () => {
    const W = innerWidth, h = H(), m = mobile();
    const aw = m ? Math.min(W * 0.74, h * 0.5) : Math.min(W * 0.4, h * 0.52);
    // on a phone the doorway keeps a sensible shape even on very tall screens
    const ah = m ? Math.min(h * 0.56, aw * 1.7) : h - h * 0.18;
    const t = m ? h * 0.52 - ah / 2 : h * 0.09, b = m ? h - (h * 0.52 + ah / 2) : h * 0.09;
    return { aw, t, b, l: (W - aw) / 2, r: (W - aw) / 2, rad: aw / 2 };
  };

  // state
  const S = { t: 0, b: 0, l: 0, r: 0, rad: 0, open: 0, la: 1, fade: 1 };
  const D = { k: 0 };
  const apply = () => {
    const W = innerWidth, a = A();
    const k = D.k;
    const il = a.l * (1 - k), ir = a.r * (1 - k), it = a.t * (1 - k), ib = a.b * (1 - k), irad = a.rad * (1 - k);
    inside.style.clipPath = `inset(${it}px ${ir}px ${ib}px ${il}px round ${irad}px ${irad}px 0 0)`;
    inside.style.opacity = S.fade;
    aboutC.style.transform = `scale(${0.5 + 0.5 * k})`;
    inShade.style.opacity = 0.55 * (1 - k);
    const lc = `inset(${S.t}px ${W / 2 - 0.5}px ${S.b}px ${S.l}px round ${S.rad}px 0 0 0)`;
    const rc = `inset(${S.t}px ${S.r}px ${S.b}px ${W / 2 - 0.5}px round 0 ${S.rad}px 0 0)`;
    const closed = S.open < 0.002;
    // fully closed: draw ONE seamless leaf so no hairline gap shows in the middle
    const full = `inset(${S.t}px ${S.r}px ${S.b}px ${S.l}px round ${S.rad}px ${S.rad}px 0 0)`;
    leafL.style.clipPath = closed ? full : lc; leafR.style.clipPath = rc;
    leafR.style.visibility = closed ? 'hidden' : 'visible';
    leafL.style.transformOrigin = `${S.l}px 50%`;
    leafR.style.transformOrigin = `${W - S.r}px 50%`;
    const deg = S.open * 108, br = 1 - 0.7 * S.open;
    leafL.style.transform = `rotateY(${deg}deg)`;
    leafR.style.transform = `rotateY(${-deg}deg)`;
    leafL.style.filter = leafR.style.filter = `brightness(${br})`;
    leafL.style.opacity = leafR.style.opacity = S.la * S.fade;
  };
  apply();

  // counters + connecting lines
  const layout = () => {
    const a = A(), m = mobile();
    stage.style.setProperty('--aw', a.aw + 'px');
    const cx = innerWidth / 2;
    const topY = x => { const dx = x - cx; return a.t + a.rad - Math.sqrt(Math.max(0, a.rad * a.rad - dx * dx)); };
    const ah = H() - a.t - a.b;
    cnts.forEach((c, i) => {
      const x = c.offsetLeft, y = c.offsetTop, w = c.offsetWidth, h = c.offsetHeight;
      const left = i === 0 || i === 2, top = i < 2;
      let x1, y1, x2, y2;
      if (!m) {
        x1 = left ? x + w + 16 : x - 16; y1 = y + h / 2;
        x2 = left ? a.l : a.l + a.aw; y2 = a.t + ah * (top ? 0.34 : 0.7);
      } else {
        x1 = x + w / 2; y1 = top ? y + h + 8 : y - 8;
        x2 = cx + (left ? -1 : 1) * a.aw * 0.28;
        y2 = top ? topY(x2) : H() - a.b;
      }
      const p = lines[i];
      p.setAttribute('d', `M${x1} ${y1} L${x2} ${y2}`);
    });
  };
  layout();
  ScrollTrigger_addRefresh(layout);
  function ScrollTrigger_addRefresh(fn) { ctx.ScrollTrigger.addEventListener('refreshInit', fn); }

  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: sec, start: 'top top', end: () => '+=' + ctx.N('why'),
      scrub: 0.7, invalidateOnRefresh: true,
      onUpdate: s => ctx.setWhyProgress(s.progress)
    },
    onUpdate: apply
  });

  // 0-3 hold, 3-20 panel shrinks into the arch
  tl.fromTo('.why-word', { yPercent: 0, scale: 1 }, { yPercent: -4, scale: 1.04, duration: 20 }, 0);
  tl.to(S, { t: () => A().t, b: () => A().b, l: () => A().l, r: () => A().r, rad: () => A().rad, duration: 17, ease: 'power2.inOut' }, 3);
  tl.to('.why-word', { opacity: 0.0, duration: 10 }, 12);
  tl.fromTo('.arch-c', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 7, ease: 'power2.out' }, 15);

  // 20-40 counters count up and lines draw
  cnts.forEach((c, i) => {
    const num = $('.num', c), to = +num.dataset.to, st = 20 + i * 4.5;
    const o = { v: 0 };
    tl.to(c, { opacity: 1, duration: 2.5 }, st);
    tl.to(o, { v: to, duration: 6, ease: 'power2.out', onUpdate: () => fmt(num, o.v) }, st);
    tl.to(lines[i], { strokeDashoffset: 0, duration: 5, ease: 'power2.out' }, st);
  });
  tl.to(hint, { opacity: 1, duration: 3 }, 37);

  // 42-58 door leaves swing open (3D), counters leave
  tl.to(hint, { opacity: 0, duration: 2.5 }, 42);
  tl.to(cnts, { opacity: 0, duration: 4 }, 43);
  tl.to(lines, { opacity: 0, duration: 4 }, 43);
  tl.to(S, { open: 1, duration: 16, ease: 'power2.inOut' }, 42);
  tl.from('.ab-r', { opacity: 0, y: 26, stagger: 1.1, duration: 6, ease: 'power2.out' }, 52);

  // 54-70 the camera walks through: doorway grows to full screen
  tl.to(S, { la: 0, duration: 8 }, 56);
  tl.to(D, { k: 1, duration: 16, ease: 'power2.inOut' }, 54);

  // 76-84 about holds
  tl.to(aboutC, { yPercent: -1.5, duration: 8 }, 76);

  // 84-100 exit: doorway narrows, leaves swing closed, door fades into the dark
  tl.to(D, { k: 0, duration: 8, ease: 'power2.inOut' }, 84);
  tl.to(S, { la: 1, duration: 3 }, 83);
  tl.to(S, { open: 0, duration: 9, ease: 'power2.inOut' }, 88);
  tl.to(S, { fade: 0, duration: 3 }, 97);
  tl.to({}, { duration: 0.001 }, 99.999);
}
