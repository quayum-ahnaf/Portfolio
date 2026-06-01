'use client';

import React, { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const supportsHover = window.matchMedia('(hover: hover)').matches;
    if (!supportsHover) return;

    const handleMove = (e: MouseEvent) => {
      const x = e.clientX;
      const y = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate3d(-50%, -50%, 0)`;
      }
    };

    const handleEnter = () => {
      if (dotRef.current) dotRef.current.style.opacity = '1';
    };
    const handleLeave = () => {
      if (dotRef.current) dotRef.current.style.opacity = '0';
    };

    const handleHoverStart = () => {
      if (dotRef.current) dotRef.current.style.transform += ' scale(1.6)';
    };
    const handleHoverEnd = () => {
      if (dotRef.current) dotRef.current.style.transform = dotRef.current.style.transform.replace(' scale(1.6)', '');
    };

    window.addEventListener('mousemove', handleMove);
    document.addEventListener('mouseenter', handleEnter);
    document.addEventListener('mouseleave', handleLeave);

    // Attach hover handlers to interactive elements
    const addHover = () => {
      const elems = document.querySelectorAll('a, button, input, textarea, select, [role="button"], .interactive-hover');
      elems.forEach((el) => {
        el.addEventListener('mouseenter', handleHoverStart);
        el.addEventListener('mouseleave', handleHoverEnd);
      });
    };

    addHover();

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseenter', handleEnter);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  return (
    <div
      ref={dotRef}
      className="pointer-events-none fixed z-[9999] w-3 h-3 rounded-full bg-accent-primary shadow-[0_0_8px_var(--accent-glow)] transition-transform duration-150 ease-out opacity-0"
      style={{ transform: 'translate3d(-50%, -50%, 0)' }}
    />
  );
}
