// ============================================================
// DATA & CONFIG
// ============================================================
const BEHANCE_RSS_ENDPOINT =
  'https://api.rss2json.com/v1/api.json?rss_url=' +
  encodeURIComponent('https://www.behance.net/feeds/user?username=rizkydnm');

const WORKS_PAGE_SIZE = 6;
const WHATSAPP_NUMBER = '6281296986101';
let selectedBudget = 'Under $300';

const HASH_TO_FILTER = {
  '#all': 'All',
  '#ads': 'Commercial',
  '#events': 'Event Recap',
  '#ai-video': 'AI Video',
  '#retention': 'Reels/TikTok',
};

const FILTER_TO_HASH = {
  'All': '#all',
  'Commercial': '#ads',
  'Event Recap': '#events',
  'AI Video': '#ai-video',
  'Reels/TikTok': '#retention',
};

const CURATED_WORKS = [
  {
    id: 'flimeal-rose-all-day',
    title: 'Flimeal x Rosé All Day Commercial',
    category: 'Commercial',
    role: 'Commercial • Color & Motion',
    deliverables: '16:9 Master + 9:16 Hook Variations',
    tools: ['DaVinci Resolve', 'After Effects'],
    ratio: '16:9',
    thumbnail: './assets/preview-commercial.webp',
    videoUrl: './assets/preview-commercial.mp4',
  },
  {
    id: 'tiba-tiba-tenis',
    title: 'Tiba-Tiba Tenis by Vindes',
    category: 'Event Recap',
    role: 'Event Recap • Highlight Edit',
    deliverables: 'High-Energy Highlight Cut + Sound Design',
    tools: ['Premiere Pro', 'Sound Design'],
    ratio: '16:9',
    thumbnail: './assets/case-event-2.webp',
    videoUrl: './assets/showreel.mp4',
  },
  {
    id: 'gens-djarum-2026',
    title: 'Gens Djarum 2026 Multi-City Recap',
    category: 'Event Recap',
    role: 'Videography & Lead Edit',
    deliverables: 'Landscape Aftermovie + Same-Day Reels',
    tools: ['Sony a7 IV', 'S-Log3', 'Premiere Pro'],
    ratio: '16:9',
    thumbnail: './assets/preview-event.webp',
    videoUrl: './assets/preview-event.mp4',
  },
  {
    id: 'ai-commercial-avatar',
    title: 'AI Commercial & Avatar Production',
    category: 'AI Video',
    role: 'AI Video • Veo & AI Studio',
    deliverables: 'AI Spot + Lip-Sync Brand Avatar',
    tools: ['Google AI Studio', 'Veo', 'Runway'],
    ratio: '9:16',
    thumbnail: './assets/preview-ai.webp',
    videoUrl: './assets/preview-ai.mp4',
  },
  {
    id: 'programmatic-motion-remotion',
    title: 'Programmatic Motion & Kinetic Systems',
    category: 'AI Video',
    role: 'Motion Engineer & Editor',
    deliverables: 'Code-Driven Templates + 60fps Renders',
    tools: ['Remotion', 'HyperFrames', 'After Effects'],
    ratio: '16:9',
    thumbnail: './assets/preview-motion.webp',
    videoUrl: './assets/preview-motion.mp4',
  },
  {
    id: 'retention-social-reels',
    title: 'D2C & Creator Retention Edits',
    category: 'Reels/TikTok',
    role: 'Retention Editor',
    deliverables: '9:16 Hook Variations + Motion Overlays',
    tools: ['Premiere Pro', 'CapCut', 'DaVinci Resolve'],
    ratio: '16:9',
    thumbnail: './assets/case-retention.webp',
    videoUrl: './assets/showreel.mp4',
  },
];

let activeWorks = [...CURATED_WORKS];
let currentFilter = 'All';
let visibleCount = WORKS_PAGE_SIZE;

// ============================================================
// HELPERS (XSS-safe escaping & clean HTML entity decoding)
// ============================================================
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
  return './assets/case-ads.webp';
}

function inferCategory(item) {
  const text = `${item.title || ''} ${(item.categories || []).join(' ')} ${item.description || ''}`.toLowerCase();
  const isAI = /\bai\b/.test(text) ||
    ['avatar', 'veo', 'generative', 'hedra', 'remotion', 'motion'].some((kw) => text.includes(kw));
  if (isAI) return 'AI Video';
  if (['event', 'recap', 'fest', 'aftermovie', 'afterparty', 'gala', 'tenis'].some((kw) => text.includes(kw))) {
    return 'Event Recap';
  }
  if (['reel', 'tiktok', 'vertical', '9:16', 'retention'].some((kw) => text.includes(kw))) {
    return 'Reels/TikTok';
  }
  return 'Commercial';
}

function formatPubDate(dateStr) {
  if (!dateStr) return 'Behance';
  const date = new Date(dateStr.replace(' ', 'T'));
  if (Number.isNaN(date.getTime())) return 'Behance';
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

function mapBehanceItem(item, index) {
  const category = inferCategory(item);
  const dateLabel = formatPubDate(item.pubDate);
  const tools = Array.isArray(item.categories) && item.categories.length > 0
    ? item.categories.slice(0, 3).map((t) => decodeHtmlEntities(t))
    : ['Behance', dateLabel];

  return {
    id: item.guid || `behance-${index}`,
    title: decodeHtmlEntities(item.title) || 'Untitled Project',
    category,
    role: `${category} • ${dateLabel}`,
    deliverables: 'Full Case Study on Behance',
    tools,
    ratio: category === 'Reels/TikTok' ? '9:16' : '16:9',
    thumbnail: extractThumbnail(item),
    externalUrl: item.link || 'https://www.behance.net/rizkydnm',
  };
}

// ============================================================
// HERO INLINE SHOWREEL FACADE
// ============================================================
function initHeroInlineShowreel() {
  const playBtn = document.getElementById('hero-inline-play');
  const slot = document.getElementById('hero-showreel-slot');
  if (!playBtn || !slot) return;

  playBtn.addEventListener('click', () => {
    const video = document.createElement('video');
    video.src = './assets/showreel.mp4';
    video.autoplay = true;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.className = 'w-full h-full object-cover';

    slot.innerHTML = '';
    slot.appendChild(video);
    slot.classList.remove('hidden');
    playBtn.classList.add('hidden');
    video.play().catch(() => {});
  });
}

// ============================================================
// SELECTED WORK BENTO GRID + HOVER-TO-PLAY PREVIEW
// ============================================================
const worksGrid = document.getElementById('works-grid');
const loadMoreBtn = document.getElementById('load-more-btn');
const filterButtons = document.querySelectorAll('.filter-pill');

function attachHoverPreview(card, videoUrl) {
  const mediaBox = card.querySelector('.work-media-box');
  if (!mediaBox || !videoUrl) return;

  let videoEl = null;

  const startPreview = () => {
    if (videoEl) return;
    videoEl = document.createElement('video');
    videoEl.src = videoUrl;
    videoEl.muted = true;
    videoEl.autoplay = true;
    videoEl.loop = true;
    videoEl.playsInline = true;
    videoEl.className = 'absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-300 pointer-events-none';
    mediaBox.appendChild(videoEl);
    requestAnimationFrame(() => {
      if (videoEl) videoEl.classList.replace('opacity-0', 'opacity-100');
    });
    videoEl.play().catch(() => {});
  };

  const stopPreview = () => {
    if (!videoEl) return;
    videoEl.pause();
    videoEl.removeAttribute('src');
    videoEl.remove();
    videoEl = null;
  };

  card.addEventListener('mouseenter', startPreview);
  card.addEventListener('mouseleave', stopPreview);
}

function renderWorks() {
  const filtered =
    currentFilter === 'All'
      ? activeWorks
      : activeWorks.filter((w) => w.category === currentFilter);

  const visibleItems = filtered.slice(0, visibleCount);

  if (visibleItems.length === 0) {
    worksGrid.innerHTML = `
      <div class="col-span-full text-center py-12 rounded-3xl bg-white/75 backdrop-blur-xl border border-black/[0.08]">
        <p class="font-grotesk text-sm font-bold uppercase text-[#111827]">No cases in "${escapeHtml(currentFilter)}"</p>
        <p class="mt-1 text-xs text-[#4B5563]">Switch category or view the full Behance archive.</p>
      </div>
    `;
    loadMoreBtn.classList.add('hidden');
    return;
  }

  worksGrid.innerHTML = visibleItems
    .map((work, idx) => {
      const isExternal = Boolean(work.externalUrl);
      const hasVideo = Boolean(work.videoUrl);
      const staggerDelay = Math.min(idx * 55, 330);
      const toolBadges = (work.tools || [])
        .map(
          (tool) =>
            `<span class="rounded-full bg-[#F5F5F7] border border-black/[0.06] text-[#374151] text-[11px] font-grotesk font-medium px-2.5 py-0.5">${escapeHtml(tool)}</span>`
        )
        .join('');

      const cardInner = `
        <div class="work-media-box relative aspect-[16/10] w-full overflow-hidden bg-[#111827]">
          <img
            src="${escapeHtml(work.thumbnail)}"
            alt="${escapeHtml(work.title)}"
            width="960"
            height="600"
            loading="lazy"
            decoding="async"
            class="case-parallax-img w-full h-full object-cover scale-[1.06] group-hover:scale-[1.1] transition-transform duration-500 ease-out will-change-transform"
          />
          <div class="absolute top-3 left-3 z-10 flex items-center gap-1.5">
            <span class="rounded-full bg-white/85 backdrop-blur-md text-[#111827] font-grotesk text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 border border-black/[0.08]">
              ${escapeHtml(work.category)}
            </span>
          </div>
          ${hasVideo ? `
            <span class="absolute bottom-3 right-3 z-10 rounded-full bg-black/55 backdrop-blur-md text-white font-grotesk text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 border border-white/15">
              Hover Preview
            </span>
          ` : ''}
        </div>

        <div class="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
          <div>
            <p class="font-grotesk text-[11px] font-semibold uppercase tracking-wider text-[#1A4BFF]">${escapeHtml(work.role)}</p>
            <h3 class="mt-1 font-sans font-bold text-lg sm:text-xl leading-snug text-[#111827]">${escapeHtml(work.title)}</h3>
            <p class="mt-1.5 text-xs text-[#4B5563]">${escapeHtml(work.deliverables)}</p>
            <div class="mt-3 flex flex-wrap gap-1.5">${toolBadges}</div>
          </div>

          <div class="pt-3.5 border-t border-black/[0.06] flex items-center justify-between text-xs font-grotesk font-semibold">
            <span class="arrow-nudge inline-flex items-center gap-1 text-[#111827] group-hover:text-[#1A4BFF] transition-colors">
              <span>${isExternal ? 'View on Behance' : 'Watch Case'}</span>
              <span class="arrow-icon" aria-hidden="true">${isExternal ? '↗' : '→'}</span>
            </span>
            <span class="text-[#4B5563]">${escapeHtml(work.ratio || '16:9')}</span>
          </div>
        </div>
      `;

      if (isExternal) {
        return `
          <a
            href="${escapeHtml(work.externalUrl)}"
            target="_blank"
            rel="noopener noreferrer"
            class="work-card work-card-enter group rounded-3xl bg-white/80 backdrop-blur-xl border border-black/[0.08] overflow-hidden shadow-[0_6px_24px_rgba(0,0,0,0.03)] flex flex-col justify-between"
            style="--card-delay: ${staggerDelay}ms"
          >
            ${cardInner}
          </a>
        `;
      }

      return `
        <article
          class="work-card work-card-enter group rounded-3xl bg-white/80 backdrop-blur-xl border border-black/[0.08] overflow-hidden shadow-[0_6px_24px_rgba(0,0,0,0.03)] cursor-pointer flex flex-col justify-between"
          data-work-id="${escapeHtml(work.id)}"
          style="--card-delay: ${staggerDelay}ms"
          tabindex="0"
          role="button"
        >
          ${cardInner}
        </article>
      `;
    })
    .join('');

  loadMoreBtn.classList.toggle('hidden', filtered.length <= visibleCount);

  document.querySelectorAll('.work-card[data-work-id]').forEach((card) => {
    const work = activeWorks.find((w) => w.id === card.dataset.workId);
    if (!work) return;

    if (work.videoUrl) attachHoverPreview(card, work.videoUrl);

    const open = () => {
      if (work.videoUrl) openVideoModal(work);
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

async function fetchBehanceAdditions() {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 5000);
  try {
    const res = await fetch(BEHANCE_RSS_ENDPOINT, { signal: controller.signal });
    clearTimeout(timeoutId);
    if (!res.ok) return;
    const data = await res.json();
    if (data.status !== 'ok' || !Array.isArray(data.items) || data.items.length === 0) return;

    const existingTitles = new Set(CURATED_WORKS.map((w) => w.title.toLowerCase()));
    const behanceExtras = data.items
      .map(mapBehanceItem)
      .filter((item) => !existingTitles.has(item.title.toLowerCase()));

    if (behanceExtras.length > 0) {
      activeWorks = [...CURATED_WORKS, ...behanceExtras];
      renderWorks();
    }
  } catch {
    // Curated local works remain active on offline/timeout
  }
}

const filterIndicator = document.getElementById('filter-pill-indicator');

function moveFilterIndicator(activeBtn) {
  if (!filterIndicator || !activeBtn) return;
  const x = activeBtn.offsetLeft;
  const y = activeBtn.offsetTop;
  filterIndicator.style.width = `${activeBtn.offsetWidth}px`;
  filterIndicator.style.height = `${activeBtn.offsetHeight}px`;
  filterIndicator.style.transform = `translate3d(${x}px, ${y}px, 0)`;
}

function applyPortfolioFilter(category, updateHash = true) {
  currentFilter = category || 'All';
  visibleCount = WORKS_PAGE_SIZE;

  let activeBtn = null;
  filterButtons.forEach((b) => {
    const isActive = b.dataset.filter === currentFilter;
    if (isActive) activeBtn = b;
    b.classList.toggle('active', isActive);
    b.classList.toggle('text-white', isActive);
    b.classList.toggle('text-[#374151]', !isActive);
  });

  if (activeBtn) moveFilterIndicator(activeBtn);

  if (updateHash && FILTER_TO_HASH[currentFilter]) {
    history.replaceState(null, '', FILTER_TO_HASH[currentFilter]);
  }

  renderWorks();
}

window.addEventListener('resize', () => {
  const activeBtn = document.querySelector('.filter-pill.active');
  if (activeBtn) moveFilterIndicator(activeBtn);
}, { passive: true });

function handlePortfolioHash(shouldScroll = false) {
  const hash = window.location.hash.toLowerCase();
  if (HASH_TO_FILTER[hash]) {
    applyPortfolioFilter(HASH_TO_FILTER[hash], false);
    if (shouldScroll) {
      const workSection = document.getElementById('work');
      if (workSection) {
        setTimeout(() => {
          workSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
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
// VIDEO MODAL PLAYER (Full audio playback on click)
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

document.getElementById('hero-watch-showreel').addEventListener('click', () => {
  openVideoModal({
    title: 'Achmad Rizky — Official Showreel',
    category: 'Showreel',
    role: 'Commercial, Retention & AI Motion',
    tools: ['Premiere Pro', 'After Effects', 'DaVinci Resolve', 'Remotion'],
    ratio: '16:9',
    videoUrl: './assets/showreel.mp4',
  });
});

modalClose.addEventListener('click', closeVideoModal);
modalBackdrop.addEventListener('click', closeVideoModal);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && videoModal.classList.contains('is-open')) closeVideoModal();
});

// ============================================================
// CONTACT BRIEF FORM -> WHATSAPP + COPY EMAIL & MOBILE MENU
// ============================================================
const budgetPills = document.querySelectorAll('.budget-pill');
budgetPills.forEach((pill) => {
  pill.addEventListener('click', () => {
    selectedBudget = pill.dataset.budget;
    budgetPills.forEach((p) => {
      const isMatch = p === pill;
      p.classList.toggle('active', isMatch);
      p.classList.toggle('bg-[#111827]', isMatch);
      p.classList.toggle('text-white', isMatch);
      p.classList.toggle('border-[#111827]', isMatch);
      p.classList.toggle('bg-[#F5F5F7]', !isMatch);
      p.classList.toggle('text-[#374151]', !isMatch);
      p.classList.toggle('border-black/[0.08]', !isMatch);
    });
  });
});

const briefForm = document.getElementById('brief-form');
if (briefForm) {
  briefForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('brief-name').value.trim();
    const email = document.getElementById('brief-email').value.trim();
    const desc = document.getElementById('brief-desc').value.trim();
    const message = encodeURIComponent(
      `Hi Achmad Rizky,\n\n*Project Brief*\n• Name: ${name}\n• Email: ${email}\n• Estimated Budget: ${selectedBudget}\n• Project Brief: ${desc}`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank', 'noopener,noreferrer');
  });
}

const copyEmailBtn = document.getElementById('copy-email-btn');
const copyEmailText = document.getElementById('copy-email-text');
if (copyEmailBtn && copyEmailText) {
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
}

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
// SCROLL-TRIGGERED REVEALS (IntersectionObserver + Safety Net)
// ============================================================
function initScrollReveals() {
  const nodes = document.querySelectorAll('.reveal-on-scroll');
  if (!nodes.length) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || !('IntersectionObserver' in window)) {
    nodes.forEach((el) => el.classList.add('is-revealed'));
    return;
  }

  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.06, rootMargin: '0px 0px -20px 0px' }
  );

  nodes.forEach((el) => obs.observe(el));

  // Safety fallback: ensure no section ever stays stuck invisible
  setTimeout(() => {
    nodes.forEach((el) => {
      if (!el.classList.contains('is-revealed')) {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 1.15) {
          el.classList.add('is-revealed');
        }
      }
    });
  }, 1500);
}

// ============================================================
// FLUID FAQ ACCORDION (CSS Grid Row Interpolation)
// ============================================================
function initFaqAccordion() {
  const items = document.querySelectorAll('.faq-item');
  items.forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    if (!trigger) return;
    trigger.addEventListener('click', () => {
      const willOpen = !item.classList.contains('is-open');
      item.classList.toggle('is-open', willOpen);
      trigger.setAttribute('aria-expanded', String(willOpen));
    });
  });
}

// ============================================================
// APPLE-STYLE MOTION ENGINE (Lenis + Scroll-Scrubbed rAF)
// ============================================================
function initAppleMotionEngine() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const manifestoEl = document.getElementById('manifesto-text');

  // Prepare Manifesto words for sequential scroll illumination
  let manifestoWords = [];
  if (manifestoEl) {
    const words = manifestoEl.textContent.trim().split(/\s+/);
    manifestoEl.innerHTML = words
      .map((w) => `<span class="manifesto-word${prefersReduced ? ' is-lit' : ''}">${escapeHtml(w)}</span>`)
      .join(' ');
    manifestoWords = Array.from(manifestoEl.querySelectorAll('.manifesto-word'));
  }

  if (prefersReduced) return;

  // Desktop 21st.dev Spotlight Bento Glow + Subtle Magnetic CTA Pull
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.addEventListener(
      'pointermove',
      (e) => {
        const card = e.target.closest('.bento-card, .work-card');
        if (!card) return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', `${(e.clientX - rect.left).toFixed(1)}px`);
        card.style.setProperty('--mouse-y', `${(e.clientY - rect.top).toFixed(1)}px`);
      },
      { passive: true }
    );

    document.querySelectorAll('.tactile-btn').forEach((btn) => {
      btn.addEventListener(
        'pointermove',
        (e) => {
          const rect = btn.getBoundingClientRect();
          const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.12;
          const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.15;
          btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
        },
        { passive: true }
      );
      btn.addEventListener('pointerleave', () => {
        btn.style.transform = '';
      });
    });
  }

  // 1) Initialize Lenis Smooth Momentum Scrolling
  let lenis = null;
  if (typeof window.Lenis !== 'undefined') {
    lenis = new window.Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.15,
    });
  }

  // Smooth anchor link gliding via Lenis
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      if (lenis) {
        lenis.scrollTo(target, { offset: -72, duration: 1.15 });
      } else {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // 2) Continuous Scroll-Scrubbed Transforms (60fps rAF)
  const heroCard = document.getElementById('hero-showreel-card');
  const manifestoSection = document.getElementById('manifesto');
  const doodleImg = document.getElementById('doodle-portrait-img');
  const depthHeadings = document.querySelectorAll('.depth-heading');

  const clamp01 = (v) => Math.max(0, Math.min(1, v));

  function updateScrollScrub() {
    const vh = window.innerHeight || 800;

    // Hero Showreel Card: scales smoothly 0.94 -> 1.0 with subtle radius ease & Y-parallax
    if (heroCard) {
      const rect = heroCard.getBoundingClientRect();
      const scrollProgress = clamp01(-rect.top / Math.max(rect.height, 1));
      const scaleProgress = clamp01((window.scrollY || 0) / 180);
      const scale = 0.94 + scaleProgress * 0.06;
      const yShift = scrollProgress * -18;
      const radius = 28 - scaleProgress * 4;
      heroCard.style.transform = `translate3d(0, ${yShift.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
      heroCard.style.borderRadius = `${radius.toFixed(1)}px`;
    }

    // Manifesto Word-by-Word Illumination
    if (manifestoSection && manifestoWords.length) {
      const mRect = manifestoSection.getBoundingClientRect();
      const start = vh * 0.85;
      const end = vh * 0.25;
      const progress = clamp01((start - mRect.top) / (start - end));
      const litIndex = Math.floor(progress * manifestoWords.length) - 1;
      for (let i = 0; i < manifestoWords.length; i++) {
        manifestoWords[i].classList.toggle('is-lit', i <= litIndex);
      }
    }

    // Doodle Portrait opposing vertical parallax
    if (doodleImg) {
      const dRect = doodleImg.getBoundingClientRect();
      if (dRect.bottom > 0 && dRect.top < vh) {
        const norm = (dRect.top + dRect.height * 0.5) / vh - 0.5;
        const yOffset = norm * -22;
        doodleImg.style.transform = `translate3d(0, ${yOffset.toFixed(2)}px, 0) scale(1.06)`;
      }
    }

    // Case Study Thumbnails subtle opposing vertical parallax
    const caseImgs = document.querySelectorAll('.case-parallax-img');
    caseImgs.forEach((img) => {
      const cRect = img.getBoundingClientRect();
      if (cRect.bottom > 0 && cRect.top < vh) {
        const norm = (cRect.top + cRect.height * 0.5) / vh - 0.5;
        const yOffset = norm * -14;
        img.style.transform = `translate3d(0, ${yOffset.toFixed(2)}px, 0) scale(1.06)`;
      }
    });

    // Depth Pacing on Section Headings
    depthHeadings.forEach((heading) => {
      const hRect = heading.getBoundingClientRect();
      if (hRect.bottom > 0 && hRect.top < vh) {
        const norm = (hRect.top / vh) - 0.5;
        const yDrift = norm * 10;
        heading.style.transform = `translate3d(0, ${yDrift.toFixed(2)}px, 0)`;
      }
    });
  }

  function raf(time) {
    if (lenis) lenis.raf(time);
    updateScrollScrub();
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);
}

// ============================================================
// BOOTSTRAP
// ============================================================
initFaqAccordion();
initScrollReveals();
initHeroInlineShowreel();
if (!handlePortfolioHash(true)) {
  applyPortfolioFilter('All', false);
}
initAppleMotionEngine();

// Fetch live Behance showcase items in the background without blocking FCP/LCP
const scheduleIdle = window.requestIdleCallback || ((cb) => setTimeout(cb, 1200));
scheduleIdle(() => fetchBehanceAdditions());
