import * as THREE from 'three';
import { SERVICES } from './data.js';
import { makeScreen } from './screens.js';

// OUR WORK: a dome of project tiles on a dark grid, seen from the inside (like a planetarium).
// Tiles sit in groups of 3 x 2 with empty space between the groups. Drag or move the mouse to look around,
// click a tile to open the project. Projects come from the admin panel (/api/work).
// Until some are added, the tiles show the service previews.
const DEG = Math.PI / 180;
const R = 10;
const TW = 512, TH = 320;      // tile texture size
const CELL_A = 12, CELL_E = 8; // grid cell in degrees (azimuth, elevation)

export function initOurWork(ctx) {
  const { gsap, ScrollTrigger, $, H, RM } = ctx;
  const sec = $('#ourwork'), canvas = $('#owCanvas'), tip = $('#owTip'), tr = $('#owTr'), numEl = $('#owNum');
  const cL = $('#owL'), cR = $('#owR');
  const mobile = innerWidth < 800;

  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true }); }
  catch (e) { sec.classList.add('no-gl'); return; }
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, mobile ? 1.5 : 2));
  renderer.setClearColor(0x07080c, 1);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(90, 1, 0.1, 60);
  const dome = new THREE.Group();
  scene.add(dome);

  const pos = (phi, theta, r = R) => new THREE.Vector3(-r * Math.cos(phi) * Math.sin(theta), r * Math.cos(theta), r * Math.sin(phi) * Math.sin(theta));
  const FRONT = 1.5 * Math.PI;   // azimuth that faces the camera at the start

  /* ---- the grid on the dome ---- */
  {
    const pts = [];
    const seg = (a, b) => pts.push(a.x, a.y, a.z, b.x, b.y, b.z);
    const N = Math.round(360 / CELL_A);
    for (let i = 0; i < N; i++) {                                   // meridians
      const phi = FRONT + (i - N / 2) * CELL_A * DEG;
      let prev = null;
      for (let k = 0; k <= 40; k++) {
        const p = pos(phi, (4 + (172 * k) / 40) * DEG, R - 0.02);
        if (prev) seg(prev, p);
        prev = p;
      }
    }
    for (let e = -80; e <= 80; e += CELL_E) {                       // parallels
      let prev = null;
      for (let k = 0; k <= 160; k++) {
        const p = pos((k / 160) * Math.PI * 2, (90 - e) * DEG, R - 0.02);
        if (prev) seg(prev, p);
        prev = p;
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    dome.add(new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.16 })));
  }

  /* ---- video helpers (direct MP4/WebM, YouTube, Vimeo) ---- */
  const ytId = url => {
    const m = String(url || '').match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/))([A-Za-z0-9_-]{11})/i);
    return m ? m[1] : '';
  };
  const vimeoId = url => {
    const m = String(url || '').match(/vimeo\.com\/(?:video\/)?(\d+)/i);
    return m ? m[1] : '';
  };
  const isDirectVideo = url => /\.(mp4|webm|mov)(?:[?#]|$)/i.test(String(url || '')) || /^\/uploads\//i.test(String(url || ''));

  /* ---- tiles ---- */
  let tiles = [], items = [], textures = [], videoEntries = [], buildGen = 0, modalOpen = false;
  const clear = () => {
    buildGen++;
    videoEntries.forEach(ve => { try { ve.video.pause(); ve.video.removeAttribute('src'); ve.video.load(); } catch (e) {} });
    videoEntries = [];
    tiles.forEach(t => { dome.remove(t); t.geometry.dispose(); t.material.dispose(); });
    textures.forEach(t => t.dispose());
    tiles = []; textures = [];
  };
  const corsUrl = src => {
    try {
      const u = new URL(src, location.href);
      if (u.origin !== location.origin) {
        u.searchParams.set('gl', '1');
        return u.href;
      }
      return u.href;
    } catch (e) {
      return src;
    }
  };
  const coverDraw = (g, img) => {
    g.save();
    g.translate(TW, 0);
    g.scale(-1, 1);
    g.fillStyle = '#0a0f1c';
    g.fillRect(0, 0, TW, TH);
    const k = Math.max(TW / img.naturalWidth, TH / img.naturalHeight);
    const w = img.naturalWidth * k, h = img.naturalHeight * k;
    g.drawImage(img, (TW - w) / 2, (TH - h) / 2, w, h);
    g.restore();
  };
  const drawCardFallback = (g, it) => {
    g.save();
    g.translate(TW, 0);
    g.scale(-1, 1);
    const grad = g.createLinearGradient(0, 0, TW, TH);
    grad.addColorStop(0, '#101d35');
    grad.addColorStop(1, '#080d1a');
    g.fillStyle = grad;
    g.fillRect(0, 0, TW, TH);
    g.strokeStyle = 'rgba(43,172,226,0.35)';
    g.lineWidth = 2;
    g.strokeRect(10, 10, TW - 20, TH - 20);
    g.fillStyle = '#2bace2';
    g.font = '600 16px ui-monospace, monospace';
    g.fillText((it.category || 'PROJECT').toUpperCase().slice(0, 28), 30, TH / 2 - 12);
    g.fillStyle = '#f4f6fa';
    g.font = '600 30px Georgia, serif';
    g.fillText((it.title || 'Untitled').slice(0, 24), 30, TH / 2 + 26);
    g.restore();
  };
  const drawPlayBadge = g => {
    g.save();
    g.translate(TW, 0);
    g.scale(-1, 1);
    // Subtle dark vignette + glowing cyan Play circle + VIDEO pill
    g.fillStyle = 'rgba(6,9,19,0.22)';
    g.fillRect(0, 0, TW, TH);
    const cx = TW / 2, cy = TH / 2, r = 34;
    g.beginPath();
    g.arc(cx, cy, r, 0, Math.PI * 2);
    g.fillStyle = 'rgba(10,15,28,0.72)';
    g.fill();
    g.lineWidth = 3;
    g.strokeStyle = '#2bace2';
    g.stroke();
    g.beginPath();
    g.moveTo(cx - 10, cy - 14);
    g.lineTo(cx + 16, cy);
    g.lineTo(cx - 10, cy + 14);
    g.closePath();
    g.fillStyle = '#2bace2';
    g.fill();
    g.fillStyle = 'rgba(10,15,28,0.82)';
    g.fillRect(16, 16, 78, 26);
    g.strokeStyle = 'rgba(43,172,226,0.65)';
    g.lineWidth = 1.5;
    g.strokeRect(16, 16, 78, 26);
    g.fillStyle = '#a9def5';
    g.font = '700 12px ui-monospace, monospace';
    g.fillText('VIDEO', 34, 34);
    g.restore();
  };
  const makeTex = (it, gen) => {
    const c = document.createElement('canvas'); c.width = TW; c.height = TH;
    const g = c.getContext('2d');
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    // Use ClampToEdge + non-mipmap filtering for crisp non-power-of-two (512x320) WebGL textures on all GPUs
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.generateMipmaps = false;

    const isVid = it.type === 'video' && !!it.video;
    const yt = isVid ? ytId(it.video) : '';
    const directVid = isVid && !yt && !vimeoId(it.video);
    const thumbSrc = it.image || (yt ? `https://img.youtube.com/vi/${yt}/hqdefault.jpg` : '');

    if (thumbSrc) {
      drawCardFallback(g, { ...it, category: isVid ? (it.category || 'VIDEO') : it.category });
      if (isVid) drawPlayBadge(g);
      const im = new Image();
      im.crossOrigin = 'anonymous';
      im.decoding = 'async';
      im.onload = () => {
        if (gen !== buildGen) return;
        try {
          coverDraw(g, im);
          if (isVid) drawPlayBadge(g);
          tex.needsUpdate = true;
          draw();
        } catch (e) {
          drawCardFallback(g, it);
          if (isVid) drawPlayBadge(g);
          tex.needsUpdate = true;
          draw();
        }
      };
      im.onerror = () => {
        if (gen !== buildGen) return;
        drawCardFallback(g, it);
        if (isVid) drawPlayBadge(g);
        tex.needsUpdate = true;
        draw();
      };
      im.src = corsUrl(thumbSrc);
    } else if (isVid) {
      drawCardFallback(g, { ...it, category: it.category || 'VIDEO REEL' });
      drawPlayBadge(g);
    } else {
      const sc = makeScreen(it.kind, TW, TH, ''); sc.draw(2.4);
      g.save();
      g.translate(TW, 0);
      g.scale(-1, 1);
      g.drawImage(sc.canvas, 0, 0, TW, TH);
      g.restore();
    }

    // For uploaded/direct MP4/WebM videos, stream live muted frames straight into the 3D dome tile
    if (directVid && !RM && (isDirectVideo(it.video) || /^https?:\/\//i.test(it.video))) {
      const v = document.createElement('video');
      v.muted = true;
      v.defaultMuted = true;
      v.loop = true;
      v.playsInline = true;
      v.setAttribute('playsinline', '');
      v.setAttribute('muted', '');
      v.crossOrigin = 'anonymous';
      v.preload = 'metadata';
      v.src = corsUrl(it.video);
      videoEntries.push({ video: v, ctx: g, tex, ready: false });
      v.addEventListener('loadeddata', () => {
        if (gen !== buildGen) return;
        const ve = videoEntries.find(x => x.video === v);
        if (ve) ve.ready = true;
        try {
          g.save(); g.translate(TW, 0); g.scale(-1, 1);
          const k = Math.max(TW / (v.videoWidth || TW), TH / (v.videoHeight || TH));
          const w = (v.videoWidth || TW) * k, h = (v.videoHeight || TH) * k;
          g.drawImage(v, (TW - w) / 2, (TH - h) / 2, w, h);
          g.restore();
          drawPlayBadge(g);
          tex.needsUpdate = true;
          draw();
        } catch (e) { /* keep poster/fallback */ }
      });
    }

    textures.push(tex);
    return tex;
  };
  // Image project clusters (3 across, 2 down)
  const BANDS = [{ e0: -32, off: 0 }, { e0: 8, off: 30 }, { e0: 48, off: 0 }];
  // Video clusters placed directly inside the empty black bands & side gaps (2 across, 2 down — zero overlap!)
  const VIDEO_BANDS = [
    { e0: -12, off: 0, cols: 2 },
    { e0: -12, off: 30, cols: 2 },
    { e0: 28, off: 0, cols: 2 },
    { e0: 28, off: 30, cols: 2 },
    { e0: -32, off: 30, cols: 2 },
    { e0: 8, off: 0, cols: 2 }
  ];
  const GROUP_PITCH = 60;      // degrees between groups
  const build = list => {
    clear();
    const gen = buildGen;
    items = list;
    const imgItems = list.filter(it => it.type !== 'video');
    const vidItems = list.filter(it => it.type === 'video');
    const primaryPool = imgItems.length ? imgItems : list;
    const primaryTexs = primaryPool.map(it => makeTex(it, gen));
    let n = 0;
    BANDS.forEach(band => {
      for (let g = 0; g < 360 / GROUP_PITCH; g++) {
        const a0 = band.off + g * GROUP_PITCH - 1.5 * CELL_A;          // left edge of this group
        for (let row = 0; row < 2; row++) {
          for (let col = 0; col < 3; col++) {
            const idx = (n++ * 5 + 1) % primaryPool.length;
            const pa = (a0 + col * CELL_A + 0.4) * DEG, pl = (CELL_A - 0.8) * DEG;
            const e1 = band.e0 + (1 - row) * CELL_E + 0.4, hE = (CELL_E - 0.8);
            const geo = new THREE.SphereGeometry(R - 0.05, 6, 4, FRONT + pa, pl, (90 - e1 - hE) * DEG, hE * DEG);
            const mat = new THREE.MeshBasicMaterial({ map: primaryTexs[idx], side: THREE.BackSide, color: 0xd2d9e8 });
            const m = new THREE.Mesh(geo, mat);
            m.userData.item = primaryPool[idx];
            dome.add(m); tiles.push(m);
          }
        }
      }
    });
    // Fill every empty black gap band with company videos once at least 1 video is added in Admin
    if (vidItems.length) {
      const vidTexs = vidItems.map(it => makeTex(it, gen));
      let vn = 0;
      VIDEO_BANDS.forEach(band => {
        for (let g = 0; g < 360 / GROUP_PITCH; g++) {
          const cols = band.cols || 2;
          const a0 = band.off + g * GROUP_PITCH - (cols / 2) * CELL_A;
          for (let row = 0; row < 2; row++) {
            for (let col = 0; col < cols; col++) {
              const idx = vn++ % vidItems.length;
              const pa = (a0 + col * CELL_A + 0.4) * DEG, pl = (CELL_A - 0.8) * DEG;
              const e1 = band.e0 + (1 - row) * CELL_E + 0.4, hE = (CELL_E - 0.8);
              const geo = new THREE.SphereGeometry(R - 0.05, 6, 4, FRONT + pa, pl, (90 - e1 - hE) * DEG, hE * DEG);
              const mat = new THREE.MeshBasicMaterial({ map: vidTexs[idx], side: THREE.BackSide, color: 0xe6f3fa });
              const m = new THREE.Mesh(geo, mat);
              m.userData.item = vidItems[idx];
              dome.add(m); tiles.push(m);
            }
          }
        }
      });
    }
    const real = items.some(i => i.image || i.video);
    if (numEl) {
      numEl.textContent = String(real ? items.length : 0).padStart(2, '0');
      const wc = numEl.closest('.w-count');
      if (wc) wc.hidden = !real;
    }
    const words = items.map(i => i.title.toUpperCase()).join('   \u2022   ') + '   \u2022   ';
    tr.innerHTML = '';
    for (let k = 0; k < 2; k++) { const sp = document.createElement('span'); sp.textContent = words + words; tr.append(sp); }
    draw();
  };

  /* ---- look around ---- */
  let yaw = 0, pitch = 0.1, vYaw = 0, scrollYaw = 0, mx = 0, my = 0, px = 0, py = 0;
  let dragging = false, lastX = 0, lastY = 0, startX = 0, startY = 0, moved = false, hovering = false, pointerType = 'mouse';
  let hover = null;
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const setSize = () => {
    const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w / h < 0.8 ? 104 : mobile ? 96 : 90;     // a wide view, so the dome curves like the real thing
    camera.updateProjectionMatrix();
  };
  setSize();
  new ResizeObserver(() => { setSize(); draw(); }).observe(canvas);

  const draw = () => {
    dome.rotation.y = yaw + scrollYaw + px * 0.06;
    dome.rotation.x = pitch + py * 0.05;
    renderer.render(scene, camera);
  };
  const hit = e => {
    const b = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - b.left) / b.width) * 2 - 1, -((e.clientY - b.top) / b.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const h = ray.intersectObjects(tiles, false)[0];
    return h ? h.object : null;
  };
  const setHover = (t, e) => {
    if (t !== hover) {
      if (hover) hover.material.color.set(0xd2d9e8);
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
      const k = (camera.fov * DEG) / canvas.clientHeight;      // radians per pixel
      yaw -= dx * k; vYaw = -dx * k;
      if (e.pointerType === 'mouse') pitch = Math.max(-0.45, Math.min(0.75, pitch - dy * k));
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

  /* ---- project / video window ---- */
  const m = document.createElement('div');
  m.className = 'modal ow-modal'; m.hidden = true;
  m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-labelledby', 'owT');
  m.innerHTML = `<div class="m-back" data-close></div>
    <div class="m-card wide" data-lenis-prevent>
      <button class="m-x" type="button" data-close aria-label="Close">\u00D7</button>
      <div class="ow-media" id="owMedia"></div>
      <p class="lab" id="owK"></p>
      <h2 id="owT"></h2>
      <p class="ow-desc m-sub" id="owD"></p>
      <div class="w-acts"><a class="watch" id="owLink" target="_blank" rel="noopener noreferrer" hidden>View project \u2197</a><button class="watch" id="owEnq" type="button">Start a similar project \u2197</button></div>
    </div>`;
  document.body.append(m);
  const q = s => m.querySelector(s);
  const stopModalMedia = () => {
    modalOpen = false;
    q('#owMedia').replaceChildren();
  };
  const closeModal = () => {
    stopModalMedia();
    ctx.modal.close();
  };
  m.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !m.hidden) stopModalMedia(); });
  q('#owEnq').addEventListener('click', () => { closeModal(); setTimeout(() => ctx.openEnquiry(''), 320); });
  function openItem(it) {
    if (it.service !== undefined) { ctx.openService(it.service); return; }   // a sample tile opens the service
    const media = q('#owMedia');
    media.replaceChildren();
    modalOpen = true;
    videoEntries.forEach(ve => { try { ve.video.pause(); } catch (e) {} });

    if (it.type === 'video' && it.video) {
      const yt = ytId(it.video);
      const vm = vimeoId(it.video);
      if (yt) {
        const ifr = document.createElement('iframe');
        ifr.className = 'ow-iframe';
        ifr.src = `https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&rel=0`;
        ifr.title = it.title || 'Company video';
        ifr.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
        ifr.allowFullscreen = true;
        media.append(ifr);
      } else if (vm) {
        const ifr = document.createElement('iframe');
        ifr.className = 'ow-iframe';
        ifr.src = `https://player.vimeo.com/video/${vm}?autoplay=1`;
        ifr.title = it.title || 'Company video';
        ifr.allow = 'autoplay; fullscreen; picture-in-picture';
        ifr.allowFullscreen = true;
        media.append(ifr);
      } else {
        const v = document.createElement('video');
        v.className = 'ow-video';
        v.src = it.video;
        if (it.image) v.poster = it.image;
        v.controls = true;
        v.autoplay = true;
        v.playsInline = true;
        media.append(v);
      }
      media.hidden = false;
    } else if (it.image) {
      const img = document.createElement('img');
      img.className = 'ow-img';
      img.src = it.image;
      img.alt = it.title || 'Project';
      media.append(img);
      media.hidden = false;
    } else {
      media.hidden = true;
    }

    q('#owK').textContent = it.category || (it.type === 'video' ? 'Company video' : 'Project');
    q('#owT').textContent = it.title;
    q('#owD').textContent = it.description || '';
    q('#owD').hidden = !it.description;
    const a = q('#owLink');
    const href = /^https?:\/\//i.test(it.link || '') ? it.link : '';
    a.hidden = !href;
    if (!a.hidden) a.href = href;
    ctx.modal.open(m);
    q('.m-card').scrollTop = 0;
  }

  /* ---- scroll + loop ---- */
  if (!RM) {
    gsap.fromTo(canvas, { opacity: 0.25, scale: 1.1 }, { opacity: 1, scale: 1, ease: 'none', scrollTrigger: { trigger: sec, start: () => 'top ' + H() * 1.2 + 'px', end: 'top top', scrub: true } });
    gsap.fromTo('.ow-head,.ow-coord,.ow-ticker', { opacity: 0 }, { opacity: 1, ease: 'none', scrollTrigger: { trigger: sec, start: () => 'top ' + H() * 0.8 + 'px', end: 'top top', scrub: true } });
    ScrollTrigger.create({ trigger: sec, start: 'top top', end: () => '+=' + ctx.N('ourwork'), scrub: 0.6, onUpdate: s => { scrollYaw = -s.progress * Math.PI * 0.9; } });
    const onScreen = () => { const y = scrollY, top = ctx.secTop('ourwork'); return y > top - H() * 1.1 && y < top + ctx.N('ourwork') + H() * 1.3; };
    const syncVideos = active => {
      videoEntries.forEach(ve => {
        if (active && !modalOpen && !document.hidden) {
          if (ve.video.paused) ve.video.play().catch(() => {});
          if (ve.ready && ve.video.readyState >= 2) {
            try {
              const g = ve.ctx;
              g.save(); g.translate(TW, 0); g.scale(-1, 1);
              const vw = ve.video.videoWidth || TW, vh = ve.video.videoHeight || TH;
              const k = Math.max(TW / vw, TH / vh);
              const w = vw * k, h = vh * k;
              g.drawImage(ve.video, (TW - w) / 2, (TH - h) / 2, w, h);
              g.restore();
              drawPlayBadge(g);
              ve.tex.needsUpdate = true;
            } catch (e) {}
          }
        } else if (!ve.video.paused) {
          try { ve.video.pause(); } catch (e) {}
        }
      });
    };
    let vidTick = 0;
    gsap.ticker.add((t, dt) => {
      const vis = onScreen() && !document.hidden;
      if (!vis) { syncVideos(false); return; }
      if (++vidTick % 2 === 0) syncVideos(true);
      const d = Math.min(dt, 50) / 16.67;
      if (!dragging) {
        yaw += vYaw * d; vYaw *= Math.pow(0.94, d);
        if (Math.abs(vYaw) < 0.00005) yaw += (hovering ? 0 : 0.0006) * d;   // slow drift when idle
        pitch += (0.1 - pitch) * 0.02 * d;
      }
      px += ((hovering && pointerType === 'mouse' ? mx : 0) - px) * 0.06 * d;
      py += ((hovering && pointerType === 'mouse' ? -my : 0) - py) * 0.06 * d;
      const lon = (((-(yaw + scrollYaw)) / DEG % 360) + 540) % 360 - 180, lat = -(pitch / DEG);
      cL.textContent = lon.toFixed(6); cR.textContent = (lat * 3 + lon * 0.5).toFixed(6);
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
