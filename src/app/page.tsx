'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import Magnetic from '@/components/Magnetic';
import {
  ArrowUpRight,
  Code2,
  ChevronRight,
  ExternalLink,
  Sparkles,
  Quote,
  BookOpenText,
  MessageSquare,
} from 'lucide-react';
import confetti from 'canvas-confetti';

const roles = [
  'Web Development',
  'Mobile Apps',
  'Full Stack Solutions',
];

export default function Home() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const triggerHireConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#06b6d4', '#3b82f6', '#8b5cf6'],
    });
  };

  return (
    <div className="w-full flex flex-col items-center">
      {/* Hero / Landing Section */}
      <section className="min-h-[90vh] w-full max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center justify-between py-12 lg:py-24 gap-12 relative">
        
        {/* Left Side: Headline & CTAs */}
        <div className="flex-1 flex flex-col space-y-6 text-left z-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-accent-primary/20 bg-accent-primary/10 text-accent-primary text-xs font-mono tracking-wider w-fit"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>AVAILABLE FOR PREMIUM CONTRACTS</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.1] text-white"
          >
            Turning Ideas Into{' '}
            <span className="bg-gradient-to-r from-accent-primary via-cyan-400 to-accent-secondary bg-clip-text text-transparent text-glow-accent">
              Exceptional Digital Experiences
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="h-10 flex items-center font-mono text-lg sm:text-xl md:text-2xl text-text-secondary"
          >
            <span className="mr-2.5">Expertise in</span>
            <div className="overflow-hidden relative h-full flex-1">
              <AnimatePresence mode="wait">
                <motion.span
                  key={roleIndex}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                  className="absolute left-0 text-accent-primary font-bold tracking-wide"
                >
                  {roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-text-secondary text-base sm:text-lg max-w-xl leading-relaxed font-light"
          >
            Full Stack Developer crafting high-performance websites, scalable web applications, and polished mobile experiences that focus on clarity, performance, and maintainability.
          </motion.p>

          {/* Magnetic CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap gap-4 pt-4"
          >
            <Magnetic range={50} strength={0.4}>
              <Link
                href="/projects"
                className="px-6 py-3 rounded-full bg-gradient-to-r from-accent-primary to-accent-secondary text-white font-medium text-sm flex items-center space-x-2 shadow-lg shadow-accent-glow hover:brightness-110 transition-all duration-300"
              >
                <span>View My Work</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </Magnetic>

            <Magnetic range={50} strength={0.4}>
              <button
                onClick={triggerHireConfetti}
                className="px-6 py-3 rounded-full glass-panel border border-border-color bg-bg-secondary/40 text-text-primary hover:text-accent-primary hover:border-accent-primary font-medium text-sm transition-all duration-300"
              >
                Hire Me
              </button>
            </Magnetic>

            <Magnetic range={50} strength={0.4}>
              <Link
                href="/contact"
                className="px-6 py-3 rounded-full text-text-secondary hover:text-text-primary font-medium text-sm flex items-center space-x-1 transition-colors duration-300"
              >
                <span>Contact Me</span>
                <ChevronRight className="w-4 h-4 text-zinc-500" />
              </Link>
            </Magnetic>
          </motion.div>
        </div>

        {/* Right Side: Holographic Profile Placeholder */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex-1 flex justify-center items-center z-10 w-full"
        >
          <div className="relative w-72 h-72 sm:w-96 sm:h-96 group">
            {/* Spinning background glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-accent-primary to-accent-secondary opacity-20 blur-[60px] rounded-full animate-spin-slow group-hover:opacity-35 transition-opacity duration-500" />
            
            {/* Holographic orbital ring */}
            <div className="absolute inset-[-10px] border border-dashed border-accent-primary/25 rounded-full animate-spin-slow pointer-events-none" />
            <div className="absolute inset-[-25px] border border-dashed border-accent-secondary/15 rounded-full animate-[spin_40s_linear_infinite_reverse] pointer-events-none" />

            {/* Core Box (Face Scan Effect) */}
            <div className="w-full h-full glass-panel border border-glass-border rounded-3xl p-6 flex flex-col justify-between overflow-hidden shadow-2xl relative">
              {/* Animated scanning line */}
              <div className="absolute left-0 top-0 w-full h-[2px] bg-gradient-to-r from-transparent via-accent-primary to-transparent animate-[bounce_5s_infinite_alternate]" />
              
              {/* Top Bar widgets */}
              <div className="flex justify-between items-center text-[10px] font-mono text-zinc-500">
                <span className="text-accent-primary">SYS.AVATAR_RENDER</span>
                <span>SECURED // 256B</span>
              </div>

              {/* Graphic Placeholder representation */}
              <div className="my-auto flex flex-col items-center justify-center space-y-4">
                  <div className="relative w-36 h-36 rounded-full border border-border-color bg-bg-secondary/60 flex items-center justify-center overflow-hidden">
                    <img src="/ahnaf.jpg" alt="Md Ahnaf Quayum" className="w-full h-full object-cover rounded-full" />
                  </div>

                <div className="text-center">
                  <h3 className="font-bold text-lg text-white">Md Ahnaf Quayum</h3>
                  <p className="text-xs text-text-secondary font-mono">SENIOR PRODUCT ARCHITECT</p>
                </div>
              </div>

              {/* Bottom widget stats */}
              <div className="flex justify-between items-center text-[9px] font-mono text-zinc-500 border-t border-border-color/60 pt-4">
                <div className="flex flex-col">
                  <span>STACK: FULL_STACK</span>
                  <span>ENGINE: NEXT.JS // FLUTTER</span>
                </div>
                <div className="text-right">
                  <span className="text-glow text-accent-primary">ACTIVE RUNTIME</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Metrics & Demos */}
      <section className="w-full max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-panel border border-glass-border p-6 rounded-2xl">
            <div>
              <span className="text-4xl font-black font-mono bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent">3</span>
              <h3 className="font-bold text-white mt-2 text-sm">Public Demos</h3>
            </div>
            <p className="text-xs text-text-secondary font-light mt-4">Three front-end demos hosted on GitHub Pages.</p>
          </div>

          <div className="glass-panel border border-glass-border p-6 rounded-2xl">
            <div>
              <span className="text-4xl font-black font-mono bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent">3</span>
              <h3 className="font-bold text-white mt-2 text-sm">Active Projects</h3>
            </div>
            <p className="text-xs text-text-secondary font-light mt-4">Current showcase projects available to view.</p>
          </div>

          <div className="glass-panel border border-glass-border p-6 rounded-2xl">
            <div>
              <span className="text-4xl font-black font-mono bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent">Learning</span>
              <h3 className="font-bold text-white mt-2 text-sm">Ongoing Growth</h3>
            </div>
            <p className="text-xs text-text-secondary font-light mt-4">Continuously improving skills through hands-on demos and small projects.</p>
          </div>
        </div>
      </section>

      {/* Featured Projects Teaser (user demos) */}
      <section className="w-full max-w-7xl mx-auto px-6 py-12">
        <div className="w-full flex items-center justify-between mb-8">
          <div>
            <span className="font-mono text-xs text-accent-primary tracking-widest uppercase">SELECTED DEMOS</span>
            <h2 className="text-3xl font-extrabold text-white mt-2">Live Demos & Mini Projects</h2>
          </div>
          <a href="/projects" className="text-accent-primary font-semibold">View Projects</a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: 'CawfeeShop', link: 'https://quayum-ahnaf.github.io/CawfeeShop/', desc: 'A small e-commerce demo focusing on product listing and cart interactions.' },
            { title: 'ExamFlow', link: 'https://quayum-ahnaf.github.io/Exam_Flow/', desc: 'A timed quiz flow demo demonstrating step-based UI and result handling.' },
            { title: 'AirScriber', link: 'https://quayum-ahnaf.github.io/Airscribe/', desc: 'An audio transcription UI demo showcasing playback and transcript interactions.' },
          ].map((p) => (
            <a key={p.title} href={p.link} target="_blank" rel="noreferrer" className="glass-panel p-6 rounded-2xl block">
              <h3 className="font-bold text-white text-lg">{p.title}</h3>
              <p className="text-xs text-text-secondary mt-2">{p.desc}</p>
            </a>
          ))}
        </div>
      </section>
      {/* Testimonials & Blog removed per user request */}

      {/* Contact CTA */}
      <section className="w-full max-w-7xl mx-auto px-6 py-10 pb-16">
        <div className="rounded-3xl border border-accent-primary/30 bg-gradient-to-r from-accent-primary/10 to-accent-secondary/10 p-8 sm:p-10 text-left">
          <p className="font-mono text-xs text-accent-primary tracking-widest uppercase">AVAILABLE FOR CLIENT WORK</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3 mb-3">
            Need a Builder Who Can Own Product Execution End-to-End?
          </h2>
          <p className="text-sm sm:text-base text-text-secondary max-w-2xl font-light leading-relaxed mb-6">
            From architecture and interface strategy to deployment, I help teams turn complex product ideas into robust digital experiences.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-accent-primary bg-bg-primary/40 text-accent-primary hover:bg-accent-primary/10 transition-colors text-sm font-semibold"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Start a Project Conversation</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
