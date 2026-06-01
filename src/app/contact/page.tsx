'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Mail, FolderGit2, Briefcase, MessageCircle, FileDown } from 'lucide-react';

const channels = [
  {
    title: 'Email',
    value: 'ahnaf.quayum@example.com',
    href: 'mailto:ahnaf.quayum@example.com?subject=Project%20Inquiry',
    icon: <Mail className="w-4 h-4" />,
  },
  {
    title: 'GitHub',
    value: 'github.com/your-profile',
    href: 'https://github.com',
    icon: <FolderGit2 className="w-4 h-4" />,
  },
  {
    title: 'LinkedIn',
    value: 'linkedin.com/in/your-profile',
    href: 'https://linkedin.com',
    icon: <Briefcase className="w-4 h-4" />,
  },
  {
    title: 'WhatsApp',
    value: '+880 1700 000000',
    href: 'https://wa.me/8801700000000',
    icon: <MessageCircle className="w-4 h-4" />,
  },
];

export default function ContactPage() {
  return (
    <div className="w-full max-w-4xl mx-auto px-6 py-24 text-center">
      <h1 className="text-3xl font-extrabold text-white mb-4">Contact</h1>
      <p className="text-text-secondary mb-8">You can reach me directly via email or WhatsApp.</p>

      <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
        <a
          href="https://mail.google.com/mail/?view=cm&fs=1&to=quayum.ahnaf25@gmail.com"
          target="_blank"
          rel="noreferrer"
          className="px-6 py-3 rounded-full bg-gradient-to-r from-accent-primary to-accent-secondary text-white font-semibold"
        >
          Email: quayum.ahnaf25@gmail.com
        </a>

        <a
          href="https://wa.me/8801711312119"
          target="_blank"
          rel="noreferrer"
          className="px-6 py-3 rounded-full border border-border-color text-text-primary bg-bg-tertiary/40 hover:border-accent-primary transition-colors"
        >
          WhatsApp: +8801711312119
        </a>
      </div>
    </div>
  );
}
