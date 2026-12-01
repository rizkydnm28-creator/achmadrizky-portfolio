// ============================================================
// DATA & CONFIG
// ============================================================
const BEHANCE_RSS_ENDPOINT =
  'https://api.rss2json.com/v1/api.json?rss_url=' +
  encodeURIComponent('https://www.behance.net/feeds/user?username=rizkydnm');

const WHATSAPP_NUMBER = '6281296986101';
const WORKS_PAGE_SIZE = 6;

const FALLBACK_WORKS = [
  {
    id: 'gens-djarum-2026',
    title: 'Gens Djarum 2026 Multi-City Recap',
    category: 'Event Recap',
    roleTag: 'Event Recap • Videography & Edit',
    tools: ['Sony a7 IV', 'S-Log3', 'Premiere Pro'],
    ratio: '16:9',
    duration: '01:40',
    thumbnail: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85',
    videoUrl: './assets/showreel.mp4',
  },
  {
    id: 'flimeal-rose-all-day',
    title: 'Flimeal x Rosé All Day Commercial',
    category: 'Commercial',
    roleTag: 'Commercial • Color & Motion',
    tools: ['DaVinci Resolve', 'After Effects'],
    ratio: '16:9',
    duration: '00:45',
    thumbnail: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1200&q=85',
    videoUrl: './assets/showreel.mp4',
  },
  {
    id: 'tiba-tiba-tenis',
    title: 'Tiba-Tiba Tenis by Vindes',
    category: 'Event Recap',
    roleTag: 'Event Recap • Highlight Edit',
    tools: ['Premiere Pro', 'Sound Design'],
    ratio: '16:9',
    duration: '02:10',
    thumbnail: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=1200&q=85',
    videoUrl: './assets/showreel.mp4',
  },
  {
    id: 'ai-commercial-avatar',
    title: 'AI Commercial & Avatar Production',
    category: 'AI Video',
    roleTag: 'AI Video • Veo & AI Studio',
    tools: ['Google AI Studio', 'Veo', 'Remotion'],
    ratio: '16:9',
    duration: '01:05',
    thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=85',
    videoUrl: './assets/showreel.mp4',
  },
  {
    id: 'dudu-fest-vol3',
    title: 'Dudu Fest Vol 3 After-Party',
    category: 'Event Recap',
    roleTag: 'Event Recap • High-Energy Cut',
    tools: ['Sony a7 IV', 'Premiere Pro', 'After Effects'],
    ratio: '16:9',
    duration: '01:15',
    thumbnail: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=85',
    videoUrl: './assets/showreel.mp4',
  },
  {
    id: 'city-boy-streetwear',
    title: 'City Boy Streetwear & OOTD Reels',
    category: 'Reels/TikTok',
    roleTag: 'Reels/TikTok • 9:16 Vertical',
    tools: ['Sony a7 IV', 'CapCut', 'DaVinci Resolve'],
    ratio: '9:16',
    duration: '00:28',
    thumbnail: 'https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=900&q=85',
    videoUrl: './assets/showreel.mp4',
  },
];

const PACKAGES = [
  {
    id: 'short-form',
    num: '01',
    name: 'SHORT-FORM & REELS',
    subtitle: 'High-retention vertical edits for TikTok, Reels & Shorts.',
    priceIDR: 'Rp 1.500.000',
    priceUSD: '$95',
    unit: 'per video (up to 60s)',
    turnaround: '2–3 Hari Kerja',
    deliverables: 'Dynamic pacing · Kinetic captions · Rec.709 color · 9:16 master · 2x revisions',
  },
  {
    id: 'commercial-event',
    num: '02',
    name: 'COMMERCIAL & EVENT',
    subtitle: 'Full-scale Sony a7 IV shoot & narrative editorial for brands & events.',
    priceIDR: 'Rp 6.500.000',
    priceUSD: '$420',
    unit: 'per project (up to 2 min)',
    turnaround: '5–7 Hari Kerja',
    deliverables: 'S-Log3 shoot / offline-online edit · DaVinci Resolve grade · 16:9 + 9:16 cutdown · 3x revisions',
  },
  {
    id: 'ai-motion',
    num: '03',
    name: 'AI & MOTION PRODUCTION',
    subtitle: 'End-to-end generative AI cinema & programmatic motion campaigns.',
    priceIDR: 'Rp 9.500.000',
    priceUSD: '$600',
    unit: 'per campaign',
    turnaround: '7–10 Hari Kerja',
    deliverables: 'AI look-dev (Veo & AI Studio) · Remotion / HyperFrames motion · 4K ProRes master',
  },
];

let activeWorks = [...FALLBACK_WORKS];
let currentFilter = 'All';
let visibleCount = WORKS_PAGE_SIZE;
let currentCurrency = 'IDR';
let selectedBudget = '< Rp 3 Juta';

// ============================================================
// THREE.JS HELPERS (60fps with IntersectionObserver visibility)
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
  } catch (e) {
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
  const needResize = canvas.width !== Math.floor(width * renderer.getPixelRatio()) ||
                     canvas.height !== Math.floor(height * renderer.getPixelRatio());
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

  // Helper for rounded background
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
    // Iconic 3-circle RGB color wheel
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
    // Iconic Alpha symbol
    ctx.fillStyle = '#F45D3D';
    ctx.font = '700 250px Georgia, serif';
    ctx.textBaseline = 'middle';
    ctx.fillText('α', 256, 295);
  } else if (type === 'remotion') {
    fillBg('#0B1020', '#0B84F3');
    // Blue rounded play triangle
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
    // Subtle inner highlight
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 36px "Space Grotesk", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('REMOTION', 256, 444);
  } else if (type === 'ai_studio') {
    fillBg('#F4F1EA', '#1A4BFF');
    // Four-point Gemini Sparkle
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
  tex.anisotropy = 8;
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

  // Extruded beveled rounded square tile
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
    bevelSegments: 4,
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

  // High-DPI Front Logo Face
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

// 1) HERO 3D STAGE (Cluster of 6 Floating Glossy 3D Software Badges)
function initHero3D() {
  const canvas = document.getElementById('hero-3d-canvas');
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
  });

  let isVisible = true;
  observeVisibility(canvas, (v) => { isVisible = v; });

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

// 3) CAPABILITIES (03 / 07): EDITORIAL ACCORDION + 4-FORMATION 3D STAGE
function initCapabilities3D() {
  const canvas = document.getElementById('cap-3d-canvas');
  const accItems = document.querySelectorAll('.cap-acc-item');
  const stageBadge = document.getElementById('cap-stage-badge');
  const renderer = createStudioRenderer(canvas);

  const stageLabels = [
    '01 · Commercial Editing',
    '02 · Event & After-Movie',
    '03 · AI Video & Avatar',
    '04 · Programmatic Motion',
  ];

  let activeCap = 0;
  let spinBurst = 0;

  function setActiveCapability(index) {
    activeCap = index;
    spinBurst = Math.PI * 0.7;

    if (stageBadge) {
      const labelSpan = stageBadge.querySelector('span');
      if (labelSpan) labelSpan.textContent = stageLabels[index];
    }

    accItems.forEach((item, idx) => {
      const isOpen = idx === index;
      const trigger = item.querySelector('.cap-acc-trigger');
      const num = item.querySelector('.cap-acc-num');
      const title = item.querySelector('.cap-acc-title');
      const chevron = item.querySelector('.cap-acc-chevron');
      const panel = item.querySelector('.cap-acc-panel');

      item.classList.toggle('active', isOpen);
      if (trigger) trigger.setAttribute('aria-expanded', String(isOpen));

      if (num) {
        num.classList.toggle('text-[#CCFF00]', isOpen);
        num.classList.toggle('text-white/30', !isOpen);
      }
      if (title) {
        title.classList.toggle('text-[#CCFF00]', isOpen);
        title.classList.toggle('text-white/30', !isOpen);
      }
      if (chevron) {
        chevron.classList.toggle('text-[#CCFF00]', isOpen);
        chevron.classList.toggle('text-white/30', !isOpen);
        chevron.classList.toggle('rotate-180', isOpen);
      }
      if (panel) {
        panel.classList.toggle('grid-rows-[1fr]', isOpen);
        panel.classList.toggle('grid-rows-[0fr]', !isOpen);
      }
    });
  }

  accItems.forEach((item) => {
    const trigger = item.querySelector('.cap-acc-trigger');
    const idx = Number(item.dataset.cap);
    if (trigger) {
      trigger.addEventListener('click', () => setActiveCapability(idx));
    }
  });

  if (!renderer) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  camera.position.set(0, 0.1, 6.8);
  addStudioLights(scene);

  const limePoint = new THREE.PointLight(0xccff00, 1.1, 14);
  limePoint.position.set(3, 3, 4);
  scene.add(limePoint);

  const matLime = new THREE.MeshStandardMaterial({ color: 0xccff00, roughness: 0.22, metalness: 0.15 });
  const matNavy = new THREE.MeshStandardMaterial({ color: 0x162244, roughness: 0.3, metalness: 0.45 });
  const matMetal = new THREE.MeshStandardMaterial({ color: 0xc8d0e0, roughness: 0.2, metalness: 0.75 });
  const matCoral = new THREE.MeshStandardMaterial({ color: 0xf45d3d, roughness: 0.26, metalness: 0.15 });
  const matGlass = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.36,
    roughness: 0.06,
    metalness: 0.08,
    clearcoat: 1.0,
    side: THREE.DoubleSide,
  });

  const formations = [];

  // Formation 0: Commercial Editing (Cinema Lens + Clapperboard + Metallic Film Strip)
  const f0 = new THREE.Group();
  const lensBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.05, 0.95, 36), matNavy);
  lensBarrel.rotation.x = Math.PI / 2;
  const lensRing = new THREE.Mesh(new THREE.TorusGeometry(0.98, 0.09, 18, 44), matLime);
  lensRing.position.z = 0.46;
  const lensGlass = new THREE.Mesh(new THREE.SphereGeometry(0.78, 28, 20, 0, Math.PI * 2, 0, Math.PI * 0.4), matGlass);
  lensGlass.rotation.x = Math.PI / 2;
  lensGlass.position.z = 0.24;
  const lensGroup = new THREE.Group();
  lensGroup.add(lensBarrel, lensRing, lensGlass);
  lensGroup.position.set(-0.7, 0.35, 0.3);
  lensGroup.rotation.set(0.2, 0.35, 0);

  const clapper = new THREE.Group();
  const slateBody = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.05, 0.14), matNavy);
  const slateTop = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.24, 0.16), matLime);
  slateTop.position.set(0.05, 0.72, 0);
  slateTop.rotation.z = 0.18;
  clapper.add(slateBody, slateTop);
  clapper.position.set(1.05, -0.35, -0.1);
  clapper.rotation.set(-0.1, -0.3, 0.05);

  const filmStrip = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.42, 0.08), matMetal);
  filmStrip.position.set(0, -1.25, 0.35);
  filmStrip.rotation.set(0.2, 0.15, -0.08);

  f0.add(lensGroup, clapper, filmStrip);
  formations.push(f0);

  // Formation 1: Event & After-Movie (Audio Equalizer Bars + Spotlight Beam + Trophy Prism)
  const f1 = new THREE.Group();
  const eqBars = [];
  for (let i = -2; i <= 2; i++) {
    const bar = new THREE.Mesh(
      new THREE.BoxGeometry(0.26, 1.0, 0.26),
      i % 2 === 0 ? matLime : matCoral
    );
    bar.position.set(i * 0.42 - 0.55, -0.4, 0.2);
    f1.add(bar);
    eqBars.push(bar);
  }
  const spotlight = new THREE.Mesh(
    new THREE.ConeGeometry(1.15, 2.3, 28, 1, true),
    new THREE.MeshBasicMaterial({ color: 0xccff00, transparent: true, opacity: 0.16, side: THREE.DoubleSide })
  );
  spotlight.position.set(0.8, 0.55, -0.2);
  spotlight.rotation.z = 0.35;
  const trophyPrism = new THREE.Mesh(new THREE.OctahedronGeometry(0.68), matMetal);
  trophyPrism.position.set(1.05, 0.15, 0.4);
  f1.add(spotlight, trophyPrism);
  f1.scale.setScalar(0.001);
  formations.push(f1);

  // Formation 2: AI Video & Avatar (Neural Core Glass Orb + Gemini Sparkle Prism)
  const f2 = new THREE.Group();
  const neuralOuter = new THREE.Mesh(new THREE.SphereGeometry(1.05, 32, 32), matGlass);
  const neuralInner = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.65, 1),
    new THREE.MeshStandardMaterial({ color: 0xccff00, wireframe: true })
  );
  const sparkleShape = new THREE.Shape();
  sparkleShape.moveTo(0, 0.9);
  sparkleShape.quadraticCurveTo(0.12, 0.12, 0.9, 0);
  sparkleShape.quadraticCurveTo(0.12, -0.12, 0, -0.9);
  sparkleShape.quadraticCurveTo(-0.12, -0.12, -0.9, 0);
  sparkleShape.quadraticCurveTo(-0.12, 0.12, 0, 0.9);
  const sparkleGeo = new THREE.ExtrudeGeometry(sparkleShape, { depth: 0.18, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.04, bevelSegments: 3 });
  sparkleGeo.center();
  const sparkleMesh = new THREE.Mesh(sparkleGeo, matLime);
  sparkleMesh.position.set(1.25, 0.65, 0.45);
  f2.add(neuralOuter, neuralInner, sparkleMesh);
  f2.scale.setScalar(0.001);
  formations.push(f2);

  // Formation 3: Programmatic Motion (Floating Code/Timeline Layers + Keyframe Diamonds + Glowing UI Frame)
  const f3 = new THREE.Group();
  const layer1 = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.3, 0.08), matGlass);
  const layer2 = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.24, 0.14), matLime);
  layer2.position.set(-0.15, 0.35, 0.35);
  const layer3 = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.24, 0.14), matCoral);
  layer3.position.set(0.2, -0.25, 0.55);
  const kfA = new THREE.Mesh(new THREE.OctahedronGeometry(0.24), matLime);
  kfA.position.set(-1.15, -0.55, 0.65);
  const kfB = new THREE.Mesh(new THREE.OctahedronGeometry(0.24), matLime);
  kfB.position.set(1.15, 0.55, 0.65);
  const uiFrame = new THREE.Mesh(new THREE.TorusGeometry(1.45, 0.05, 12, 4), matLime);
  uiFrame.rotation.z = Math.PI / 4;
  uiFrame.position.z = -0.25;
  f3.add(layer1, layer2, layer3, kfA, kfB, uiFrame);
  f3.scale.setScalar(0.001);
  formations.push(f3);

  formations.forEach((f) => scene.add(f));

  let pointerX = 0;
  let pointerY = 0;
  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.9;
    pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.7;
  });

  let isVisible = true;
  observeVisibility(canvas, (v) => { isVisible = v; });

  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    if (!isVisible) return;
    resizeCanvasToDisplaySize(renderer, camera, canvas);
    const t = clock.getElapsedTime();

    spinBurst *= 0.9;

    // Animate Stage-specific details
    eqBars.forEach((bar, i) => {
      const h = 0.65 + Math.abs(Math.sin(t * 3.5 + i * 0.8)) * 1.1;
      bar.scale.y = h;
    });
    neuralInner.rotation.y += 0.015;
    sparkleMesh.rotation.y += 0.02;
    trophyPrism.rotation.y += 0.018;

    formations.forEach((f, idx) => {
      const target = idx === activeCap ? 1 : 0.001;
      const next = f.scale.x + (target - f.scale.x) * 0.12;
      f.scale.setScalar(next);
      f.visible = next > 0.02;
      f.rotation.y += (pointerX + Math.sin(t * 0.7) * 0.25 + (idx === activeCap ? spinBurst : 0) - f.rotation.y) * 0.08;
      f.rotation.x += (pointerY - f.rotation.x) * 0.08;
      f.position.y = Math.sin(t * 1.15 + idx) * 0.1;
    });

    renderer.render(scene, camera);
  }
  animate();
}

// 4) PIPELINE 3D STAGE (Floating Glossy Software Badges per Selected Stage)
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

  // Stage 01: Sony Alpha + DaVinci Resolve
  const f0 = new THREE.Group();
  const sonyBadge = createSoftwareBadge3D('sony', 1.25);
  sonyBadge.position.set(-1.15, 0.2, 0.2);
  sonyBadge.rotation.set(0.1, 0.25, -0.05);
  const davinciBadge = createSoftwareBadge3D('davinci', 1.25);
  davinciBadge.position.set(1.15, -0.2, -0.1);
  davinciBadge.rotation.set(-0.08, -0.25, 0.05);
  f0.add(sonyBadge, davinciBadge);
  formations.push(f0);

  // Stage 02: Premiere Pro (Pr) + After Effects (Ae)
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

  // Stage 03: Remotion + HyperFrames + Google AI Studio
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
  let velX = 0.008;
  let velY = 0.005;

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
    velY = dx * 0.008;
    velX = dy * 0.008;
    group.rotation.y += velY;
    group.rotation.x += velX;
    prevX = e.clientX;
    prevY = e.clientY;
  });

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
// GSAP & SCROLLTRIGGER ANIMATIONS
// ============================================================
function initGSAPAnimations() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);

  // 1) Kinetic scroll zoom on Hero headline
  gsap.to('#hero-kinetic-title', {
    scale: 1.1,
    y: -24,
    ease: 'none',
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true,
    },
  });

  // 2) Scroll-fill text reveal on Manifesto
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

  // 3) Subtle entrance on capability accordion items
  gsap.from('.cap-acc-item', {
    y: 20,
    duration: 0.55,
    stagger: 0.08,
    ease: 'power3.out',
    clearProps: 'transform',
    scrollTrigger: {
      trigger: '#capabilities',
      start: 'top 85%',
      once: true,
    },
  });
}

// ============================================================
// BEHANCE RSS + SELECTED CASES
// ============================================================
const worksGrid = document.getElementById('works-grid');
const loadMoreBtn = document.getElementById('load-more-btn');
const filterButtons = document.querySelectorAll('.filter-pill');

function decodeHtmlEntities(str) {
  let result = str || '';
  const textarea = document.createElement('textarea');
  for (let i = 0; i < 3; i++) {
    textarea.innerHTML = result;
    const decoded = textarea.value;
    if (decoded === result) break;
    result = decoded;
  }
  return result
    .replace(/\s+\?\s+/g, ' — ')
    .replace(/\uFFFD/g, ' — ');
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str || '';
  return div.innerHTML;
}

function extractThumbnail(item) {
  if (item.thumbnail && item.thumbnail.startsWith('http')) return item.thumbnail;
  if (item.enclosure && item.enclosure.link && item.enclosure.link.startsWith('http')) return item.enclosure.link;
  const html = item.description || item.content || '';
  const match = html.match(/<img[^>]+src=["']([^"']+)["']/i);
  if (match && match[1]) return match[1];
  return 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1200&q=85';
}

function inferCategory(item) {
  const text = `${item.title || ''} ${(item.categories || []).join(' ')} ${item.description || ''}`.toLowerCase();
  if (text.includes('reel') || text.includes('tiktok') || text.includes('vertical') || text.includes('9:16')) return 'Reels/TikTok';
  if (text.includes('ai ') || text.includes('veo') || text.includes('avatar') || text.includes('generative')) return 'AI Video';
  if (text.includes('event') || text.includes('recap') || text.includes('fest') || text.includes('aftermovie')) return 'Event Recap';
  return 'Commercial';
}

function formatPubDate(dateStr) {
  if (!dateStr) return 'Behance Project';
  const date = new Date(dateStr.replace(' ', 'T'));
  if (Number.isNaN(date.getTime())) return 'Behance Project';
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

function mapBehanceItem(item, index) {
  const category = inferCategory(item);
  const dateLabel = formatPubDate(item.pubDate);
  const tools = Array.isArray(item.categories) && item.categories.length > 0
    ? item.categories.slice(0, 3)
    : ['Behance', dateLabel];

  return {
    id: item.guid || `behance-${index}`,
    title: decodeHtmlEntities(item.title) || 'Untitled Project',
    category,
    roleTag: `${category} • ${dateLabel}`,
    tools,
    ratio: category === 'Reels/TikTok' ? '9:16' : '16:9',
    thumbnail: extractThumbnail(item),
    externalUrl: item.link || 'https://www.behance.net/rizkydnm',
  };
}

function renderWorksSkeleton() {
  worksGrid.innerHTML = Array.from({ length: 4 })
    .map(
      () => `
      <div class="rounded-3xl bg-white border-2 border-[#0A1128]/15 overflow-hidden animate-pulse">
        <div class="aspect-[16/10] w-full bg-[#0A1128]/10"></div>
        <div class="p-7 space-y-3">
          <div class="h-3 w-24 rounded-full bg-[#0A1128]/10"></div>
          <div class="h-6 w-3/4 rounded-full bg-[#0A1128]/10"></div>
        </div>
      </div>
    `
    )
    .join('');
}

function renderWorks() {
  const filtered =
    currentFilter === 'All'
      ? activeWorks
      : activeWorks.filter((w) => w.category === currentFilter);

  const visibleItems = filtered.slice(0, visibleCount);

  if (visibleItems.length === 0) {
    worksGrid.innerHTML = `
      <div class="col-span-full text-center py-14 rounded-3xl bg-white border-2 border-[#0A1128]">
        <p class="font-grotesk text-base font-bold uppercase text-[#0A1128]">No cases in "${escapeHtml(currentFilter)}"</p>
        <p class="mt-1 text-sm text-[#0A1128]/70">Switch filter or view the full Behance archive.</p>
      </div>
    `;
    loadMoreBtn.classList.add('hidden');
    return;
  }

  worksGrid.innerHTML = visibleItems
    .map((work) => {
      const isExternal = Boolean(work.externalUrl);
      const toolBadges = (work.tools || [])
        .map(
          (tool) =>
            `<span class="rounded-full bg-[#F4F1EA] border border-[#0A1128]/15 text-[#0A1128] text-[11px] font-grotesk font-semibold px-3 py-0.5">${escapeHtml(tool)}</span>`
        )
        .join('');

      const cardContent = `
        <div class="relative aspect-[16/10] w-full overflow-hidden bg-[#0A1128]">
          <img
            src="${escapeHtml(work.thumbnail)}"
            alt="${escapeHtml(work.title)}"
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            loading="lazy"
          />
          <div class="absolute top-4 left-4">
            <span class="rounded-full bg-[#F5E642] text-[#0A1128] font-grotesk text-[11px] font-bold uppercase tracking-wider px-3 py-1 border border-[#0A1128]">
              ${escapeHtml(work.category)}
            </span>
          </div>
        </div>

        <div class="p-6 sm:p-8 flex flex-col justify-between gap-5">
          <div>
            <p class="font-grotesk text-xs font-bold uppercase tracking-widest text-[#1A4BFF]">${escapeHtml(work.roleTag)}</p>
            <h3 class="mt-1.5 font-display text-2xl sm:text-3xl uppercase leading-tight text-[#0A1128]">${escapeHtml(work.title)}</h3>
            <div class="mt-4 flex flex-wrap gap-1.5">${toolBadges}</div>
          </div>

          <div class="pt-4 border-t border-[#0A1128]/10 flex items-center justify-between">
            <span class="inline-flex items-center gap-2 rounded-full bg-[#0A1128] group-hover:bg-[#1A4BFF] text-[#F5E642] group-hover:text-white font-grotesk text-xs font-bold uppercase tracking-wider px-5 py-2.5 transition-colors">
              VIEW CASE →
            </span>
            <span class="font-grotesk text-xs font-bold uppercase tracking-wider text-[#0A1128]/60">
              ${isExternal ? 'Behance' : work.ratio}
            </span>
          </div>
        </div>
      `;

      if (isExternal) {
        return `
          <a
            href="${escapeHtml(work.externalUrl)}"
            target="_blank"
            rel="noopener noreferrer"
            class="work-card group block rounded-3xl bg-white overflow-hidden border-2 border-[#0A1128] shadow-[8px_8px_0px_#0A1128]"
          >
            ${cardContent}
          </a>
        `;
      }

      return `
        <article
          class="work-card group rounded-3xl bg-white overflow-hidden border-2 border-[#0A1128] shadow-[8px_8px_0px_#0A1128] cursor-pointer"
          data-work-id="${escapeHtml(work.id)}"
          tabindex="0"
          role="button"
        >
          ${cardContent}
        </article>
      `;
    })
    .join('');

  loadMoreBtn.classList.toggle('hidden', filtered.length <= visibleCount);

  document.querySelectorAll('.work-card[data-work-id]').forEach((card) => {
    const open = () => {
      const work = activeWorks.find((w) => w.id === card.dataset.workId);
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

async function loadBehanceWorks() {
  renderWorksSkeleton();
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 7000);

  try {
    const res = await fetch(BEHANCE_RSS_ENDPOINT, { signal: controller.signal });
    clearTimeout(timeoutId);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (data.status !== 'ok' || !Array.isArray(data.items) || data.items.length === 0) {
      throw new Error('Invalid RSS feed');
    }
    activeWorks = data.items.map(mapBehanceItem);
  } catch (err) {
    console.warn('Behance RSS fallback activated:', err.message);
    activeWorks = [...FALLBACK_WORKS];
  }

  visibleCount = WORKS_PAGE_SIZE;
  renderWorks();
}

loadMoreBtn.addEventListener('click', () => {
  visibleCount += WORKS_PAGE_SIZE;
  renderWorks();
});

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    currentFilter = btn.dataset.filter;
    visibleCount = WORKS_PAGE_SIZE;
    filterButtons.forEach((b) => {
      b.classList.remove('bg-[#0A1128]', 'text-[#F5E642]', 'border-[#0A1128]', 'active');
      b.classList.add('bg-transparent', 'text-[#0A1128]', 'border-[#0A1128]/25');
    });
    btn.classList.remove('bg-transparent', 'border-[#0A1128]/25');
    btn.classList.add('bg-[#0A1128]', 'text-[#F5E642]', 'border-[#0A1128]', 'active');
    renderWorks();
  });
});

// ============================================================
// RATE CARD EDITORIAL ROWS (06 / 07)
// ============================================================
const rateRowsContainer = document.getElementById('rate-cards-rows');
const btnIDR = document.getElementById('currency-idr');
const btnUSD = document.getElementById('currency-usd');

function renderRateRows() {
  rateRowsContainer.innerHTML = PACKAGES.map((pkg) => {
    const price = currentCurrency === 'IDR' ? pkg.priceIDR : pkg.priceUSD;
    const waText = encodeURIComponent(
      `Halo Achmad Rizky, saya ingin book paket "${pkg.name}" (${price} ${pkg.unit}).`
    );
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${waText}`;

    return `
      <div class="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center hover:bg-white/[0.06] px-3 sm:px-5 rounded-2xl transition-colors">
        <div class="lg:col-span-5">
          <div class="flex items-center gap-3">
            <span class="font-grotesk text-xs font-bold text-[#F5E642]">${pkg.num}</span>
            <h3 class="font-display text-3xl sm:text-4xl uppercase tracking-tight">${pkg.name}</h3>
          </div>
          <p class="mt-2 text-sm text-white/80">${pkg.subtitle}</p>
          <p class="mt-2 font-grotesk text-xs text-white/65">${pkg.deliverables}</p>
        </div>

        <div class="lg:col-span-4 lg:text-right">
          <div class="font-display text-4xl sm:text-5xl text-[#F5E642] tracking-tight">${price}</div>
          <div class="mt-1 font-grotesk text-xs uppercase tracking-widest text-white/75">
            ${pkg.unit} · ${pkg.turnaround}
          </div>
        </div>

        <div class="lg:col-span-3 lg:text-right">
          <a
            href="${waUrl}"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 rounded-full bg-[#F5E642] hover:bg-white text-[#0A1128] font-grotesk text-xs sm:text-sm font-bold uppercase tracking-wider px-6 py-3.5 transition-all active:scale-95"
          >
            BOOK PACKAGE →
          </a>
        </div>
      </div>
    `;
  }).join('');
}

function setCurrency(currency) {
  currentCurrency = currency;
  const isIDR = currency === 'IDR';
  btnIDR.classList.toggle('bg-[#F5E642]', isIDR);
  btnIDR.classList.toggle('text-[#0A1128]', isIDR);
  btnIDR.classList.toggle('text-white/75', !isIDR);

  btnUSD.classList.toggle('bg-[#F5E642]', !isIDR);
  btnUSD.classList.toggle('text-[#0A1128]', !isIDR);
  btnUSD.classList.toggle('text-white/75', isIDR);

  renderRateRows();
}

btnIDR.addEventListener('click', () => setCurrency('IDR'));
btnUSD.addEventListener('click', () => setCurrency('USD'));

// ============================================================
// SHOWREEL & VIDEO MODAL PLAYER (./assets/showreel.mp4 with audio)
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
  modalRole.textContent = `${work.roleTag} · ${(work.tools || []).join(', ')}`;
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
    roleTag: 'Director’s Cut • Commercial, Event & AI Motion',
    tools: ['Sony a7 IV', 'DaVinci Resolve', 'Veo', 'Remotion'],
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
// CONTACT BRIEF FORM -> WHATSAPP + COPY EMAIL
// ============================================================
const budgetPills = document.querySelectorAll('.budget-pill');
budgetPills.forEach((pill) => {
  pill.addEventListener('click', () => {
    selectedBudget = pill.dataset.budget;
    budgetPills.forEach((p) => {
      p.classList.remove('bg-[#0A1128]', 'text-[#F5E642]', 'border-[#0A1128]', 'active');
      p.classList.add('bg-white', 'text-[#0A1128]', 'border-[#0A1128]/20');
    });
    pill.classList.remove('bg-white', 'border-[#0A1128]/20');
    pill.classList.add('bg-[#0A1128]', 'text-[#F5E642]', 'border-[#0A1128]', 'active');
  });
});

document.getElementById('brief-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('brief-name').value.trim();
  const email = document.getElementById('brief-email').value.trim();
  const desc = document.getElementById('brief-desc').value.trim();

  const message = encodeURIComponent(
    `Halo Achmad Rizky!\n\n*Project Brief*\n• Nama: ${name}\n• Email: ${email}\n• Budget: ${selectedBudget}\n• Deskripsi: ${desc}`
  );
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank', 'noopener,noreferrer');
});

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
// BOOTSTRAP
// ============================================================
renderRateRows();
loadBehanceWorks();
initHero3D();
initManifesto3D();
initCapabilities3D();
initPipeline3D();
initContact3D();
initGSAPAnimations();
