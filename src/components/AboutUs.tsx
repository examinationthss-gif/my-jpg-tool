import React from 'react';
import { Target, Eye, ShieldCheck, Cpu, ArrowRight } from 'lucide-react';

interface AboutUsProps {
  onNavigate: (view: string) => void;
}

export default function AboutUs({ onNavigate }: AboutUsProps) {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8 mt-4 animate-in fade-in duration-200" id="about-us-view">
      
      {/* Editorial Header */}
      <div className="text-center max-w-3xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-widest text-brand">Our Philosophy</span>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl dark:text-white">
          We believe image tools should be <span className="text-brand">private by design</span>.
        </h1>
        <p className="mt-6 text-base text-gray-600 dark:text-gray-300 leading-relaxed">
          Every day, millions of people upload personal files, bank statements, identification scans, and creative assets to random conversion websites. Most users do not realize these files are stored, parsed, and logged on remote cloud servers. We built My JPG Tool to stop this.
        </p>
      </div>

      {/* Grid: Mission and Vision */}
      <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2">
        <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition-shadow dark:border-gray-800 dark:bg-[#151515] hover:shadow-md">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 dark:bg-brand/10 text-brand">
            <Target className="h-6 w-6" />
          </div>
          <h2 className="mt-5 font-display text-xl font-bold text-gray-900 dark:text-white">Our Mission</h2>
          <p className="mt-3 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
            To provide high-performance, responsive, and completely secure image editing tools accessible instantly to anyone around the globe—absolutely free of cost, bloatware, downloads, or registration barriers.
          </p>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition-shadow dark:border-gray-800 dark:bg-[#151515] hover:shadow-md">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 dark:bg-brand/10 text-brand">
            <Eye className="h-6 w-6" />
          </div>
          <h2 className="mt-5 font-display text-xl font-bold text-gray-900 dark:text-white">Our Vision</h2>
          <p className="mt-3 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
            To spark a paradigm shift in web utility software. We aim to prove that modern browser canvas and WebAssembly stacks render backend processing redundant, ensuring ultimate protection for end-users.
          </p>
        </div>
      </div>

      {/* Stats Board */}
      <div className="mt-16 rounded-2xl bg-gradient-to-r from-brand to-brand-accent p-8 text-white shadow-xl">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 text-center">
          <div>
            <div className="font-display text-4xl font-extrabold">100%</div>
            <div className="mt-1 text-xs font-semibold text-orange-100 uppercase tracking-wider">Browser Processed</div>
          </div>
          <div>
            <div className="font-display text-4xl font-extrabold">0</div>
            <div className="mt-1 text-xs font-semibold text-orange-100 uppercase tracking-wider">Files Collected</div>
          </div>
          <div>
            <div className="font-display text-4xl font-extrabold">20</div>
            <div className="mt-1 text-xs font-semibold text-orange-100 uppercase tracking-wider">Interactive Tools</div>
          </div>
          <div>
            <div className="font-display text-4xl font-extrabold">&lt;0.1s</div>
            <div className="mt-1 text-xs font-semibold text-orange-100 uppercase tracking-wider">Processing Delay</div>
          </div>
        </div>
      </div>

      {/* Technological Architecture Description */}
      <div className="mt-20 border-t border-gray-100 pt-16 dark:border-gray-800">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 items-center">
          <div className="space-y-6">
            <h2 className="font-display text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
              Under the Hood: Next-Gen Canvas Pipelines
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
              Our tools utilize cutting-edge HTML5 APIs, high-density coordinate transposition maps, and memory array buffer manipulations. 
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
              When you drop an image into our workspace, an in-memory canvas object registers the pixel map locally. Filters, crops, and metadata removals iterate directly over these local buffers, and downsamples are triggered synchronously. This means zero bytes are streamed over public networks, offering unbreakable physical security.
            </p>
            <div className="flex flex-col gap-3 pt-2">
              <div className="flex items-center gap-2.5 text-sm text-gray-800 dark:text-gray-200">
                <ShieldCheck className="h-4 w-4 text-emerald-500 shrink-0" />
                <span>Exif metadata stripped without modifying canvas matrices</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-gray-800 dark:text-gray-200">
                <Cpu className="h-4 w-4 text-emerald-500 shrink-0" />
                <span>GPU-Assisted drawing pipelines for immediate renders</span>
              </div>
            </div>
          </div>
          
          <div className="relative rounded-2xl bg-gray-100/50 p-8 dark:bg-card-dark border border-gray-200 dark:border-gray-800">
            <h3 className="font-display text-lg font-bold text-gray-900 dark:text-white mb-4">Our Technology Stack</h3>
            <ul className="space-y-4">
              <li className="flex justify-between border-b border-gray-200 dark:border-gray-800 pb-2 text-xs">
                <span className="font-semibold text-gray-800 dark:text-gray-300">File Processing</span>
                <span className="font-mono text-brand">File & FileReader API</span>
              </li>
              <li className="flex justify-between border-b border-gray-200 dark:border-gray-800 pb-2 text-xs">
                <span className="font-semibold text-gray-800 dark:text-gray-300">Image Manipulation</span>
                <span className="font-mono text-brand">HTML5 Canvas / CanvasRenderingContext2D</span>
              </li>
              <li className="flex justify-between border-b border-gray-200 dark:border-gray-800 pb-2 text-xs">
                <span className="font-semibold text-gray-800 dark:text-gray-300">Layout Framework</span>
                <span className="font-mono text-brand">React 19 / TypeScript 5.8</span>
              </li>
              <li className="flex justify-between border-b border-gray-200 dark:border-gray-800 pb-2 text-xs">
                <span className="font-semibold text-gray-800 dark:text-gray-300">Styling System</span>
                <span className="font-mono text-brand">Tailwind CSS v4</span>
              </li>
              <li className="flex justify-between pb-2 text-xs">
                <span className="font-semibold text-gray-800 dark:text-gray-300">Interactions Engine</span>
                <span className="font-mono text-brand">Motion / Lucide Icons</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Roadmap Indicator Section */}
      <div className="mt-20 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-[#151515] p-8">
        <h3 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-2">Platform Roadmap</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">Here is how we plan to evolve My JPG Tool in the coming months:</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          <div className="p-4 border border-gray-100 dark:border-gray-800 rounded-xl bg-gray-50/50 dark:bg-card-dark/30">
            <span className="text-[10px] uppercase tracking-wider bg-orange-100 dark:bg-brand/20 text-brand px-2 py-0.5 rounded font-bold">Phase 1 (Done)</span>
            <h4 className="font-bold text-sm text-gray-900 dark:text-white mt-2">All-in-One JPG Suite</h4>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Deploy 20 fully interactive client-side image optimization, watermarking, and analytics tools.</p>
          </div>
          <div className="p-4 border border-gray-100 dark:border-gray-800 rounded-xl bg-gray-50/50 dark:bg-card-dark/30">
            <span className="text-[10px] uppercase tracking-wider bg-blue-100 dark:bg-blue-950/20 text-blue-600 px-2 py-0.5 rounded font-bold">Phase 2 (In Development)</span>
            <h4 className="font-bold text-sm text-gray-900 dark:text-white mt-2">High Efficiency WebAssembly</h4>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Interchange native C++ WebAssembly engines for blazing-fast edge-detection background removers.</p>
          </div>
          <div className="p-4 border border-gray-100 dark:border-gray-800 rounded-xl bg-gray-50/50 dark:bg-card-dark/30">
            <span className="text-[10px] uppercase tracking-wider bg-purple-100 dark:bg-purple-950/20 text-purple-600 px-2 py-0.5 rounded font-bold">Phase 3 (Planned)</span>
            <h4 className="font-bold text-sm text-gray-900 dark:text-white mt-2">Local Vector Batching</h4>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Process directories containing hundreds of images offline simultaneously using browser system folder mappings.</p>
          </div>
        </div>
      </div>

      {/* About The Creator Section */}
      <div className="mt-20 border-t border-gray-100 pt-16 dark:border-gray-800" id="about-creator-section">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-3">
              {/* Micro LearnWithJulfy logo (30-40% of standard My JPG Tool logo size) */}
              <svg className="h-6 w-6 shrink-0 shadow-sm" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="logo-gradient-about" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#EA580C" />
                    <stop offset="100%" stopColor="#F59E0B" />
                  </linearGradient>
                </defs>
                <rect width="100" height="100" rx="24" fill="#1E293B" />
                <path d="M42 28H56V58C56 65.732 49.732 72 42 72C34.268 72 28 65.732 28 58H38C38 60.2091 39.7909 62 42 62C44.2091 62 46 60.2091 46 58V38H42V28Z" fill="url(#logo-gradient-about)" />
                <circle cx="68" cy="32" r="7" fill="#F59E0B" />
                <path d="M60 42L63 52L73 55L63 58L60 68L57 58L47 55L57 52L60 42Z" fill="#EA580C" />
              </svg>
              <span className="text-xs font-bold uppercase tracking-widest text-brand">About The Creator</span>
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
              LearnWithJulfy
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
              My JPG Tool is a digital product created by LearnWithJulfy.
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
              Our mission is to build simple, powerful, and accessible digital tools that help users work faster, learn better, and achieve more. Every product is designed with usability, performance, privacy, and long-term value in mind.
            </p>
          </div>
          
          <div className="lg:col-span-5 relative rounded-2xl bg-gray-100/50 p-8 dark:bg-card-dark border border-gray-200 dark:border-gray-800">
            <h3 className="font-display text-base font-bold text-gray-900 dark:text-white mb-4">We focus on:</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2.5 text-xs font-medium text-gray-855 dark:text-gray-300">
                <span className="flex h-1.5 w-1.5 rounded-full bg-brand" />
                <span>Educational Platforms</span>
              </li>
              <li className="flex items-center gap-2.5 text-xs font-medium text-gray-855 dark:text-gray-300">
                <span className="flex h-1.5 w-1.5 rounded-full bg-brand" />
                <span>Productivity Tools</span>
              </li>
              <li className="flex items-center gap-2.5 text-xs font-medium text-gray-855 dark:text-gray-300">
                <span className="flex h-1.5 w-1.5 rounded-full bg-brand" />
                <span>Student Resources</span>
              </li>
              <li className="flex items-center gap-2.5 text-xs font-medium text-gray-855 dark:text-gray-300">
                <span className="flex h-1.5 w-1.5 rounded-full bg-brand" />
                <span>Digital Utilities</span>
              </li>
              <li className="flex items-center gap-2.5 text-xs font-medium text-gray-855 dark:text-gray-300">
                <span className="flex h-1.5 w-1.5 rounded-full bg-brand" />
                <span>Web Applications</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Call to Action */}
      <div className="mt-20 text-center pb-8 border-b border-gray-100 dark:border-gray-800">
        <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white">Ready to process some photos securely?</h2>
        <button
          onClick={() => onNavigate('home')}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3 font-semibold text-white shadow-lg shadow-brand/10 hover:bg-brand-hover hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
        >
          <span>Open Main Tool Panel</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

    </div>
  );
}
