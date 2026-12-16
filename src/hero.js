import * as THREE from 'three';
import { makeScreen } from './screens.js';

export function initHero(ctx) {
  const { gsap, ScrollTrigger, $, H, RM } = ctx;
  const mobile = innerWidth < 800;
  const hero = $('#hero');
  const canvas = $('#ring');

  ctx.onReady = () => {
    if (RM) return;
    gsap.set('.hero-left .hi', { opacity: 0, y: 14 });
    gsap.set('.hero-left .pill', { opacity: 0, y: 24 });
    gsap.set('.hero-quote', { opacity: 0, y: 24 });
    gsap.set('.ln', { yPercent: 115 });
    gsap.set('.hero-logo', { opacity: 0, scale: 0.92 });
    gsap.timeline({ defaults: { ease: 'power4.out' } })
      .from('body', { opacity: 0, duration: 0.8, ease: 'power1.out' }, 0)
      .to('.hero-left .hi', { opacity: 1, y: 0, duration: 0.8 }, 0.2)
      .to('.ln', { yPercent: 0, duration: 1.3, stagger: 0.14 }, 0.3)
      .to('.hero-logo', { opacity: 1, scale: 1, duration: 1.4 }, 0.4)
      .to('.hero-left .pill', { opacity: 1, y: 0, duration: 1 }, 1.0)
      .to('.hero-quote', { opacity: 1, y: 0, duration: 1.1 }, 1.2)
      .add(() => gsap.to('.hero-logo', { y: -12, duration: 2.6, ease: 'sine.inOut', yoyo: true, repeat: -1 }));
  };
  if (RM) return;

  // the animated screens: Full Stack, Digital Marketing, Performance Marketing, AI Agent Development
  const kinds = [['full', 'FULL STACK'], ['digital', 'DIGITAL MARKETING'], ['perf', 'PERFORMANCE MARKETING'], ['agent', 'AI AGENT DEVELOPMENT']];
  const cw = mobile ? 480 : 640, ch = mobile ? 270 : 360;
  const screens = kinds.map(([k, l]) => makeScreen(k, cw, ch, l));
  const texs = screens.map(sc => {
    const t = new THREE.CanvasTexture(sc.canvas);
    t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.repeat.x = -1; t.offset.x = 1;
    t.generateMipmaps = false; t.minFilter = THREE.LinearFilter;
    return t;
  });

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: !mobile });
  renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.25 : 1.6));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(62, 1, 0.1, 80);
  camera.position.set(0, 0.2, 3.7);
  const group = new THREE.Group();
  scene.add(group);
  const count = mobile ? 4 : 8, R = 6.6, TH = 0.7, HGT = 3.7;
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    const g = new THREE.CylinderGeometry(R, R, HGT, 28, 1, true, a - TH / 2, TH);
    const m = new THREE.MeshBasicMaterial({ map: texs[i % texs.length], side: THREE.BackSide, color: 0xd0d6e2, toneMapped: false });
    group.add(new THREE.Mesh(g, m));
  }
  const size = () => {
    const w = hero.clientWidth, h = hero.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.fov = w / h < 1 ? 74 : 62; camera.updateProjectionMatrix();
  };
  size(); addEventListener('resize', size);

  let active = false, acc = 0, T = 0;
  gsap.ticker.add((t, dt) => {
    if (!active) return;
    T += dt / 1000;
    group.rotation.y -= (dt / 1000) * 0.11;
    acc += dt;
    if (acc > 33) { acc = 0; screens.forEach((sc, i) => { sc.draw(T + i * 1.3); texs[i].needsUpdate = true; }); }
    renderer.render(scene, camera);
  });
  ScrollTrigger.create({ start: 0, end: () => H() * 1.02, onToggle: s => (active = s.isActive) });
  active = true;
}
