'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, FolderGit2, Layers3, Filter } from 'lucide-react';

type ProjectCategory =
  | 'Websites'
  | 'Web Applications'
  | 'Mobile Apps'
  | 'UI/UX Projects'
  | 'Full Stack Systems';

interface ProjectItem {
  title: string;
  category: ProjectCategory;
  summary: string;
  features: string[];
  challengesSolved: string;
  stack: string[];
  demoLink: string;
  githubLink: string;
}

const categories: Array<'All' | ProjectCategory> = [
  'All',
  'Websites',
  'Web Applications',
  'Mobile Apps',
  'UI/UX Projects',
  'Full Stack Systems',
];

const projects: ProjectItem[] = [
  {
    title: 'CawfeeShop',
    category: 'Websites',
    summary: 'A small e-commerce demo focusing on product listing, cart interactions, and responsive layout.',
    features: ['Product listing', 'Cart interactions', 'Responsive layout'],
    challengesSolved: 'Front-end demo showing product flow and simple UI state management.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    demoLink: 'https://quayum-ahnaf.github.io/CawfeeShop/',
    githubLink: 'https://quayum-ahnaf.github.io/CawfeeShop/',
  },
  {
    title: 'ExamFlow',
    category: 'Web Applications',
    summary: 'A timed quiz flow demo demonstrating step-based UI, timers, and result handling.',
    features: ['Timed sessions', 'Result overview', 'Step navigation'],
    challengesSolved: 'Demonstrates stateful UI and navigation between question steps.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    demoLink: 'https://quayum-ahnaf.github.io/Exam_Flow/',
    githubLink: 'https://quayum-ahnaf.github.io/Exam_Flow/',
  },
  {
    title: 'AirScriber',
    category: 'Websites',
    summary: 'An audio transcription UI demo showcasing playback controls and transcript interaction.',
    features: ['Transcription preview', 'Playback sync'],
    challengesSolved: 'Client-side demo of audio handling and UI playback synchronization.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    demoLink: 'https://quayum-ahnaf.github.io/Airscribe/',
    githubLink: 'https://quayum-ahnaf.github.io/Airscribe/',
  },
];

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>('All');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') {
      return projects;
    }
    return projects.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-12">
      <div className="space-y-4 text-left max-w-3xl mb-14">
        <span className="font-mono text-xs text-accent-primary tracking-widest uppercase">
          CASE STUDIES
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
          Product-Grade
          <span className="bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent text-glow ml-3">
            Projects Showcase
          </span>
        </h1>
        <p className="text-text-secondary text-lg font-light leading-relaxed">
          Every project here is structured like a product case study: objective, constraints, architecture decisions, and measurable outcomes.
        </p>
      </div>

      <div className="glass-panel border border-glass-border rounded-2xl p-4 mb-10">
        <div className="flex items-center gap-2 text-xs text-text-secondary mb-3">
          <Filter className="w-4 h-4 text-accent-primary" />
          <span className="font-mono tracking-wider">FILTER PROJECTS</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-accent-primary/15 border-accent-primary text-accent-primary'
                  : 'bg-bg-secondary/40 border-border-color text-text-secondary hover:border-accent-primary/40 hover:text-text-primary'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              className="glass-panel glass-panel-hover border border-glass-border rounded-3xl overflow-hidden"
            >
              <div className="h-40 border-b border-border-color bg-gradient-to-br from-bg-tertiary via-bg-secondary to-bg-primary relative overflow-hidden">
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_20%_20%,var(--accent-primary),transparent_45%),radial-gradient(circle_at_75%_70%,var(--accent-secondary),transparent_45%)]" />
                <div className="absolute bottom-4 left-4 text-[10px] font-mono text-accent-primary tracking-widest uppercase">
                  Placeholder Image Area
                </div>
              </div>

              <div className="p-6 space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-mono text-accent-secondary tracking-widest uppercase">
                      {project.category}
                    </p>
                    <h2 className="text-xl font-bold text-white mt-1">{project.title}</h2>
                  </div>
                  <Layers3 className="w-5 h-5 text-zinc-500" />
                </div>

                <p className="text-sm text-text-secondary leading-relaxed font-light">{project.summary}</p>

                <div className="space-y-2">
                  <p className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider">Features</p>
                  <div className="flex flex-wrap gap-2">
                    {project.features.map((feature) => (
                      <span
                        key={feature}
                        className="text-[10px] font-mono px-2.5 py-1 rounded bg-bg-tertiary border border-border-color text-text-secondary"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <p className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider">Challenge Solved</p>
                  <p className="text-xs text-text-secondary leading-relaxed font-light">{project.challengesSolved}</p>
                </div>

                <div className="pt-3 border-t border-border-color/60">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="text-[10px] font-mono px-2.5 py-1 rounded-full border border-accent-primary/30 bg-accent-primary/10 text-accent-primary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3">
                    <Link
                      href={project.demoLink}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-gradient-to-r from-accent-primary to-accent-secondary text-white text-xs font-semibold"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      href={project.githubLink}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-border-color text-text-secondary hover:text-text-primary text-xs font-semibold transition-colors"
                    >
                      <FolderGit2 className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                    </Link>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
