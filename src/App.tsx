import { useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import { CaseStudy } from './data/portfolio';
import { HeroSection } from './components/HeroSection';
import { SelectedWorkSection } from './components/SelectedWorkSection';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { RadialToolkit } from './components/RadialToolkit';
import { WorldMapProof } from './components/WorldMapProof';
import { DarkFooter } from './components/DarkFooter';
import { VideoModal } from './components/VideoModal';

export default function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [modalWork, setModalWork] = useState<CaseStudy | null>(null);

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
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -64, duration: 1.15 });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <HeroSection onNavigate={scrollToId} />
      <main>
        <SelectedWorkSection onOpenModal={(w) => setModalWork(w)} />
        <ExperienceTimeline />
        <RadialToolkit />
        <WorldMapProof />
      </main>
      <DarkFooter />
      <VideoModal work={modalWork} onClose={() => setModalWork(null)} />
    </MotionConfig>
  );
}
