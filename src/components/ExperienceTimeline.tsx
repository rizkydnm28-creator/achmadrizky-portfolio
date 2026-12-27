import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { EXPERIENCE_TIMELINE } from '../data/portfolio';

const APPLE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const ExperienceTimeline: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.75', 'end 0.65'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 scroll-mt-16"
    >
      <div className="mb-12 sm:mb-16 text-left md:text-center">
        <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#666666]">
          03 / 06 · Experience
        </span>
        <h2 className="mt-2 font-extrabold text-3xl sm:text-5xl tracking-[-0.03em] text-[#0A0A0A]">
          Career Timeline
        </h2>
      </div>

      <div ref={containerRef} className="relative">
        {/* Center Vertical Track Line (Desktop) */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-black/[0.1]"
        >
          <motion.div
            style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
            className="w-full h-full bg-[#0A0A0A]"
          />
        </div>

        {/* Left Vertical Line (Mobile) */}
        <div
          aria-hidden="true"
          className="md:hidden absolute left-3 top-0 bottom-0 w-px bg-black/[0.1]"
        />

        <div className="space-y-10 sm:space-y-14">
          {EXPERIENCE_TIMELINE.map((item, idx) => (
            <motion.div
              key={item.company}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: APPLE_EASE }}
              className="relative grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-10 items-start pl-9 md:pl-0"
            >
              {/* Center Dot */}
              <div
                aria-hidden="true"
                className="absolute left-3 md:left-1/2 top-6 -translate-x-1/2 w-3 h-3 rounded-full bg-[#0A0A0A] ring-4 ring-[#F5F5F3]"
              />

              {/* Left Column: Year, Role & Bullet Responsibilities */}
              <div className="md:col-span-5 md:pr-4">
                <div className="md:text-right">
                  <span className="inline-block rounded-full bg-white border border-black/[0.08] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#0A0A0A]">
                    {item.period}
                  </span>
                  <h3 className="mt-3 font-bold text-xl sm:text-2xl tracking-[-0.02em] text-[#0A0A0A]">
                    {item.role}
                  </h3>
                </div>
                <ul className="mt-3 space-y-1.5 text-xs sm:text-sm text-[#666666] leading-relaxed">
                  {item.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#0A0A0A]/40 shrink-0" aria-hidden="true" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Center Spacer */}
              <div className="hidden md:block md:col-span-2" />

              {/* Right Column: Full-Color Brand Logo & Company */}
              <div className="md:col-span-5 md:pl-4">
                <div className="rounded-3xl bg-white border border-black/[0.08] p-5 sm:p-6 shadow-[0_6px_24px_rgba(10,10,10,0.03)] flex items-center gap-5">
                  <div className="w-16 h-16 rounded-2xl bg-[#F5F5F3] border border-black/[0.06] flex items-center justify-center p-2.5 shrink-0">
                    {item.logo ? (
                      <img
                        src={item.logo}
                        alt={item.company}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <span className="font-extrabold text-sm tracking-tight text-[#0A0A0A]">
                        {item.company
                          .split(' ')
                          .map((w) => w[0])
                          .slice(0, 2)
                          .join('')}
                      </span>
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="font-bold text-lg tracking-[-0.01em] text-[#0A0A0A]">
                      {item.company}
                    </div>
                    <div className="mt-1 text-xs font-medium text-[#666666] leading-snug">
                      {item.brands}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
