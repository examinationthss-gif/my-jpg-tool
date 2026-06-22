import React from 'react';
import { ShieldAlert, Cpu, Heart, CheckCircle2 } from 'lucide-react';

interface FooterProps {
  onNavigate: (view: string) => void;
  currentView: string;
}

export default function Footer({ onNavigate, currentView }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (view: string) => {
    onNavigate(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-gray-200 bg-gray-50 text-gray-600 transition-colors duration-200 dark:border-gray-800 dark:bg-[#0B0B0B] dark:text-gray-400" id="app-footer">
      
      {/* Brand Trust Strip */}
      <div className="border-b border-gray-100 bg-gray-50/50 py-8 dark:border-gray-900 dark:bg-[#090909]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-100 dark:bg-orange-500/10 text-orange-600">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-gray-900 dark:text-white">Is it really free?</h4>
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Yes, 100% free with unlimited image sizes and downloads. No payments, ever.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-100 dark:bg-orange-500/10 text-orange-600">
                <Cpu className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-gray-900 dark:text-white">Server-Free Operations</h4>
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Calculated directly inside your browser cache. We never touch or copy your photos.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-100 dark:bg-orange-500/10 text-orange-600">
                <ShieldAlert className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-gray-900 dark:text-white">GDPR & Privacy Compliant</h4>
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Zero database storage. Safe for high-level enterprise document processing files.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-100 dark:bg-orange-500/10 text-orange-600">
                <Heart className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-gray-900 dark:text-white">Built for High Usability</h4>
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Optimized for keyboard accessibility, screen-readers, and phone screen systems.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          
          {/* Column 1: Logo & Description */}
          <div className="space-y-4">
            <button 
              onClick={() => handleLinkClick('home')}
              className="flex items-center gap-2 text-left focus:outline-none"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-600 text-white">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-4 w-4">
                  <path d="M4 22V4c0-.5.2-1 .6-1.4C5 .2 5.5 0 6 0h8V18H10" />
                </svg>
              </div>
              <span className="font-display text-base font-bold tracking-tight text-gray-900 dark:text-white">
                My <span className="text-orange-600">JPG</span> Tool
              </span>
            </button>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed max-w-xs">
              Direct web-based utility engine for image processing. Privacy-first architecture guarantees maximum speed and complete client-side data safety.
            </p>
          </div>

          {/* Column 2: Tools */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-900 dark:text-white mb-4">Tools</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => handleLinkClick('home')} className="hover:text-orange-600 transition-colors text-xs text-left text-gray-600 dark:text-gray-400 font-bold block pt-1">All Tools</button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('tool-jpg-compressor')} className="hover:text-orange-600 transition-colors text-xs text-left text-gray-600 dark:text-gray-400 font-medium">JPG Compressor</button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('tool-jpg-to-png')} className="hover:text-orange-600 transition-colors text-xs text-left text-gray-600 dark:text-gray-400 font-medium">JPG to PNG Lossless</button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('tool-jpg-bg-remover')} className="hover:text-orange-600 transition-colors text-xs text-left text-gray-600 dark:text-gray-400 font-medium">Background Remover</button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('tool-resize-jpg')} className="hover:text-orange-600 transition-colors text-xs text-left text-gray-600 dark:text-gray-400 font-medium">Resize JPG</button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('tool-jpg-to-webp')} className="hover:text-orange-600 transition-colors text-xs text-left text-gray-600 dark:text-gray-400 font-medium">JPG to WEBP</button>
              </li>
            </ul>
          </div>

          {/* Column 3: Company */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-900 dark:text-white mb-4">Company</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => handleLinkClick('about')} className="hover:text-orange-600 transition-colors text-xs text-left text-gray-600 dark:text-gray-400 font-medium">About Us</button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('contact')} className="hover:text-orange-600 transition-colors text-xs text-left text-gray-600 dark:text-gray-400 font-medium">Contact Us</button>
              </li>
            </ul>
          </div>

          {/* Column 4: Policies */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-900 dark:text-white mb-4">Policies</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => handleLinkClick('privacy')} className="hover:text-orange-600 transition-colors text-xs text-left text-gray-600 dark:text-gray-400 font-medium">Privacy Policy</button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('disclaimer')} className="hover:text-orange-600 transition-colors text-xs text-left text-gray-600 dark:text-gray-400 font-medium">Disclaimer</button>
              </li>
            </ul>
          </div>

        </div>

        {/* Subtle Divider and Creator Attribution Section */}
        <div className="mt-12 border-t border-gray-200/60 dark:border-gray-800/60 pt-8" id="creator-attribution">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left: Built By - LearnWithJulfy */}
            <div className="lg:col-span-5 space-y-4 text-left">
              <h3 className="text-xs font-bold uppercase tracking-widest text-orange-600 dark:text-brand font-mono">Built By</h3>
              <div className="flex items-center gap-3">
                {/* Official LearnWithJulfy Logo */}
                <svg className="h-9 w-9 shrink-0 shadow-sm hover:scale-105 transition-transform duration-200" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <linearGradient id="logo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#EA580C" />
                      <stop offset="100%" stopColor="#F59E0B" />
                    </linearGradient>
                  </defs>
                  <rect width="100" height="100" rx="24" fill="#1E293B" />
                  <path d="M42 28H56V58C56 65.732 49.732 72 42 72C34.268 72 28 65.732 28 58H38C38 60.2091 39.7909 62 42 62C44.2091 62 46 60.2091 46 58V38H42V28Z" fill="url(#logo-gradient)" />
                  <circle cx="68" cy="32" r="7" fill="#F59E0B" />
                  <path d="M60 42L63 52L73 55L63 58L60 68L57 58L47 55L57 52L60 42Z" fill="#EA580C" />
                </svg>
                <div>
                  <h4 className="text-base font-black text-gray-950 dark:text-white leading-none">LearnWithJulfy</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Independent Digital Product Studio</p>
                </div>
              </div>
              <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                Creating Educational Platforms, Productivity Tools, Student Resources, and Digital Utilities designed for performance, accessibility, and real-world impact.
              </p>
              
              {/* Creator Story Micro-Copy */}
              <div className="bg-gray-50/50 dark:bg-zinc-900/30 rounded-xl p-3 border border-gray-100 dark:border-zinc-850/60 hover:border-orange-500/10 transition-colors duration-250">
                <p className="text-[11px] text-gray-400 dark:text-gray-500 font-medium italic mb-1 leading-normal">
                  Every product begins with a simple question:
                </p>
                <p className="text-[11px] text-gray-500 dark:text-gray-300 leading-normal font-medium">
                  "What is broken, slow, confusing, expensive, or inefficient — and how can it be made better?"
                </p>
                <p className="text-[10px] text-orange-650/90 dark:text-brand/90 mt-1.5 font-bold tracking-wider uppercase">
                  This philosophy drives every product we build.
                </p>
              </div>

              <p className="text-xs text-gray-500 dark:text-gray-400 italic pt-1">
                Committed to building fast, privacy-focused, and user-friendly digital products that solve real problems through simple and effective technology.
              </p>
            </div>
            
            {/* Middle: Company Positioning */}
            <div className="lg:col-span-4 space-y-3 text-left">
              <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500 font-mono">Company Positioning</h3>
              <p className="text-xs font-semibold text-gray-750 dark:text-gray-300 leading-relaxed">
                Founded in 2026 • Building Digital Products for Learning, Productivity, and Everyday Utility
              </p>
              <div className="space-y-1.5">
                <p className="text-[10px] uppercase tracking-widest text-gray-400 dark:text-gray-500 font-bold font-mono">Product Focus Areas:</p>
                <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs">
                  <div className="flex items-center gap-1.5 text-gray-650 dark:text-gray-400 hover:text-orange-600 transition-colors duration-150">
                    <span className="h-1.5 w-1.5 rounded-full bg-orange-500 shrink-0" />
                    <span>Educational Platforms</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-gray-650 dark:text-gray-400 hover:text-orange-600 transition-colors duration-150">
                    <span className="h-1.5 w-1.5 rounded-full bg-orange-500 shrink-0" />
                    <span>Productivity Tools</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-gray-650 dark:text-gray-400 hover:text-orange-600 transition-colors duration-150">
                    <span className="h-1.5 w-1.5 rounded-full bg-orange-500 shrink-0" />
                    <span>Digital Utilities</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-gray-650 dark:text-gray-400 hover:text-orange-600 transition-colors duration-150">
                    <span className="h-1.5 w-1.5 rounded-full bg-orange-500 shrink-0" />
                    <span>Student Resources</span>
                  </div>
                  <div className="col-span-2 flex items-center gap-1.5 text-gray-650 dark:text-gray-400 pt-0.5 hover:text-orange-600 transition-colors duration-150">
                    <span className="h-1.5 w-1.5 rounded-full bg-orange-500 shrink-0" />
                    <span>Modern Web Applications</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Signature Badge */}
            <div className="lg:col-span-3 flex lg:justify-end items-center h-full">
              <div 
                className="group relative inline-flex items-center gap-2 rounded-xl border border-orange-200 bg-orange-50/50 dark:border-orange-500/25 dark:bg-orange-500/5 px-4.5 py-3 text-xs font-extrabold text-orange-950 dark:text-orange-300 shadow-md shadow-orange-500/10 hover:shadow-orange-500/25 dark:hover:shadow-orange-400/20 hover:-translate-y-0.5 hover:scale-[1.04] hover:bg-orange-100/30 dark:hover:bg-orange-500/10 hover:border-orange-400 dark:hover:border-orange-400 transition-all duration-300 select-none cursor-default" 
                id="creator-signature-badge"
              >
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-orange-600 dark:bg-orange-450"></span>
                </span>
                <span className="tracking-wide">A Product by LearnWithJulfy</span>
                {/* Soft Orange Glow Gradient */}
                <div className="absolute -inset-px rounded-xl opacity-0 group-hover:opacity-100 bg-gradient-to-r from-orange-400/20 to-yellow-400/20 dark:from-orange-500/25 dark:to-orange-400/10 blur-md transition-opacity duration-300 pointer-events-none" />
              </div>
            </div>

          </div>

          {/* Footer Trust Section Badges */}
          <div className="mt-8 pt-6 border-t border-gray-100/80 dark:border-gray-800/40 flex flex-wrap items-center justify-center gap-3 md:gap-5" id="footer-trust-badges">
            <div className="group flex items-center gap-1.5 rounded-full bg-gray-50/60 dark:bg-[#1A1A1A]/50 px-3.5 py-1.5 border border-gray-150/50 dark:border-gray-800/80 text-xs font-semibold text-gray-700 dark:text-gray-300 hover:scale-[1.03] hover:shadow-sm hover:border-orange-500/30 dark:hover:border-orange-500/25 hover:text-orange-600 dark:hover:text-amber-500 transition-all duration-200 cursor-default">
              <span className="text-orange-500 group-hover:scale-110 transition-transform duration-150">✓</span>
              <span>Privacy First</span>
            </div>
            <div className="group flex items-center gap-1.5 rounded-full bg-gray-50/60 dark:bg-[#1A1A1A]/50 px-3.5 py-1.5 border border-gray-150/50 dark:border-gray-800/80 text-xs font-semibold text-gray-700 dark:text-gray-300 hover:scale-[1.03] hover:shadow-sm hover:border-orange-500/30 dark:hover:border-orange-500/25 hover:text-orange-600 dark:hover:text-amber-500 transition-all duration-200 cursor-default">
              <span className="text-orange-500 group-hover:scale-110 transition-transform duration-150">✓</span>
              <span>No Hidden Costs</span>
            </div>
            <div className="group flex items-center gap-1.5 rounded-full bg-gray-50/60 dark:bg-[#1A1A1A]/50 px-3.5 py-1.5 border border-gray-150/50 dark:border-gray-800/80 text-xs font-semibold text-gray-700 dark:text-gray-300 hover:scale-[1.03] hover:shadow-sm hover:border-orange-500/30 dark:hover:border-orange-500/25 hover:text-orange-600 dark:hover:text-amber-500 transition-all duration-200 cursor-default">
              <span className="text-orange-500 group-hover:scale-110 transition-transform duration-150">✓</span>
              <span>User Focused</span>
            </div>
            <div className="group flex items-center gap-1.5 rounded-full bg-gray-50/60 dark:bg-[#1A1A1A]/50 px-3.5 py-1.5 border border-gray-150/50 dark:border-gray-800/80 text-xs font-semibold text-gray-700 dark:text-gray-300 hover:scale-[1.03] hover:shadow-sm hover:border-orange-500/30 dark:hover:border-orange-500/25 hover:text-orange-600 dark:hover:text-amber-500 transition-all duration-200 cursor-default">
              <span className="text-orange-500 group-hover:scale-110 transition-transform duration-150">✓</span>
              <span>Performance Driven</span>
            </div>
            <div className="group flex items-center gap-1.5 rounded-full bg-gray-50/60 dark:bg-[#1A1A1A]/50 px-3.5 py-1.5 border border-gray-150/50 dark:border-gray-800/80 text-xs font-semibold text-gray-700 dark:text-gray-300 hover:scale-[1.03] hover:shadow-sm hover:border-orange-500/30 dark:hover:border-orange-500/25 hover:text-orange-600 dark:hover:text-amber-500 transition-all duration-200 cursor-default">
              <span className="text-orange-500 group-hover:scale-110 transition-transform duration-150">✓</span>
              <span>Accessibility Minded</span>
            </div>
          </div>

          {/* Hidden JSON-LD Structured Data for search engine semantic parsing */}
          <script type="application/ld+json" dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebApplication",
              "name": "My JPG Tool",
              "applicationCategory": "Image Processing Platform",
              "operatingSystem": "All",
              "offers": {
                "@type": "Offer",
                "price": "0.00",
                "priceCurrency": "USD"
              },
              "author": {
                "@type": "Organization",
                "name": "LearnWithJulfy",
                "foundingDate": "2026",
                "description": "Educational Technology, Productivity Tools & Digital Products Studio"
              }
            })
          }} />
        </div>

        {/* Legal Bottom Strip */}
        <div className="mt-12 border-t border-gray-200 pt-8 dark:border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-400 dark:text-gray-500">
            Copyright &copy; 2026 My JPG Tool. All rights reserved.
          </p>
          <div className="flex gap-4">
            <span className="text-xs font-mono text-gray-400 dark:text-gray-600">No cookies stored</span>
            <span className="text-xs font-mono text-gray-400 dark:text-gray-600">//</span>
            <span className="text-xs font-mono text-emerald-600 dark:text-emerald-500">100% Secure Client-Side Handling</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
