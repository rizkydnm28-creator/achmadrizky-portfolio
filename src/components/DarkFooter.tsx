import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BEHANCE_PROFILE_URL,
  CONTACT_EMAIL,
  INSTAGRAM_URL,
  WHATSAPP_NUMBER,
} from '../data/portfolio';

export const DarkFooter: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer
      id="contact"
      className="mt-12 bg-[#0A0A0A] text-white pt-20 sm:pt-28 pb-10 px-4 sm:px-6 lg:px-8 overflow-hidden scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end pb-16 border-b border-white/15">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
              06 / 06 · Let&apos;s Collaborate
            </span>
            <h2 className="mt-5 font-extrabold text-4xl sm:text-6xl lg:text-[64px] leading-[1.02] tracking-[-0.035em] text-white">
              Ready to cut your next campaign?
            </h2>
            <p className="mt-4 max-w-xl text-base sm:text-lg text-white/70 leading-relaxed">
              Available for freelance projects, retainer partnerships, and full-time creative opportunities.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
            <motion.a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20Achmad%20Rizky%2C%20I%27d%20like%20to%20collaborate%20on%20a%20video%20project.`}
              target="_blank"
              rel="noopener noreferrer"
              whileTap={{ scale: 0.97 }}
              className="arrow-nudge inline-flex items-center gap-2 rounded-full bg-white hover:bg-[#F5F5F3] text-[#0A0A0A] text-xs sm:text-sm font-bold tracking-tight px-6 py-4 transition-colors"
            >
              <span>WhatsApp</span>
              <span className="arrow-icon" aria-hidden="true">→</span>
            </motion.a>
            <motion.a
              href={`mailto:${CONTACT_EMAIL}`}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs sm:text-sm font-semibold px-5 py-4 transition-colors"
            >
              Email ↗
            </motion.a>
            <motion.a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs sm:text-sm font-semibold px-5 py-4 transition-colors"
            >
              @rizkydenim ↗
            </motion.a>
            <motion.a
              href={BEHANCE_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs sm:text-sm font-semibold px-5 py-4 transition-colors"
            >
              Behance ↗
            </motion.a>
          </div>
        </div>

        {/* Meta Row */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium uppercase tracking-[0.1em] text-white/60">
          <p>&copy; 2026 Achmad Rizky · South Tangerang, Indonesia</p>
          <button
            type="button"
            onClick={handleCopy}
            className="hover:text-white transition-colors uppercase"
          >
            {copied ? 'Email Copied!' : CONTACT_EMAIL}
          </button>
        </div>

        {/* Giant Bottom Typography */}
        <div className="pt-6 select-none overflow-hidden">
          <div className="font-extrabold uppercase text-[13vw] sm:text-[11.5vw] lg:text-[148px] leading-[0.85] tracking-[-0.045em] text-white text-center whitespace-nowrap">
            ACHMAD RIZKY
          </div>
        </div>
      </div>
    </footer>
  );
};
