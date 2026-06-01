'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Wrench, Rocket, Cpu, CheckCircle2 } from 'lucide-react';

const phases = [
  {
    label: 'Learning',
    title: 'Strong Foundations in Product Engineering',
    icon: <BookOpen className="w-5 h-5" />,
    detail:
      'Built deep understanding of software fundamentals, data structures, and practical UI architecture that scales from MVP to production.',
  },
  {
    label: 'Building',
    title: 'Shipping Real Products Across Web and Mobile',
    icon: <Wrench className="w-5 h-5" />,
    detail:
      'Delivered web and mobile products with clean frontend systems, reliable APIs, and database layers that support fast iteration.',
  },
  {
    label: 'Experimenting',
    title: 'Rapid Prototyping and Technical R&D',
    icon: <Rocket className="w-5 h-5" />,
    detail:
      'Explored architecture patterns, realtime systems, and UX interaction models to reduce implementation risk before large releases.',
  },
  {
    label: 'Improving',
    title: 'Performance, Security, and Reliability Focus',
    icon: <Cpu className="w-5 h-5" />,
    detail:
      'Optimized page performance, authentication flows, and database query plans to improve stability under real usage conditions.',
  },
  {
    label: 'Delivering',
    title: 'End-to-End Execution with Business Outcomes',
    icon: <CheckCircle2 className="w-5 h-5" />,
    detail:
      'Transformed ideas into production products with measurable outcomes: faster delivery, cleaner UX, and architecture ready for growth.',
  },
];

export default function JourneyPage() {
  return (
    <div className="w-full max-w-6xl mx-auto px-6 py-12">
      <header className="space-y-4 max-w-3xl mb-14">
        <p className="font-mono text-xs text-accent-primary tracking-widest uppercase">EXPERIENCE AND JOURNEY</p>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight">
          Growth Through
          <span className="ml-3 bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent text-glow">
            Learning, Building, and Delivery
          </span>
        </h1>
        <p className="text-lg text-text-secondary leading-relaxed font-light">
          My journey is focused on one principle: continuous improvement through real product delivery, not isolated tutorials.
        </p>
      </header>

      <div className="relative">
        <div className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-accent-primary via-accent-secondary to-transparent" />

        <div className="space-y-6">
          {phases.map((phase, index) => (
            <motion.section
              key={phase.label}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              className="relative pl-14"
            >
              <div className="absolute left-0 top-6 w-10 h-10 rounded-full border border-accent-primary bg-bg-primary text-accent-primary flex items-center justify-center shadow-[0_0_16px_var(--accent-glow)]">
                {phase.icon}
              </div>

              <article className="glass-panel border border-glass-border rounded-2xl p-6">
                <p className="font-mono text-[10px] text-accent-secondary tracking-[0.22em] uppercase mb-2">{phase.label}</p>
                <h2 className="text-xl font-bold text-white mb-2">{phase.title}</h2>
                <p className="text-sm text-text-secondary leading-relaxed font-light">{phase.detail}</p>
              </article>
            </motion.section>
          ))}
        </div>
      </div>
    </div>
  );
}
