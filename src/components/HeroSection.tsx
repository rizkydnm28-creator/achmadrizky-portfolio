import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { WHATSAPP_NUMBER } from '../data/portfolio';

interface HeroSectionProps {
  onNavigate: (id: string) => void;
}

const PORTFOLIO_LETTERS = 'PORTFOLIO'.split('');
const APPLE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  const heroRef = useRef<HTMLElement>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Subtle depth parallax: portrait drifts slower than giant text behind it
  const textY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -36]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.04]);

  const handleNav = (id: string) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <>
      {/* MINIMALIST STICKY NAVBAR */}
      <header className="sticky top-0 z-50 h-16 bg-[#F5F5F3]/85 backdrop-blur-xl border-b border-black/[0.06]">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleNav('top');
            }}
            className="text-sm sm:text-base font-bold tracking-[-0.02em] text-[#0A0A0A]"
          >
            Achmad Rizky
          </a>

          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7 text-xs font-medium tracking-[-0.01em] text-[#666666]"
          >
            {(
              [
                ['work', 'Work'],
                ['about', 'About'],
                ['experience', 'Experience'],
                ['contact', 'Contact'],
              ] as const
            ).map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(id);
                }}
                className="hover:text-[#0A0A0A] transition-colors"
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <motion.a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20Achmad%20Rizky%2C%20I%27d%20like%20to%20discuss%20a%20video%20project.`}
              target="_blank"
              rel="noopener noreferrer"
              whileTap={{ scale: 0.97 }}
              className="arrow-nudge inline-flex items-center gap-1.5 rounded-full bg-[#0A0A0A] hover:bg-[#222222] text-white text-xs font-semibold tracking-tight px-5 py-2.5 transition-colors"
            >
              <span>Get in touch</span>
              <span className="arrow-icon" aria-hidden="true">→</span>
            </motion.a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle Menu"
              aria-expanded={mobileMenuOpen}
              className="md:hidden p-2 rounded-xl bg-white border border-black/[0.08] text-[#0A0A0A]"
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

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: APPLE_EASE }}
              className="md:hidden bg-[#F5F5F3]/95 backdrop-blur-xl border-b border-black/[0.08] px-5 py-4 space-y-2.5 text-sm font-semibold"
            >
              {(
                [
                  ['work', 'Work'],
                  ['about', 'About'],
                  ['experience', 'Experience'],
                  ['contact', 'Contact'],
                ] as const
              ).map(([id, label]) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(id);
                  }}
                  className="block py-1 text-[#0A0A0A]"
                >
                  {label}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 1. HERO SECTION (DEPTH OCCLUSION) */}
      <section
        id="top"
        ref={heroRef}
        className="relative min-h-[calc(100svh-4rem)] flex flex-col justify-between max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 pb-8 sm:pb-12 overflow-hidden"
      >
        {/* Top Micro Meta */}
        <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.12em] text-[#666666]">
          <span>01 / 06 · Editorial Showcase</span>
          <span className="hidden sm:inline">Jakarta / Tangerang</span>
        </div>

        {/* Center Depth-Occluded Stage: Giant PORTFOLIO behind Denim Cutout */}
        <div
          id="about"
          className="relative flex-1 flex items-center justify-center my-4 sm:my-6 min-h-[340px] sm:min-h-[460px] lg:min-h-[540px] scroll-mt-20"
        >
          {/* Giant Letter-Roll Typography (Behind Portrait, z-10) */}
          <motion.h1
            style={{ y: textY }}
            aria-label="PORTFOLIO"
            className="relative z-10 select-none flex items-center justify-center font-extrabold uppercase text-[17.5vw] sm:text-[16vw] lg:text-[185px] xl:text-[215px] leading-[0.86] tracking-[-0.045em] text-[#0A0A0A] whitespace-nowrap"
          >
            {PORTFOLIO_LETTERS.map((char, idx) => (
              <span key={`${char}-${idx}`} className="inline-block overflow-hidden py-1">
                <motion.span
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.72,
                    delay: idx * 0.045,
                    ease: APPLE_EASE,
                  }}
                  className="inline-block"
                >
                  {char}
                </motion.span>
              </span>
            ))}
          </motion.h1>

          {/* Denim Cutout Portrait (In Front of Middle Letters, z-20) */}
          <motion.div
            style={{ y: portraitY, scale: portraitScale }}
            initial={{ y: 22 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.75, delay: 0.15, ease: APPLE_EASE }}
            className="pointer-events-none relative z-20 -ml-[58vw] sm:-ml-[42vw] lg:-ml-0 lg:absolute lg:inset-0 flex items-end justify-center"
          >
            <img
              src="/assets/hero-portrait.png"
              alt="Achmad Rizky — Video Editor, AI Video & Motion Creator"
              width={720}
              height={960}
              decoding="async"
              className="h-[310px] sm:h-[420px] lg:h-[510px] w-auto object-contain object-bottom mix-blend-multiply drop-shadow-[0_18px_36px_rgba(10,10,10,0.12)]"
            />
          </motion.div>
        </div>

        {/* Bottom Editorial Metadata Bar */}
        <div className="relative z-30 pt-5 border-t border-black/[0.08] flex flex-col md:flex-row md:items-end justify-between gap-6">
          {/* Bottom Left: Role & Availability Badge */}
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-white border border-black/[0.08] px-3.5 py-1.5 text-xs font-medium text-[#0A0A0A] shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
              Available for freelance &amp; full-time
            </div>
            <p className="text-lg sm:text-2xl font-bold tracking-[-0.02em] text-[#0A0A0A]">
              Video Editor, AI Video &amp; Motion Creator
            </p>
          </div>

          {/* Bottom Right: 3 Clean Editorial Stats */}
          <div className="grid grid-cols-3 gap-5 sm:gap-8">
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold tracking-[-0.03em] text-[#0A0A0A]">04+</div>
              <div className="mt-0.5 text-[11px] sm:text-xs font-medium text-[#666666]">Years Experience</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold tracking-[-0.03em] text-[#0A0A0A]">25+</div>
              <div className="mt-0.5 text-[11px] sm:text-xs font-medium text-[#666666]">Commercial &amp; Event Projects</div>
            </div>
            <div>
              <div className="text-lg sm:text-2xl font-extrabold tracking-[-0.02em] text-[#0A0A0A] leading-tight">
                Jakarta / Tangerang
              </div>
              <div className="mt-0.5 text-[11px] sm:text-xs font-medium text-[#666666]">Based</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
