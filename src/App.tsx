import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import ToolsList from './components/ToolsList';
import ToolPage from './components/ToolPage';
import AboutUs from './components/AboutUs';
import PrivacyPolicy from './components/PrivacyPolicy';
import Disclaimer from './components/Disclaimer';
import ContactUs from './components/ContactUs';

export default function App() {
  // Navigation state management in memory (SPA style)
  const [currentView, setCurrentView] = useState<string>('home');
  // Dark mode setting with local persistence
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('mjt-dark-mode');
    if (saved !== null) {
      return saved === 'true';
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Toggle class names on document element when theme changes
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('mjt-dark-mode', String(darkMode));
  }, [darkMode]);

  // Adjust document metadata titles based on navigation
  useEffect(() => {
    let title = 'My JPG Tool | Free 100% Browser-Based JPG Image Tools';
    if (currentView === 'about') {
      title = 'About Us | My JPG Tool';
    } else if (currentView === 'privacy') {
      title = 'Data Privacy Protocol | My JPG Tool';
    } else if (currentView === 'disclaimer') {
      title = 'Legal Terms & Disclaimer | My JPG Tool';
    } else if (currentView === 'contact') {
      title = 'Contact Support | My JPG Tool';
    } else if (currentView.startsWith('tool-')) {
      const toolId = currentView.substring(5);
      const parts = toolId.split('-');
      const formatted = parts.map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(' ');
      title = `${formatted} | My JPG Tool`;
    }
    document.title = title;
  }, [currentView]);

  const handleNavigate = (view: string) => {
    setCurrentView(view);
  };

  const handleSelectTool = (id: string) => {
    setCurrentView(`tool-${id}`);
  };

  return (
    <div className="min-h-screen bg-white transition-colors duration-200 dark:bg-[#121212] dark:text-gray-100 flex flex-col font-sans" id="app-root-container">
      {/* Universal Shared Header */}
      <Header
        currentView={currentView}
        onNavigate={handleNavigate}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode(!darkMode)}
      />

      {/* Main Responsive Routing Canvas */}
      <main className="flex-grow pb-16" id="main-content">
        {currentView === 'home' && (
          <ToolsList onSelectTool={handleSelectTool} />
        )}
        
        {currentView === 'about' && (
          <AboutUs onNavigate={handleNavigate} />
        )}

        {currentView === 'privacy' && (
          <PrivacyPolicy />
        )}

        {currentView === 'disclaimer' && (
          <Disclaimer />
        )}

        {currentView === 'contact' && (
          <ContactUs />
        )}

        {currentView.startsWith('tool-') && (
          <ToolPage
            toolId={currentView.substring(5)}
            onBack={() => setCurrentView('home')}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      {/* General Shared Footer */}
      <Footer onNavigate={handleNavigate} currentView={currentView} />
    </div>
  );
}
