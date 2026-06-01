'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Code,
  Server,
  Smartphone,
  Database as DbIcon,
  Terminal,
  CheckCircle2,
} from 'lucide-react';

interface Skill {
  name: string;
  level: number; // 0-100 percentage (for SVG circle)
  experience: string;
  tags: string[];
}

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  desc: string;
  skills: Skill[];
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<number>(0);

  const categories: SkillCategory[] = [
    {
      title: 'Frontend Architecture',
      icon: <Code className="w-5 h-5" />,
      desc: 'Crafting performant web layers, modular client code systems, and high-fidelity user interfaces.',
      skills: [
        { name: 'React', level: 92, experience: '3+ Years / Hook APIs & Context', tags: ['Context API', 'Suspense', 'Server Actions'] },
        { name: 'Next.js', level: 90, experience: '2+ Years / App Router Engine', tags: ['SSR/ISR', 'RSC Architecture', 'Middleware'] },
        { name: 'TypeScript', level: 88, experience: '3 Years / Strict Type Systems', tags: ['Generics', 'Utility Types', 'Interceptors'] },
        { name: 'Tailwind CSS', level: 95, experience: '4 Years / Custom utility sheets', tags: ['Tailwind v4', 'CSS Vars', 'Responsive design'] },
        { name: 'JavaScript', level: 95, experience: '4+ Years / ES6+ Async core', tags: ['Event Loop', 'Promises', 'Prototypes'] },
        { name: 'CSS3 / HTML5', level: 95, experience: '5 Years / Semantic Layouts', tags: ['Flexbox/Grid', 'Keyframes', 'SVG Filters'] },
      ],
    },
    {
      title: 'Backend Engineering',
      icon: <Server className="w-5 h-5" />,
      desc: 'Building secure REST/GraphQL integrations, robust routing layers, and secure auth controllers.',
      skills: [
        { name: 'Node.js', level: 85, experience: '2+ Years / Evented I/O runtime', tags: ['EventEmitters', 'Streams', 'File System APIs'] },
        { name: 'Express.js', level: 88, experience: '2+ Years / Microservice routing', tags: ['Middleware layers', 'Error Handlers', 'CORS'] },
        { name: 'REST APIs', level: 92, experience: '3 Years / Endpoint contract design', tags: ['JSON-LD schemas', 'Rate-Limiting', 'Status standards'] },
        { name: 'Auth Systems', level: 85, experience: '2 Years / Stateless token structures', tags: ['JWT tokens', 'OAuth 2.0', 'Cookie sessions'] },
      ],
    },
    {
      title: 'Mobile Development',
      icon: <Smartphone className="w-5 h-5" />,
      desc: 'Compiling high-fidelity cross-platform applications and custom native device widgets.',
      skills: [
        { name: 'Flutter', level: 90, experience: '3 Years / Dart layout matrices', tags: ['BLoC / Provider', 'Method Channels', 'Custom Painters'] },
        { name: 'React Native', level: 80, experience: '1+ Years / Bridge integrations', tags: ['Native Modules', 'Hermes Engine', 'Reanimated'] },
        { name: 'Mobile UI Layout', level: 92, experience: '3 Years / Fluid multi-aspect designs', tags: ['Material Design', 'Cupertino views', 'Animations'] },
      ],
    },
    {
      title: 'Databases & Modeling',
      icon: <DbIcon className="w-5 h-5" />,
      desc: 'Formulating structured schemas, optimized query execution paths, and real-time syncing triggers.',
      skills: [
        { name: 'Firebase', level: 90, experience: '3 Years / Serverless platform structures', tags: ['Cloud Functions', 'Firestore', 'Security Rules'] },
        { name: 'MySQL', level: 86, experience: '3 Years / Relational schema matrices', tags: ['Stored Procedures', 'Indexing paths', 'Join triggers'] },
        { name: 'Database Design', level: 88, experience: '3 Years / Database normalization rules', tags: ['ER diagrams', '1NF/2NF/3NF schemas', 'Constraints'] },
        { name: 'XAMPP', level: 90, experience: '3 Years / Local server environments', tags: ['Apache control', 'phpMyAdmin tools', 'Local testing'] },
      ],
    },
    {
      title: 'Tools & Ecosystems',
      icon: <Terminal className="w-5 h-5" />,
      desc: 'Automating developer workflows, maintaining version control, and orchestrating cloud deployments.',
      skills: [
        { name: 'Git & GitHub', level: 90, experience: '4 Years / Version trunk controls', tags: ['Branch flows', 'GitHub Actions', 'Merge systems'] },
        { name: 'Vercel / Netlify', level: 92, experience: '2+ Years / Cloud compiler paths', tags: ['Serverless edges', 'Auto-scaling', 'DNS setup'] },
        { name: 'VS Code', level: 95, experience: '5 Years / Workstation optimization', tags: ['Terminal config', 'JSON settings', 'Extensions'] },
        { name: 'Figma', level: 82, experience: '2 Years / Layout spec conversions', tags: ['Design assets export', 'Auto-Layout maps', 'UI specs'] },
      ],
    },
  ];

  // SVG Circular Gauge variables
  const radius = 26;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-12">
      {/* Page Header */}
      <div className="space-y-4 text-left max-w-3xl mb-16">
        <span className="font-mono text-xs text-accent-primary tracking-widest uppercase">
          CAPABILITIES INDEX
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
          Highly Calibrated{' '}
          <span className="bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent text-glow">
            Technical Stack
          </span>
        </h1>
        <p className="text-text-secondary text-lg font-light leading-relaxed">
          I maintain deep proficiency in reactive web architectures, secure database modeling, and fast cross-platform mobile compilation pipelines.
        </p>
      </div>

      {/* Interactive Category Selector (Tabs) */}
      <div className="flex flex-wrap gap-2.5 mb-12 pb-4 border-b border-border-color">
        {categories.map((cat, idx) => {
          const isActive = idx === activeCategory;
          return (
            <button
              key={idx}
              onClick={() => setActiveCategory(idx)}
              className={`flex items-center space-x-2 px-5 py-3 rounded-full text-xs font-semibold tracking-wider uppercase border transition-all duration-300 ${
                isActive
                  ? 'bg-accent-primary/10 border-accent-primary text-accent-primary text-glow-accent'
                  : 'bg-bg-secondary/40 border-border-color text-text-secondary hover:text-text-primary hover:border-border-color-hover'
              }`}
            >
              {cat.icon}
              <span>{cat.title}</span>
            </button>
          );
        })}
      </div>

      {/* Selected Category description */}
      <div className="max-w-xl text-left mb-10 space-y-2">
        <p className="text-xs font-mono text-accent-secondary uppercase tracking-[0.25em]">
          CATEGORY SPECIALIZATION
        </p>
        <p className="text-sm text-text-secondary font-light">
          {categories[activeCategory].desc}
        </p>
      </div>

      {/* Grid of Skill Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories[activeCategory].skills.map((skill, idx) => {
          const strokeOffset = circumference - (skill.level / 100) * circumference;

          return (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="glass-panel glass-panel-hover border border-glass-border p-6 rounded-2xl flex flex-col justify-between h-[230px] text-left relative overflow-hidden group"
            >
              {/* Decorative Card Glow */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-accent-primary/5 to-transparent blur-[20px] rounded-full group-hover:scale-150 transition-transform duration-500" />

              <div className="flex justify-between items-start">
                <div className="space-y-1 max-w-[70%]">
                  <h3 className="text-lg font-bold text-white group-hover:text-accent-primary transition-colors">
                    {skill.name}
                  </h3>
                  <p className="text-[10px] font-mono text-zinc-500">
                    {skill.experience}
                  </p>
                </div>

                {/* SVG Radial Gauge */}
                <div className="relative w-16 h-16 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-95">
                    {/* Background Circle */}
                    <circle
                      cx="32"
                      cy="32"
                      r={radius}
                      className="text-bg-tertiary"
                      strokeWidth="3.5"
                      stroke="currentColor"
                      fill="transparent"
                    />
                    {/* Foreground Glow Progress Circle */}
                    <motion.circle
                      cx="32"
                      cy="32"
                      r={radius}
                      stroke="var(--accent-primary)"
                      strokeWidth="3.5"
                      fill="transparent"
                      strokeDasharray={circumference}
                      initial={{ strokeDashoffset: circumference }}
                      animate={{ strokeDashoffset: strokeOffset }}
                      transition={{ duration: 1.2, ease: 'easeOut' }}
                      className="group-hover:stroke-accent-secondary transition-colors duration-300"
                      style={{
                        filter: 'drop-shadow(0px 0px 4px var(--accent-glow))',
                      }}
                    />
                  </svg>
                  <span className="absolute text-[10px] font-mono font-bold text-white group-hover:text-accent-primary transition-colors">
                    {skill.level}%
                  </span>
                </div>
              </div>

              {/* Stack Details bullet list */}
              <div className="flex flex-wrap gap-1.5 mt-auto pt-4 border-t border-border-color/40 z-10">
                {skill.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[9px] font-mono px-2 py-0.5 rounded bg-bg-tertiary border border-border-color text-text-secondary flex items-center space-x-1"
                  >
                    <CheckCircle2 className="w-2.5 h-2.5 text-accent-primary mr-1" />
                    <span>{tag}</span>
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
