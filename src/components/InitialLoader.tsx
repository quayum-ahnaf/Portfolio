'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function InitialLoader() {
  const [progress, setProgress] = useState(0);
  const [activeText, setActiveText] = useState('COMPILING SYSTEMS');
  const [isFinished, setIsFinished] = useState(false);

  const texts = [
    'INITIALIZING SYSTEM',
    'LOADING 3D PARTICLES',
    'ESTABLISHING GLOW MASK',
    'COMPILING SYSTEMS',
    'BUILDING EXPERIENCE',
    'READY',
  ];

  useEffect(() => {
    // Check if loaded in this session to prevent reload flashing
    const sessionLoaded = sessionStorage.getItem('portfolio-loaded');
    if (sessionLoaded === 'true') {
      setIsFinished(true);
      return;
    }

    let current = 0;
    const interval = setInterval(() => {
      // Non-linear progress increment
      const increment = Math.floor(Math.random() * 8) + 3;
      current = Math.min(current + increment, 100);
      setProgress(current);

      // Cycle message texts
      const textIdx = Math.floor((current / 100) * (texts.length - 1));
      setActiveText(texts[textIdx]);

      if (current >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setIsFinished(true);
          sessionStorage.setItem('portfolio-loaded', 'true');
        }, 600);
      }
    }, 80);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          className="fixed inset-0 w-full h-full bg-black z-[99999] flex flex-col justify-between p-10 select-none pointer-events-auto"
          initial={{ opacity: 1 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
          }}
        >
          {/* Top Info */}
          <div className="flex justify-between items-start font-mono text-[10px] text-zinc-500 tracking-wider">
            <div>
              <p>MD AHNAF QUAYUM PORTFOLIO</p>
              <p>CORE ENGINE V24.16</p>
            </div>
            <div>
              <p>SYSTEM STATUS: OK</p>
              <p>LOC: 2026.06.01</p>
            </div>
          </div>

          {/* Center Brand & Count */}
          <div className="flex flex-col items-center">
            {/* Logo pulse */}
            <motion.div
              className="w-16 h-16 mb-8 rounded-2xl bg-gradient-to-tr from-accent-primary to-accent-secondary flex items-center justify-center shadow-2xl shadow-accent-glow"
              animate={{
                scale: [1, 1.08, 1],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 2.5,
                ease: 'easeInOut',
                repeat: Infinity,
              }}
            >
              <div className="w-6 h-6 border-2 border-white rounded-md" />
            </motion.div>

            {/* Percentage count */}
            <h1 className="text-8xl md:text-9xl font-bold font-mono tracking-tighter text-glow-accent text-white">
              {progress.toString().padStart(3, '0')}
              <span className="text-3xl text-zinc-500">%</span>
            </h1>

            {/* Text indicator */}
            <motion.p
              key={activeText}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="font-mono text-xs text-accent-primary tracking-[0.25em] uppercase mt-4 text-glow"
            >
              {activeText}
            </motion.p>
          </div>

          {/* Bottom Loading Bar */}
          <div className="w-full flex flex-col items-center">
            <div className="w-full max-w-md h-[2px] bg-zinc-900 rounded-full overflow-hidden relative border border-zinc-950">
              <motion.div
                className="absolute left-0 top-0 h-full bg-gradient-to-r from-accent-primary to-accent-secondary"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="mt-4 font-mono text-[9px] text-zinc-500 tracking-widest uppercase">
              Double Click to Skip Loader
            </div>
            {/* Direct Skip Button */}
            <button
              onClick={() => {
                setProgress(100);
                setIsFinished(true);
                sessionStorage.setItem('portfolio-loaded', 'true');
              }}
              className="mt-2 text-[10px] font-mono text-zinc-500 hover:text-accent-primary hover:underline transition-colors pointer-events-auto"
            >
              SKIP INTRO
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
