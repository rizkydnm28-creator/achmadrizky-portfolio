import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import { SpotlightCard } from './SpotlightCard';

const MANIFESTO_TEXT =
  'Every great story starts with rhythm. I give it pacing, color, and motion that holds attention.';
const WORDS = MANIFESTO_TEXT.split(' ');

interface ManifestoWordProps {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}

const ManifestoWord: React.FC<ManifestoWordProps> = ({ word, progress, range }) => {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.26em]">
      {word}
    </motion.span>
  );
};

export const ManifestoSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.85', 'center 0.35'],
  });

  const { scrollYProgress: portraitScroll } = useScroll({
    target: portraitRef,
    offset: ['start end', 'end start'],
  });

  const portraitY = useTransform(portraitScroll, [0, 1], [-14, 14]);

  return (
    <section
      id="manifesto"
      ref={sectionRef}
      className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch scroll-mt-20"
    >
      <SpotlightCard
        dark
        className="lg:col-span-8 rounded-3xl bg-[#111827] text-white p-7 sm:p-10 lg:p-12 border border-black/[0.08] shadow-[0_12px_36px_rgba(17,24,39,0.08)]"
      >
        <div>
          <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.1em] text-white/65 mb-4">
            02 / 06 · Manifesto
          </span>
          <h2 className="font-medium text-2xl sm:text-4xl lg:text-[42px] leading-[1.3] tracking-[-0.02em] text-white max-w-3xl">
            {WORDS.map((word, idx) => {
              const start = idx / WORDS.length;
              const end = start + 1 / WORDS.length;
              return (
                <ManifestoWord
                  key={`${word}-${idx}`}
                  word={word}
                  progress={scrollYProgress}
                  range={[start, end]}
                />
              );
            })}
          </h2>
        </div>
        <p className="mt-6 text-xs font-semibold uppercase tracking-[0.1em] text-white/55">
          The Editor · Jakarta, Indonesia
        </p>
      </SpotlightCard>

      <motion.figure
        ref={portraitRef}
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ y: -3 }}
        className="lg:col-span-4 rounded-3xl bg-white/75 backdrop-blur-xl border border-black/[0.08] p-3 shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_18px_40px_rgba(17,24,39,0.08)] transition-shadow duration-300 flex flex-col justify-between overflow-hidden"
      >
        <div className="relative aspect-[3/4] lg:aspect-auto lg:flex-1 lg:min-h-[320px] w-full rounded-2xl overflow-hidden bg-[#111827]">
          <motion.img
            src="/assets/about-doodle.jpg"
            alt="Achmad Rizky — Video Editor, Jakarta"
            width={600}
            height={800}
            loading="lazy"
            decoding="async"
            style={{ y: portraitY }}
            className="w-full h-full object-cover object-top scale-[1.06] hover:scale-[1.09] transition-transform duration-500 will-change-transform"
          />
        </div>
        <figcaption className="px-2 pt-3 pb-1 flex items-center justify-between text-xs font-medium text-[#4B5563]">
          <span>Achmad Rizky — Video Editor, Jakarta</span>
          <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#111827]">
            01 // Editor
          </span>
        </figcaption>
      </motion.figure>
    </section>
  );
};
