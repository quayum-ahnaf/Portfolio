'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, FlaskConical, Hammer, Zap, Target } from 'lucide-react';

interface TimelineItem {
  stage: string;
  title: string;
  period: string;
  icon: React.ReactNode;
  desc: string;
  points: string[];
}

export default function About() {
  const timelineData: TimelineItem[] = [
    {
      stage: 'LEARNING',
      title: 'Foundations & Computer Science',
      period: 'Phase 01 // Underpinnings',
      icon: <BookOpen className="w-5 h-5" />,
      desc: 'Acquired core competencies in programming paradigms, algorithms, and data modeling. Deep-dived into relational database designs, system flows, and UI principles.',
      points: [
        'Mastered data structures & relational algebra fundamentals',
        'Built semantic foundations with standard JavaScript/TypeScript APIs',
        'Explored architectural design patterns (MVC, clean architecture)',
      ],
    },
    {
      stage: 'EXPERIMENTING',
      title: 'Reactive Frameworks & Prototyping',
      period: 'Phase 02 // Convergence',
      icon: <FlaskConical className="w-5 h-5" />,
      desc: 'Tested the boundaries of real-time state synchronization, hybrid app frameworks, and headless integrations. Created numerous interactive MVPs to validate design theories.',
      points: [
        'Engineered responsive SPAs using early React ecosystem patterns',
        'Prototyped local database models and serverless APIs',
        'Implemented cross-platform mobile views using reactive components',
      ],
    },
    {
      stage: 'BUILDING',
      title: 'Full Stack & Mobile Deployments',
      period: 'Phase 03 // Realization',
      icon: <Hammer className="w-5 h-5" />,
      desc: 'Shipped production-grade apps to clients and app stores. Integrated authentication, real-time datastores (Firebase), and payment gateways into end-to-end user workflows.',
      points: [
        'Developed client websites and responsive web applications',
        'Shipped cross-platform mobile apps to iOS and Android (Flutter)',
        'Built full-stack portals with real-time sync and push notifications',
      ],
    },
    {
      stage: 'IMPROVING',
      title: 'Scalability, Performance & Security',
      period: 'Phase 04 // Optimization',
      icon: <Zap className="w-5 h-5" />,
      desc: 'Refactored codebase setups for higher speed, reduced page load, and data security. Tuned MySQL index paths, minimized bundle sizes, and secured Firebase Firestore rules.',
      points: [
        'Optimized database architectures to support fast indexed queries',
        'Reduced loading latency by implementing server-side render strategies',
        'Integrated strict authentication checkpoints and route policies',
      ],
    },
    {
      stage: 'DELIVERING',
      title: 'Enterprise Architecture & Cloud Systems',
      period: 'Phase 05 // Maturation',
      icon: <Target className="w-5 h-5" />,
      desc: 'Bringing product ideas to life from wireframes to cloud infrastructure. Delivering secure, scalable, search-optimized software that drives real business value.',
      points: [
        'Architecting robust client dashboards with modular code systems',
        'Configuring continuous delivery pipelines (Vercel, Netlify)',
        'Formulating high-conversion landing layout templates and custom APIs',
      ],
    },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-12">
      {/* Page Header */}
      <div className="space-y-4 text-left max-w-3xl mb-16">
        <span className="font-mono text-xs text-accent-primary tracking-widest uppercase">
          ABOUT & PHILOSOPHY
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
          Designing Experience.{' '}
          <span className="bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent text-glow">
            Engineering Performance.
          </span>
        </h1>
        <p className="text-text-secondary text-lg font-light leading-relaxed">
          I am a digital product architect dedicated to bringing software ideas to life. I do not just write code; I design scalable workflows, coordinate solid databases, and refine user touchpoints to create software that people love using.
        </p>
      </div>

      {/* Main Story & Core Capabilities Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-24">
        {/* Storytelling Content */}
        <div className="lg:col-span-7 space-y-6 text-left text-text-secondary leading-relaxed font-light text-base">
          <p>
            My engineering philosophy centers around the concept of **first-principles design**. I believe that any digital product, regardless of complexity, must be built upon a foundation of clean code architecture, efficient database structures, and high-fidelity user interaction.
          </p>
          <p>
            Whether developing a highly responsive **Next.js** platform or deploying a cross-platform **Flutter** application, I approach every project from a product owner&apos;s perspective. I investigate constraints, align backend queries, and structure UI elements to optimize load times and conversion paths.
          </p>
          <p>
            I specialize in full-stack cycles—handling frontend UI engineering with **Tailwind CSS**, state sync with React/Redux context, backend integrations with **Node.js REST APIs**, database engineering with **MySQL**, and serverless scaling with **Firebase**.
          </p>
          <p className="text-white font-semibold">
            My objective is simple: to make your software feel fast, expensive, and reliable.
          </p>
        </div>

        {/* Sidebar Info Panels */}
        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { title: 'Core Stack', desc: 'React, Next.js, TS, Node, Flutter, Firebase, SQL' },
            { title: 'Philosophy', desc: 'Detail-Oriented, Scalable Architecture, UX Focused' },
            { title: 'Process', desc: 'Research, Prototype, Build, Tune, Ship' },
            { title: 'Output', desc: 'Premium Web Apps, Fast Mobiles, Solid DBs' },
          ].map((box, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="glass-panel border border-glass-border p-6 rounded-2xl text-left"
            >
              <h3 className="font-bold text-white text-sm mb-1">{box.title}</h3>
              <p className="text-xs text-text-secondary font-light leading-relaxed">{box.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Visually Stunning Timeline Section */}
      <div className="w-full flex flex-col items-center">
        <div className="w-full text-left space-y-2 mb-16">
          <span className="font-mono text-xs text-accent-secondary tracking-widest uppercase">
            MY JOURNEY
          </span>
          <h2 className="text-3xl font-extrabold text-white">
            Engineering Evolution Timeline
          </h2>
          <p className="text-text-secondary max-w-xl text-sm font-light">
            A chronological mapping of my growth, continuous learning, and experience delivering production systems.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="w-full max-w-4xl relative">
          {/* Central Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-accent-primary via-accent-secondary to-transparent -translate-x-1/2" />

          {/* Timeline Nodes */}
          <div className="space-y-12">
            {timelineData.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={idx}
                  className={`flex flex-col md:flex-row items-start relative ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Central Node Indicator */}
                  <div className="absolute left-4 md:left-1/2 w-8 h-8 rounded-full bg-bg-primary border-2 border-accent-primary flex items-center justify-center -translate-x-1/2 z-10 shadow-lg shadow-accent-glow">
                    <div className="text-accent-primary">{item.icon}</div>
                  </div>

                  {/* Left/Right Card Spacer */}
                  <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8">
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? 30 : -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-100px' }}
                      transition={{ duration: 0.6 }}
                      className="glass-panel glass-panel-hover border border-glass-border p-6 rounded-2xl text-left relative overflow-hidden group"
                    >
                      {/* Decorative glowing gradient */}
                      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-accent-primary/5 to-transparent blur-[20px] rounded-full group-hover:scale-150 transition-transform duration-500" />

                      <div className="flex justify-between items-center text-[10px] font-mono text-accent-primary mb-2">
                        <span className="font-bold tracking-widest">{item.stage}</span>
                        <span className="text-zinc-500">{item.period}</span>
                      </div>

                      <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                      <p className="text-xs text-text-secondary font-light leading-relaxed mb-4">
                        {item.desc}
                      </p>

                      {/* Timeline details list */}
                      <ul className="space-y-1.5 border-t border-border-color/40 pt-3">
                        {item.points.map((pt, pIdx) => (
                          <li key={pIdx} className="text-[11px] text-text-secondary flex items-start">
                            <span className="text-accent-primary mr-2">•</span>
                            <span className="font-light">{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </div>

                  {/* Empty side spacer */}
                  <div className="hidden md:block w-1/2" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
