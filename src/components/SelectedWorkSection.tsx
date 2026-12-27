import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BEHANCE_PROFILE_URL,
  CATEGORIES,
  CLIENT_LOGOS,
  CaseStudy,
  Category,
  SELECTED_WORKS,
} from '../data/portfolio';

interface SelectedWorkSectionProps {
  onOpenModal: (work: CaseStudy) => void;
}

const APPLE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface LargeCaseCardProps {
  work: CaseStudy;
  index: number;
  onOpenModal: (work: CaseStudy) => void;
}

const LargeCaseCard: React.FC<LargeCaseCardProps> = ({ work, index, onOpenModal }) => {
  const touchVideoRef = useRef<HTMLVideoElement>(null);
  const [hovered, setHovered] = useState(false);
  const [touchMounted, setTouchMounted] = useState(false);
  const [touchPlaying, setTouchPlaying] = useState(false);

  const hasVideo = Boolean(work.videoUrl);
  const isTouchDevice = () =>
    typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches;

  const handleMediaTap = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!hasVideo || !isTouchDevice()) return;
    e.stopPropagation();

    if (!touchMounted) {
      setTouchMounted(true);
      setTouchPlaying(true);
      return;
    }

    const vid = touchVideoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setTouchPlaying(true);
    } else {
      vid.pause();
      setTouchPlaying(false);
    }
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.06, 0.24), ease: APPLE_EASE }}
      onMouseEnter={() => {
        if (!isTouchDevice()) setHovered(true);
      }}
      onMouseLeave={() => {
        if (!isTouchDevice()) setHovered(false);
      }}
      onClick={() => {
        if (hasVideo) {
          onOpenModal(work);
        } else {
          window.open(work.externalUrl, '_blank', 'noopener,noreferrer');
        }
      }}
      className={`group rounded-3xl bg-white border border-black/[0.08] overflow-hidden shadow-[0_8px_30px_rgba(10,10,10,0.04)] hover:shadow-[0_22px_50px_rgba(10,10,10,0.09)] transition-all duration-300 hover:-translate-y-1 cursor-pointer flex flex-col justify-between ${
        work.featured ? 'md:col-span-1' : ''
      }`}
    >
      {/* Large 16:10 Media Frame */}
      <div
        onClick={handleMediaTap}
        className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A0A0A]"
      >
        <img
          src={work.thumbnail}
          alt={work.title}
          width={960}
          height={600}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
        />

        {hasVideo && (hovered || touchMounted) && (
          <video
            ref={touchVideoRef}
            src={work.videoUrl}
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          />
        )}

        {/* Top Row: Category Pill + Full-Color Brand Logo Badge */}
        <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between gap-2">
          <span className="rounded-full bg-white/90 backdrop-blur-md text-[#0A0A0A] text-[10px] font-bold uppercase tracking-[0.08em] px-3 py-1 border border-black/[0.08]">
            {work.category}
          </span>

          <div className="rounded-xl bg-white/95 backdrop-blur-md px-2.5 py-1.5 border border-black/[0.08] shadow-sm">
            <img
              src={work.clientLogo}
              alt={work.client}
              loading="lazy"
              decoding="async"
              className="h-5 sm:h-6 w-auto max-w-[92px] object-contain"
            />
          </div>
        </div>

        {/* Bottom Preview Badge */}
        {hasVideo && (
          <span className="absolute bottom-3.5 right-3.5 z-10 rounded-full bg-black/60 backdrop-blur-md text-white text-[10px] font-semibold uppercase tracking-[0.08em] px-3 py-1 border border-white/15">
            <span className="hidden [@media(hover:hover)]:inline">Hover Preview</span>
            <span className="hidden [@media(hover:none)]:inline">
              {touchPlaying ? 'Tap to Pause' : 'Tap to Preview'}
            </span>
          </span>
        )}
      </div>

      {/* Card Body */}
      <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
        <div>
          <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#666666]">
            <span>{work.client}</span>
            <span>{work.role}</span>
          </div>
          <h3 className="mt-2 font-bold text-xl sm:text-2xl leading-snug tracking-[-0.02em] text-[#0A0A0A]">
            {work.title}
          </h3>
          <p className="mt-2 text-sm text-[#666666] leading-relaxed">{work.deliverables}</p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {work.tools.map((tool) => (
              <span
                key={tool}
                className="rounded-full bg-[#F5F5F3] border border-black/[0.06] text-[#0A0A0A] text-xs font-medium px-3 py-1"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-black/[0.06] flex items-center justify-between text-xs font-semibold">
          <span className="arrow-nudge inline-flex items-center gap-1.5 text-[#0A0A0A]">
            <span>{hasVideo ? 'Watch Preview' : 'Watch Case'}</span>
            <span className="arrow-icon" aria-hidden="true">→</span>
          </span>

          <a
            href={work.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="text-[#666666] hover:text-[#0A0A0A] transition-colors"
          >
            Behance ↗
          </a>
        </div>
      </div>
    </motion.article>
  );
};

export const SelectedWorkSection: React.FC<SelectedWorkSectionProps> = ({ onOpenModal }) => {
  const [activeCategory, setActiveCategory] = useState<Category>('All');

  const filtered =
    activeCategory === 'All'
      ? SELECTED_WORKS
      : SELECTED_WORKS.filter((w) => w.category === activeCategory);

  return (
    <section id="work" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 scroll-mt-16">
      {/* About / Profile Summary */}
      <div className="mb-12 rounded-3xl bg-white border border-black/[0.08] p-6 sm:p-8 shadow-[0_8px_30px_rgba(10,10,10,0.03)]">
        <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#666666]">
          About · Profile Summary
        </span>
        <p className="mt-3 text-base sm:text-lg font-normal text-[#0A0A0A] leading-[1.65] max-w-5xl">
          Video editor with 4+ years of experience in commercial videos, UGC-style ads, event videos, and short-form content (Reels, TikTok, YouTube Shorts), who also creates AI video and motion graphics using After Effects, Remotion, HyperFrames, Claude, and Gemini. Has worked with brands like Flimty, Djarum, Persija Jakarta, and GarudaMiles, and also handles videography, color grading, and KOL content management.
        </p>
      </div>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#666666]">
            02 / 06 · Selected Work
          </span>
          <h2 className="mt-2 font-extrabold text-3xl sm:text-5xl tracking-[-0.03em] text-[#0A0A0A]">
            Featured Projects
          </h2>
        </div>

        {/* Sliding Filter Pill */}
        <div
          className="flex flex-wrap gap-1.5 p-1 rounded-full bg-white border border-black/[0.08] shadow-sm self-start md:self-auto"
          role="group"
          aria-label="Filter projects by category"
        >
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`relative rounded-full px-4 py-2 text-xs font-semibold tracking-tight transition-colors ${
                  isActive ? 'text-white' : 'text-[#666666] hover:text-[#0A0A0A]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="selectedWorkFilterPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#0A0A0A]"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Large 2-Column Interactive Case Cards */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        <AnimatePresence mode="popLayout">
          {filtered.map((work, idx) => (
            <LargeCaseCard
              key={work.id}
              work={work}
              index={idx}
              onOpenModal={onOpenModal}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Full-Color Client Logos Strip + Behance Link */}
      <div className="mt-12 rounded-3xl bg-white border border-black/[0.08] p-6 sm:p-8 flex flex-col lg:flex-row items-center justify-between gap-8">
        <div className="w-full lg:flex-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#666666] mb-5 text-center lg:text-left">
            Brands &amp; Collaborations
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-6 items-center justify-items-center">
            {CLIENT_LOGOS.map((logo) => (
              <img
                key={logo.alt}
                src={logo.src}
                alt={logo.alt}
                loading="lazy"
                decoding="async"
                className={`${logo.tall ? 'h-8' : 'h-6 sm:h-7'} w-auto max-w-full object-contain hover:scale-105 transition-transform duration-200`}
              />
            ))}
          </div>
        </div>

        <motion.a
          href={BEHANCE_PROFILE_URL}
          target="_blank"
          rel="noopener noreferrer"
          whileTap={{ scale: 0.97 }}
          className="arrow-nudge shrink-0 inline-flex items-center gap-2 rounded-full bg-[#0A0A0A] hover:bg-[#222222] text-white text-xs font-semibold tracking-tight px-6 py-3.5 transition-colors"
        >
          <span>Full Archive on Behance</span>
          <span className="arrow-icon" aria-hidden="true">↗</span>
        </motion.a>
      </div>
    </section>
  );
};
