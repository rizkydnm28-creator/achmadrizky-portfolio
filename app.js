// Behance RSS Feed via rss2json
const BEHANCE_RSS_ENDPOINT =
  'https://api.rss2json.com/v1/api.json?rss_url=' +
  encodeURIComponent('https://www.behance.net/feeds/user?username=rizkydnm');

// Fallback Works Data (used automatically if Behance RSS fails to load)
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
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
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
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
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
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoy.mp4',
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
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4',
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
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4',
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
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
  },
];

// Services & Rate Card Data (3 Packages, Apple Comparison Table Style)
const PACKAGES = [
  {
    id: 'short-form',
    name: 'Short-Form / Reels',
    subtitle: 'High-retention vertical content built for TikTok, Reels & Shorts.',
    badge: null,
    priceIDR: 'Rp 1.500.000',
    priceUSD: '$95',
    unit: 'per video (up to 60s)',
    turnaround: '2–3 Hari Kerja',
    deliverables: [
      'Dynamic hook & retention pacing',
      'Clean kinetic captions & motion graphics',
      'Color grading (Rec.709) & SFX mix',
      '9:16 vertical master export',
      '2x revision rounds',
    ],
  },
  {
    id: 'commercial-event',
    name: 'Commercial & Event',
    subtitle: 'Full-scale shooting & narrative post-production for brands & events.',
    badge: 'Most Popular',
    priceIDR: 'Rp 6.500.000',
    priceUSD: '$420',
    unit: 'per project (up to 2 min)',
    turnaround: '5–7 Hari Kerja',
    deliverables: [
      'Sony a7 IV S-Log3 shoot / offline-online edit',
      'DaVinci Resolve cinematic color grading',
      'Custom title design & soundscape',
      'Multi-format delivery (16:9 + 9:16 cutdown)',
      '3x structured revision rounds',
    ],
  },
  {
    id: 'ai-motion',
    name: 'AI & Motion Production',
    subtitle: 'End-to-end generative AI video & programmatic motion campaigns.',
    badge: 'Flagship',
    priceIDR: 'Rp 9.500.000',
    priceUSD: '$600',
    unit: 'per campaign',
    turnaround: '7–10 Hari Kerja',
    deliverables: [
      'AI look-dev & storyboard (Google AI Studio / Veo)',
      'Programmatic motion graphics via Remotion',
      'Hybrid compositing, voiceover & sound design',
      '4K ProRes / H.264 master delivery',
      'Dedicated creative direction sync',
    ],
  },
];

const WHATSAPP_NUMBER = '6281296986101';
const WORKS_PAGE_SIZE = 6;

let activeWorks = [...FALLBACK_WORKS];
let currentFilter = 'All';
let visibleCount = WORKS_PAGE_SIZE;
let currentCurrency = 'IDR';

// DOM References
const worksGrid = document.getElementById('works-grid');
const loadMoreBtn = document.getElementById('load-more-btn');
const filterButtons = document.querySelectorAll('.filter-pill');
const rateCardsGrid = document.getElementById('rate-cards-grid');
const btnIDR = document.getElementById('currency-idr');
const btnUSD = document.getElementById('currency-usd');

// Modal References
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

// Helpers for Behance RSS parsing
function decodeHtmlEntities(str) {
  let result = str || '';
  const textarea = document.createElement('textarea');
  for (let i = 0; i < 3; i++) {
    textarea.innerHTML = result;
    const decoded = textarea.value;
    if (decoded === result) break;
    result = decoded;
  }
  return result;
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str || '';
  return div.innerHTML;
}

function extractThumbnail(item) {
  if (item.thumbnail && item.thumbnail.startsWith('http')) {
    return item.thumbnail;
  }
  if (item.enclosure && item.enclosure.link && item.enclosure.link.startsWith('http')) {
    return item.enclosure.link;
  }
  const html = item.description || item.content || '';
  const match = html.match(/<img[^>]+src=["']([^"']+)["']/i);
  if (match && match[1]) {
    return match[1];
  }
  return 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1200&q=85';
}

function inferCategory(item) {
  const text = `${item.title || ''} ${(item.categories || []).join(' ')} ${item.description || ''}`.toLowerCase();
  if (text.includes('reel') || text.includes('tiktok') || text.includes('vertical') || text.includes('9:16')) {
    return 'Reels/TikTok';
  }
  if (text.includes('ai ') || text.includes('veo') || text.includes('avatar') || text.includes('generative')) {
    return 'AI Video';
  }
  if (text.includes('event') || text.includes('recap') || text.includes('fest') || text.includes('aftermovie')) {
    return 'Event Recap';
  }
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
    duration: 'Behance',
    thumbnail: extractThumbnail(item),
    externalUrl: item.link || 'https://www.behance.net/rizkydnm',
  };
}

// Render Loading Skeleton while fetching Behance RSS
function renderWorksSkeleton() {
  worksGrid.innerHTML = Array.from({ length: 6 })
    .map(
      () => `
      <div class="rounded-3xl bg-white overflow-hidden border border-black/[0.05] shadow-[0_8px_30px_rgba(0,0,0,0.04)] animate-pulse">
        <div class="aspect-[16/10] w-full bg-black/10"></div>
        <div class="p-6 sm:p-7 space-y-3">
          <div class="h-3 w-28 rounded-full bg-black/10"></div>
          <div class="h-5 w-3/4 rounded-full bg-black/10"></div>
          <div class="flex gap-2 pt-1">
            <div class="h-5 w-16 rounded-full bg-black/5"></div>
            <div class="h-5 w-20 rounded-full bg-black/5"></div>
          </div>
        </div>
      </div>
    `
    )
    .join('');
}

// Render Selected Works Bento Grid (6 by default + Load More)
function renderWorks() {
  const filtered =
    currentFilter === 'All'
      ? activeWorks
      : activeWorks.filter((w) => w.category === currentFilter);

  const visibleItems = filtered.slice(0, visibleCount);

  if (visibleItems.length === 0) {
    worksGrid.innerHTML = `
      <div class="col-span-full text-center py-14 rounded-3xl bg-white border border-black/[0.05]">
        <p class="text-base font-medium text-[#1D1D1F]">Belum ada karya di kategori "${escapeHtml(currentFilter)}".</p>
        <p class="mt-1 text-sm text-[#6E6E73]">Pilih kategori lain atau lihat seluruh arsip di Behance.</p>
      </div>
    `;
    loadMoreBtn.classList.add('hidden');
    return;
  }

  worksGrid.innerHTML = visibleItems
    .map((work) => {
      const isExternal = Boolean(work.externalUrl);
      const isVertical = work.ratio === '9:16';
      const toolBadges = (work.tools || [])
        .map(
          (tool) =>
            `<span class="rounded-full bg-[#F5F5F7] text-[#6E6E73] text-[11px] font-medium px-2.5 py-0.5">${escapeHtml(tool)}</span>`
        )
        .join('');

      const cardInner = `
        <div class="relative aspect-[16/10] w-full overflow-hidden bg-black">
          <img
            src="${escapeHtml(work.thumbnail)}"
            alt="${escapeHtml(work.title)}"
            class="w-full h-full object-cover opacity-95 group-hover:scale-105 transition-transform duration-700 ease-out"
            loading="lazy"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent"></div>

          <!-- Badge -->
          <div class="absolute top-4 right-4 flex items-center gap-2">
            <span class="rounded-full bg-black/55 backdrop-blur-md text-white text-[11px] font-medium px-2.5 py-1">
              ${isExternal ? 'Behance ↗' : isVertical ? '9:16 Vertical' : '16:9'}
            </span>
            ${
              !isExternal && work.duration
                ? `<span class="rounded-full bg-black/55 backdrop-blur-md text-white text-[11px] font-medium px-2.5 py-1">${escapeHtml(work.duration)}</span>`
                : ''
            }
          </div>

          <!-- Hover Action Indicator -->
          <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div class="w-14 h-14 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center shadow-lg">
              ${
                isExternal
                  ? `<svg class="w-5 h-5 text-[#1D1D1F]" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M14 5h5v5m0-5L10 14m-4-4H5a2 2 0 00-2 2v7a2 2 0 002 2h7a2 2 0 002-2v-1" /></svg>`
                  : `<svg class="w-5 h-5 text-[#1D1D1F] translate-x-0.5 fill-current" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>`
              }
            </div>
          </div>
        </div>

        <!-- Card Body -->
        <div class="p-6 sm:p-7">
          <div class="flex items-start justify-between gap-4">
            <div>
              <p class="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0071E3]">${escapeHtml(work.roleTag)}</p>
              <h3 class="mt-1.5 text-lg sm:text-xl font-semibold tracking-tight text-[#1D1D1F]">${escapeHtml(work.title)}</h3>
            </div>
            <span class="shrink-0 w-9 h-9 rounded-full bg-[#F5F5F7] group-hover:bg-[#0071E3] text-[#1D1D1F] group-hover:text-white flex items-center justify-center transition-colors">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </span>
          </div>

          <!-- Tools / Category Tags -->
          <div class="mt-4 flex flex-wrap gap-1.5">
            ${toolBadges}
          </div>
        </div>
      `;

      if (isExternal) {
        return `
          <a
            href="${escapeHtml(work.externalUrl)}"
            target="_blank"
            rel="noopener noreferrer"
            class="work-card group block rounded-3xl bg-white overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_48px_rgba(0,0,0,0.10)] border border-black/[0.05]"
            aria-label="Open ${escapeHtml(work.title)} on Behance"
          >
            ${cardInner}
          </a>
        `;
      }

      return `
        <article
          class="work-card group relative rounded-3xl bg-white overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_48px_rgba(0,0,0,0.10)] cursor-pointer border border-black/[0.05]"
          data-work-id="${escapeHtml(work.id)}"
          tabindex="0"
          role="button"
          aria-label="Play ${escapeHtml(work.title)}"
        >
          ${cardInner}
        </article>
      `;
    })
    .join('');

  // Toggle Load More button visibility
  if (filtered.length > visibleCount) {
    loadMoreBtn.classList.remove('hidden');
  } else {
    loadMoreBtn.classList.add('hidden');
  }

  // Attach modal listeners for fallback video cards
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

// Fetch Behance RSS Feed with automatic fallback
async function loadBehanceWorks() {
  renderWorksSkeleton();

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 7000);

  try {
    const response = await fetch(BEHANCE_RSS_ENDPOINT, { signal: controller.signal });
    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    if (data.status !== 'ok' || !Array.isArray(data.items) || data.items.length === 0) {
      throw new Error('Empty or invalid RSS feed');
    }

    activeWorks = data.items.map(mapBehanceItem);
  } catch (err) {
    console.warn('Behance RSS fallback activated:', err.message);
    activeWorks = [...FALLBACK_WORKS];
  }

  visibleCount = WORKS_PAGE_SIZE;
  renderWorks();
}

// Load More Click Handler
loadMoreBtn.addEventListener('click', () => {
  visibleCount += WORKS_PAGE_SIZE;
  renderWorks();
});

// Render Rate Cards (Apple Comparison Table Style on Light Background)
function renderRateCards() {
  rateCardsGrid.innerHTML = PACKAGES.map((pkg) => {
    const price = currentCurrency === 'IDR' ? pkg.priceIDR : pkg.priceUSD;
    const isFeatured = pkg.badge === 'Most Popular';
    const waMessage = encodeURIComponent(
      `Halo Achmad Rizky, saya ingin book paket "${pkg.name}" (${price} ${pkg.unit}).`
    );
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${waMessage}`;

    return `
      <div class="flex flex-col justify-between rounded-3xl bg-white p-7 sm:p-8 transition-all duration-300 ${
        isFeatured
          ? 'border-2 border-[#0071E3] shadow-[0_20px_50px_-15px_rgba(0,113,227,0.18)]'
          : 'border border-black/[0.08] shadow-[0_8px_30px_rgba(0,0,0,0.04)]'
      }">
        <div>
          <!-- Title & Badge -->
          <div class="flex items-center justify-between gap-2 min-h-[28px]">
            <h3 class="text-xl sm:text-2xl font-semibold tracking-tight text-[#1D1D1F]">${pkg.name}</h3>
            ${
              pkg.badge
                ? `<span class="rounded-full bg-[#0071E3]/10 text-[#0071E3] text-[11px] font-semibold px-2.5 py-0.5">${pkg.badge}</span>`
                : ''
            }
          </div>
          <p class="mt-2 text-sm text-[#6E6E73] leading-relaxed">${pkg.subtitle}</p>

          <!-- Price -->
          <div class="mt-6 pb-6 border-b border-black/10">
            <div class="text-3xl sm:text-4xl font-bold tracking-tight text-[#1D1D1F]">${price}</div>
            <div class="mt-1 text-xs text-[#6E6E73]">${pkg.unit}</div>
          </div>

          <!-- Turnaround Row -->
          <div class="mt-5 flex items-center justify-between text-xs py-2.5 px-3.5 rounded-xl bg-[#F5F5F7]">
            <span class="text-[#6E6E73]">Estimasi Pengerjaan</span>
            <span class="font-semibold text-[#1D1D1F]">${pkg.turnaround}</span>
          </div>

          <!-- Deliverables -->
          <ul class="mt-6 space-y-3">
            ${pkg.deliverables
              .map(
                (item) => `
                <li class="flex items-start gap-2.5 text-sm text-[#1D1D1F]/85">
                  <svg class="w-4 h-4 text-[#0071E3] shrink-0 mt-0.5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>${item}</span>
                </li>
              `
              )
              .join('')}
          </ul>
        </div>

        <!-- Book Package Pill Button -->
        <div class="mt-8 pt-6 border-t border-black/10">
          <a
            href="${waUrl}"
            target="_blank"
            rel="noopener noreferrer"
            class="w-full inline-flex items-center justify-center rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-sm font-medium py-3 px-6 transition-all active:scale-[0.98]"
          >
            Book Package
          </a>
        </div>
      </div>
    `;
  }).join('');
}

// Video Modal Logic (16:9 & 9:16)
function openVideoModal(work) {
  modalTitle.textContent = work.title;
  modalCategory.textContent = work.category;
  modalRole.textContent = `${work.roleTag} · ${(work.tools || []).join(', ')}`;
  modalRatioBadge.textContent = work.ratio;

  if (work.ratio === '9:16') {
    modalContainer.classList.add('modal-vertical');
    modalVideoWrapper.classList.add('modal-vertical-wrapper');
  } else {
    modalContainer.classList.remove('modal-vertical');
    modalVideoWrapper.classList.remove('modal-vertical-wrapper');
  }

  modalVideo.src = work.videoUrl;
  modalVideo.poster = work.thumbnail;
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

// Category Filter Events
filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    currentFilter = btn.dataset.filter;
    visibleCount = WORKS_PAGE_SIZE;
    filterButtons.forEach((b) => {
      b.classList.remove('bg-[#1D1D1F]', 'text-white', 'active');
      b.classList.add('bg-white', 'text-[#1D1D1F]', 'border', 'border-black/10');
    });
    btn.classList.remove('bg-white', 'text-[#1D1D1F]', 'border', 'border-black/10');
    btn.classList.add('bg-[#1D1D1F]', 'text-white', 'active');
    renderWorks();
  });
});

// Currency Switch Events
function setCurrency(currency) {
  currentCurrency = currency;
  if (currency === 'IDR') {
    btnIDR.classList.add('bg-[#1D1D1F]', 'text-white', 'active');
    btnIDR.classList.remove('text-[#6E6E73]');
    btnUSD.classList.remove('bg-[#1D1D1F]', 'text-white', 'active');
    btnUSD.classList.add('text-[#6E6E73]');
  } else {
    btnUSD.classList.add('bg-[#1D1D1F]', 'text-white', 'active');
    btnUSD.classList.remove('text-[#6E6E73]');
    btnIDR.classList.remove('bg-[#1D1D1F]', 'text-white', 'active');
    btnIDR.classList.add('text-[#6E6E73]');
  }
  renderRateCards();
}

btnIDR.addEventListener('click', () => setCurrency('IDR'));
btnUSD.addEventListener('click', () => setCurrency('USD'));

// Hero Showreel Apple-style Interactive Player
const heroVideo = document.getElementById('hero-video');
const showreelFrame = document.getElementById('showreel-frame');
const showreelPlayOverlay = document.getElementById('showreel-play-overlay');
const showreelGradient = document.getElementById('showreel-gradient');
const showreelCaption = document.getElementById('showreel-caption');
const heroWatchBtn = document.getElementById('hero-watch-showreel');
const heroMuteToggle = document.getElementById('hero-mute-toggle');
const muteIconMuted = document.getElementById('mute-icon-muted');
const muteIconUnmuted = document.getElementById('mute-icon-unmuted');
const heroMuteLabel = document.getElementById('hero-mute-label');

function updateMuteUI() {
  const isMuted = heroVideo.muted;
  muteIconMuted.classList.toggle('hidden', !isMuted);
  muteIconUnmuted.classList.toggle('hidden', isMuted);
  heroMuteLabel.textContent = isMuted ? 'Muted' : 'Sound On';
}

function startShowreelWithSound(scrollIntoView = false) {
  if (scrollIntoView) {
    showreelFrame.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  heroVideo.muted = false;
  heroVideo.currentTime = 0;
  heroVideo.controls = true;
  showreelPlayOverlay.classList.add('hidden');
  showreelGradient.classList.add('opacity-0');
  showreelCaption.classList.add('opacity-0');
  // Lift floating mute pill slightly above native controls
  heroMuteToggle.classList.remove('bottom-4', 'sm:bottom-5');
  heroMuteToggle.classList.add('bottom-14', 'sm:bottom-16');
  updateMuteUI();
  heroVideo.play().catch(() => {});
}

heroWatchBtn.addEventListener('click', () => startShowreelWithSound(true));
showreelPlayOverlay.addEventListener('click', () => startShowreelWithSound(false));

heroMuteToggle.addEventListener('click', (e) => {
  e.stopPropagation();
  heroVideo.muted = !heroVideo.muted;
  updateMuteUI();
  if (heroVideo.paused) {
    heroVideo.play().catch(() => {});
  }
});

heroVideo.addEventListener('volumechange', updateMuteUI);
updateMuteUI();

// Modal Close Events
modalClose.addEventListener('click', closeVideoModal);
modalBackdrop.addEventListener('click', closeVideoModal);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && videoModal.classList.contains('is-open')) {
    closeVideoModal();
  }
});

// One-Click Copy Email ('rizkydnm28@gmail.com' -> 'Email Copied!')
const copyEmailBtn = document.getElementById('copy-email-btn');
const copyEmailText = document.getElementById('copy-email-text');
copyEmailBtn.addEventListener('click', async () => {
  const email = copyEmailBtn.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
    copyEmailText.textContent = 'Email Copied!';
    setTimeout(() => {
      copyEmailText.textContent = email;
    }, 2000);
  } catch {
    copyEmailText.textContent = email;
  }
});

// Mobile Menu Toggle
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

// Smooth Scroll Fade-Up Observer
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// Initial Render
renderRateCards();
loadBehanceWorks();
