'use client';

import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

export default function TransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [prevPath, setPrevPath] = useState(pathname);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    if (pathname !== prevPath) {
      setIsTransitioning(true);
      const timer = setTimeout(() => {
        setPrevPath(pathname);
        setIsTransitioning(false);
      }, 600); // Duration matches animation curve
      return () => clearTimeout(timer);
    }
  }, [pathname, prevPath]);

  return (
    <>
      <AnimatePresence mode="wait">
        {isTransitioning && (
          <motion.div
            key="transition-curtain"
            className="fixed inset-0 w-full h-screen z-[9999] pointer-events-none flex flex-col"
            initial="initial"
            animate="animate"
            exit="exit"
          >
            {/* Split panel curtains for luxury cinematic effect */}
            <motion.div
              className="w-full h-1/2 bg-bg-secondary border-b border-accent-primary/20 shadow-2xl flex items-end justify-center pb-8"
              variants={{
                initial: { y: '-100%' },
                animate: {
                  y: '0%',
                  transition: { duration: 0.45, ease: [0.76, 0, 0.24, 1] },
                },
                exit: {
                  y: '-100%',
                  transition: { duration: 0.45, ease: [0.76, 0, 0.24, 1], delay: 0.15 },
                },
              }}
            >
              <span className="font-mono text-[9px] text-zinc-500 tracking-[0.3em] uppercase">
                REDIRECTING STREAM
              </span>
            </motion.div>
            <motion.div
              className="w-full h-1/2 bg-bg-secondary border-t border-accent-primary/20 shadow-2xl flex items-start justify-center pt-8"
              variants={{
                initial: { y: '100%' },
                animate: {
                  y: '0%',
                  transition: { duration: 0.45, ease: [0.76, 0, 0.24, 1] },
                },
                exit: {
                  y: '100%',
                  transition: { duration: 0.45, ease: [0.76, 0, 0.24, 1], delay: 0.15 },
                },
              }}
            >
              <span className="font-mono text-[9px] text-zinc-500 tracking-[0.3em] uppercase">
                COMPILING INTERFACE
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main page transition entry reveal */}
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        className="min-h-screen flex flex-col justify-between"
      >
        {children}
      </motion.div>
    </>
  );
}
