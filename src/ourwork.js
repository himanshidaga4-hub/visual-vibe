import * as THREE from 'three';
import { SERVICES } from './data.js';
import { makeScreen } from './screens.js';

// OUR WORK: a globe of project tiles. Drag to spin it, click a tile to open the project.
// Projects come from the admin panel (/api/work). Until some are added, the tiles show the service previews.
const DEG = Math.PI / 180;
const R = 4;                 // globe radius
const TW = 512, TH = 400;    // tile texture size

export function initOurWork(ctx) {
  const { gsap, ScrollTrigger, $, H, RM } = ctx;
  const sec = $('#ourwork'), canvas = $('#owCanvas'), tip = $('#owTip'), tr = $('#owTr'), numEl = $('#owNum');
  const cL = $('#owL'), cR = $('#owR');
  const mobile = innerWidth < 800;

  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); }
  catch (e) { sec.classList.add('no-gl'); return; }
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, mobile ? 1.5 : 2));
  renderer.setClearColor(0x000000, 0);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  const globe = new THREE.Group();
  scene.add(globe);

  const pos = (phi, theta, r = R) => new THREE.Vector3(-r * Math.cos(phi) * Math.sin(theta), r * Math.cos(theta), r * Math.sin(phi) * Math.sin(theta));

  /* ---- the globe itself: a dark ball with a fine grid ---- */
  const core = new THREE.Mesh(new THREE.SphereGeometry(R - 0.02, 64, 48), new THREE.MeshBasicMaterial({ color: 0x0a1226 }));
  globe.add(core);
  {
    const pts = [];
    const seg = (a, b) => pts.push(a.x, a.y, a.z, b.x, b.y, b.z);
    for (let i = 0; i < 24; i++) {                       // meridians every 15 degrees
      let prev = null;
      for (let k = 0; k <= 48; k++) {
        const p = pos(i * 15 * DEG, (2 + (176 * k) / 48) * DEG, R + 0.004);
        if (prev) seg(prev, p);
        prev = p;
      }
    }
    for (let e = -75; e <= 75; e += 15) {                // parallels every 15 degrees
      let prev = null;
      for (let k = 0; k <= 96; k++) {
        const p = pos((k / 96) * Math.PI * 2, (90 - e) * DEG, R + 0.004);
        if (prev) seg(prev, p);
        prev = p;
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    globe.add(new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0x2bace2, transparent: true, opacity: 0.22 })));
  }

  /* ---- project tiles on the surface ---- */
  let tiles = [], items = [], textures = [];
  const clear = () => {
    tiles.forEach(t => { globe.remove(t); t.geometry.dispose(); t.material.dispose(); });
    textures.forEach(t => t.dispose());
    tiles = []; textures = [];
  };
  const coverDraw = (g, img) => {
    g.fillStyle = '#0a0f1c'; g.fillRect(0, 0, TW, TH);
    const k = Math.max(TW / img.naturalWidth, TH / img.naturalHeight);
    const w = img.naturalWidth * k, h = img.naturalHeight * k;
    g.drawImage(img, (TW - w) / 2, (TH - h) / 2, w, h);
  };
  const makeTex = it => {
    const c = document.createElement('canvas'); c.width = TW; c.height = TH;
    const g = c.getContext('2d');
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
    if (it.image) {
      g.fillStyle = '#101728'; g.fillRect(0, 0, TW, TH);
      const im = new Image(); im.decoding = 'async';
      im.onload = () => { coverDraw(g, im); tex.needsUpdate = true; };
      im.src = it.image;
    } else {
      const sc = makeScreen(it.kind, TW, TH, ''); sc.draw(2.4);
      g.drawImage(sc.canvas, 0, 0, TW, TH);
    }
    textures.push(tex);
    return tex;
  };
  // Five rings of tiles, brick-style, with clear space between them so the globe never feels crowded.
  const RINGS = [{ e: -46, n: 7 }, { e: -23, n: 9 }, { e: 0, n: 10 }, { e: 23, n: 9 }, { e: 46, n: 7 }];
  const build = list => {
    clear();
    items = list;
    const texs = items.map(makeTex);
    let n = 0;
    RINGS.forEach((ring, r) => {
      const step = 360 / ring.n, e = ring.e * DEG;
      const wA = Math.min(step * 0.62, 21 / Math.cos(e)) * DEG;     // tile width in azimuth
      const hE = 13.5 * DEG;                                        // tile height in elevation
      for (let i = 0; i < ring.n; i++) {
        const a = (i + (r % 2 ? 0.5 : 0)) * step * DEG;
        const idx = (n++ * 3 + r) % items.length;
        const geo = new THREE.SphereGeometry(R + 0.02, 8, 6, a - wA / 2, wA, Math.PI / 2 - e - hE / 2, hE);
        const mat = new THREE.MeshBasicMaterial({ map: texs[idx], color: 0xc4cde0 });
        const m = new THREE.Mesh(geo, mat);
        m.userData.item = items[idx];
        globe.add(m); tiles.push(m);
      }
    });
    const real = items.some(i => i.image);
    numEl.textContent = String(real ? items.length : 0).padStart(2, '0');
    numEl.closest('.w-count').hidden = !real;
    const words = items.map(i => i.title.toUpperCase()).join('   \u2022   ') + '   \u2022   ';
    tr.innerHTML = '';
    for (let k = 0; k < 2; k++) { const s = document.createElement('span'); s.textContent = words + words; tr.append(s); }
    draw();
  };

  /* ---- spin the globe ---- */
  let yaw = 0, pitch = 0.28, vYaw = 0, scrollYaw = 0, mx = 0, my = 0, px = 0, py = 0;
  let dragging = false, lastX = 0, lastY = 0, startX = 0, startY = 0, moved = false, hovering = false, pointerType = 'mouse';
  let hover = null;
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const setSize = () => {
    const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    // keep the whole globe in view, on wide screens and on phones
    const vf = camera.fov * DEG, hf = 2 * Math.atan(Math.tan(vf / 2) * camera.aspect);
    const fit = Math.min(vf, hf) / 2;
    const size = R * (w / h < 1 ? 1.12 : 1.06) / Math.sin(fit);
    camera.position.set(0, 0, size);
    camera.lookAt(0, 0, 0);
  };
  setSize();
  new ResizeObserver(() => { setSize(); draw(); }).observe(canvas);

  const draw = () => {
    globe.rotation.y = yaw + scrollYaw + px * 0.08;
    globe.rotation.x = Math.max(-0.7, Math.min(0.7, pitch + py * 0.06));
    renderer.render(scene, camera);
  };
  const hit = e => {
    const b = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - b.left) / b.width) * 2 - 1, -((e.clientY - b.top) / b.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const h = ray.intersectObjects([core, ...tiles], false)[0];   // the ball hides tiles on the far side
    return h && h.object !== core ? h.object : null;
  };
  const setHover = (t, e) => {
    if (t !== hover) {
      if (hover) hover.material.color.set(0xc4cde0);
      hover = t;
      if (t) t.material.color.set(0xffffff);
      canvas.classList.toggle('hit', !!t);
      if (t) {
        const it = t.userData.item;
        tip.hidden = false;
        tip.textContent = '';
        const b = document.createElement('b'); b.textContent = it.category || 'Project';
        tip.append(b, it.title);
      } else tip.hidden = true;
    }
    if (t && e) {
      const b = sec.getBoundingClientRect();
      tip.style.transform = `translate(${Math.min(e.clientX - b.left + 14, b.width - 270)}px,${e.clientY - b.top + 14}px)`;
    }
  };
  canvas.addEventListener('pointerdown', e => {
    dragging = true; moved = false; pointerType = e.pointerType;
    lastX = startX = e.clientX; lastY = startY = e.clientY; vYaw = 0;
    canvas.classList.add('drag');
    try { canvas.setPointerCapture(e.pointerId); } catch (x) { /* ignore */ }
  });
  canvas.addEventListener('pointermove', e => {
    const b = canvas.getBoundingClientRect();
    mx = ((e.clientX - b.left) / b.width) * 2 - 1; my = ((e.clientY - b.top) / b.height) * 2 - 1;
    if (dragging) {
      const dx = e.clientX - lastX, dy = e.clientY - lastY;
      lastX = e.clientX; lastY = e.clientY;
      if (Math.abs(e.clientX - startX) + Math.abs(e.clientY - startY) > 6) moved = true;
      const k = 0.0075;
      yaw += dx * k; vYaw = dx * k;
      if (e.pointerType === 'mouse') pitch = Math.max(-0.6, Math.min(0.6, pitch + dy * k));
      setHover(null);
    } else if (e.pointerType === 'mouse') setHover(hit(e), e);
  });
  const up = e => {
    if (!dragging) return;
    dragging = false; canvas.classList.remove('drag');
    if (!moved && e.type === 'pointerup') { const t = hit(e); if (t) openItem(t.userData.item); }
  };
  canvas.addEventListener('pointerup', up);
  canvas.addEventListener('pointercancel', up);
  canvas.addEventListener('pointerenter', () => { hovering = true; });
  canvas.addEventListener('pointerleave', () => { hovering = false; mx = my = 0; if (!dragging) setHover(null); });

  const placeholders = SERVICES.map((s, i) => ({ kind: s.kind, title: s.title, category: 'Sample preview', description: s.line, service: i }));
  build(placeholders);

  /* ---- project window ---- */
  const m = document.createElement('div');
  m.className = 'modal ow-modal'; m.hidden = true;
  m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-labelledby', 'owT');
  m.innerHTML = `<div class="m-back" data-close></div>
    <div class="m-card wide" data-lenis-prevent>
      <button class="m-x" type="button" data-close aria-label="Close">\u00D7</button>
      <img class="ow-img" alt="" hidden>
      <p class="lab" id="owK"></p>
      <h2 id="owT"></h2>
      <p class="ow-desc m-sub" id="owD"></p>
      <div class="w-acts"><a class="watch" id="owLink" target="_blank" rel="noopener noreferrer" hidden>View project \u2197</a><button class="watch" id="owEnq" type="button">Start a similar project \u2197</button></div>
    </div>`;
  document.body.append(m);
  const q = s => m.querySelector(s);
  m.addEventListener('click', e => { if (e.target.closest('[data-close]')) ctx.modal.close(); });
  q('#owEnq').addEventListener('click', () => { ctx.modal.close(); setTimeout(() => ctx.openEnquiry(''), 320); });
  function openItem(it) {
    if (it.service !== undefined) { ctx.openService(it.service); return; }   // a sample tile opens the service
    const img = q('.ow-img');
    img.hidden = !it.image; img.src = it.image || ''; img.alt = it.title;
    q('#owK').textContent = it.category || 'Project';
    q('#owT').textContent = it.title;
    q('#owD').textContent = it.description || '';
    q('#owD').hidden = !it.description;
    const a = q('#owLink');
    a.hidden = !/^https?:\/\//i.test(it.link || '');
    if (!a.hidden) a.href = it.link;
    ctx.modal.open(m);
    q('.m-card').scrollTop = 0;
  }

  /* ---- scroll + loop ---- */
  if (!RM) {
    gsap.fromTo(canvas, { opacity: 0.25, scale: 0.9 }, { opacity: 1, scale: 1, ease: 'none', scrollTrigger: { trigger: sec, start: () => 'top ' + H() * 1.2 + 'px', end: 'top top', scrub: true } });
    gsap.fromTo('.ow-head,.ow-coord,.ow-ticker', { opacity: 0 }, { opacity: 1, ease: 'none', scrollTrigger: { trigger: sec, start: () => 'top ' + H() * 0.8 + 'px', end: 'top top', scrub: true } });
    ScrollTrigger.create({ trigger: sec, start: 'top top', end: () => '+=' + ctx.N('ourwork'), scrub: 0.6, onUpdate: s => { scrollYaw = s.progress * Math.PI * 1.1; } });
    const onScreen = () => { const y = scrollY, top = ctx.secTop('ourwork'); return y > top - H() * 1.1 && y < top + ctx.N('ourwork') + H() * 1.3; };
    gsap.ticker.add((t, dt) => {
      if (!onScreen() || document.hidden) return;
      const d = Math.min(dt, 50) / 16.67;
      if (!dragging) {
        yaw += vYaw * d; vYaw *= Math.pow(0.94, d);
        if (Math.abs(vYaw) < 0.00005) yaw += (hovering ? 0.0006 : 0.0022) * d;   // the globe turns slowly by itself
        pitch += (0.28 - pitch) * 0.02 * d;
      }
      px += ((hovering && pointerType === 'mouse' ? mx : 0) - px) * 0.06 * d;
      py += ((hovering && pointerType === 'mouse' ? my : 0) - py) * 0.06 * d;
      const lon = ((((yaw + scrollYaw) / DEG) % 360) + 540) % 360 - 180, lat = pitch / DEG;
      cL.textContent = lon.toFixed(6); cR.textContent = lat.toFixed(6);
      draw();
    });
  } else {
    $('.ow-ticker').style.display = 'none';
  }

  fetch('/api/work', { headers: { Accept: 'application/json' } })
    .then(r => (r.ok ? r.json() : []))
    .then(list => { if (Array.isArray(list) && list.length) build(list); })
    .catch(() => {});
}
