import { FOUNDER } from './data.js';

// Team tree, left to right: founder, then managers, then members (always expanded).
// Managers and members are added in the admin panel (Team tab). Until then, placeholders show.
export function initTeam(ctx) {
  const { gsap, ScrollTrigger, $, $$, H, RM } = ctx;
  const sec = $('#team'), tree = $('#tree');
  const base = import.meta.env.BASE_URL || './';
  let tl = null;

  const initials = n => n.split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join('');
  const node = (p, cls, kid, idx, total) => {
    const li = document.createElement('div');
    li.className = 'tn ' + cls + (p.ph ? ' ph' : '');
    if (kid) li.classList.add('kid', ...(idx === 0 ? ['first'] : []), ...(idx === total - 1 ? ['last'] : []));
    const avBox = document.createElement('div');
    avBox.className = 'av-box';
    const av = document.createElement('div');
    av.className = 'av';
    if (p.photo) { const im = new Image(); im.src = p.photo; im.alt = p.name; im.decoding = 'async'; im.draggable = false; av.append(im); }
    else av.textContent = p.ph ? '+' : initials(p.name);
    avBox.append(av);
    const tx = document.createElement('div'); tx.className = 'tx';
    const nm = document.createElement('b'); nm.textContent = p.name;
    const rl = document.createElement('span'); rl.className = 'mono'; rl.textContent = p.role;
    tx.append(nm, rl);
    li.append(avBox, tx);
    return li;
  };
  const col = (list, cls, name) => {
    const c = document.createElement('div');
    const gridCls = list.length >= 13 ? ' is-grid grid-3' : list.length >= 6 ? ' is-grid grid-2' : '';
    c.className = 'tcol ' + cls + gridCls;
    list.forEach((p, i) => c.append(node(p, name, true, i, list.length)));
    return c;
  };
  const bridge = cls => { const b = document.createElement('div'); b.className = 'tbr ' + cls; b.setAttribute('aria-hidden', 'true'); return b; };

  const render = people => {
    if (tl) { tl.scrollTrigger?.kill(); tl.kill(); tl = null; }
    tree.innerHTML = '';
    tree.classList.remove('off1', 'off2');
    const mg = people.filter(p => p.level === 'manager'), mb = people.filter(p => p.level === 'member');
    const empty = !people.length;
    const managers = empty ? [{ name: 'Manager', role: 'Name to be added', ph: true }] : mg;
    const members = empty ? [1, 2, 3].map(() => ({ name: 'Team member', role: 'Name to be added', ph: true })) : mb;
    const c0 = document.createElement('div'); c0.className = 'tcol c0';
    const founder = node({ name: FOUNDER.name, role: FOUNDER.title + ' \u00B7 ' + FOUNDER.role, photo: base + FOUNDER.photo }, 'founder', false);
    c0.append(founder);
    tree.append(c0);
    if (managers.length) {
      tree.append(bridge('b1'), col(managers, 'c1', 'mgr'));
      if (members.length) {
        tree.append(bridge('b2'), col(members, 'c2', 'mem'));
      }
    } else if (members.length) {
      tree.append(bridge('b1'), col(members, 'c1', 'mem'));
    }
    animate();
  };

  const animate = () => {
    if (RM) return;
    const nodes = $$('.tn', tree);
    // On mobile phones, keep every team member & photo immediately visible
    if (innerWidth < 800) {
      gsap.set(nodes, { opacity: 1, y: 0, x: 0, scale: 1 });
      return;
    }
    gsap.set(nodes, { opacity: 1, x: 0, y: 0, scale: 1 });
    tl = gsap.timeline({
      defaults: { ease: 'power2.out' },
      scrollTrigger: { trigger: sec, start: 'top 78%', once: true }
    });
    tl.from(nodes, { opacity: 0, y: 18, scale: 0.97, stagger: 0.04, duration: 0.45, clearProps: 'opacity,transform' });
  };

  render([]);
  fetch('/api/team', { headers: { Accept: 'application/json' } })
    .then(r => (r.ok ? r.json() : []))
    .then(list => {
      if (!Array.isArray(list) || !list.length) return;
      render(list);
      if (!RM) requestAnimationFrame(() => ScrollTrigger.refresh());
    })
    .catch(() => {});

  if (!RM) gsap.fromTo('.t-head', { opacity: 0 }, { opacity: 1, ease: 'none', scrollTrigger: { trigger: sec, start: () => 'top ' + H() * 0.8 + 'px', end: 'top top', scrub: true } });
}
