// Selected Works Data (Exact 6 projects with role/tools tags & 16:9 / 9:16 support)
const WORKS = [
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

const WHATSAPP_NUMBER = '6281234567890';
let currentFilter = 'All';
let currentCurrency = 'IDR';

// DOM References
const worksGrid = document.getElementById('works-grid');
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

// Render Selected Works Bento Grid
function renderWorks(filter) {
  const filtered = filter === 'All' ? WORKS : WORKS.filter((w) => w.category === filter);

  worksGrid.innerHTML = filtered
    .map((work) => {
      const isVertical = work.ratio === '9:16';
      const toolBadges = work.tools
        .map(
          (tool) =>
            `<span class="rounded-full bg-[#F5F5F7] text-[#6E6E73] text-[11px] font-medium px-2.5 py-0.5">${tool}</span>`
        )
        .join('');

      return `
        <article
          class="work-card group relative rounded-3xl bg-white overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_48px_rgba(0,0,0,0.10)] cursor-pointer border border-black/[0.05]"
          data-work-id="${work.id}"
          tabindex="0"
          role="button"
          aria-label="Play ${work.title}"
        >
          <div class="relative aspect-[16/10] w-full overflow-hidden bg-black">
            <img
              src="${work.thumbnail}"
              alt="${work.title}"
              class="w-full h-full object-cover opacity-95 group-hover:scale-105 transition-transform duration-700 ease-out"
              loading="lazy"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent"></div>

            <!-- Ratio & Duration -->
            <div class="absolute top-4 right-4 flex items-center gap-2">
              <span class="rounded-full bg-black/55 backdrop-blur-md text-white text-[11px] font-medium px-2.5 py-1">
                ${isVertical ? '9:16 Vertical' : '16:9'}
              </span>
              <span class="rounded-full bg-black/55 backdrop-blur-md text-white text-[11px] font-medium px-2.5 py-1">
                ${work.duration}
              </span>
            </div>

            <!-- Hover Play Button -->
            <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div class="w-14 h-14 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center shadow-lg">
                <svg class="w-5 h-5 text-[#1D1D1F] translate-x-0.5 fill-current" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>
          </div>

          <!-- Card Body -->
          <div class="p-6 sm:p-7">
            <div class="flex items-start justify-between gap-4">
              <div>
                <p class="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0071E3]">${work.roleTag}</p>
                <h3 class="mt-1.5 text-lg sm:text-xl font-semibold tracking-tight text-[#1D1D1F]">${work.title}</h3>
              </div>
              <span class="shrink-0 w-9 h-9 rounded-full bg-[#F5F5F7] group-hover:bg-[#0071E3] text-[#1D1D1F] group-hover:text-white flex items-center justify-center transition-colors">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </div>

            <!-- Tools Tags -->
            <div class="mt-4 flex flex-wrap gap-1.5">
              ${toolBadges}
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  document.querySelectorAll('.work-card').forEach((card) => {
    const open = () => {
      const work = WORKS.find((w) => w.id === card.dataset.workId);
      if (work) openVideoModal(work);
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
  modalRole.textContent = `${work.roleTag} · ${work.tools.join(', ')}`;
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
    filterButtons.forEach((b) => {
      b.classList.remove('bg-[#1D1D1F]', 'text-white', 'active');
      b.classList.add('bg-white', 'text-[#1D1D1F]', 'border', 'border-black/10');
    });
    btn.classList.remove('bg-white', 'text-[#1D1D1F]', 'border', 'border-black/10');
    btn.classList.add('bg-[#1D1D1F]', 'text-white', 'active');
    renderWorks(currentFilter);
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

// Hero Showreel Triggers
const showreelWork = {
  id: 'showreel-2026',
  title: 'Achmad Rizky — 2026 Showreel',
  category: 'Showreel',
  roleTag: 'Director’s Cut • Commercial, Event & AI Motion',
  tools: ['Sony a7 IV', 'DaVinci Resolve', 'Veo', 'Remotion'],
  ratio: '16:9',
  thumbnail: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1600&q=85',
  videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
};

document.getElementById('hero-watch-showreel').addEventListener('click', () => openVideoModal(showreelWork));
const showreelFrame = document.getElementById('showreel-frame');
showreelFrame.addEventListener('click', () => openVideoModal(showreelWork));
showreelFrame.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    openVideoModal(showreelWork);
  }
});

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
renderWorks(currentFilter);
renderRateCards();
