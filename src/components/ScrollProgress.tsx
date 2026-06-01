'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!barRef.current) return;

    const setScaleX = gsap.quickSetter(barRef.current, 'scaleX');

    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll <= 0 ? 0 : Math.min(Math.max(scrollTop / maxScroll, 0), 1);
      setScaleX(ratio);
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);

    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-[3px] z-[70] pointer-events-none bg-transparent">
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-gradient-to-r from-accent-primary via-cyan-400 to-accent-secondary shadow-[0_0_16px_var(--accent-glow)]"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  );
}
