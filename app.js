// ============================================================
// DATA & CONFIG
// ============================================================
const WHATSAPP_NUMBER = '6281296986101';
const CONTACT_EMAIL = 'rizkydnm28@gmail.com';
const WORKS_PAGE_SIZE = 6;

const HASH_TO_FILTER = {
  '#all': 'All',
  '#ads': 'Paid Ads & Commercials',
  '#ai-video': 'AI Video',
  '#retention': 'Retention & Talking-Head',
  '#events': 'Events & Recaps',
};

const FILTER_TO_HASH = {
  'All': '#all',
  'Paid Ads & Commercials': '#ads',
  'AI Video': '#ai-video',
  'Retention & Talking-Head': '#retention',
  'Events & Recaps': '#events',
};

const CASE_STUDIES = [
  {
    id: 'flimeal-rose-all-day',
    title: 'Flimeal x Rosé All Day Paid Social Campaign',
    category: 'Paid Ads & Commercials',
    role: 'Lead Video Editor & Colorist',
    deliverables: '16:9 Master + 9:16 Hook Variations + Motion Overlays',
    tools: ['DaVinci Resolve', 'After Effects', 'Meta Ads'],
    ratio: '16:9',
    thumbnail: './assets/preview-commercial.webp',
    videoUrl: './assets/preview-commercial.mp4',
  },
  {
    id: 'direct-response-d2c-ads',
    title: 'D2C Direct Response TikTok & Reels Hooks',
    category: 'Paid Ads & Commercials',
    role: 'Performance Video Editor',
    deliverables: '3x Hook Variations + Kinetic Captions + CTA Endcards',
    tools: ['Premiere Pro', 'After Effects', 'DaVinci Resolve'],
    ratio: '9:16',
    thumbnail: './assets/case-ads.webp',
    videoUrl: './assets/showreel.mp4',
  },
  {
    id: 'ai-commercial-avatar',
    title: 'AI Commercial & Multilingual Brand Avatar',
    category: 'AI Video',
    role: 'AI Video Director & Motion Designer',
    deliverables: 'Generative AI Spot + Lip-Sync Avatar + 4K Master',
    tools: ['Veo', 'Runway', 'Google AI Studio'],
    ratio: '9:16',
    thumbnail: './assets/preview-ai.webp',
    videoUrl: './assets/preview-ai.mp4',
  },
  {
    id: 'programmatic-motion-remotion',
    title: 'Programmatic Motion System & Data Reels',
    category: 'AI Video',
    role: 'Motion Engineer & Editor',
    deliverables: 'Code-Driven Templates + 60fps Batch Renders',
    tools: ['Remotion', 'HyperFrames', 'GSAP'],
    ratio: '16:9',
    thumbnail: './assets/preview-motion.webp',
    videoUrl: './assets/preview-motion.mp4',
  },
  {
    id: 'founder-retention-series',
    title: 'Founder & Creator Retention Documentary Cut',
    category: 'Retention & Talking-Head',
    role: 'Senior Retention Editor',
    deliverables: 'Paced Narrative Cut + Custom B-Roll + Sound Design',
    tools: ['Premiere Pro', 'After Effects', 'DaVinci Resolve'],
    ratio: '16:9',
    thumbnail: './assets/case-retention.webp',
    videoUrl: './assets/showreel.mp4',
  },
  {
    id: 'kinetic-podcast-clips',
    title: 'High-Retention Podcast & Talking-Head Shorts',
    category: 'Retention & Talking-Head',
    role: 'Short-Form Retention Editor',
    deliverables: '9:16 Hook Variations + Motion Overlays + Captions',
    tools: ['Premiere Pro', 'After Effects', 'Sound Design'],
    ratio: '16:9',
    thumbnail: './assets/case-motion.webp',
    videoUrl: './assets/preview-motion.mp4',
  },
  {
    id: 'gens-djarum-2026',
    title: 'Gens Djarum 2026 Multi-City Recap',
    category: 'Events & Recaps',
    role: 'Videographer & Lead Editor',
    deliverables: 'Multi-City Aftermovie + Same-Day 9:16 Social Reels',
    tools: ['Sony a7 IV', 'S-Log3', 'Premiere Pro'],
    ratio: '16:9',
    thumbnail: './assets/preview-event.webp',
    videoUrl: './assets/preview-event.mp4',
  },
  {
    id: 'dudu-fest-vol3',
    title: 'Dudu Fest Vol. 3 & Tiba-Tiba Tenis Highlights',
    category: 'Events & Recaps',
    role: 'Event Editor & Colorist',
    deliverables: 'High-Energy Highlight Cut + Crowd SFX + Rec.709 Grade',
    tools: ['Sony a7 IV', 'Premiere Pro', 'After Effects'],
    ratio: '16:9',
    thumbnail: './assets/case-event-2.webp',
    videoUrl: './assets/showreel.mp4',
  },
];

let currentFilter = 'All';
let visibleCount = WORKS_PAGE_SIZE;
let selectedProjectType = 'Paid Ads & Commercials';

// ============================================================
// DYNAMIC SCRIPT LOADER (Defers Three.js & GSAP until needed)
// ============================================================
const scriptCache = new Map();

function loadExternalScript(src) {
  if (scriptCache.has(src)) return scriptCache.get(src);
  const promise = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src;
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.head.appendChild(s);
  });
  scriptCache.set(src, promise);
  return promise;
}

let threePromise = null;
function ensureThreeLoaded() {
  if (typeof window.THREE !== 'undefined') return Promise.resolve();
  if (!threePromise) {
    threePromise = loadExternalScript('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js');
  }
  return threePromise;
}

let gsapPromise = null;
function ensureGsapLoaded() {
  if (typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined') {
    return Promise.resolve();
  }
  if (!gsapPromise) {
    gsapPromise = loadExternalScript('https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js')
      .then(() => loadExternalScript('https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js'));
  }
  return gsapPromise;
}

// ============================================================
// THREE.JS HELPERS (Lazy-initialized via IntersectionObserver)
// ============================================================
function createStudioRenderer(canvas) {
  if (!canvas || typeof THREE === 'undefined') return null;
  try {
    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    return renderer;
  } catch {
    return null;
  }
}

function addStudioLights(scene) {
  const hemi = new THREE.HemisphereLight(0xffffff, 0x0a1128, 0.9);
  scene.add(hemi);

  const key = new THREE.DirectionalLight(0xffffff, 1.15);
  key.position.set(5, 8, 6);
  scene.add(key);

  const rim = new THREE.DirectionalLight(0xf5e642, 0.55);
  rim.position.set(-6, -4, 4);
  scene.add(rim);
}

function resizeCanvasToDisplaySize(renderer, camera, canvas) {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  if (width === 0 || height === 0) return;
  const pr = renderer.getPixelRatio();
  const needResize = canvas.width !== Math.floor(width * pr) ||
                     canvas.height !== Math.floor(height * pr);
  if (needResize) {
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }
}

function observeVisibility(el, onState) {
  let visible = true;
  const obs = new IntersectionObserver(
    (entries) => {
      visible = entries[0].isIntersecting;
      onState(visible);
    },
    { threshold: 0.05 }
  );
  obs.observe(el);
}

function lazyInitOnIntersect(el, initFn) {
  if (!el) return;
  let initialized = false;
  const obs = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting && !initialized) {
        initialized = true;
        obs.disconnect();
        ensureThreeLoaded().then(() => initFn()).catch(() => {});
      }
    },
    { rootMargin: '250px 0px' }
  );
  obs.observe(el);
}

// ============================================================
// HIGH-DPI 3D FLOATING GLOSSY SOFTWARE BADGES BUILDER
// ============================================================
function createRoundedRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function createSoftwareLogoTexture(type) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');

  const fillBg = (bg, borderColor) => {
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 512, 512);
    if (borderColor) {
      ctx.strokeStyle = borderColor;
      ctx.lineWidth = 22;
      createRoundedRectPath(ctx, 28, 28, 456, 456, 78);
      ctx.stroke();
    }
  };

  if (type === 'pr') {
    fillBg('#00005B', '#9999FF');
    ctx.fillStyle = '#9999FF';
    ctx.font = '800 220px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Pr', 256, 268);
  } else if (type === 'ae') {
    fillBg('#00005B', '#D291FF');
    ctx.fillStyle = '#D291FF';
    ctx.font = '800 220px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Ae', 256, 268);
  } else if (type === 'davinci') {
    fillBg('#121622', '#2E364D');
    const wheels = [
      { x: 256, y: 175, color: '#FF4D4D' },
      { x: 185, y: 300, color: '#2EE59D' },
      { x: 327, y: 300, color: '#3898FF' },
    ];
    wheels.forEach((w) => {
      ctx.beginPath();
      ctx.arc(w.x, w.y, 78, 0, Math.PI * 2);
      ctx.fillStyle = w.color;
      ctx.fill();
    });
    ctx.beginPath();
    ctx.arc(256, 256, 36, 0, Math.PI * 2);
    ctx.fillStyle = '#121622';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(256, 256, 16, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
  } else if (type === 'sony') {
    fillBg('#0D0F14', '#F45D3D');
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 48px "Space Grotesk", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('SONY', 256, 118);
    ctx.fillStyle = '#F45D3D';
    ctx.font = '700 250px Georgia, serif';
    ctx.textBaseline = 'middle';
    ctx.fillText('α', 256, 295);
  } else if (type === 'remotion') {
    fillBg('#0B1020', '#0B84F3');
    ctx.fillStyle = '#0B84F3';
    ctx.beginPath();
    ctx.moveTo(165, 130);
    ctx.lineTo(385, 256);
    ctx.lineTo(165, 382);
    ctx.closePath();
    ctx.lineJoin = 'round';
    ctx.lineWidth = 28;
    ctx.strokeStyle = '#0B84F3';
    ctx.stroke();
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 36px "Space Grotesk", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('REMOTION', 256, 444);
  } else if (type === 'ai_studio') {
    fillBg('#F4F1EA', '#1A4BFF');
    const grad = ctx.createLinearGradient(110, 110, 400, 400);
    grad.addColorStop(0, '#1A4BFF');
    grad.addColorStop(0.55, '#00C2FF');
    grad.addColorStop(1, '#CCFF00');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(256, 86);
    ctx.quadraticCurveTo(272, 224, 410, 240);
    ctx.quadraticCurveTo(272, 256, 256, 394);
    ctx.quadraticCurveTo(240, 256, 102, 240);
    ctx.quadraticCurveTo(240, 224, 256, 86);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#0A1128';
    ctx.font = '800 36px "Space Grotesk", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('AI STUDIO', 256, 448);
  } else if (type === 'hyperframes') {
    fillBg('#0A1128', '#CCFF00');
    ctx.fillStyle = '#CCFF00';
    createRoundedRectPath(ctx, 110, 125, 292, 54, 16);
    ctx.fill();
    ctx.fillStyle = '#F45D3D';
    createRoundedRectPath(ctx, 145, 200, 257, 54, 16);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    createRoundedRectPath(ctx, 110, 275, 230, 54, 16);
    ctx.fill();
    ctx.fillStyle = '#CCFF00';
    ctx.font = '700 34px "Space Grotesk", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('HYPERFRAMES', 256, 425);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.anisotropy = 4;
  return tex;
}

const BADGE_BODY_COLORS = {
  pr: 0x0b0b6e,
  ae: 0x16095e,
  davinci: 0x1a2030,
  sony: 0x14171f,
  remotion: 0x0f1a36,
  ai_studio: 0xe6e2d8,
  hyperframes: 0x101c42,
};

function createSoftwareBadge3D(type, scale = 1) {
  const group = new THREE.Group();

  const w = 1.36;
  const h = 1.36;
  const r = 0.24;
  const shape = new THREE.Shape();
  shape.moveTo(-w / 2 + r, -h / 2);
  shape.lineTo(w / 2 - r, -h / 2);
  shape.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
  shape.lineTo(w / 2, h / 2 - r);
  shape.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
  shape.lineTo(-w / 2 + r, h / 2);
  shape.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
  shape.lineTo(-w / 2, -h / 2 + r);
  shape.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);

  const extrudeGeo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.22,
    bevelEnabled: true,
    bevelThickness: 0.06,
    bevelSize: 0.06,
    bevelSegments: 3,
  });
  extrudeGeo.center();

  const bodyMat = new THREE.MeshPhysicalMaterial({
    color: BADGE_BODY_COLORS[type] || 0x0a1128,
    roughness: 0.14,
    metalness: 0.28,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
  });

  const bodyMesh = new THREE.Mesh(extrudeGeo, bodyMat);
  group.add(bodyMesh);

  const logoGeo = new THREE.PlaneGeometry(1.18, 1.18);
  const logoMat = new THREE.MeshStandardMaterial({
    map: createSoftwareLogoTexture(type),
    roughness: 0.2,
    metalness: 0.05,
  });
  const frontFace = new THREE.Mesh(logoGeo, logoMat);
  frontFace.position.z = 0.175;
  group.add(frontFace);

  group.scale.setScalar(scale);
  return group;
}

// 1) HERO 3D STAGE
function initHero3D() {
  const canvas = document.getElementById('hero-3d-canvas');
  const fallback = document.getElementById('hero-3d-fallback');
  const renderer = createStudioRenderer(canvas);
  if (!renderer) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  camera.position.set(0, 0, 8.8);
  addStudioLights(scene);

  const limeLight = new THREE.PointLight(0xccff00, 1.0, 14);
  limeLight.position.set(4, 3, 5);
  scene.add(limeLight);

  const cluster = new THREE.Group();
  scene.add(cluster);

  const badgeSpecs = [
    { type: 'pr', pos: [-1.45, 1.15, 0.45], rot: [0.12, 0.28, -0.06], scale: 0.96 },
    { type: 'ae', pos: [0.15, 1.45, -0.2], rot: [-0.08, -0.15, 0.05], scale: 0.92 },
    { type: 'davinci', pos: [1.65, 0.75, 0.35], rot: [0.1, -0.32, 0.08], scale: 0.98 },
    { type: 'sony', pos: [-1.55, -0.65, 0.15], rot: [-0.1, 0.3, 0.04], scale: 0.94 },
    { type: 'remotion', pos: [0.05, -0.3, 0.95], rot: [0.05, 0.12, -0.04], scale: 1.05 },
    { type: 'ai_studio', pos: [1.45, -1.1, 0.4], rot: [-0.12, -0.24, -0.06], scale: 0.96 },
  ];

  const badges = badgeSpecs.map((s, idx) => {
    const badge = createSoftwareBadge3D(s.type, s.scale);
    badge.position.set(...s.pos);
    badge.rotation.set(...s.rot);
    badge.userData = {
      baseY: s.pos[1],
      baseRotX: s.rot[0],
      baseRotY: s.rot[1],
      phase: idx * 1.05,
    };
    cluster.add(badge);
    return badge;
  });

  let targetX = 0;
  let targetY = 0;
  window.addEventListener('mousemove', (e) => {
    targetX = (e.clientX / window.innerWidth - 0.5) * 0.75;
    targetY = (e.clientY / window.innerHeight - 0.5) * 0.55;
  }, { passive: true });

  let isVisible = true;
  observeVisibility(canvas, (v) => { isVisible = v; });

  if (fallback) fallback.classList.add('opacity-0');

  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    if (!isVisible) return;
    resizeCanvasToDisplaySize(renderer, camera, canvas);
    const t = clock.getElapsedTime();

    cluster.rotation.y += (targetX - cluster.rotation.y) * 0.06;
    cluster.rotation.x += (targetY - cluster.rotation.x) * 0.06;

    badges.forEach((b) => {
      b.position.y = b.userData.baseY + Math.sin(t * 1.25 + b.userData.phase) * 0.13;
      b.rotation.y = b.userData.baseRotY + Math.sin(t * 0.8 + b.userData.phase) * 0.12;
      b.rotation.x = b.userData.baseRotX + Math.cos(t * 0.7 + b.userData.phase) * 0.08;
    });

    renderer.render(scene, camera);
  }
  animate();
}

// 2) MANIFESTO PARALLAX 3D BACKGROUND
function initManifesto3D() {
  const canvas = document.getElementById('manifesto-3d-canvas');
  const renderer = createStudioRenderer(canvas);
  if (!renderer) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.set(0, 0, 10);
  addStudioLights(scene);

  const items = [];
  const specs = [
    { geo: new THREE.TorusGeometry(0.9, 0.28, 16, 32), color: 0xf5e642, pos: [-4.8, 2.2, -1] },
    { geo: new THREE.OctahedronGeometry(0.85), color: 0xf45d3d, pos: [4.6, 1.8, -0.5] },
    { geo: new THREE.SphereGeometry(0.65, 24, 24), color: 0xf4f1ea, pos: [-4.2, -2.3, 0.5] },
    { geo: new THREE.ConeGeometry(0.7, 1.4, 24), color: 0x0a1128, pos: [4.2, -2.0, 0.2] },
  ];

  specs.forEach((s, i) => {
    const mesh = new THREE.Mesh(
      s.geo,
      new THREE.MeshStandardMaterial({ color: s.color, roughness: 0.3, metalness: 0.08 })
    );
    mesh.position.set(...s.pos);
    mesh.userData = { baseY: s.pos[1], speed: 0.7 + i * 0.2 };
    scene.add(mesh);
    items.push(mesh);
  });

  let scrollFactor = 0;
  window.addEventListener('scroll', () => {
    const rect = canvas.getBoundingClientRect();
    scrollFactor = -rect.top * 0.004;
  }, { passive: true });

  let isVisible = true;
  observeVisibility(canvas, (v) => { isVisible = v; });

  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    if (!isVisible) return;
    resizeCanvasToDisplaySize(renderer, camera, canvas);
    const t = clock.getElapsedTime();

    items.forEach((m, idx) => {
      m.rotation.x += 0.006;
      m.rotation.y += 0.009;
      m.position.y = m.userData.baseY + Math.sin(t * m.userData.speed + idx) * 0.25 + scrollFactor * (idx % 2 === 0 ? 1 : -1);
    });

    renderer.render(scene, camera);
  }
  animate();
}

// 3) CAPABILITIES (03 / 06): EDITORIAL ACCORDION + LIGHTWEIGHT VIDEO FACADE
function initCapabilities() {
  const accItems = document.querySelectorAll('.cap-acc-item');
  const previewPoster = document.getElementById('cap-preview-poster');
  const previewVideoSlot = document.getElementById('cap-preview-video-slot');
  const facadePlayBtn = document.getElementById('cap-facade-play');
  const previewBadge = document.getElementById('cap-preview-badge');
  const relatedButtons = document.querySelectorAll('.cap-related-btn');
  const quoteButtons = document.querySelectorAll('.cap-quote-btn');

  let activeCap = 0;

  function resetToFacade(posterSrc, label, isVertical) {
    if (previewVideoSlot) {
      previewVideoSlot.innerHTML = '';
      previewVideoSlot.classList.add('hidden');
    }
    if (facadePlayBtn) {
      facadePlayBtn.classList.remove('hidden');
    }
    if (previewPoster) {
      previewPoster.src = posterSrc;
      previewPoster.alt = `${label} preview`;
      previewPoster.classList.toggle('object-contain', isVertical);
      previewPoster.classList.toggle('bg-black', isVertical);
      previewPoster.classList.toggle('object-cover', !isVertical);
    }
  }

  function playFacadeVideo() {
    const activeItem = accItems[activeCap];
    if (!activeItem || !previewVideoSlot) return;

    const videoSrc = activeItem.dataset.video || './assets/preview-commercial.mp4';
    const isVertical = activeItem.dataset.vertical === 'true';

    const videoEl = document.createElement('video');
    videoEl.src = videoSrc;
    videoEl.autoplay = true;
    videoEl.muted = true;
    videoEl.loop = true;
    videoEl.playsInline = true;
    videoEl.className = `w-full h-full ${isVertical ? 'object-contain bg-black' : 'object-cover'}`;

    previewVideoSlot.innerHTML = '';
    previewVideoSlot.appendChild(videoEl);
    previewVideoSlot.classList.remove('hidden');
    if (facadePlayBtn) facadePlayBtn.classList.add('hidden');
    videoEl.play().catch(() => {});
  }

  if (facadePlayBtn) {
    facadePlayBtn.addEventListener('click', playFacadeVideo);
  }

  function setActiveCapability(index) {
    if (index === activeCap) return;
    activeCap = index;

    accItems.forEach((item, idx) => {
      const isOpen = idx === index;
      const trigger = item.querySelector('.cap-acc-trigger');
      const num = item.querySelector('.cap-acc-num');
      const title = item.querySelector('.cap-acc-title');
      const chevron = item.querySelector('.cap-acc-chevron');
      const panel = item.querySelector('.cap-acc-panel');

      item.classList.toggle('active', isOpen);
      item.classList.toggle('bg-[#0A1128]', isOpen);
      item.classList.toggle('text-white', isOpen);
      item.classList.toggle('shadow-[8px_8px_0px_rgba(10,17,40,0.2)]', isOpen);

      item.classList.toggle('bg-transparent', !isOpen);
      item.classList.toggle('border-2', !isOpen);
      item.classList.toggle('border-[#0A1128]/25', !isOpen);
      item.classList.toggle('hover:border-[#0A1128]', !isOpen);
      item.classList.toggle('text-[#0A1128]', !isOpen);

      if (trigger) trigger.setAttribute('aria-expanded', String(isOpen));

      if (num) {
        num.classList.toggle('text-[#CCFF00]', isOpen);
        num.classList.toggle('text-[#0A1128]', !isOpen);
      }
      if (title) {
        title.classList.toggle('text-[#CCFF00]', isOpen);
        title.classList.toggle('text-[#0A1128]', !isOpen);
      }
      if (chevron) {
        chevron.classList.toggle('text-[#CCFF00]', isOpen);
        chevron.classList.toggle('text-[#0A1128]/70', !isOpen);
        chevron.classList.toggle('rotate-180', isOpen);
      }
      if (panel) {
        panel.classList.toggle('grid-rows-[1fr]', isOpen);
        panel.classList.toggle('grid-rows-[0fr]', !isOpen);
      }

      if (isOpen) {
        const posterSrc = item.dataset.poster || './assets/preview-commercial.webp';
        const isVertical = item.dataset.vertical === 'true';
        const label = item.dataset.label || 'PREVIEW';
        if (previewBadge) previewBadge.textContent = label;
        resetToFacade(posterSrc, label, isVertical);
      }
    });
  }

  accItems.forEach((item) => {
    const idx = Number(item.dataset.cap);
    const trigger = item.querySelector('.cap-acc-trigger');
    if (trigger) {
      trigger.addEventListener('click', () => setActiveCapability(idx));
    }
    item.addEventListener('mouseenter', () => setActiveCapability(idx));
  });

  // "SEE RELATED CASES ↓" -> filter #works & scroll smoothly
  relatedButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const targetFilter = btn.dataset.relatedFilter || 'All';
      applyPortfolioFilter(targetFilter, true);
      const worksSection = document.getElementById('works');
      if (worksSection) {
        worksSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // "REQUEST CUSTOM QUOTE →" -> pre-select Project Type in #contact & scroll
  quoteButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const projectType = btn.dataset.quoteType;
      if (projectType) selectProjectTypePill(projectType);
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

// 4) PIPELINE 3D STAGE
function initPipeline3D() {
  const canvas = document.getElementById('pipeline-3d-canvas');
  const stageButtons = document.querySelectorAll('.pipeline-stage');
  const stageBadge = document.getElementById('pipeline-stage-badge');
  const renderer = createStudioRenderer(canvas);
  if (!renderer) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.set(0, 0, 6.4);
  addStudioLights(scene);

  const stagesMeta = [
    { label: 'Stage 01 · Sony α & DaVinci Resolve' },
    { label: 'Stage 02 · Premiere Pro & After Effects' },
    { label: 'Stage 03 · Remotion, HyperFrames & AI Studio' },
  ];

  const formations = [];

  const f0 = new THREE.Group();
  const sonyBadge = createSoftwareBadge3D('sony', 1.25);
  sonyBadge.position.set(-1.15, 0.2, 0.2);
  sonyBadge.rotation.set(0.1, 0.25, -0.05);
  const davinciBadge = createSoftwareBadge3D('davinci', 1.25);
  davinciBadge.position.set(1.15, -0.2, -0.1);
  davinciBadge.rotation.set(-0.08, -0.25, 0.05);
  f0.add(sonyBadge, davinciBadge);
  formations.push(f0);

  const f1 = new THREE.Group();
  const prBadge = createSoftwareBadge3D('pr', 1.25);
  prBadge.position.set(-1.15, -0.15, 0.2);
  prBadge.rotation.set(-0.08, 0.25, -0.04);
  const aeBadge = createSoftwareBadge3D('ae', 1.25);
  aeBadge.position.set(1.15, 0.2, -0.1);
  aeBadge.rotation.set(0.1, -0.25, 0.05);
  f1.add(prBadge, aeBadge);
  f1.scale.setScalar(0.001);
  formations.push(f1);

  const f2 = new THREE.Group();
  const remBadge = createSoftwareBadge3D('remotion', 1.05);
  remBadge.position.set(-1.45, 0.45, 0.1);
  remBadge.rotation.set(0.1, 0.28, -0.05);
  const hfBadge = createSoftwareBadge3D('hyperframes', 1.05);
  hfBadge.position.set(0, -0.65, 0.45);
  hfBadge.rotation.set(-0.08, 0.05, 0.04);
  const aiBadge = createSoftwareBadge3D('ai_studio', 1.05);
  aiBadge.position.set(1.45, 0.45, 0.1);
  aiBadge.rotation.set(0.1, -0.28, 0.05);
  f2.add(remBadge, hfBadge, aiBadge);
  f2.scale.setScalar(0.001);
  formations.push(f2);

  formations.forEach((f) => scene.add(f));
  let activeStage = 0;
  let spinImpulse = 0;

  stageButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeStage = Number(btn.dataset.stage);
      spinImpulse = Math.PI * 0.65;
      stageBadge.textContent = stagesMeta[activeStage].label;
      stageButtons.forEach((b) => {
        const isCurrent = Number(b.dataset.stage) === activeStage;
        b.classList.toggle('active', isCurrent);
        b.classList.toggle('border-[#F5E642]', isCurrent);
        b.classList.toggle('bg-white/10', isCurrent);
        b.classList.toggle('border-white/15', !isCurrent);
        b.classList.toggle('bg-white/[0.03]', !isCurrent);
        const title = b.querySelector('.font-display');
        const tag = b.querySelector('.text-xs');
        if (title) {
          title.classList.toggle('text-[#F5E642]', isCurrent);
          title.classList.toggle('text-white', !isCurrent);
        }
        if (tag) tag.textContent = isCurrent ? 'Active Stage' : 'Select';
      });
    });
  });

  let isVisible = true;
  observeVisibility(canvas, (v) => { isVisible = v; });

  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    if (!isVisible) return;
    resizeCanvasToDisplaySize(renderer, camera, canvas);
    const t = clock.getElapsedTime();

    spinImpulse *= 0.9;

    formations.forEach((f, idx) => {
      const target = idx === activeStage ? 1 : 0.001;
      const next = f.scale.x + (target - f.scale.x) * 0.12;
      f.scale.setScalar(next);
      f.visible = next > 0.02;
      f.rotation.y = Math.sin(t * 0.7) * 0.25 + (idx === activeStage ? spinImpulse : 0);
      f.position.y = Math.sin(t * 1.1 + idx) * 0.1;
    });

    renderer.render(scene, camera);
  }
  animate();
}

// 5) CONTACT 3D DRAGGABLE SCULPTURE
function initContact3D() {
  const canvas = document.getElementById('contact-3d-canvas');
  const renderer = createStudioRenderer(canvas);
  if (!renderer) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.set(0, 0, 5.4);
  addStudioLights(scene);

  const group = new THREE.Group();
  const mainKnot = new THREE.Mesh(
    new THREE.TorusKnotGeometry(1.0, 0.32, 96, 20),
    new THREE.MeshStandardMaterial({ color: 0x1a4bff, roughness: 0.24, metalness: 0.12 })
  );
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(1.65, 0.12, 16, 48),
    new THREE.MeshStandardMaterial({ color: 0xf5e642, roughness: 0.25 })
  );
  ring.rotation.x = Math.PI / 3;
  group.add(mainKnot, ring);
  scene.add(group);

  let isDragging = false;
  let prevX = 0;
  let prevY = 0;

  canvas.addEventListener('pointerdown', (e) => {
    isDragging = true;
    prevX = e.clientX;
    prevY = e.clientY;
  });
  window.addEventListener('pointerup', () => { isDragging = false; });
  window.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const dx = e.clientX - prevX;
    const dy = e.clientY - prevY;
    group.rotation.y += dx * 0.008;
    group.rotation.x += dy * 0.008;
    prevX = e.clientX;
    prevY = e.clientY;
  }, { passive: true });

  let isVisible = true;
  observeVisibility(canvas, (v) => { isVisible = v; });

  function animate() {
    requestAnimationFrame(animate);
    if (!isVisible) return;
    resizeCanvasToDisplaySize(renderer, camera, canvas);

    if (!isDragging) {
      group.rotation.y += 0.008;
      group.rotation.x += 0.004;
    }

    renderer.render(scene, camera);
  }
  animate();
}

// ============================================================
// GSAP & SCROLLTRIGGER ANIMATIONS (Lazy-loaded after FCP)
// ============================================================
function initGSAPAnimations() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);

  gsap.to('#hero-kinetic-title', {
    scale: 1.08,
    y: -20,
    ease: 'none',
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true,
    },
  });

  const manifestoEl = document.getElementById('manifesto-text');
  if (manifestoEl) {
    const words = manifestoEl.textContent.trim().split(/\s+/);
    manifestoEl.innerHTML = words
      .map((w) => `<span class="manifesto-word">${w}</span>`)
      .join(' ');

    const wordNodes = manifestoEl.querySelectorAll('.manifesto-word');
    ScrollTrigger.create({
      trigger: '#manifesto',
      start: 'top 65%',
      end: 'bottom 45%',
      scrub: true,
      onUpdate: (self) => {
        const litCount = Math.floor(self.progress * wordNodes.length);
        wordNodes.forEach((node, idx) => {
          node.classList.toggle('is-lit', idx <= litCount);
        });
      },
    });
  }
}

// ============================================================
// SELECTED CASES + URL HASH ROUTING (#all, #ads, #ai-video, #retention, #events)
// ============================================================
const worksGrid = document.getElementById('works-grid');
const loadMoreBtn = document.getElementById('load-more-btn');
const filterButtons = document.querySelectorAll('.filter-pill');

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str || '';
  return div.innerHTML;
}

function renderWorks() {
  const filtered =
    currentFilter === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((w) => w.category === currentFilter);

  const visibleItems = filtered.slice(0, visibleCount);

  if (visibleItems.length === 0) {
    worksGrid.innerHTML = `
      <div class="col-span-full text-center py-14 rounded-3xl bg-white border-2 border-[#0A1128]">
        <p class="font-grotesk text-base font-bold uppercase text-[#0A1128]">No cases in "${escapeHtml(currentFilter)}"</p>
        <p class="mt-1 text-sm text-[#0A1128]/70">Switch category or view the full Behance archive.</p>
      </div>
    `;
    loadMoreBtn.classList.add('hidden');
    return;
  }

  worksGrid.innerHTML = visibleItems
    .map((work) => {
      const toolBadges = (work.tools || [])
        .map(
          (tool) =>
            `<span class="rounded-full bg-[#F4F1EA] border border-[#0A1128]/15 text-[#0A1128] text-[11px] font-grotesk font-semibold px-3 py-0.5">${escapeHtml(tool)}</span>`
        )
        .join('');

      return `
        <article
          class="work-card group rounded-3xl bg-white overflow-hidden border-2 border-[#0A1128] shadow-[8px_8px_0px_#0A1128] cursor-pointer flex flex-col justify-between"
          data-work-id="${escapeHtml(work.id)}"
          tabindex="0"
          role="button"
        >
          <div class="relative aspect-[16/10] w-full overflow-hidden bg-[#0A1128]">
            <img
              src="${escapeHtml(work.thumbnail)}"
              alt="${escapeHtml(work.title)}"
              width="960"
              height="600"
              loading="lazy"
              decoding="async"
              class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            <div class="absolute top-4 left-4">
              <span class="rounded-full bg-[#F5E642] text-[#0A1128] font-grotesk text-[11px] font-bold uppercase tracking-wider px-3 py-1 border border-[#0A1128]">
                ${escapeHtml(work.category)}
              </span>
            </div>
            <div class="absolute inset-0 flex items-center justify-center bg-[#0A1128]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span class="w-14 h-14 rounded-full bg-[#CCFF00] text-[#0A1128] flex items-center justify-center shadow-xl">
                <svg class="w-6 h-6 translate-x-0.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
            </div>
          </div>

          <div class="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-5">
            <div>
              <h3 class="font-display text-2xl sm:text-3xl uppercase leading-tight text-[#0A1128]">${escapeHtml(work.title)}</h3>

              <!-- Structured Case Metadata: Role, Deliverables, Tools Used -->
              <dl class="mt-4 space-y-2 border-t border-[#0A1128]/10 pt-3.5 text-xs font-grotesk">
                <div class="flex flex-col sm:flex-row sm:justify-between gap-0.5">
                  <dt class="uppercase tracking-wider font-bold text-[#0A1128]/75">Role</dt>
                  <dd class="font-semibold text-[#1A4BFF] sm:text-right">${escapeHtml(work.role)}</dd>
                </div>
                <div class="flex flex-col sm:flex-row sm:justify-between gap-0.5">
                  <dt class="uppercase tracking-wider font-bold text-[#0A1128]/75">Deliverables</dt>
                  <dd class="font-medium text-[#0A1128] sm:text-right">${escapeHtml(work.deliverables)}</dd>
                </div>
                <div class="pt-1">
                  <dt class="uppercase tracking-wider font-bold text-[#0A1128]/75 mb-1.5">Tools Used</dt>
                  <dd class="flex flex-wrap gap-1.5">${toolBadges}</dd>
                </div>
              </dl>
            </div>

            <div class="pt-4 border-t border-[#0A1128]/10 flex items-center justify-between">
              <span class="inline-flex items-center gap-2 rounded-full bg-[#0A1128] group-hover:bg-[#1A4BFF] text-[#F5E642] group-hover:text-white font-grotesk text-xs font-bold uppercase tracking-wider px-5 py-2.5 transition-colors">
                WATCH CASE →
              </span>
              <span class="font-grotesk text-xs font-bold uppercase tracking-wider text-[#0A1128]/60">
                ${escapeHtml(work.ratio)}
              </span>
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  loadMoreBtn.classList.toggle('hidden', filtered.length <= visibleCount);

  document.querySelectorAll('.work-card[data-work-id]').forEach((card) => {
    const open = () => {
      const work = CASE_STUDIES.find((w) => w.id === card.dataset.workId);
      if (work && work.videoUrl) openVideoModal(work);
    };
    card.addEventListener('click', open);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });
}

function applyPortfolioFilter(category, updateHash = true) {
  currentFilter = category || 'All';
  visibleCount = WORKS_PAGE_SIZE;

  filterButtons.forEach((b) => {
    const isActive = b.dataset.filter === currentFilter;
    b.classList.toggle('active', isActive);
    b.classList.toggle('bg-[#0A1128]', isActive);
    b.classList.toggle('text-[#F5E642]', isActive);
    b.classList.toggle('border-[#0A1128]', isActive);
    b.classList.toggle('bg-transparent', !isActive);
    b.classList.toggle('text-[#0A1128]', !isActive);
    b.classList.toggle('border-[#0A1128]/25', !isActive);
  });

  if (updateHash && FILTER_TO_HASH[currentFilter]) {
    history.replaceState(null, '', FILTER_TO_HASH[currentFilter]);
  }

  renderWorks();
}

function handlePortfolioHash(shouldScroll = false) {
  const hash = window.location.hash.toLowerCase();
  if (HASH_TO_FILTER[hash]) {
    applyPortfolioFilter(HASH_TO_FILTER[hash], false);
    if (shouldScroll) {
      const worksSection = document.getElementById('works');
      if (worksSection) {
        setTimeout(() => {
          worksSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
      }
    }
    return true;
  }
  return false;
}

loadMoreBtn.addEventListener('click', () => {
  visibleCount += WORKS_PAGE_SIZE;
  renderWorks();
});

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    applyPortfolioFilter(btn.dataset.filter, true);
  });
});

window.addEventListener('hashchange', () => {
  handlePortfolioHash(true);
});

// ============================================================
// SHOWREEL & VIDEO MODAL PLAYER (Video Facade: loads video only on open)
// ============================================================
const videoModal = document.getElementById('video-modal');
const modalBackdrop = document.getElementById('modal-backdrop');
const modalContainer = document.getElementById('modal-container');
const modalVideoWrapper = document.getElementById('modal-video-wrapper');
const modalVideo = document.getElementById('modal-video');
const modalTitle = document.getElementById('modal-title');
const modalCategory = document.getElementById('modal-category');
const modalRole = document.getElementById('modal-role');
const modalRatioBadge = document.getElementById('modal-ratio-badge');
const modalClose = document.getElementById('modal-close');

function openVideoModal(work) {
  modalTitle.textContent = work.title;
  modalCategory.textContent = work.category;
  modalRole.textContent = `${work.role} · ${(work.tools || []).join(', ')}`;
  modalRatioBadge.textContent = work.ratio || '16:9';

  if (work.ratio === '9:16') {
    modalContainer.classList.add('modal-vertical');
    modalVideoWrapper.classList.add('modal-vertical-wrapper');
  } else {
    modalContainer.classList.remove('modal-vertical');
    modalVideoWrapper.classList.remove('modal-vertical-wrapper');
  }

  modalVideo.src = work.videoUrl;
  modalVideo.muted = false;
  modalVideo.controls = true;
  modalVideo.currentTime = 0;
  videoModal.classList.add('is-open');
  document.body.style.overflow = 'hidden';
  modalVideo.play().catch(() => {});
}

function closeVideoModal() {
  videoModal.classList.remove('is-open');
  modalVideo.pause();
  modalVideo.removeAttribute('src');
  modalVideo.load();
  document.body.style.overflow = '';
}

function openShowreelModal() {
  openVideoModal({
    title: 'Achmad Rizky — 2026 Showreel',
    category: 'Official Showreel',
    role: 'Director’s Cut • Paid Ads, Retention & AI Motion',
    tools: ['DaVinci Resolve', 'Sony a7 IV', 'Veo', 'Remotion'],
    ratio: '16:9',
    videoUrl: './assets/showreel.mp4',
  });
}

document.getElementById('hero-watch-showreel').addEventListener('click', openShowreelModal);
const capPlayBtn = document.getElementById('cap-play-showreel');
if (capPlayBtn) capPlayBtn.addEventListener('click', openShowreelModal);

modalClose.addEventListener('click', closeVideoModal);
modalBackdrop.addEventListener('click', closeVideoModal);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && videoModal.classList.contains('is-open')) closeVideoModal();
});

// ============================================================
// CONTACT BRIEF FORM -> EMAIL & WHATSAPP + COPY EMAIL
// ============================================================
const projectTypePills = document.querySelectorAll('.project-type-pill');
const briefForm = document.getElementById('brief-form');
const submitEmailBtn = document.getElementById('submit-email-btn');

function selectProjectTypePill(type) {
  selectedProjectType = type;
  projectTypePills.forEach((p) => {
    const isMatch = p.dataset.projectType === type;
    p.classList.toggle('active', isMatch);
    p.classList.toggle('bg-[#0A1128]', isMatch);
    p.classList.toggle('text-[#F5E642]', isMatch);
    p.classList.toggle('border-[#0A1128]', isMatch);
    p.classList.toggle('bg-white', !isMatch);
    p.classList.toggle('text-[#0A1128]', !isMatch);
    p.classList.toggle('border-[#0A1128]/20', !isMatch);
  });
}

projectTypePills.forEach((pill) => {
  pill.addEventListener('click', () => {
    selectProjectTypePill(pill.dataset.projectType);
  });
});

function getBriefValues() {
  return {
    name: document.getElementById('brief-name').value.trim(),
    email: document.getElementById('brief-email').value.trim(),
    projectType: selectedProjectType,
    details: document.getElementById('brief-desc').value.trim(),
  };
}

// Submit via WhatsApp
briefForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const { name, email, projectType, details } = getBriefValues();
  const message = encodeURIComponent(
    `Hi Achmad Rizky,\n\n*New Project Brief*\n• Name: ${name}\n• Email: ${email}\n• Project Type: ${projectType}\n• Details: ${details}`
  );
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank', 'noopener,noreferrer');
});

// Submit via Email
if (submitEmailBtn) {
  submitEmailBtn.addEventListener('click', () => {
    if (!briefForm.reportValidity()) return;
    const { name, email, projectType, details } = getBriefValues();
    const subject = encodeURIComponent(`[Project Brief] ${projectType} — ${name}`);
    const body = encodeURIComponent(
      `Hi Achmad Rizky,\n\nName: ${name}\nEmail: ${email}\nProject Type: ${projectType}\n\nProject Brief / Details:\n${details}\n`
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  });
}

const copyEmailBtn = document.getElementById('copy-email-btn');
const copyEmailText = document.getElementById('copy-email-text');
copyEmailBtn.addEventListener('click', async () => {
  const email = copyEmailBtn.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
    copyEmailText.textContent = 'Email Copied!';
    setTimeout(() => { copyEmailText.textContent = email; }, 2000);
  } catch {
    copyEmailText.textContent = email;
  }
});

// ============================================================
// MOBILE MENU
// ============================================================
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const menuIconOpen = document.getElementById('menu-icon-open');
const menuIconClose = document.getElementById('menu-icon-close');

function toggleMobileMenu(forceClose = false) {
  const isHidden = mobileMenu.classList.contains('hidden');
  const shouldOpen = forceClose ? false : isHidden;
  mobileMenu.classList.toggle('hidden', !shouldOpen);
  menuIconOpen.classList.toggle('hidden', shouldOpen);
  menuIconClose.classList.toggle('hidden', !shouldOpen);
  mobileMenuBtn.setAttribute('aria-expanded', String(shouldOpen));
}

mobileMenuBtn.addEventListener('click', () => toggleMobileMenu());
document.querySelectorAll('.mobile-nav-link').forEach((link) => {
  link.addEventListener('click', () => toggleMobileMenu(true));
});

// ============================================================
// BOOTSTRAP (Instant Interactive UI + Deferred 3D & GSAP)
// ============================================================
initCapabilities();
if (!handlePortfolioHash(true)) {
  renderWorks();
}

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion) {
  let enhancementsBooted = false;
  const bootEnhancements = () => {
    if (enhancementsBooted) return;
    enhancementsBooted = true;
    ['pointerdown', 'mousemove', 'scroll', 'touchstart', 'keydown'].forEach((evt) =>
      window.removeEventListener(evt, bootEnhancements)
    );
    ensureGsapLoaded().then(() => initGSAPAnimations()).catch(() => {});
    lazyInitOnIntersect(document.getElementById('hero-3d-canvas'), initHero3D);
    lazyInitOnIntersect(document.getElementById('manifesto-3d-canvas'), initManifesto3D);
    lazyInitOnIntersect(document.getElementById('pipeline-3d-canvas'), initPipeline3D);
    lazyInitOnIntersect(document.getElementById('contact-3d-canvas'), initContact3D);
  };

  ['pointerdown', 'mousemove', 'scroll', 'touchstart', 'keydown'].forEach((evt) =>
    window.addEventListener(evt, bootEnhancements, { once: true, passive: true })
  );
  setTimeout(bootEnhancements, 6500);
}
