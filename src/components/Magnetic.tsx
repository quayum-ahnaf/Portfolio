'use client';

import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface MagneticProps {
  children: React.ReactNode;
  range?: number;
  strength?: number;
}

export default function Magnetic({
  children,
  range = 40,
  strength = 0.35,
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;

    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    
    // Element center coordinate
    const centerX = left + width / 2;
    const centerY = top + height / 2;

    // Offset relative to center
    const x = clientX - centerX;
    const y = clientY - centerY;

    // Check if mouse is within range
    const distance = Math.sqrt(x * x + y * y);

    if (distance < range) {
      // Pull element toward mouse
      setPosition({ x: x * strength, y: y * strength });
    } else {
      // Outside range, reset
      setPosition({ x: 0, y: 0 });
    }
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={position}
      transition={{
        type: 'spring',
        stiffness: 150,
        damping: 15,
        mass: 0.1,
      }}
      className="inline-block"
    >
      {children}
    </motion.div>
  );
}
