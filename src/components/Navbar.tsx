'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Search, Sparkles, Palette } from 'lucide-react';
import { useTheme } from './ThemeContext';

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Skills', path: '/skills' },
    { name: 'Journey', path: '/journey' },
    { name: 'Projects', path: '/projects' },
    { name: 'Services', path: '/services' },
    { name: 'Contact', path: '/contact' },
  ];

  const rotateTheme = () => {
    if (theme === 'midnight') {
      setTheme('cyber');
      return;
    }
    if (theme === 'cyber') {
      setTheme('emerald');
      return;
    }
    setTheme('midnight');
  };

  const triggerCommandPalette = () => {
    const event = new KeyboardEvent('keydown', {
      key: 'k',
      ctrlKey: true,
      bubbles: true,
    });
    window.dispatchEvent(event);
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'py-3 bg-bg-primary/60 backdrop-blur-md border-b border-border-color'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center space-x-2 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-accent-primary to-accent-secondary flex items-center justify-center shadow-lg shadow-accent-glow/50 group-hover:scale-105 transition-transform duration-300">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-lg tracking-wider bg-gradient-to-r from-text-primary to-text-secondary bg-clip-text text-transparent group-hover:text-accent-primary transition-colors">
            AHNAF.DEV
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center space-x-1">
          {navLinks.map((link) => {
            const isActive = pathname === link.path;
            return (
              <Link
                key={link.path}
                href={link.path}
                className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:text-text-primary ${
                  isActive
                    ? 'text-text-primary bg-bg-tertiary/40 border border-border-color'
                    : 'text-text-secondary hover:bg-bg-tertiary/20'
                }`}
              >
                {isActive && (
                  <span className="absolute inset-0 w-full h-full bg-accent-primary/10 rounded-full blur-[4px] -z-10" />
                )}
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Actions Menu (Search Command Palette + Mobile menu toggle) */}
        <div className="flex items-center space-x-3">
          <button
            onClick={rotateTheme}
            className="hidden sm:flex items-center space-x-1.5 px-3 py-1.5 rounded-full border border-border-color bg-bg-tertiary/40 text-text-secondary hover:text-accent-primary hover:border-accent-primary/60 transition-all duration-300"
            title="Cycle theme"
            aria-label="Cycle portfolio theme"
          >
            <Palette className="w-3.5 h-3.5" />
            <span className="text-xs uppercase">Theme</span>
          </button>

          {/* Command Palette Trigger pill */}
          <button
            onClick={triggerCommandPalette}
            className="hidden sm:flex items-center space-x-2 px-3 py-1.5 rounded-full border border-border-color bg-bg-tertiary/40 text-text-secondary hover:text-accent-primary hover:border-accent-primary/60 transition-all duration-300"
          >
            <Search className="w-3.5 h-3.5" />
            <span className="text-xs">Search...</span>
            <kbd className="text-[10px] px-1.5 py-0.5 rounded bg-bg-primary border border-border-color font-mono">
              Ctrl+K
            </kbd>
          </button>

          {/* Mobile Hamburguer Menu */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg border border-border-color bg-bg-tertiary/40 text-text-primary hover:text-accent-primary transition-colors"
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 w-full h-screen bg-black/80 backdrop-blur-lg z-40 md:hidden flex flex-col justify-center items-center"
          onClick={() => setIsOpen(false)}
        >
          {/* Close menu absolute */}
          <button
            onClick={() => setIsOpen(false)}
            className="absolute top-6 right-6 p-2 rounded-lg border border-border-color bg-bg-tertiary/40 text-text-primary"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Links inside overlay */}
          <nav className="flex flex-col text-center space-y-6" onClick={(e) => e.stopPropagation()}>
            {navLinks.map((link) => {
              const isActive = pathname === link.path;
              return (
                <Link
                  key={link.path}
                  href={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`text-2xl font-semibold tracking-wide transition-all ${
                    isActive
                      ? 'text-accent-primary text-glow-accent scale-105'
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}

            {/* Mobile command palette shortcut button */}
            <button
              onClick={() => {
                setIsOpen(false);
                setTimeout(triggerCommandPalette, 300);
              }}
              className="mt-6 flex items-center justify-center space-x-2 px-5 py-2.5 rounded-full border border-accent-primary/40 bg-accent-primary/10 text-accent-primary hover:bg-accent-primary/20 transition-all duration-300"
            >
              <Search className="w-4 h-4" />
              <span className="text-sm font-medium">Search Commands</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
