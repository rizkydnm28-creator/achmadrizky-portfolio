import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useScroll,
  useTransform,
} from 'framer-motion';
import Lenis from 'lenis';
import {
  BEHANCE_PROFILE_URL,
  BEHANCE_RSS_ENDPOINT,
  BUDGET_OPTIONS,
  CATEGORIES,
  CLIENT_LOGOS,
  CONTACT_EMAIL,
  CURATED_WORKS,
  CaseStudy,
  Category,
  EXPERIENCE_ITEMS,
  FAQ_ITEMS,
  FILTER_TO_HASH,
  HASH_TO_FILTER,
  WHATSAPP_NUMBER,
  mapBehanceItem,
} from './data/portfolio';
import { SpotlightCard } from './components/SpotlightCard';
import { ManifestoSection } from './components/ManifestoSection';
import { CaseCard } from './components/CaseCard';
import { VideoModal } from './components/VideoModal';

const WORKS_PAGE_SIZE = 6;
const APPLE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const NAV_SECTIONS = ['manifesto', 'work', 'experience', 'contact'] as const;

export default function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const heroSectionRef = useRef<HTMLElement>(null);
  const doodleRef = useRef<HTMLDivElement>(null);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [inlineShowreelActive, setInlineShowreelActive] = useState(false);
  const [works, setWorks] = useState<CaseStudy[]>(CURATED_WORKS);
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [visibleCount, setVisibleCount] = useState(WORKS_PAGE_SIZE);
  const [modalWork, setModalWork] = useState<CaseStudy | null>(null);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const [briefName, setBriefName] = useState('');
  const [briefEmail, setBriefEmail] = useState('');
  const [selectedBudget, setSelectedBudget] = useState(BUDGET_OPTIONS[0]);
  const [briefDesc, setBriefDesc] = useState('');

  // Scroll-Linked Physics: Hero Showreel scale (0.94 -> 1.0) & Doodle Portrait Parallax
  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroSectionRef,
    offset: ['start 0.9', 'start 0.15'],
  });
  const showreelScale = useTransform(heroScrollProgress, [0, 1], [0.94, 1]);

  const { scrollYProgress: doodleScroll } = useScroll({
    target: doodleRef,
    offset: ['start end', 'end start'],
  });
  const doodleY = useTransform(doodleScroll, [0, 1], [-10, 10]);

  // Lenis Smooth Momentum Scrolling
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.15,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToId = (id: string) => {
    setMobileMenuOpen(false);
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -72, duration: 1.15 });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // URL hash auto-apply (#all, #ads, #events, #ai-video, #retention)
  useEffect(() => {
    const applyHash = (shouldScroll: boolean) => {
      const hash = window.location.hash.toLowerCase();
      if (HASH_TO_FILTER[hash]) {
        setActiveCategory(HASH_TO_FILTER[hash]);
        setVisibleCount(WORKS_PAGE_SIZE);
        if (shouldScroll) {
          setTimeout(() => scrollToId('work'), 80);
        }
      }
    };
    applyHash(true);
    const onHashChange = () => applyHash(true);
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Fetch live Behance additions in background
  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    fetch(BEHANCE_RSS_ENDPOINT, { signal: controller.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data || data.status !== 'ok' || !Array.isArray(data.items)) return;
        const existingTitles = new Set(CURATED_WORKS.map((w) => w.title.toLowerCase()));
        const extras = data.items
          .map(mapBehanceItem)
          .filter((item: CaseStudy) => !existingTitles.has(item.title.toLowerCase()));
        if (extras.length > 0) {
          setWorks([...CURATED_WORKS, ...extras]);
        }
      })
      .catch(() => {})
      .finally(() => clearTimeout(timer));
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, []);

  const handleFilterClick = (category: Category) => {
    setActiveCategory(category);
    setVisibleCount(WORKS_PAGE_SIZE);
    const hash = FILTER_TO_HASH[category];
    if (hash) history.replaceState(null, '', hash);
  };

  const filteredWorks =
    activeCategory === 'All'
      ? works
      : works.filter((w) => w.category === activeCategory);
  const visibleWorks = filteredWorks.slice(0, visibleCount);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleBriefSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = encodeURIComponent(
      `Hi Achmad Rizky,\n\n*Project Brief*\n• Name: ${briefName.trim()}\n• Email: ${briefEmail.trim()}\n• Estimated Budget: ${selectedBudget}\n• Project Brief: ${briefDesc.trim()}`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank', 'noopener,noreferrer');
  };

  const openShowreelModal = () => {
    setModalWork({
      id: 'official-showreel',
      title: 'Achmad Rizky — Event & After-Movie Showreel',
      category: 'Event Recap',
      role: 'Video Editor, AI Video & Motion Graphics',
      deliverables: '16:9 Showreel',
      tools: ['Premiere Pro', 'After Effects', 'DaVinci Resolve', 'Remotion'],
      ratio: '16:9',
      thumbnail: '/assets/preview-event.webp',
      videoUrl: '/assets/preview-event.mp4',
    });
  };

  return (
    <MotionConfig reducedMotion="user">
      {/* STICKY LIQUID GLASS HEADER */}
      <header className="sticky top-0 z-50 h-16 bg-[#F5F5F7]/80 backdrop-blur-xl border-b border-black/[0.07]">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                scrollToId('top');
              }}
              className="text-sm sm:text-base font-semibold tracking-[-0.01em] text-[#111827]"
            >
              Achmad Rizky
            </a>
            <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-white/80 backdrop-blur-md border border-black/[0.08] px-3 py-1 text-[11px] font-medium text-[#374151] shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
              Open for freelance
            </span>
          </div>

          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-6 text-xs font-semibold tracking-[-0.01em] text-[#4B5563]">
            {NAV_SECTIONS.map((sec, i) => (
              <React.Fragment key={sec}>
                {i > 0 && <span className="text-black/20" aria-hidden="true">·</span>}
                <a
                  href={`#${sec}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToId(sec);
                  }}
                  className="hover:text-[#111827] transition-colors capitalize"
                >
                  {sec}
                </a>
              </React.Fragment>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <motion.a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20Achmad%20Rizky%2C%20I%27d%20like%20to%20discuss%20a%20video%20project.`}
              target="_blank"
              rel="noopener noreferrer"
              whileTap={{ scale: 0.97 }}
              className="arrow-nudge inline-flex items-center gap-1.5 rounded-full bg-[#111827] hover:bg-[#1A4BFF] text-white text-xs font-semibold tracking-wide px-4 py-2.5 shadow-sm transition-colors duration-200"
            >
              <span>WhatsApp</span>
              <span className="arrow-icon" aria-hidden="true">→</span>
            </motion.a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle Menu"
              aria-expanded={mobileMenuOpen}
              className="md:hidden p-2 rounded-xl bg-white/75 border border-black/[0.08] text-[#111827]"
            >
              {mobileMenuOpen ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: APPLE_EASE }}
              className="md:hidden bg-white/95 backdrop-blur-xl border-b border-black/[0.08] px-5 py-4 space-y-2.5 text-sm font-semibold tracking-[-0.01em]"
            >
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F7] border border-black/[0.08] px-3 py-1 text-[11px] font-medium text-[#374151] mb-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500" aria-hidden="true" />
                Open for freelance
              </div>
              {NAV_SECTIONS.map((sec) => (
                <a
                  key={sec}
                  href={`#${sec}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToId(sec);
                  }}
                  className={`block py-1 capitalize ${sec === 'contact' ? 'text-[#1A4BFF]' : 'text-[#111827]'}`}
                >
                  {sec}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main id="top" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-16 space-y-6">
        {/* 01 / 06 HERO COPY */}
        <section className="pt-2 pb-1">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: APPLE_EASE }}
            className="inline-block text-[11px] font-semibold uppercase tracking-[0.1em] text-[#4B5563] mb-3"
          >
            01 / 06 · Portfolio
          </motion.span>
          <motion.h1
            initial={{ opacity: 0.99, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.05, ease: APPLE_EASE }}
            className="font-extrabold text-4xl sm:text-6xl lg:text-[62px] leading-[0.98] tracking-[-0.035em] text-[#111827] max-w-4xl"
          >
            Video Editor, AI Video &amp; Motion Graphics.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: APPLE_EASE }}
            className="mt-3.5 max-w-3xl text-base sm:text-lg font-normal text-[#4B5563] leading-[1.6]"
          >
            4+ years of experience based in South Tangerang, Indonesia. Crafting commercial videos, UGC-style ads, event recaps, and short-form content for brands and creators.
          </motion.p>
        </section>

        {/* HERO BENTO GRID: DOODLE PORTRAIT (LEFT) + 16:9 SHOWREEL (CENTER) + WORKED WITH 8 LOGOS (RIGHT) */}
        <section
          ref={heroSectionRef}
          className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch"
        >
          {/* Left Card: Doodle Portrait */}
          <motion.figure
            ref={doodleRef}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: APPLE_EASE }}
            whileHover={{ y: -3 }}
            className="lg:col-span-3 rounded-3xl bg-white/75 backdrop-blur-xl border border-black/[0.08] p-3 shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_18px_40px_rgba(17,24,39,0.08)] transition-shadow duration-300 flex flex-col justify-between overflow-hidden"
          >
            <div className="relative aspect-[3/4] lg:aspect-auto lg:flex-1 w-full rounded-2xl overflow-hidden bg-[#111827]">
              <motion.img
                src="/assets/about-doodle.jpg"
                alt="Achmad Rizky — South Tangerang, ID"
                width={600}
                height={800}
                decoding="async"
                style={{ y: doodleY }}
                className="w-full h-full object-cover object-top scale-[1.06] hover:scale-[1.09] transition-transform duration-500 will-change-transform"
              />
            </div>
            <figcaption className="px-1.5 pt-2.5 pb-1 text-xs font-medium text-[#4B5563]">
              Achmad Rizky — South Tangerang, ID
            </figcaption>
          </motion.figure>

          {/* Center Card: 16:9 Interactive Showreel */}
          <motion.div
            style={{ scale: showreelScale }}
            whileHover={{ y: -3 }}
            transition={{ duration: 0.35, ease: APPLE_EASE }}
            className="lg:col-span-5 relative aspect-video lg:aspect-auto lg:min-h-[340px] rounded-3xl overflow-hidden bg-[#0A1128] border border-black/[0.08] shadow-[0_12px_36px_rgba(17,24,39,0.08)] group will-change-transform"
          >
            <img
              src="/assets/preview-event.webp"
              alt="Achmad Rizky Showreel"
              width={960}
              height={540}
              decoding="async"
              className="w-full h-full object-cover"
            />
            {inlineShowreelActive && (
              <video
                src="/assets/preview-event.mp4"
                autoPlay
                muted
                loop
                playsInline
                className="absolute inset-0 w-full h-full object-cover"
              />
            )}

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/30" />

            <div className="pointer-events-none absolute top-4 left-4 right-4 flex items-center justify-between gap-2 z-10">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-md border border-white/25 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-white">
                <span className="w-1.5 h-1.5 rounded-full bg-[#CCFF00]" />
                Showreel · 16:9
              </span>
            </div>

            {!inlineShowreelActive && (
              <motion.button
                type="button"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setInlineShowreelActive(true)}
                aria-label="Play inline showreel preview"
                className="absolute inset-0 m-auto w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-xl border border-white/40 text-white flex items-center justify-center shadow-2xl z-10"
              >
                <svg className="w-6 h-6 sm:w-7 sm:h-7 translate-x-0.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </motion.button>
            )}

            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 z-10">
              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={openShowreelModal}
                className="ml-auto inline-flex items-center gap-2 rounded-full bg-white/90 hover:bg-white backdrop-blur-md text-[#111827] text-xs font-semibold uppercase tracking-[0.08em] px-4 py-2 shadow-lg"
              >
                <span>Watch With Sound</span>
                <span aria-hidden="true">↗</span>
              </motion.button>
            </div>
          </motion.div>

          {/* Right Card: WORKED WITH (8 Full-Color Client Logos) */}
          <SpotlightCard
            delay={0.14}
            className="lg:col-span-4 rounded-3xl bg-white/75 backdrop-blur-xl border border-black/[0.08] p-6 sm:p-7 shadow-[0_8px_30px_rgba(0,0,0,0.03)]"
          >
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#4B5563]">
                WORKED WITH
              </span>
              <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-x-4 gap-y-5 items-center justify-items-center">
                {CLIENT_LOGOS.map((logo) => (
                  <img
                    key={logo.alt}
                    src={logo.src}
                    alt={logo.alt}
                    loading="lazy"
                    decoding="async"
                    className={`${logo.tall ? 'h-8 sm:h-9' : 'h-7 sm:h-8'} w-auto max-w-full object-contain hover:scale-105 transition-transform duration-200`}
                  />
                ))}
              </div>
            </div>

            <div className="pt-5 border-t border-black/[0.07] space-y-3">
              <p className="text-sm font-normal text-[#4B5563] leading-[1.6]">
                4+ yrs editing · Currently at Flimgroup &amp; Djarum (KOL).
              </p>
              <motion.a
                href={BEHANCE_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                whileTap={{ scale: 0.97 }}
                className="arrow-nudge inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#1A4BFF] hover:text-[#111827] transition-colors"
              >
                <span>BEHANCE PORTFOLIO</span>
                <span className="arrow-icon" aria-hidden="true">↗</span>
              </motion.a>
            </div>
          </SpotlightCard>
        </section>

        {/* 02 / 06 MANIFESTO */}
        <ManifestoSection />

        {/* 03 / 06 SERVICES, PIPELINE & TOOLKIT (3-COLUMN BENTO ROW) */}
        <section id="services" className="grid grid-cols-1 lg:grid-cols-12 gap-5 scroll-mt-20">
          {/* Column 1: What I Shape */}
          <SpotlightCard
            delay={0}
            className="lg:col-span-4 rounded-3xl bg-white/75 backdrop-blur-xl border border-black/[0.08] p-6 sm:p-7 shadow-[0_8px_30px_rgba(0,0,0,0.03)]"
          >
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#4B5563]">
                03 / 06 · Services
              </span>
              <h2 className="mt-1.5 font-semibold text-xl sm:text-2xl tracking-[-0.01em] text-[#111827]">
                What I Shape
              </h2>

              <ul className="mt-5 space-y-2.5">
                {[
                  ['Commercial & UGC-Style Ads', 'High-converting brand & paid social spots'],
                  ['Event & After-Movies', 'Multi-city recaps & same-day social cuts'],
                  ['AI Video & Lip-Sync Avatars', 'Generative look-dev & multilingual avatars'],
                  ['Programmatic Motion', 'Code-driven templates (Remotion / HyperFrames)'],
                ].map(([title, desc]) => (
                  <li key={title} className="p-3.5 rounded-2xl bg-[#F5F5F7]/85 border border-black/[0.05]">
                    <div className="font-semibold text-sm tracking-[-0.01em] text-[#111827]">{title}</div>
                    <div className="mt-0.5 text-xs font-normal text-[#4B5563] leading-[1.5]">{desc}</div>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-5 text-xs font-normal text-[#4B5563] leading-[1.5]">
              Typical short-form turnaround: 2–3 days, delivered in 16:9 &amp; 9:16.
            </p>
          </SpotlightCard>

          {/* Column 2: Pipeline */}
          <SpotlightCard
            id="workflow"
            delay={0.08}
            className="lg:col-span-4 rounded-3xl bg-white/75 backdrop-blur-xl border border-black/[0.08] p-6 sm:p-7 shadow-[0_8px_30px_rgba(0,0,0,0.03)] scroll-mt-20"
          >
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#4B5563]">Workflow</span>
              <h2 className="mt-1.5 font-semibold text-xl sm:text-2xl tracking-[-0.01em] text-[#111827]">
                Pipeline
              </h2>

              <div className="mt-5 grid grid-cols-2 gap-3">
                {[
                  ['01', 'Brief & Assets', 'Goals, references & raw clip intake.', false],
                  ['02', 'Edit & Pacing', 'Story rhythm & retention structure.', false],
                  ['03', 'Motion & AI', 'After Effects, Remotion & AI tools.', false],
                  ['04', 'Color & Sound', 'Final grade, mix & master exports.', true],
                ].map(([num, title, desc, isFinal]) => (
                  <div key={String(num)} className="rounded-2xl bg-[#F5F5F7]/90 border border-black/[0.05] p-3.5">
                    <span className={`text-[11px] font-semibold uppercase tracking-[0.08em] ${isFinal ? 'text-emerald-700' : 'text-[#1A4BFF]'}`}>
                      {num}
                    </span>
                    <h3 className="mt-1 font-semibold text-sm tracking-[-0.01em] text-[#111827]">{title}</h3>
                    <p className="mt-1 text-xs font-normal text-[#4B5563] leading-[1.5]">{desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#4B5563]">
              01 Brief &amp; Assets → 02 Edit &amp; Pacing → 03 Motion &amp; AI → 04 Color &amp; Sound
            </p>
          </SpotlightCard>

          {/* Column 3: Toolkit & AI Stack */}
          <SpotlightCard
            delay={0.16}
            className="lg:col-span-4 rounded-3xl bg-white/75 backdrop-blur-xl border border-black/[0.08] p-6 sm:p-7 shadow-[0_8px_30px_rgba(0,0,0,0.03)]"
          >
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#4B5563]">Stack</span>
              <h2 className="mt-1.5 font-semibold text-xl sm:text-2xl tracking-[-0.01em] text-[#111827]">
                Toolkit &amp; AI Stack
              </h2>

              <div className="mt-5 grid grid-cols-2 gap-2">
                {[
                  { label: 'Premiere Pro', badge: 'Pr', bg: 'bg-[#00005B] border border-[#9999FF]/50 text-[#9999FF]' },
                  { label: 'After Effects', badge: 'Ae', bg: 'bg-[#00005B] border border-[#D291FF]/50 text-[#D291FF]' },
                  { label: 'DaVinci Resolve', badge: 'DR', bg: 'bg-[#121622] text-[#3898FF]' },
                  { label: 'CapCut', badge: 'CC', bg: 'bg-[#111827] text-white' },
                  { label: 'Remotion', badge: '▶', bg: 'bg-[#0B1020] text-[#0B84F3]' },
                  { label: 'HyperFrames', badge: 'HF', bg: 'bg-[#0A1128] text-[#CCFF00]' },
                  { label: 'Photoshop', badge: 'Ps', bg: 'bg-[#001E36] border border-[#31A8FF]/50 text-[#31A8FF]' },
                  { label: 'Claude', badge: 'C', bg: 'bg-[#D97757] text-white' },
                  { label: 'Gemini', badge: '✦', bg: 'bg-gradient-to-br from-[#1A4BFF] to-[#06B6D4] text-white' },
                  { label: 'Antigravity', badge: 'AG', bg: 'bg-[#111827] text-[#CCFF00]' },
                ].map((tool) => (
                  <div
                    key={tool.label}
                    className="flex items-center gap-2 p-2.5 rounded-xl bg-[#F5F5F7]/90 border border-black/[0.05]"
                  >
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center font-extrabold text-[11px] shrink-0 ${tool.bg}`}>
                      {tool.badge}
                    </div>
                    <span className="text-xs font-semibold tracking-[-0.01em] text-[#111827] truncate">
                      {tool.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </SpotlightCard>
        </section>

        {/* EXPERIENCE BENTO (ALIGNED WITH CV) */}
        <section id="experience" className="pt-2 scroll-mt-20">
          <SpotlightCard className="rounded-3xl bg-white/75 backdrop-blur-xl border border-black/[0.08] p-6 sm:p-8 shadow-[0_8px_30px_rgba(0,0,0,0.03)]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#1A4BFF]">
                  Experience
                </span>
                <h2 className="mt-1 font-bold text-2xl sm:text-3xl tracking-[-0.02em] text-[#111827]">
                  Career Timeline
                </h2>
              </div>
              <p className="text-xs font-normal text-[#4B5563]">
                4+ years across agencies, FMCG brands &amp; government media.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {EXPERIENCE_ITEMS.map((exp) => (
                <div
                  key={exp.company}
                  className="rounded-2xl bg-[#F5F5F7]/90 border border-black/[0.05] p-4 flex flex-col justify-between gap-3"
                >
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#1A4BFF]">
                      {exp.period}
                    </span>
                    <h3 className="mt-1 font-bold text-base tracking-[-0.01em] text-[#111827]">
                      {exp.company}
                    </h3>
                  </div>
                  <p className="text-xs font-medium text-[#4B5563]">{exp.role}</p>
                </div>
              ))}
            </div>
          </SpotlightCard>
        </section>

        {/* 04 / 06 SELECTED CASES */}
        <section id="work" className="pt-4 scroll-mt-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#1A4BFF]">
                04 / 06 · Portfolio
              </span>
              <h2 className="mt-1 font-bold text-3xl sm:text-4xl tracking-[-0.025em] text-[#111827]">
                Selected Cases
              </h2>
            </div>

            <div
              className="flex flex-wrap gap-1.5 p-1 rounded-full bg-white/70 backdrop-blur-md border border-black/[0.06]"
              role="group"
              aria-label="Filter projects by category"
            >
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleFilterClick(cat)}
                    className={`relative rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] transition-colors ${
                      isActive ? 'text-white' : 'text-[#374151] hover:text-[#111827]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeFilterPill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#111827]"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <AnimatePresence mode="popLayout">
              {visibleWorks.map((work, idx) => (
                <CaseCard
                  key={work.id}
                  work={work}
                  index={idx}
                  onOpenModal={(w) => setModalWork(w)}
                />
              ))}
            </AnimatePresence>
          </motion.div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {filteredWorks.length > visibleCount && (
              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => setVisibleCount((c) => c + WORKS_PAGE_SIZE)}
                className="rounded-full bg-[#111827] hover:bg-[#1A4BFF] text-white text-xs font-semibold uppercase tracking-[0.08em] px-6 py-3 transition-colors"
              >
                Load More
              </motion.button>
            )}
            <motion.a
              href={BEHANCE_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              whileTap={{ scale: 0.97 }}
              className="arrow-nudge inline-flex items-center gap-2 rounded-full bg-white/80 hover:bg-white border border-black/[0.1] text-[#111827] text-xs font-semibold uppercase tracking-[0.08em] px-6 py-3 shadow-sm transition-all"
            >
              <span>View Full Archive on Behance</span>
              <span className="arrow-icon" aria-hidden="true">↗</span>
            </motion.a>
          </div>
        </section>

        {/* 05 / 06 QUICK FAQ BENTO CARD */}
        <section id="faq" className="pt-4 scroll-mt-20">
          <SpotlightCard className="rounded-3xl bg-white/75 backdrop-blur-xl border border-black/[0.08] p-6 sm:p-8 shadow-[0_8px_30px_rgba(0,0,0,0.03)]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#4B5563]">
                  05 / 06 · FAQ
                </span>
                <h2 className="mt-1 font-bold text-2xl sm:text-3xl tracking-[-0.02em] text-[#111827]">
                  Common Questions
                </h2>
              </div>
              <p className="text-xs font-normal text-[#4B5563]">Custom quotes are scoped per project brief.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={item.q}
                    className="rounded-2xl bg-[#F5F5F7]/85 border border-black/[0.05] p-5"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-3 text-left"
                    >
                      <h3 className="font-semibold text-sm tracking-[-0.01em] text-[#111827]">{item.q}</h3>
                      <motion.svg
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.3, ease: APPLE_EASE }}
                        className="w-4 h-4 text-[#4B5563] shrink-0"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </motion.svg>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.32, ease: APPLE_EASE }}
                          className="overflow-hidden"
                        >
                          <p className="pt-2 text-sm font-normal text-[#4B5563] leading-[1.6]">
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </SpotlightCard>
        </section>

        {/* 06 / 06 CONTACT & BRIEF */}
        <section id="contact" className="pt-4 scroll-mt-20">
          <SpotlightCard className="rounded-3xl bg-white/80 backdrop-blur-xl border border-black/[0.08] p-6 sm:p-10 shadow-[0_12px_36px_rgba(17,24,39,0.05)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-4">
                <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#1A4BFF]">
                  06 / 06 · Contact
                </span>
                <h2 className="font-extrabold text-3xl sm:text-4xl leading-[1.05] tracking-[-0.03em] text-[#111827]">
                  Need an editor for your next project?
                </h2>
                <p className="text-sm font-normal text-[#4B5563] leading-[1.6]">
                  Share your brief below to send directly via WhatsApp, or email your deck and timeline.
                </p>

                <div className="pt-2 space-y-2 text-xs font-medium text-[#374151]">
                  <div>
                    Email:{' '}
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="font-semibold text-[#111827] hover:text-[#1A4BFF] underline underline-offset-4"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </div>
                  <div>
                    WhatsApp:{' '}
                    <a
                      href={`https://wa.me/${WHATSAPP_NUMBER}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#111827] hover:text-[#1A4BFF] underline underline-offset-4"
                    >
                      +62 812-9698-6101
                    </a>
                  </div>
                </div>
              </div>

              <form onSubmit={handleBriefSubmit} className="lg:col-span-7 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="brief-name"
                      className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#4B5563] mb-1.5"
                    >
                      Name
                    </label>
                    <input
                      id="brief-name"
                      type="text"
                      required
                      value={briefName}
                      onChange={(e) => setBriefName(e.target.value)}
                      placeholder="Your name or brand"
                      className="w-full rounded-xl bg-[#F5F5F7] border border-black/[0.08] focus:border-[#111827] focus:bg-white px-4 py-3 text-sm font-normal text-[#111827] outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="brief-email"
                      className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#4B5563] mb-1.5"
                    >
                      Email
                    </label>
                    <input
                      id="brief-email"
                      type="email"
                      required
                      value={briefEmail}
                      onChange={(e) => setBriefEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded-xl bg-[#F5F5F7] border border-black/[0.08] focus:border-[#111827] focus:bg-white px-4 py-3 text-sm font-normal text-[#111827] outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#4B5563] mb-2">
                    Estimated Budget
                  </span>
                  <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Estimated Budget">
                    {BUDGET_OPTIONS.map((budget) => {
                      const isSelected = selectedBudget === budget;
                      return (
                        <button
                          key={budget}
                          type="button"
                          onClick={() => setSelectedBudget(budget)}
                          className={`rounded-full px-4 py-2 text-xs font-semibold border transition-all ${
                            isSelected
                              ? 'bg-[#111827] text-white border-[#111827]'
                              : 'bg-[#F5F5F7] text-[#374151] border-black/[0.08] hover:border-[#111827]'
                          }`}
                        >
                          {budget}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="brief-desc"
                    className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#4B5563] mb-1.5"
                  >
                    Project Brief
                  </label>
                  <textarea
                    id="brief-desc"
                    rows={3}
                    required
                    value={briefDesc}
                    onChange={(e) => setBriefDesc(e.target.value)}
                    placeholder="Share your concept, deliverables, deadline, or reference links..."
                    className="w-full rounded-xl bg-[#F5F5F7] border border-black/[0.08] focus:border-[#111827] focus:bg-white px-4 py-3 text-sm font-normal text-[#111827] outline-none transition-colors"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <motion.button
                    type="submit"
                    whileTap={{ scale: 0.97 }}
                    className="arrow-nudge inline-flex items-center gap-2 rounded-full bg-[#111827] hover:bg-[#1A4BFF] text-white text-xs sm:text-sm font-semibold tracking-wide px-6 py-3.5 transition-colors"
                  >
                    <span>Send Brief to WhatsApp</span>
                    <span className="arrow-icon" aria-hidden="true">→</span>
                  </motion.button>
                  <motion.a
                    href={`mailto:${CONTACT_EMAIL}?subject=Video%20Project%20Brief%20%E2%80%94%20achmadrizky.my.id`}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center gap-2 rounded-full bg-[#F5F5F7] hover:bg-white border border-black/[0.1] text-[#111827] text-xs font-semibold px-5 py-3.5 transition-colors"
                  >
                    {CONTACT_EMAIL}
                  </motion.a>
                </div>
              </form>
            </div>
          </SpotlightCard>
        </section>
      </main>

      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-t border-black/[0.07] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-semibold uppercase tracking-[0.08em] text-[#4B5563]">
        <p>&copy; 2026 Achmad Rizky. South Tangerang, Indonesia.</p>
        <div className="flex flex-wrap items-center gap-6">
          <a href={BEHANCE_PROFILE_URL} target="_blank" rel="noopener noreferrer" className="hover:text-[#111827] transition-colors">
            Behance
          </a>
          <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="hover:text-[#111827] transition-colors">
            WhatsApp
          </a>
          <button type="button" onClick={handleCopyEmail} className="hover:text-[#111827] transition-colors uppercase">
            {copiedEmail ? 'Email Copied!' : CONTACT_EMAIL}
          </button>
        </div>
      </footer>

      <VideoModal work={modalWork} onClose={() => setModalWork(null)} />
    </MotionConfig>
  );
}
