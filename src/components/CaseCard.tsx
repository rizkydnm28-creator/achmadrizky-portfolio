import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { CaseStudy } from '../data/portfolio';

interface CaseCardProps {
  work: CaseStudy;
  index: number;
  onOpenModal: (work: CaseStudy) => void;
}

export const CaseCard: React.FC<CaseCardProps> = ({ work, index, onOpenModal }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const touchVideoRef = useRef<HTMLVideoElement>(null);
  const [hovered, setHovered] = useState(false);
  const [touchPlaying, setTouchPlaying] = useState(false);
  const [touchMounted, setTouchMounted] = useState(false);
  const [spot, setSpot] = useState({ x: -999, y: -999, active: false });

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], [-10, 10]);

  const isExternal = Boolean(work.externalUrl);
  const hasVideo = Boolean(work.videoUrl);

  const isTouchDevice = () =>
    typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setSpot({ x: e.clientX - rect.left, y: e.clientY - rect.top, active: true });
  };

  const handleThumbnailClick = (e: React.MouseEvent<HTMLDivElement>) => {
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

  const inner = (
    <>
      {/* 21st.dev Spotlight Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 z-20"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(380px circle at ${spot.x}px ${spot.y}px, rgba(26, 75, 255, 0.085), transparent 65%)`,
        }}
      />

      <div
        onClick={handleThumbnailClick}
        className="relative aspect-[16/10] w-full overflow-hidden bg-[#111827]"
      >
        <motion.img
          src={work.thumbnail}
          alt={work.title}
          width={960}
          height={600}
          loading="lazy"
          decoding="async"
          style={{ y: imgY }}
          className="w-full h-full object-cover scale-[1.06] group-hover:scale-[1.1] transition-transform duration-500 ease-out will-change-transform"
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

        <div className="absolute top-3 left-3 z-10 flex items-center gap-1.5">
          <span className="rounded-full bg-white/85 backdrop-blur-md text-[#111827] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 border border-black/[0.08]">
            {work.category}
          </span>
        </div>

        {hasVideo && (
          <span className="absolute bottom-3 right-3 z-10 rounded-full bg-black/55 backdrop-blur-md text-white text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 border border-white/15">
            <span className="hidden [@media(hover:hover)]:inline">Hover Preview</span>
            <span className="hidden [@media(hover:none)]:inline">
              {touchPlaying ? 'Tap to Pause' : 'Tap to Preview'}
            </span>
          </span>
        )}
      </div>

      <div className="relative z-10 p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#1A4BFF]">
            {work.role}
          </p>
          <h3 className="mt-1 font-bold text-lg sm:text-xl leading-snug text-[#111827]">
            {work.title}
          </h3>
          <p className="mt-1.5 text-xs text-[#4B5563]">{work.deliverables}</p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {work.tools.map((tool) => (
              <span
                key={tool}
                className="rounded-full bg-[#F5F5F7] border border-black/[0.06] text-[#374151] text-xs font-medium px-3 py-1"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>

        <div className="pt-3.5 border-t border-black/[0.06] flex items-center justify-between text-xs font-semibold">
          <span className="arrow-nudge inline-flex items-center gap-1 text-[#111827] group-hover:text-[#1A4BFF] transition-colors">
            <span>{isExternal ? 'View on Behance' : 'Watch Case'}</span>
            <span className="arrow-icon" aria-hidden="true">
              {isExternal ? '↗' : '→'}
            </span>
          </span>
          <span className="text-[#4B5563]">{work.ratio || '16:9'}</span>
        </div>
      </div>
    </>
  );

  const sharedClasses =
    'group relative rounded-3xl bg-white/80 backdrop-blur-xl border border-black/[0.08] overflow-hidden shadow-[0_6px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_18px_40px_rgba(17,24,39,0.08)] flex flex-col justify-between transition-shadow duration-300';

  if (isExternal) {
    return (
      <motion.a
        ref={cardRef as unknown as React.RefObject<HTMLAnchorElement>}
        href={work.externalUrl}
        target="_blank"
        rel="noopener noreferrer"
        layout
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.25), ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ y: -3 }}
        onPointerMove={handlePointerMove as unknown as React.PointerEventHandler<HTMLAnchorElement>}
        onPointerLeave={() => setSpot((p) => ({ ...p, active: false }))}
        className={sharedClasses}
      >
        {inner}
      </motion.a>
    );
  }

  return (
    <motion.article
      ref={cardRef}
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.25), ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -3 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        if (!isTouchDevice()) setHovered(false);
        setSpot((p) => ({ ...p, active: false }));
      }}
      onMouseEnter={() => {
        if (!isTouchDevice()) setHovered(true);
      }}
      onClick={() => hasVideo && onOpenModal(work)}
      onKeyDown={(e) => {
        if ((e.key === 'Enter' || e.key === ' ') && hasVideo) {
          e.preventDefault();
          onOpenModal(work);
        }
      }}
      tabIndex={0}
      role="button"
      className={`${sharedClasses} cursor-pointer text-left`}
    >
      {inner}
    </motion.article>
  );
};
