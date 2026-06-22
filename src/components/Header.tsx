import React, { useState } from 'react';
import { Sun, Moon, Menu, X, ShieldCheck } from 'lucide-react';

interface HeaderProps {
  currentView: string;
  onNavigate: (view: string) => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

export default function Header({ currentView, onNavigate, darkMode, onToggleDarkMode }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'All Tools', view: 'home' },
    { label: 'About', view: 'about' },
    { label: 'Privacy', view: 'privacy' },
    { label: 'Disclaimer', view: 'disclaimer' },
    { label: 'Contact', view: 'contact' }
  ];

  const handleNavClick = (view: string) => {
    onNavigate(view);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/95 backdrop-blur-sm transition-colors duration-200 dark:border-gray-800 dark:bg-[#121212]/95" id="app-header">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Logo and Brand */}
        <button 
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2.5 focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none focus-visible:rounded-lg py-1 px-2 -ml-2"
          id="logo-button"
          aria-label="My JPG Tool Home Page"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-white shadow-md shadow-brand/10 hover:scale-105 active:scale-95 transition-transform duration-100" aria-hidden="true">
            {/* Custom Scalable Clean SVG Logo Indicator */}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-5 w-5">
              <path d="M4 22V4c0-.5.2-1 .6-1.4C5 .2 5.5 0 6 0h8c.5 0 1 .2 1.4.6L20 5c.4.4.6.9.6 1.4V16c0 .5-.2 1-.6 1.4C19.6 17.8 19 18 18.5 18H10" />
              <path d="M14 0v5h5M13 13h4M10 10h7M2 17h6" />
              <circle cx="5" cy="13" r="1.5" className="animate-pulse" />
            </svg>
          </div>
          <div className="flex flex-col text-left">
            <span className="font-display text-lg font-bold tracking-tight text-gray-900 dark:text-white">
              My <span className="text-brand">JPG</span> Tool
            </span>
            <span className="text-[10px] font-medium tracking-widest text-gray-400 dark:text-gray-500 uppercase">
              100% Browser Safe
            </span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Main Navigation">
          {navItems.map((item) => {
            const isActive = currentView === item.view || (item.view === 'home' && currentView.startsWith('tool-'));
            return (
              <button
                key={item.view}
                onClick={() => handleNavClick(item.view)}
                className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none ${
                  isActive 
                    ? 'text-brand bg-brand-light dark:bg-brand/10 font-bold' 
                    : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          
          {/* Privacy Indicator Badge */}
          <div className="hidden lg:flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50/50 px-3 py-1 text-xs font-semibold text-emerald-800 dark:border-emerald-900/30 dark:bg-emerald-950/20 dark:text-emerald-400">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
            <span>Local Processing</span>
          </div>

          {/* Dark Mode Switch */}
          <button
            onClick={onToggleDarkMode}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 bg-gray-50 text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-950 dark:border-gray-800 dark:bg-[#1C1C1C] dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none"
            id="theme-toggle"
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* Primary CTA (Launch Explorer) */}
          <button
            onClick={() => handleNavClick('home')}
            className="hidden sm:inline-flex h-10 items-center justify-center rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white shadow-md shadow-brand/10 transition-colors hover:bg-brand-hover hover:shadow-brand/20 active:translate-y-[1px] focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none"
            id="cta-launch"
          >
            Start Processing
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 text-gray-600 transition-colors hover:bg-gray-100 md:hidden dark:border-gray-800 dark:bg-[#1C1C1C] dark:text-gray-300 dark:hover:bg-gray-800 focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none"
            id="mobile-menu-toggle"
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="border-t border-gray-200 bg-white p-4 md:hidden dark:border-gray-800 dark:bg-[#121212] transition-all duration-150 animate-in fade-in slide-in-from-top-4" id="mobile-menu-drawer">
          <div className="space-y-1.5 pb-3">
            {navItems.map((item) => {
              const isActive = currentView === item.view || (item.view === 'home' && currentView.startsWith('tool-'));
              return (
                <button
                  key={item.view}
                  onClick={() => handleNavClick(item.view)}
                  className={`flex w-full items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                    isActive
                      ? 'text-brand bg-brand-light dark:bg-brand/10 font-bold'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-[#1E1E1E] hover:text-gray-900 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          <div className="border-t border-gray-100 pt-3 dark:border-gray-800">
            <div className="mb-3 flex items-center justify-between rounded-lg bg-emerald-50/50 dark:bg-emerald-950/10 px-4 py-2 text-xs font-semibold text-emerald-800 dark:text-emerald-400">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-emerald-500" />
                <span>Sandbox Execution Mode</span>
              </span>
              <span className="text-[10px] uppercase font-bold text-emerald-600 dark:text-emerald-500">Active</span>
            </div>
            <button
              onClick={() => handleNavClick('home')}
              className="flex w-full h-11 items-center justify-center rounded-lg bg-brand font-semibold text-white shadow-sm hover:bg-brand-hover focus-visible:ring-2 focus-visible:ring-brand"
            >
              Start Free Processing
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
