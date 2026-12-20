import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CaseStudy } from '../data/portfolio';

interface VideoModalProps {
  work: CaseStudy | null;
  onClose: () => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({ work, onClose }) => {
  useEffect(() => {
    if (!work) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [work, onClose]);

  return (
    <AnimatePresence>
      {work && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8 bg-[#111827]/90 backdrop-blur-xl"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <div className="absolute inset-0" onClick={onClose} />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className={`relative z-10 w-full flex flex-col items-center ${
              work.ratio === '9:16' ? 'max-w-[390px]' : 'max-w-4xl'
            }`}
          >
            <div className="w-full flex items-center justify-between text-white mb-3 px-1">
              <div>
                <span className="text-[11px] uppercase tracking-[0.1em] text-[#CCFF00] font-semibold">
                  {work.category}
                </span>
                <h3 id="modal-title" className="text-lg sm:text-xl font-semibold tracking-[-0.01em]">
                  {work.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close video player"
                className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div
              className={`w-full bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/20 ${
                work.ratio === '9:16' ? 'aspect-[9/16] max-h-[75vh]' : 'aspect-video'
              }`}
            >
              <video
                src={work.videoUrl}
                controls
                autoPlay
                playsInline
                poster={work.thumbnail}
                className="w-full h-full object-contain bg-black"
              />
            </div>

            <div className="w-full flex items-center justify-between text-xs text-white/75 mt-3 px-1">
              <span>
                {work.role} · {work.tools.join(', ')}
              </span>
              <span className="rounded-full bg-white/10 px-3 py-0.5 text-white font-semibold">
                {work.ratio}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
