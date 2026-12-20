import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import { SpotlightCard } from './SpotlightCard';

const MANIFESTO_TEXT =
  'Great stories start with rhythm—crafted through AI video editing, color, and motion graphics that hold.';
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

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.85', 'center 0.35'],
  });

  return (
    <section id="manifesto" ref={sectionRef} className="scroll-mt-20">
      <SpotlightCard
        dark
        className="rounded-3xl bg-[#111827] text-white p-7 sm:p-10 lg:p-12 border border-black/[0.08] shadow-[0_12px_36px_rgba(17,24,39,0.08)]"
      >
        <div>
          <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.1em] text-white/65 mb-4">
            02 / 06 · Manifesto
          </span>
          <h2 className="font-medium text-2xl sm:text-4xl lg:text-[42px] leading-[1.3] tracking-[-0.02em] text-white max-w-4xl">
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
          South Tangerang, Indonesia · Worldwide
        </p>
      </SpotlightCard>
    </section>
  );
};
