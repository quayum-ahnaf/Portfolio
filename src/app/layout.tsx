import type { Metadata } from 'next';
import { Outfit, Space_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeContext';
import InitialLoader from '@/components/InitialLoader';
import Background3D from '@/components/Background3D';
import CustomCursor from '@/components/CustomCursor';
import Navbar from '@/components/Navbar';
import TransitionProvider from '@/components/TransitionProvider';
import CommandPalette from '@/components/CommandPalette';
import ScrollProgress from '@/components/ScrollProgress';
import Link from 'next/link';
import { Sparkles, FolderGit2, Briefcase, MessageSquare } from 'lucide-react';

const outfit = Outfit({
  variable: '--font-outfit',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
});

const spaceMono = Space_Mono({
  variable: '--font-space-mono',
  subsets: ['latin'],
  weight: ['400', '700'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://ahnaf.dev'),
  title: 'Md Ahnaf Quayum | Product Builder & Senior Full Stack Engineer',
  description:
    'Md Ahnaf Quayum is a professional Full Stack Developer, mobile engineer, and digital product architect designing high-performance web applications, scalable database systems, and modern mobile app experiences.',
  keywords: [
    'Md Ahnaf Quayum',
    'Full Stack Developer',
    'Web Application Developer',
    'Mobile App Developer',
    'Database Designer',
    'Software Engineer Portfolio',
    'Next.js Developer',
    'Flutter App Developer',
    'UI/UX Developer',
  ],
  authors: [{ name: 'Md Ahnaf Quayum' }],
  creator: 'Md Ahnaf Quayum',
  category: 'Technology',
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://ahnaf.dev',
    title: 'Md Ahnaf Quayum | Product Builder & Senior Full Stack Engineer',
    description:
      'Designing experiences, building scalable applications, and transforming ideas into real digital products.',
    siteName: 'Md Ahnaf Quayum Portfolio',
    images: [
      {
        url: '/og-image.svg',
        width: 1200,
        height: 630,
        alt: 'Md Ahnaf Quayum Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Md Ahnaf Quayum | Product Builder & Senior Full Stack Engineer',
    description:
      'Designing experiences, building scalable applications, and transforming ideas into real digital products.',
    images: ['/og-image.svg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Structured SEO Schema markup (JSON-LD)
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Md Ahnaf Quayum',
    jobTitle: 'Senior Full Stack Engineer & Product Builder',
    url: 'https://ahnaf.dev',
    sameAs: [
      'https://github.com', // Replace with real links later
      'https://linkedin.com',
    ],
    knowsAbout: [
      'Web Development',
      'Mobile Development',
      'Database Design',
      'Next.js',
      'Flutter',
      'React Native',
      'Firebase',
      'Tailwind CSS',
      'UI/UX Engineering',
    ],
  };

  return (
    <html
      lang="en"
      className={`${outfit.variable} ${spaceMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans relative overflow-x-hidden">
        <ThemeProvider>
          {/* Cinematic preloader */}
          <InitialLoader />

          {/* Interactive background */}
          <Background3D />

          {/* Scroll progress meter */}
          <ScrollProgress />

          {/* Custom trailing cursor */}
          <CustomCursor />

          {/* Floating Navigation */}
          <Navbar />

          {/* Page transition compiler */}
          <TransitionProvider>
            {/* Main content wrapper */}
            <main className="flex-grow z-10 relative pointer-events-none mt-20">
              <div className="pointer-events-auto">{children}</div>
            </main>

            {/* Premium Glassmorphic Footer */}
            <footer className="w-full z-10 relative mt-24 border-t border-border-color bg-bg-secondary/40 backdrop-blur-md pointer-events-auto">
              <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
                <div className="flex flex-col space-y-2 text-center md:text-left">
                  <div className="flex items-center justify-center md:justify-start space-x-2">
                    <Sparkles className="w-4 h-4 text-accent-primary" />
                    <span className="font-bold text-sm tracking-wider">AHNAF.DEV</span>
                  </div>
                  <p className="text-xs text-text-secondary max-w-sm">
                    Crafting scalable architectures, elegant interfaces, and real digital solutions that solve complex business challenges.
                  </p>
                </div>

                <div className="flex space-x-6 text-xs text-text-secondary">
                  <Link href="/about" className="hover:text-accent-primary transition-colors">
                    About
                  </Link>
                  <Link href="/projects" className="hover:text-accent-primary transition-colors">
                    Projects
                  </Link>
                  <Link href="/services" className="hover:text-accent-primary transition-colors">
                    Services
                  </Link>
                  <Link href="/contact" className="hover:text-accent-primary transition-colors">
                    Contact
                  </Link>
                </div>

                <div className="flex space-x-4">
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-full border border-border-color bg-bg-tertiary/20 text-text-secondary hover:text-accent-primary hover:border-accent-primary transition-all duration-300"
                    aria-label="GitHub Profile"
                  >
                    <FolderGit2 className="w-4 h-4" />
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-full border border-border-color bg-bg-tertiary/20 text-text-secondary hover:text-accent-primary hover:border-accent-primary transition-all duration-300"
                    aria-label="LinkedIn Profile"
                  >
                    <Briefcase className="w-4 h-4" />
                  </a>
                  <Link
                    href="/contact"
                    className="p-2 rounded-full border border-border-color bg-bg-tertiary/20 text-text-secondary hover:text-accent-primary hover:border-accent-primary transition-all duration-300"
                    aria-label="Contact Channel"
                  >
                    <MessageSquare className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              <div className="w-full py-4 border-t border-border-color/60 text-center text-[10px] text-zinc-500 font-mono tracking-wider">
                © {new Date().getFullYear()} MD AHNAF QUAYUM. ALL RIGHTS RESERVED. DESIGNED FOR PERFORMANCE.
              </div>
            </footer>
          </TransitionProvider>

          {/* Command Palette Menu overlay */}
          <CommandPalette />
        </ThemeProvider>
      </body>
    </html>
  );
}
