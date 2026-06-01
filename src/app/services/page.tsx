'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Layers, Smartphone, Flame, Database, PenTool, Quote } from 'lucide-react';

const services = [
  {
    title: 'Website Development',
    description: 'Modern responsive business websites, landing pages, and small web demos.',
    icon: <Globe className="w-5 h-5" />,
  },
  {
    title: 'Full Stack Web Applications',
    description: 'Complete web systems from frontend to backend with pragmatic, maintainable implementations.',
    icon: <Layers className="w-5 h-5" />,
  },
  {
    title: 'Mobile App Development',
    description: 'Cross-platform mobile applications and focused mobile UI demos.',
    icon: <Smartphone className="w-5 h-5" />,
  },
];

const testimonials = [
  {
    text: 'Ahnaf translated a complex idea into a clean product roadmap and shipped with exceptional precision.',
    name: 'Client Name Placeholder',
    role: 'Founder, SaaS Startup',
  },
  {
    text: 'Strong technical ownership from architecture through deployment. Communication was reliable and proactive.',
    name: 'Client Name Placeholder',
    role: 'Operations Director',
  },
  {
    text: 'Our platform performance and design quality improved significantly after his system refactor and UX pass.',
    name: 'Client Name Placeholder',
    role: 'Product Manager',
  },
];

export default function ServicesPage() {
  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-12 space-y-16">
      <section className="space-y-4 max-w-3xl">
        <p className="font-mono text-xs text-accent-primary tracking-widest uppercase">CLIENT SERVICES</p>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight">
          Professional Engineering Services for
          <span className="ml-3 bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent text-glow">
            Growth-Focused Products
          </span>
        </h1>
        <p className="text-lg text-text-secondary leading-relaxed font-light">
          I partner with founders, teams, and agencies to design and build production-grade digital products with speed, clarity, and long-term scalability.
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {services.map((service, index) => (
          <motion.article
            key={service.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: index * 0.05 }}
            className="glass-panel glass-panel-hover border border-glass-border rounded-2xl p-6"
          >
            <div className="w-10 h-10 rounded-lg bg-accent-primary/10 border border-accent-primary/30 text-accent-primary flex items-center justify-center mb-4">
              {service.icon}
            </div>
            <h2 className="text-lg font-semibold text-white mb-2">{service.title}</h2>
            <p className="text-sm text-text-secondary leading-relaxed font-light">{service.description}</p>
          </motion.article>
        ))}
      </section>

      {/* Testimonials removed for a cleaner interface per request */}
    </div>
  );
}
