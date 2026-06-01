'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTheme } from './ThemeContext';
import {
  Search,
  FileText,
  Home,
  User,
  Cpu,
  Milestone,
  FolderGit2,
  Briefcase,
  BookOpen,
  MessageSquare,
  Palette,
  Mail,
  Send,
  X,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface CommandItem {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  category: 'Navigation' | 'Actions' | 'Themes';
  action: () => void;
}

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const { setTheme } = useTheme();

  // Keyboard shortcut Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Set focus on input when open
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      setSelectedIndex(0);
      setSearch('');
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  const closePalette = () => setIsOpen(false);

  const triggerConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#3b82f6', '#06b6d4', '#8b5cf6'],
    });
  };

  const commands: CommandItem[] = [
    // Navigation
    {
      id: 'nav-home',
      title: 'Go to Home',
      subtitle: 'Back to the start',
      icon: <Home className="w-5 h-5 text-zinc-400" />,
      category: 'Navigation',
      action: () => {
        router.push('/');
        closePalette();
      },
    },
    {
      id: 'nav-about',
      title: 'Go to About Me',
      subtitle: 'My journey and engineering philosophy',
      icon: <User className="w-5 h-5 text-zinc-400" />,
      category: 'Navigation',
      action: () => {
        router.push('/about');
        closePalette();
      },
    },
    {
      id: 'nav-skills',
      title: 'Go to Skills',
      subtitle: 'Technical capabilities and tools stack',
      icon: <Cpu className="w-5 h-5 text-zinc-400" />,
      category: 'Navigation',
      action: () => {
        router.push('/skills');
        closePalette();
      },
    },
    {
      id: 'nav-projects',
      title: 'Go to Projects',
      subtitle: 'Explore active digital products and case studies',
      icon: <FolderGit2 className="w-5 h-5 text-zinc-400" />,
      category: 'Navigation',
      action: () => {
        router.push('/projects');
        closePalette();
      },
    },
    {
      id: 'nav-services',
      title: 'Go to Services',
      subtitle: 'How I help clients bring ideas to life',
      icon: <Briefcase className="w-5 h-5 text-zinc-400" />,
      category: 'Navigation',
      action: () => {
        router.push('/services');
        closePalette();
      },
    },
    {
      id: 'nav-journey',
      title: 'Go to Journey',
      subtitle: 'Growth timeline from learning to delivery',
      icon: <Milestone className="w-5 h-5 text-zinc-400" />,
      category: 'Navigation',
      action: () => {
        router.push('/journey');
        closePalette();
      },
    },
    {
      id: 'nav-contact',
      title: 'Go to Contact',
      subtitle: 'Let\'s collaborate on a digital product',
      icon: <MessageSquare className="w-5 h-5 text-zinc-400" />,
      category: 'Navigation',
      action: () => {
        router.push('/contact');
        closePalette();
      },
    },
    // Actions: email & whatsapp
    {
      id: 'act-email',
      title: 'Open Gmail Compose',
      subtitle: 'Compose a message in Gmail',
      icon: <Mail className="w-5 h-5 text-emerald-400" />,
      category: 'Actions',
      action: () => {
        window.open('https://mail.google.com/mail/?view=cm&fs=1&to=quayum.ahnaf25@gmail.com', '_blank');
        closePalette();
      },
    },
    {
      id: 'act-whatsapp',
      title: 'Chat on WhatsApp',
      subtitle: 'Open WhatsApp chat with me',
      icon: <Send className="w-5 h-5 text-green-400" />,
      category: 'Actions',
      action: () => {
        window.open('https://wa.me/8801711312119', '_blank');
        closePalette();
      },
    },
    // Themes
    {
      id: 'theme-midnight',
      title: 'Theme: Midnight Luxury',
      subtitle: 'Deep navy and royal accents (default)',
      icon: <Palette className="w-5 h-5 text-blue-500" />,
      category: 'Themes',
      action: () => {
        setTheme('midnight');
        closePalette();
      },
    },
    {
      id: 'theme-cyber',
      title: 'Theme: Cyber Neon',
      subtitle: 'Pure OLED black, neon cyan and magenta',
      icon: <Palette className="w-5 h-5 text-cyan-400" />,
      category: 'Themes',
      action: () => {
        setTheme('cyber');
        closePalette();
      },
    },
    {
      id: 'theme-emerald',
      title: 'Theme: Emerald Obsidian',
      subtitle: 'Rich obsidian carbon, emerald glow',
      icon: <Palette className="w-5 h-5 text-emerald-400" />,
      category: 'Themes',
      action: () => {
        setTheme('emerald');
        closePalette();
      },
    },
  ];

  // Filter commands by search
  const filteredCommands = commands.filter(
    (cmd) =>
      cmd.title.toLowerCase().includes(search.toLowerCase()) ||
      cmd.subtitle.toLowerCase().includes(search.toLowerCase()) ||
      cmd.category.toLowerCase().includes(search.toLowerCase())
  );

  // Keyboard navigation inside list
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) =>
        prev < filteredCommands.length - 1 ? prev + 1 : 0
      );
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) =>
        prev > 0 ? prev - 1 : filteredCommands.length - 1
      );
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredCommands[selectedIndex]) {
        filteredCommands[selectedIndex].action();
      }
    } else if (e.key === 'Escape') {
      e.preventDefault();
      closePalette();
    }
  };

  // Auto-scroll to selected element in list
  useEffect(() => {
    const listEl = listRef.current;
    if (listEl) {
      const selectedEl = listEl.children[selectedIndex] as HTMLElement;
      if (selectedEl) {
        const listHeight = listEl.clientHeight;
        const selectedTop = selectedEl.offsetTop;
        const selectedHeight = selectedEl.clientHeight;

        if (selectedTop + selectedHeight > listEl.scrollTop + listHeight) {
          listEl.scrollTop = selectedTop + selectedHeight - listHeight;
        } else if (selectedTop < listEl.scrollTop) {
          listEl.scrollTop = selectedTop;
        }
      }
    }
  }, [selectedIndex]);

  if (!isOpen) {
    return (
      // Hidden trigger button for click access
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-[100] w-12 h-12 flex items-center justify-center rounded-full glass-panel border border-border-color bg-bg-secondary/40 text-text-secondary hover:text-accent-primary hover:border-accent-primary shadow-lg transition-all duration-300 pointer-events-auto"
        aria-label="Open Command Palette"
        title="Open Command Palette (Ctrl + K)"
      >
        <Search className="w-5 h-5 animate-pulse-slow" />
      </button>
    );
  }

  return (
    <div
      className="fixed inset-0 w-full h-full z-[1000] flex items-start justify-center pt-[15vh] px-4 bg-black/75 backdrop-blur-md pointer-events-auto"
      onClick={closePalette}
    >
      <div
        ref={containerRef}
        className="w-full max-w-xl glass-panel border border-glass-border rounded-2xl overflow-hidden shadow-2xl animate-[float_0.3s_ease-out]"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        {/* Search Input Area */}
        <div className="flex items-center px-4 border-b border-border-color/60 bg-bg-secondary/40">
          <Search className="w-5 h-5 text-zinc-400 mr-3" />
          <input
            ref={inputRef}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Type a command or search..."
            className="flex-1 bg-transparent py-3 px-2 text-sm text-text-primary placeholder:text-text-secondary focus:outline-none"
          />

          <button
            onClick={closePalette}
            aria-label="Close"
            className="p-2 rounded-md text-zinc-400 hover:text-accent-primary"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Command list */}
        <div
          ref={listRef}
          className="max-h-[350px] overflow-y-auto p-2 space-y-1"
        >
          {filteredCommands.length > 0 ? (
            filteredCommands.map((cmd, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={cmd.id}
                  onClick={cmd.action}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`w-full flex items-center px-4 py-3 rounded-xl text-left transition-all duration-150 ${
                    isSelected
                      ? 'bg-accent-primary/20 border-l-4 border-accent-primary pl-3'
                      : 'hover:bg-bg-tertiary/50 border-l-4 border-transparent'
                  }`}
                >
                  <div
                    className={`p-2 rounded-lg mr-3 transition-colors ${
                      isSelected
                        ? 'bg-accent-primary/30 text-text-primary'
                        : 'bg-bg-tertiary text-zinc-400'
                    }`}
                  >
                    {cmd.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-text-primary truncate">
                      {cmd.title}
                    </p>
                    <p className="text-xs text-text-secondary truncate mt-0.5">
                      {cmd.subtitle}
                    </p>
                  </div>
                  <div className="text-[10px] text-zinc-500 font-mono bg-bg-tertiary px-2 py-0.5 rounded border border-border-color">
                    {cmd.category}
                  </div>
                </button>
              );
            })
          ) : (
            <div className="py-8 text-center text-zinc-500 text-sm">
              No matching commands found.
            </div>
          )}
        </div>

        {/* Command Palette Footer */}
        <div className="px-4 py-2 bg-bg-tertiary/60 border-t border-border-color/60 text-[10px] text-zinc-500 flex justify-between items-center font-mono">
          <div className="flex items-center space-x-3">
            <span>↑↓ to navigate</span>
            <span>↵ to select</span>
            <span>esc to close</span>
          </div>
          <div>
            <span>Ctrl + K</span>
          </div>
        </div>
      </div>
    </div>
  );
}
