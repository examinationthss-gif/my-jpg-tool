import React, { useState, useMemo, useRef } from 'react';
import * as Icons from 'lucide-react';
import { TOOLS_DATA, WHY_CHOOSE_US_ITEMS, GENERAL_FAQS } from '../data/toolsData';
import { ToolCategory } from '../types';

// Safe dynamic icon resolver
const ToolIcon = ({ name, className }: { name: string; className?: string }) => {
  const IconComponent = (Icons as any)[name];
  if (!IconComponent) return <Icons.Image className={className} />;
  return <IconComponent className={className} />;
};

interface ToolsListProps {
  onSelectTool: (id: string) => void;
}

const DEMO_TOOLS = [
  {
    id: 'jpg-compressor',
    name: 'JPG Compressor',
    beforeDesc: 'Original Photo (High quality but heavy)',
    afterDesc: 'Optimized JPG (Identical quality, ultra compressed)',
    beforeLabel: '3.4 MB',
    afterLabel: '748 KB',
    stats: [
      { label: 'File Size Reduction', value: '78% Less Data' },
      { label: 'Quality Retained', value: '99.8% Perfect SSIM' },
      { label: 'Optimization Speed', value: 'Instant (< 0.1s)' },
      { label: 'Transparency Added', value: 'No (Preserves Flat JPG)' }
    ],
    bgClass: 'bg-stone-105 dark:bg-stone-900',
    mockContent: (
      <div className="relative w-full h-full flex items-center justify-center p-4">
        {/* Mock image showcasing dramatic compression */}
        <div className="w-full max-w-xs h-40 rounded-xl relative overflow-hidden shadow-md bg-gradient-to-br from-orange-400 via-pink-500 to-indigo-600">
          <div className="absolute inset-0 flex flex-col justify-end p-4 bg-black/30">
            <p className="text-white text-xs font-semibold leading-none">Landscape_Summer.jpg</p>
            <p className="text-white/85 text-[10px] font-mono mt-1">4000 x 3000 • 3.4 MB</p>
          </div>
        </div>
      </div>
    ),
    mockResultContent: (
      <div className="relative w-full h-full flex items-center justify-center p-4">
        {/* Optimized rendering */}
        <div className="w-full max-w-xs h-40 rounded-xl relative overflow-hidden shadow-md bg-gradient-to-br from-orange-400 via-pink-500 to-indigo-600">
          <div className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-emerald-500 text-white text-[9px] font-bold uppercase tracking-wider animate-pulse">
            Saves 78%
          </div>
          <div className="absolute inset-0 flex flex-col justify-end p-4 bg-black/40">
            <p className="text-white text-xs font-semibold leading-none">Landscape_Summer_optimized.jpg</p>
            <p className="text-emerald-400 text-[10px] font-mono font-bold mt-1">4000 x 3000 • 748 KB</p>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 'jpg-to-png',
    name: 'JPG to PNG',
    beforeDesc: 'Lossy Photo (Prone to artifact halos)',
    afterDesc: 'Lossless PNG (Perfect edge clarity & alpha transparency)',
    beforeLabel: 'Standard JPG format',
    afterLabel: 'Lossless PNG format',
    stats: [
      { label: 'File Size Reduction', value: 'Varies based on colors' },
      { label: 'Quality Retained', value: '100% Lossless (Native)' },
      { label: 'Conversion Speed', value: 'Ultra Fast (< 12ms)' },
      { label: 'Transparency Added', value: 'Yes (Alpha Channel Enabled)' }
    ],
    bgClass: 'bg-stone-105 dark:bg-stone-900',
    mockContent: (
      <div className="relative w-full h-full flex items-center justify-center p-4">
        <div className="p-4 bg-white dark:bg-zinc-800 rounded-xl border border-gray-200 dark:border-zinc-700 text-center max-w-xs">
          <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center mx-auto mb-2 text-orange-600 font-bold text-xs font-mono">JPG</div>
          <span className="text-[11px] text-gray-500 dark:text-gray-400">Flat Background (Must include solid solid color borders)</span>
        </div>
      </div>
    ),
    mockResultContent: (
      <div className="relative w-full h-full flex items-center justify-center p-4">
        {/* PNG grid transparency backdrop */}
        <div className="p-4 bg-white dark:bg-zinc-800 rounded-xl border border-gray-200 dark:border-zinc-700 text-center relative overflow-hidden max-w-xs">
          <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
          <div className="w-12 h-12 rounded-lg bg-stone-100 dark:bg-stone-750 flex items-center justify-center mx-auto mb-2 text-emerald-600 font-bold text-xs font-mono border-dashed border-2 border-emerald-500">PNG</div>
          <span className="text-[11px] text-emerald-600 font-bold">Lossless Transparent Layer Enabled</span>
        </div>
      </div>
    )
  },
  {
    id: 'jpg-bg-remover',
    name: 'Background Remover',
    beforeDesc: 'Standard photo with solid white background',
    afterDesc: 'Isolated transparent silhouette output',
    beforeLabel: 'Opaque Backing',
    afterLabel: 'Alpha Transparent Vector Mask',
    stats: [
      { label: 'File Size Reduction', value: 'Saves 45% of pixels' },
      { label: 'Quality Retained', value: '99.5% Silhouette Edge Match' },
      { label: 'Conversion Speed', value: '< 25ms' },
      { label: 'Transparency Added', value: 'Yes (100% Fully Transparent)' }
    ],
    bgClass: 'bg-stone-105 dark:bg-stone-900',
    mockContent: (
      <div className="relative w-full h-full flex items-center justify-center p-4">
        <div className="relative w-28 h-28 rounded-full bg-white dark:bg-zinc-800 border-2 border-gray-100 flex items-center justify-center p-3">
          <div className="w-20 h-20 bg-orange-500 rounded-full flex items-center justify-center text-white font-black text-xs">Shoe Mockup</div>
          <span className="absolute top-1 text-[8px] bg-gray-500 text-white rounded px-1.5 py-0.5">Opaque Backing</span>
        </div>
      </div>
    ),
    mockResultContent: (
      <div className="relative w-full h-full flex items-center justify-center p-4">
        {/* Transparent grid mock */}
        <div className="relative w-28 h-28 rounded-full bg-transparent border-dashed border-2 border-emerald-500/50 flex items-center justify-center p-3 overflow-hidden bg-[linear-gradient(45deg,#ccc_25%,transparent_25%),linear-gradient(-45deg,#ccc_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#ccc_75%),linear-gradient(-45deg,transparent_75%,#ccc_75%)] bg-[size:10px_10px] bg-[position:0_0,0_5px,5px_-5px,-5px_0]">
          <div className="w-20 h-20 bg-orange-500 rounded-full flex items-center justify-center text-white font-black text-xs shadow-2xl">Shoe Mockup</div>
          <span className="absolute bottom-1 text-[8px] bg-emerald-600 text-white rounded px-1.5 py-0.5 font-bold">Transparent Grid</span>
        </div>
      </div>
    )
  },
  {
    id: 'resize-jpg',
    name: 'Resize JPG',
    beforeDesc: '4K DSLR Source Resolution (3840 x 2160)',
    afterDesc: 'Perfect Web Sized Aspect Display (800 x 450)',
    beforeLabel: '3840 x 2160 px',
    afterLabel: '800 x 450 px',
    stats: [
      { label: 'File Size Reduction', value: 'Saves 92% bandwidth' },
      { label: 'Quality Retained', value: 'Bicubic Anti-blur Filtering' },
      { label: 'Conversion Speed', value: 'Ultra Fast (< 8ms)' },
      { label: 'Transparency Added', value: 'No changes to alpha layers' }
    ],
    bgClass: 'bg-stone-105 dark:bg-stone-900',
    mockContent: (
      <div className="relative w-full h-full flex items-center justify-center p-4">
        <div className="w-48 h-32 bg-stone-200 dark:bg-stone-850 rounded-xl relative border border-gray-300 dark:border-zinc-800 flex flex-col justify-between p-4 shadow-sm">
          <div className="flex justify-between items-center text-gray-500 text-[10px] font-mono">
            <span>HDTV Source</span>
            <span>4K Wide Frame</span>
          </div>
          <div className="text-center">
            <span className="text-sm font-black text-gray-800 dark:text-white">3840 × 2160 pixels</span>
          </div>
          <div className="text-right text-[9px] text-gray-400 font-bold uppercase tracking-wider">Unresized</div>
        </div>
      </div>
    ),
    mockResultContent: (
      <div className="relative w-full h-full flex items-center justify-center p-4">
        <div className="w-28 h-20 bg-emerald-500/10 dark:bg-emerald-950/20 border-2 border-emerald-500 rounded-lg relative flex flex-col justify-between p-2 shadow-sm">
          <div className="flex justify-between items-center text-emerald-600 text-[9px] font-mono font-bold">
            <span>Optimized</span>
            <span>Web Fit</span>
          </div>
          <div className="text-center">
            <span className="text-[11px] font-black text-emerald-700 dark:text-emerald-400">800 × 450 pixels</span>
          </div>
          <div className="text-right text-[8px] bg-emerald-500 text-white rounded px-1 max-w-max self-end">Saves 92%</div>
        </div>
      </div>
    )
  },
  {
    id: 'jpg-to-webp',
    name: 'JPG to WEBP',
    beforeDesc: 'Legacy heavy JPG format (Slow on Page Load)',
    afterDesc: 'Next-Gen Google WebP Format (Instantly loaded)',
    beforeLabel: 'Standard JPEG File',
    afterLabel: 'Google WebP File',
    stats: [
      { label: 'File Size Reduction', value: '35% Saved (Faster loading)' },
      { label: 'Quality Retained', value: '100% Matching Luminance' },
      { label: 'Conversion Speed', value: 'Direct Transcode' },
      { label: 'Transparency Added', value: 'Varies based on base image' }
    ],
    bgClass: 'bg-stone-105 dark:bg-stone-900',
    mockContent: (
      <div className="relative w-full h-full flex items-center justify-center p-4">
        <div className="w-36 h-24 bg-gradient-to-r from-red-500 to-amber-500 rounded-xl relative overflow-hidden flex flex-col justify-end p-3 shadow-md">
          <span className="text-white text-xs font-bold leading-none">Photo_Legacy.jpg</span>
          <span className="text-red-100 text-[9px] font-mono">1.2 MB file size</span>
        </div>
      </div>
    ),
    mockResultContent: (
      <div className="relative w-full h-full flex items-center justify-center p-4">
        <div className="w-36 h-24 bg-gradient-to-r from-red-500 to-amber-500 rounded-xl relative overflow-hidden flex flex-col justify-end p-3 shadow-md border-2 border-emerald-500">
          <div className="absolute top-2 right-2 rounded bg-emerald-600 text-white text-[9px] font-extrabold px-1 tracking-wider uppercase">Next-Gen</div>
          <span className="text-white text-xs font-bold leading-none">Photo_Optimized.webp</span>
          <span className="text-emerald-300 text-[10px] font-mono font-bold">780 KB • 35% smaller</span>
        </div>
      </div>
    )
  }
];

export default function ToolsList({ onSelectTool }: ToolsListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<ToolCategory | 'all'>('all');
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  
  // Interactive demo tools state management
  const [selectedDemoIndex, setSelectedDemoIndex] = useState(0);

  // References for CTA smooth scroll anchors
  const exploreAnchorRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const scrollToTools = () => {
    exploreAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => {
      searchInputRef.current?.focus();
    }, 600);
  };

  const scrollToFeatured = () => {
    exploreAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Filter systems
  const filteredTools = useMemo(() => {
    return TOOLS_DATA.filter((tool) => {
      const matchesSearch = 
        tool.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        tool.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.metaKeywords.some(keyword => keyword.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesCategory = activeCategory === 'all' || tool.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  const categories: { value: ToolCategory | 'all'; label: string }[] = [
    { value: 'all', label: 'All 20 Tools' },
    { value: 'convert', label: 'Converters' },
    { value: 'compress', label: 'Compressors' },
    { value: 'edit', label: 'Editors & Sizers' },
    { value: 'metadata', label: 'Metadata EXIF' },
    { value: 'effects', label: 'Art Effects' }
  ];

  const handleToolClick = (toolId: string) => {
    onSelectTool(toolId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="tools-explorer-view" className="animate-in fade-in duration-200">
      
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-orange-50/70 via-white to-white py-20 sm:py-28 dark:from-[#17110C] dark:via-[#121212] dark:to-[#121212]" id="hero-section">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center relative z-10">
          
          {/* Accent Badge */}
          <div className="mx-auto inline-flex items-center gap-1.5 rounded-full bg-orange-100 dark:bg-brand/10 px-4 py-1.5 text-xs font-semibold text-orange-600 mb-6">
            <span className="flex h-2 w-2 rounded-full bg-orange-600 animate-ping" />
            <span>100% Free // Zero Server Log Lag // Client-Side Image Workspace</span>
          </div>

          <h1 className="font-display text-4xl font-black tracking-tight text-gray-950 sm:text-6xl dark:text-white max-w-4xl mx-auto leading-tight sm:leading-none">
            The Ultimate <span className="text-orange-600">Free JPG Tools</span>. Directly in Your Browser.
          </h1>
          
          <p className="mt-6 text-base sm:text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Compress, convert, scale and modify images instantly with guaranteed absolute data privacy. No signup required, zero watermarks, 100% offline-secure execution.
          </p>

          {/* Core Conversion CTAs */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={scrollToTools}
              className="w-full sm:w-auto h-12 inline-flex items-center justify-center rounded-xl bg-orange-600 px-6 font-semibold text-white shadow-md shadow-orange-600/10 hover:bg-orange-700 transition cursor-pointer"
            >
              Start Processing
            </button>
            <button
              onClick={scrollToFeatured}
              className="w-full sm:w-auto h-12 inline-flex items-center justify-center rounded-xl border border-gray-200 bg-white px-6 font-semibold text-gray-700 hover:bg-gray-55 transition dark:border-gray-800 dark:bg-[#1C1C1C] dark:text-gray-200 dark:hover:bg-[#252525] cursor-pointer"
            >
              Explore All Tools
            </button>
          </div>

          {/* Quick Search Panel */}
          <div className="mx-auto mt-12 max-w-xl relative">
            <div className="flex rounded-2xl border border-gray-200 bg-white p-2 shadow-lg dark:border-gray-800 dark:bg-[#1A1A1A] dark:shadow-black/40">
              <div className="flex items-center pl-3 pr-2 text-gray-400 dark:text-gray-500">
                <Icons.Search className="h-5 w-5" />
              </div>
              <input
                ref={searchInputRef}
                type="text"
                placeholder="Search crop, metadata, compression models, target webp..."
                value={searchQuery}
                aria-label="Search image tools"
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent py-2.5 text-sm outline-none text-gray-900 dark:text-white"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
                >
                  <Icons.X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

        </div>
        
        {/* Subtle decorative grid lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
      </section>

      {/* 2. TRUST STATISTICS BAR */}
      <section className="bg-white border-y border-gray-100 dark:bg-[#151515] dark:border-gray-900 py-10" id="trustbar-section">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            
            <div className="group rounded-2xl border border-gray-100 bg-stone-50/40 p-4 hover:scale-[1.02] hover:shadow-md transition-all duration-200 dark:border-gray-800/80 dark:bg-[#1A1A1A]/40 flex flex-col items-center text-center">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-100 dark:bg-orange-500/10 text-orange-600 mb-3 group-hover:scale-110 transition-transform duration-200">
                <Icons.Image className="h-5 w-5" />
              </div>
              <p className="text-sm font-black text-gray-900 dark:text-white leading-tight">500,000+</p>
              <p className="mt-1 text-[11px] text-gray-500 dark:text-gray-400 font-semibold leading-normal">Images Processed</p>
            </div>

            <div className="group rounded-2xl border border-gray-100 bg-stone-50/40 p-4 hover:scale-[1.02] hover:shadow-md transition-all duration-200 dark:border-gray-800/80 dark:bg-[#1A1A1A]/40 flex flex-col items-center text-center">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-100 dark:bg-orange-500/10 text-orange-600 mb-3 group-hover:scale-110 transition-transform duration-200">
                <Icons.Wrench className="h-5 w-5" />
              </div>
              <p className="text-sm font-black text-gray-900 dark:text-white leading-tight">20+</p>
              <p className="mt-1 text-[11px] text-gray-500 dark:text-gray-400 font-semibold leading-normal">Free Image Tools</p>
            </div>

            <div className="group rounded-2xl border border-gray-100 bg-stone-50/40 p-4 hover:scale-[1.02] hover:shadow-md transition-all duration-200 dark:border-gray-800/80 dark:bg-[#1A1A1A]/40 flex flex-col items-center text-center">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-100 dark:bg-orange-500/10 text-orange-600 mb-3 group-hover:scale-110 transition-transform duration-200">
                <Icons.Cpu className="h-5 w-5" />
              </div>
              <p className="text-sm font-black text-gray-900 dark:text-white leading-tight">100%</p>
              <p className="mt-1 text-[11px] text-gray-500 dark:text-gray-400 font-semibold leading-normal">Browser-Based Processing</p>
            </div>

            <div className="group rounded-2xl border border-gray-100 bg-stone-50/40 p-4 hover:scale-[1.02] hover:shadow-md transition-all duration-200 dark:border-gray-800/80 dark:bg-[#1A1A1A]/40 flex flex-col items-center text-center">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-100 dark:bg-orange-500/10 text-orange-600 mb-3 group-hover:scale-110 transition-transform duration-200">
                <Icons.UserMinus className="h-5 w-5" />
              </div>
              <p className="text-sm font-black text-gray-900 dark:text-white leading-tight">No Signup</p>
              <p className="mt-1 text-[11px] text-gray-500 dark:text-gray-400 font-semibold leading-normal">Required</p>
            </div>

            <div className="group rounded-2xl border border-gray-100 bg-stone-50/40 p-4 hover:scale-[1.02] hover:shadow-md transition-all duration-200 dark:border-gray-800/80 dark:bg-[#1A1A1A]/40 flex flex-col items-center text-center">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-100 dark:bg-orange-500/10 text-orange-600 mb-3 group-hover:scale-110 transition-transform duration-200">
                <Icons.Zap className="h-5 w-5" />
              </div>
              <p className="text-sm font-black text-gray-900 dark:text-white leading-tight">Fast & Secure</p>
              <p className="mt-1 text-[11px] text-gray-500 dark:text-gray-400 font-semibold leading-normal">Processing</p>
            </div>

            <div className="group rounded-2xl border border-gray-100 bg-stone-50/40 p-4 hover:scale-[1.02] hover:shadow-md transition-all duration-200 dark:border-gray-800/80 dark:bg-[#1A1A1A]/40 flex flex-col items-center text-center">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-100 dark:bg-orange-500/10 text-orange-600 mb-3 group-hover:scale-110 transition-transform duration-200">
                <Icons.ShieldCheck className="h-5 w-5" />
              </div>
              <p className="text-sm font-black text-gray-900 dark:text-white leading-tight">Privacy First</p>
              <p className="mt-1 text-[11px] text-gray-500 dark:text-gray-400 font-semibold leading-normal">Absolute Protection</p>
            </div>

          </div>
        </div>
      </section>

      {/* 3. TOOL DEMONSTRATION SYSTEM */}
      <section className="bg-gray-50 dark:bg-[#0E0E0E] py-16 sm:py-24 border-b border-gray-100 dark:border-gray-900" id="demonstration-section">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-[10px] font-bold tracking-widest text-orange-600 uppercase font-mono bg-orange-100 dark:bg-brand/15 px-3 py-1 rounded-full">Interactive Demo</span>
            <h2 className="font-display text-3xl font-black tracking-tight text-gray-950 dark:text-white mt-4 sm:text-4xl">
              See the Quality in Real-Time
            </h2>
            <p className="mt-3 text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
              We focus on premium visual outcomes instead of empty stats. Toggle below to watch our client-side filters process high-fidelity operations.
            </p>
          </div>

          {/* Demo Interactive Dashboard */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Tool selectors (left column on desktop) */}
            <div className="lg:col-span-4 space-y-2">
              <p className="text-left text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-3 ml-2">Choose Interactive Tool</p>
              {DEMO_TOOLS.map((demo, idx) => {
                const isSelected = selectedDemoIndex === idx;
                return (
                  <button
                    key={demo.id}
                    onClick={() => setSelectedDemoIndex(idx)}
                    className={`w-full p-4 rounded-xl text-left transition flex items-center justify-between border ${
                      isSelected
                        ? 'bg-white border-orange-200 shadow-md shadow-orange-600/5 dark:bg-[#1A1A1A] dark:border-orange-500/35'
                        : 'bg-transparent border-transparent hover:bg-gray-100/60 dark:hover:bg-zinc-805/4s text-gray-600 dark:text-gray-400'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs ${
                        isSelected ? 'bg-orange-600 text-white' : 'bg-gray-200 dark:bg-zinc-800'
                      }`}>
                        {idx + 1}
                      </div>
                      <span className="text-sm font-bold text-gray-900 dark:text-white">{demo.name}</span>
                    </div>
                    {isSelected && <Icons.ArrowRight className="h-4 w-4 text-orange-600 animate-pulse" />}
                  </button>
                );
              })}
            </div>

            {/* Visual Screen Representation (center and stats on the right) */}
            <div className="lg:col-span-8">
              <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-850 dark:bg-[#151515]">
                
                {/* Visual before/after screen */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  {/* Before */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center px-1">
                      <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Before</span>
                      <span className="text-xs font-mono font-bold text-rose-500 bg-rose-50 dark:bg-rose-500/10 px-2 py-0.5 rounded-full">
                        {DEMO_TOOLS[selectedDemoIndex].beforeLabel}
                      </span>
                    </div>
                    <div className="relative rounded-2xl border border-dashed border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-zinc-900 overflow-hidden h-48 flex items-center justify-center">
                      {DEMO_TOOLS[selectedDemoIndex].mockContent}
                    </div>
                    <p className="text-[11px] text-gray-500 dark:text-gray-400 text-center">{DEMO_TOOLS[selectedDemoIndex].beforeDesc}</p>
                  </div>

                  {/* After */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center px-1">
                      <span className="text-[11px] font-bold text-emerald-600 uppercase tracking-wider">After Outcome</span>
                      <span className="text-xs font-mono font-bold text-emerald-500 bg-emerald-50 dark:bg-emerald-500/10 px-2 py-0.5 rounded-full">
                        {DEMO_TOOLS[selectedDemoIndex].afterLabel}
                      </span>
                    </div>
                    <div className="relative rounded-2xl border border-emerald-500/30 bg-emerald-50/10 dark:bg-emerald-950/5 overflow-hidden h-48 flex items-center justify-center">
                      {DEMO_TOOLS[selectedDemoIndex].mockResultContent}
                    </div>
                    <p className="text-[11px] text-emerald-600 dark:text-emerald-400 text-center font-semibold">{DEMO_TOOLS[selectedDemoIndex].afterDesc}</p>
                  </div>

                </div>

                {/* Outcome Stats row */}
                <div className="mt-8 pt-6 border-t border-gray-100 dark:border-gray-900">
                  <p className="text-left text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-4 font-mono">Performance Metric Metrics</p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-left">
                    {DEMO_TOOLS[selectedDemoIndex].stats.map((st, sIdx) => {
                      return (
                        <div key={sIdx} className="rounded-xl bg-gray-50 p-4 border border-gray-100 dark:bg-zinc-900 dark:border-zinc-800">
                          <p className="text-[10px] text-gray-400 dark:text-gray-500 leading-none truncate font-semibold mb-1.5">{st.label}</p>
                          <p className="text-xs font-extrabold text-gray-900 dark:text-white truncate">{st.value}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 4. ALL 20 TOOLS GRID VIEW */}
      <section ref={exploreAnchorRef} className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8" id="tools-grid-section">
        
        {/* Filter Navigation Control */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-200 dark:border-gray-800 pb-5">
          <div className="text-left">
            <h2 className="font-display text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
              Explore Our Pure Browser Workspace
            </h2>
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              Select any of our 20 high-fidelity processing modules to start editing images with zero lag.
            </p>
          </div>

          {/* Tabs Container */}
          <div className="flex flex-wrap gap-1.5 max-w-full overflow-x-auto pb-1">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap transition focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none cursor-pointer ${
                  activeCategory === cat.value
                    ? 'bg-orange-600 text-white shadow-sm font-bold'
                    : 'bg-white dark:bg-card-dark border border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-300 hover:border-gray-300 dark:hover:border-gray-700 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Tool Cards Board */}
        {filteredTools.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredTools.map((tool) => (
              <button
                key={tool.id}
                onClick={() => handleToolClick(tool.id)}
                className="group flex flex-col text-left rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition duration-200 hover:border-orange-500/40 dark:hover:border-orange-500/40 hover:shadow-lg hover:shadow-orange-500/5 dark:border-gray-805 dark:bg-[#151515] focus-visible:ring-2 focus-visible:ring-orange-600 focus-visible:outline-none relative overflow-hidden cursor-pointer"
              >
                {/* Visual Accent Hover Effect line */}
                <div className="absolute top-0 left-0 w-0 h-[3px] bg-orange-600 transition-all duration-300 group-hover:w-full" />

                <div className="flex items-center justify-between w-full">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100 dark:bg-brand/10 text-orange-600 transition-transform duration-200 group-hover:scale-110">
                    <ToolIcon name={tool.icon} className="h-5 w-5" />
                  </div>
                  <span className="text-[10px] font-bold font-mono text-gray-400 uppercase tracking-widest bg-gray-50 dark:bg-card-dark/50 px-2 py-0.5 rounded">
                    {tool.category === 'metadata' ? 'EXIF' : tool.category}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-base font-bold text-gray-900 dark:text-white group-hover:text-orange-600 transition-colors">
                  {tool.name}
                </h3>
                
                <p className="mt-2 text-xs text-gray-500 dark:text-gray-400 leading-relaxed flex-grow">
                  {tool.description}
                </p>

                <div className="mt-5 flex items-center gap-1 text-xs font-bold text-orange-600 group-hover:gap-2 transition-all">
                  <span>Launch Tool</span>
                  <Icons.ArrowRight className="h-3.5 w-3.5" />
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="mt-14 text-center py-12 border border-dashed border-gray-200 dark:border-gray-800 rounded-2xl">
            <Icons.Layers className="h-10 w-10 text-gray-300 dark:text-gray-600 mx-auto animate-pulse" />
            <h3 className="mt-4 font-bold text-gray-900 dark:text-white">No image tools found</h3>
            <p className="mt-1 text-xs text-gray-550 dark:text-gray-400">Try refining your terms. Search for "watermark", "webp", "crop" etc.</p>
            <button
              onClick={() => { setSearchQuery(''); setActiveCategory('all'); }}
              className="mt-4 inline-flex items-center justify-center rounded-lg bg-orange-100 dark:bg-brand/10 px-3 py-1.5 text-xs font-bold text-orange-600 hover:bg-orange-200"
            >
              Reset Search Filter
            </button>
          </div>
        )}

      </section>

      {/* 5. HOMEPAGE AUTHORITY UPGRADE - HOW IT WORKS */}
      <section className="bg-gray-50 dark:bg-[#0E0E0E] border-y border-gray-100 dark:border-gray-900 py-16 sm:py-24" id="how-it-works-section">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          
          <div className="max-w-2xl mx-auto mb-16">
            <span className="text-[10px] font-bold tracking-widest text-orange-600 uppercase font-mono bg-orange-100 dark:bg-brand/15 px-3 py-1 rounded-full">Streamlined Workflow</span>
            <h2 className="font-display text-3xl font-black tracking-tight text-gray-950 dark:text-white mt-4 sm:text-4xl">
              How It Works
            </h2>
            <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
              No servers, no queues. Simple client-side processes executed synchronously inside your device.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 max-w-5xl mx-auto relative">
            
            <div className="group relative flex flex-col items-center bg-white dark:bg-[#151515] p-8 rounded-2xl border border-gray-100 dark:border-transparent transition-all duration-300 hover:scale-[1.02]">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-100 text-orange-600 text-base font-extrabold shadow-sm mb-4 font-mono dark:bg-orange-500/10">
                1
              </div>
              <div className="flex h-10 w-10 items-center justify-center text-orange-600 mb-2">
                <Icons.UploadCloud className="h-7 w-7" />
              </div>
              <h3 className="font-bold text-base text-gray-900 dark:text-white">Step 1: Upload Image</h3>
              <p className="mt-2 text-xs text-gray-500 dark:text-gray-400 leading-relaxed max-w-xs">
                Drag and drop your image directly or tap to explore your files. Raw pixel details load fully inside your secure web canvas.
              </p>
            </div>

            <div className="group relative flex flex-col items-center bg-white dark:bg-[#151515] p-8 rounded-2xl border border-gray-100 dark:border-transparent transition-all duration-300 hover:scale-[1.02]">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-100 text-orange-600 text-base font-extrabold shadow-sm mb-4 font-mono dark:bg-orange-500/10">
                2
              </div>
              <div className="flex h-10 w-10 items-center justify-center text-orange-600 mb-2">
                <Icons.Sparkles className="h-7 w-7" />
              </div>
              <h3 className="font-bold text-base text-gray-900 dark:text-white">Step 2: Process Instantly</h3>
              <p className="mt-2 text-xs text-gray-500 dark:text-gray-400 leading-relaxed max-w-xs">
                Adjust sizing parameters, compression slide nodes, crop coordinates, or watermarks. Updates compute dynamically.
              </p>
            </div>

            <div className="group relative flex flex-col items-center bg-white dark:bg-[#151515] p-8 rounded-2xl border border-gray-100 dark:border-transparent transition-all duration-300 hover:scale-[1.02]">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-100 text-orange-600 text-base font-extrabold shadow-sm mb-4 font-mono dark:bg-orange-500/10">
                3
              </div>
              <div className="flex h-10 w-10 items-center justify-center text-orange-600 mb-2">
                <Icons.Download className="h-7 w-7" />
              </div>
              <h3 className="font-bold text-base text-gray-900 dark:text-white">Step 3: Download Result</h3>
              <p className="mt-2 text-xs text-gray-500 dark:text-gray-400 leading-relaxed max-w-xs">
                Extract high quality results synchronously. Securely export final output directly to local directories.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* 6. COMPARISON SYSTEM */}
      <section className="bg-white dark:bg-[#121212] py-16 sm:py-24 border-b border-gray-100 dark:border-gray-900" id="comparison-section">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[10px] font-bold tracking-widest text-orange-600 uppercase font-mono bg-orange-100 dark:bg-brand/15 px-3 py-1 rounded-full">Comparison Guide</span>
            <h2 className="font-display text-3xl font-black tracking-tight text-gray-950 dark:text-white mt-4 sm:text-4xl">
              Why Choose My JPG Tool?
            </h2>
            <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
              See how our SaaS model operates relative to traditional cluttered compression websites.
            </p>
          </div>

          {/* Benchmark comparison table */}
          <div className="max-w-4xl mx-auto overflow-hidden rounded-2xl border border-gray-150 shadow-sm dark:border-gray-800 bg-white dark:bg-[#151515]">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 dark:bg-[#0B0B0B] border-b border-gray-150 dark:border-gray-800">
                    <th className="p-4 sm:p-5 text-xs font-extrabold text-gray-400 dark:text-gray-500 uppercase tracking-widest">Aesthetic Parameters</th>
                    <th className="p-4 sm:p-5 text-sm font-black text-orange-600 bg-orange-50/50 dark:bg-orange-500/5 text-center">My JPG Tool</th>
                    <th className="p-4 sm:p-5 text-xs font-bold text-gray-400 dark:text-gray-500 text-center">Standard Tools</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800/60 text-sm">
                  <tr>
                    <td className="p-4 sm:p-5 font-bold text-gray-900 dark:text-white">No Signup Required</td>
                    <td className="p-4 sm:p-5 text-center bg-orange-50/20 dark:bg-orange-500/5 text-emerald-600"><Icons.Check className="h-5 w-5 mx-auto" /></td>
                    <td className="p-4 sm:p-5 text-center text-gray-400"><Icons.X className="h-4 w-4 mx-auto" /></td>
                  </tr>
                  <tr>
                    <td className="p-4 sm:p-5 font-bold text-gray-900 dark:text-white">No Watermarks</td>
                    <td className="p-4 sm:p-5 text-center bg-orange-50/20 dark:bg-orange-500/5 text-emerald-600"><Icons.Check className="h-5 w-5 mx-auto" /></td>
                    <td className="p-4 sm:p-5 text-center text-rose-500"><Icons.X className="h-4 w-4 mx-auto" /></td>
                  </tr>
                  <tr>
                    <td className="p-4 sm:p-5 font-bold text-gray-900 dark:text-white">Browser-Based Processing</td>
                    <td className="p-4 sm:p-5 text-center bg-orange-50/20 dark:bg-orange-500/5 text-emerald-600"><Icons.Check className="h-5 w-5 mx-auto" /></td>
                    <td className="p-4 sm:p-5 text-center text-gray-400"><Icons.X className="h-4 w-4 mx-auto" /></td>
                  </tr>
                  <tr>
                    <td className="p-4 sm:p-5 font-bold text-gray-900 dark:text-white">Mobile Friendly</td>
                    <td className="p-4 sm:p-5 text-center bg-orange-50/20 dark:bg-orange-500/5 text-emerald-600"><Icons.Check className="h-5 w-5 mx-auto" /></td>
                    <td className="p-4 sm:p-5 text-center text-gray-400"><Icons.X className="h-4 w-4 mx-auto" /></td>
                  </tr>
                  <tr>
                    <td className="p-4 sm:p-5 font-bold text-gray-900 dark:text-white">Fast Processing</td>
                    <td className="p-4 sm:p-5 text-center bg-orange-50/20 dark:bg-orange-500/5 text-emerald-600"><Icons.Check className="h-5 w-5 mx-auto" /></td>
                    <td className="p-4 sm:p-5 text-center text-gray-400">Often throttled</td>
                  </tr>
                  <tr>
                    <td className="p-4 sm:p-5 font-bold text-gray-900 dark:text-white">Privacy Focused</td>
                    <td className="p-4 sm:p-5 text-center bg-orange-50/20 dark:bg-orange-500/5 text-emerald-600"><Icons.Check className="h-5 w-5 mx-auto" /></td>
                    <td className="p-4 sm:p-5 text-center text-rose-500"><Icons.X className="h-4 w-4 mx-auto" /></td>
                  </tr>
                  <tr>
                    <td className="p-4 sm:p-5 font-bold text-gray-900 dark:text-white">Completely Free</td>
                    <td className="p-4 sm:p-5 text-center bg-orange-50/20 dark:bg-orange-500/5 text-emerald-600"><Icons.Check className="h-5 w-5 mx-auto" /></td>
                    <td className="p-4 sm:p-5 text-center text-gray-400">Has paid tiers</td>
                  </tr>
                  <tr>
                    <td className="p-4 sm:p-5 font-bold text-gray-900 dark:text-white">Modern Interface</td>
                    <td className="p-4 sm:p-5 text-center bg-orange-50/20 dark:bg-orange-500/5 text-emerald-600"><Icons.Check className="h-5 w-5 mx-auto" /></td>
                    <td className="p-4 sm:p-5 text-center text-rose-500"><Icons.X className="h-4 w-4 mx-auto" /></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </section>

      {/* 7. PROFESSIONAL SOCIAL PROOF */}
      <section className="bg-white dark:bg-[#121212] border-t border-gray-100 dark:border-gray-900 py-16 sm:py-24" id="social-proof-section">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[10px] font-bold tracking-widest text-orange-600 uppercase font-mono bg-orange-100 dark:bg-brand/15 px-3 py-1 rounded-full">Guaranteed Reliability</span>
            <h2 className="font-display text-3xl font-black tracking-tight text-gray-950 dark:text-white mt-4 sm:text-4xl leading-tight">
              Why Users Trust My JPG Tool
            </h2>
            <p className="mt-4 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
              Unlike commercial websites laden with tracking scripts, our platform provides high integrity browser-level sandbox safety.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
            
            <div className="rounded-2xl border border-gray-100 dark:border-zinc-800 bg-gray-50/30 p-6 flex flex-col justify-between">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100 dark:bg-orange-500/10 text-orange-600 mb-4">
                  <Icons.Cpu className="h-5 w-5" />
                </div>
                <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-2">Browser Processing</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                  Pixels compute direct coordinates over HTML Canvas, retaining premium visual details natively with zero backend transit.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-100 dark:border-zinc-800 bg-gray-50/30 p-6 flex flex-col justify-between">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100 dark:bg-orange-500/10 text-orange-600 mb-4">
                  <Icons.ShieldCheck className="h-5 w-5" />
                </div>
                <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-2">Privacy First</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                  We maintain zero database grids or logs. Private receipts, certificates or family snapshots stay exclusively personal.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-100 dark:border-zinc-800 bg-gray-50/30 p-6 flex flex-col justify-between">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100 dark:bg-orange-500/10 text-orange-600 mb-4">
                  <Icons.DollarSign className="h-5 w-5" />
                </div>
                <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-2">No Hidden Fees</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                  Every tool, filter set and configuration is 100% free with unlimited single files. Save with total clarity.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-100 dark:border-zinc-800 bg-gray-50/30 p-6 flex flex-col justify-between">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100 dark:bg-orange-500/10 text-orange-600 mb-4">
                  <Icons.Users className="h-5 w-5" />
                </div>
                <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-2">No Account Required</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                  Omit registration delays. Execute your conversions and crops immediately upon loading the workspace.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-100 dark:border-zinc-800 bg-gray-50/30 p-6 flex flex-col justify-between">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100 dark:bg-orange-500/10 text-orange-600 mb-4">
                  <Icons.Flame className="h-5 w-5" />
                </div>
                <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-2">Fast Results</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                  Skip upload wait bars and queue lists. Download high compressed results with zero server delay.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-100 dark:border-zinc-800 bg-gray-50/30 p-6 flex flex-col justify-between">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100 dark:bg-orange-500/10 text-orange-600 mb-4">
                  <Icons.Smartphone className="h-5 w-5" />
                </div>
                <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-2">Mobile Ready</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                  Designed from the mobile grid up. Enjoy clean scaling, responsive tap targets, and rapid browser execution.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 8. BOTTOM CONVERSION CTA BANNER */}
      <section className="bg-gradient-to-r from-orange-600 to-amber-600 dark:from-orange-700 dark:to-orange-950 py-16 sm:py-20 text-white relative overflow-hidden" id="bottom-cta-banner">
        <div className="mx-auto max-w-4xl px-4 text-center relative z-10 space-y-6">
          <h2 className="font-display text-3xl font-black tracking-tight sm:text-4xl">
            Optimized, Free, Unconditional Quality.
          </h2>
          <p className="text-base text-orange-100 max-w-lg mx-auto">
            Process files with zero risks, unlimited image sizes, and perfect privacy. Make your web assets fly in seconds.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
            <button
              onClick={scrollToTools}
              className="px-6 py-3 rounded-xl bg-white text-orange-600 font-bold text-sm shadow-md transition hover:bg-orange-50 cursor-pointer"
            >
              Start Converting Now
            </button>
            <button
              onClick={scrollToFeatured}
              className="px-6 py-3 rounded-xl bg-black/20 text-white border border-white/20 font-bold text-sm transition hover:bg-black/30 cursor-pointer"
            >
              Explore Complete Suite
            </button>
          </div>
        </div>
        {/* Subtle geometric circles background */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-2xl pointer-events-none translate-x-20 -translate-y-20" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/5 rounded-full blur-2xl pointer-events-none -translate-x-20 translate-y-20" />
      </section>

      {/* 9. EXTENSIVE FAQS SECTION */}
      <section className="bg-white dark:bg-[#121212] py-16 sm:py-24" id="faq-section">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center sm:text-left">
          
          <h2 className="font-display text-3xl font-bold tracking-tight text-gray-900 dark:text-white text-center">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-xs text-gray-500 dark:text-gray-400 text-center max-w-xl mx-auto">
            Got an inquiry? Read through these direct answers detailing our memory structures, local executions, and licensing policies.
          </p>

          <div className="mt-10 divide-y divide-gray-100 dark:divide-gray-800 border-y border-gray-100 dark:border-gray-800">
            {GENERAL_FAQS.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div key={index} className="py-5">
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="flex w-full items-center justify-between text-left text-sm font-bold text-gray-900 dark:text-white focus:outline-none focus-visible:text-brand cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span>{faq.question}</span>
                    <span className="ml-6 flex items-center">
                      {isOpen ? (
                        <Icons.ChevronUp className="h-4 w-4 text-orange-600" />
                      ) : (
                        <Icons.ChevronDown className="h-4 w-4 text-gray-400" />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="mt-3 text-xs text-gray-500 dark:text-gray-400 leading-relaxed animate-in fade-in slide-in-from-top-1 text-left">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </section>

    </div>
  );
}
