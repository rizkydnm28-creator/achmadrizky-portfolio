import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { WORLD_MAP_PINS } from '../data/portfolio';

const APPLE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

// Clean dotted world-map continents (approximate grid points in 0..100 x 0..56 viewBox)
const CONTINENT_BANDS: Array<[number, number, number]> = [
  // North America
  [12, 18, 12], [14, 24, 15], [16, 26, 18], [18, 25, 22], [20, 24, 25], [22, 23, 28],
  // South America
  [26, 30, 34], [28, 33, 38], [29, 34, 42], [29, 32, 46], [28, 30, 50],
  // Europe
  [46, 54, 14], [45, 56, 17], [46, 55, 20],
  // Africa
  [45, 55, 25], [46, 58, 29], [48, 57, 33], [50, 56, 37], [51, 55, 42],
  // Asia
  [56, 78, 14], [58, 84, 18], [60, 86, 22], [63, 84, 26], [66, 82, 30],
  // Southeast Asia / Indonesia Archipelago
  [72, 84, 34], [74, 86, 37],
  // Australia
  [78, 88, 43], [79, 89, 47],
];

const DOTS: Array<{ x: number; y: number }> = [];
CONTINENT_BANDS.forEach(([xStart, xEnd, y]) => {
  for (let x = xStart; x <= xEnd; x += 2.1) {
    DOTS.push({ x, y });
  }
});

export const WorldMapProof: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setActiveIdx((i) => (i + 1) % WORLD_MAP_PINS.length);
    }, 3400);
    return () => clearInterval(id);
  }, [paused]);

  const activePin = WORLD_MAP_PINS[activeIdx];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <div className="rounded-3xl bg-white border border-black/[0.08] p-6 sm:p-10 lg:p-12 shadow-[0_8px_30px_rgba(10,10,10,0.03)]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#666666]">
              05 / 06 · Trusted By
            </span>
            <h2 className="mt-2 font-extrabold text-3xl sm:text-5xl tracking-[-0.03em] text-[#0A0A0A]">
              Regional &amp; Brand Footprint
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[#666666]">
            Select or hover any pin to inspect the brand and campaign delivered.
          </p>
        </div>

        {/* Dotted World Map Stage */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="relative w-full aspect-[16/9] sm:aspect-[2/1] rounded-2xl bg-[#F5F5F3] border border-black/[0.06] overflow-hidden"
        >
          <svg
            viewBox="0 0 100 56"
            className="w-full h-full"
            aria-label="Dotted World Map showing client locations"
          >
            {DOTS.map((d, i) => (
              <circle
                key={i}
                cx={d.x}
                cy={d.y}
                r={0.42}
                fill="#0A0A0A"
                fillOpacity={0.18}
              />
            ))}
          </svg>

          {/* Interactive Location Pins */}
          {WORLD_MAP_PINS.map((pin, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <button
                key={pin.id}
                type="button"
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                aria-label={`Inspect ${pin.brand}`}
                style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-10 p-1.5 group"
              >
                <span
                  className={`block w-3 h-3 rounded-full transition-all duration-300 ${
                    isSelected
                      ? 'bg-[#0A0A0A] scale-125 ring-4 ring-[#0A0A0A]/20'
                      : 'bg-[#666666] group-hover:bg-[#0A0A0A] group-hover:scale-110'
                  }`}
                />
              </button>
            );
          })}

          {/* Map-Pinned Pop-Up Card */}
          <div className="absolute left-4 bottom-4 right-4 sm:right-auto sm:w-96 z-20">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePin.id}
                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.98 }}
                transition={{ duration: 0.28, ease: APPLE_EASE }}
                className="rounded-2xl bg-white/90 backdrop-blur-xl border border-black/[0.1] p-4 sm:p-5 shadow-[0_14px_34px_rgba(10,10,10,0.1)] flex items-start gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-[#F5F5F3] border border-black/[0.06] flex items-center justify-center p-2 shrink-0">
                  <img
                    src={activePin.logo}
                    alt={activePin.brand}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#666666]">
                    {activePin.location}
                  </span>
                  <h3 className="font-bold text-sm sm:text-base text-[#0A0A0A] truncate">
                    {activePin.brand}
                  </h3>
                  <p className="mt-1 text-xs text-[#666666] leading-relaxed">
                    {activePin.project}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Quick Brand Pill Selector */}
        <div className="mt-5 flex flex-wrap gap-2">
          {WORLD_MAP_PINS.map((pin, idx) => (
            <button
              key={pin.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold border transition-colors ${
                idx === activeIdx
                  ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                  : 'bg-[#F5F5F3] text-[#666666] border-black/[0.06] hover:text-[#0A0A0A]'
              }`}
            >
              {pin.brand}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
