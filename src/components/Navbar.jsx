"use client"

import React, { useState } from 'react';
import { Menu, X, Moon, Sun } from 'lucide-react';

/* NAVBAR COMPONENT
  - Implements the "Grid Cell" layout for the header.
  - Handles mobile menu toggling and theme switching.
*/

export default function Navbar({ toggleTheme, darkMode, onBack, onOpenAbout, showAbout, selectedProject }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleNavClick = (e, item) => {
    if (item === 'About') {
      e.preventDefault();
      onOpenAbout?.();
      setIsMenuOpen(false);
      return;
    }
    if (selectedProject || showAbout) {
      e.preventDefault();
      onBack();
      const targetId = item.toLowerCase();
      requestAnimationFrame(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      });
    }
    setIsMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full z-50 glass-frosted glass-rim border-b border-slate-200 dark:border-white/10">
      <div className="flex h-20 items-stretch">
        
        {/* Logo */}
        <div className="flex-none px-6 md:px-8 flex items-center border-r border-slate-200 dark:border-white/10 w-auto md:w-64">
            <div className="w-3 h-3 bg-blue-600 mr-3"></div>
            <button
              type="button"
              onClick={onBack}
              className="font-black text-lg tracking-widest uppercase hover:text-blue-600 transition-colors font-sans focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 cursor-pointer"
            >
              UZO.IO
            </button>
        </div>
        
        <div className="grow hidden md:block"></div> 

        {/* Desktop Links */}
        <div className="hidden md:flex items-stretch">
            {['About', 'Work', 'Stack'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={(e) => handleNavClick(e, item)}
                  aria-current={item === 'About' && showAbout ? 'page' : undefined}
                  className={`flex items-center px-8 border-l border-slate-200 dark:border-white/10 text-xs font-bold tracking-widest uppercase hover:bg-blue-600/10 hover:text-blue-600 transition-colors font-mono focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600 ${
                    item === 'About' && showAbout ? 'text-blue-600 dark:text-blue-400 bg-blue-600/10' : ''
                  }`}
                >
                  {item}
                </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, 'Contact')}
              className="flex items-center px-8 border-l border-slate-200 dark:border-white/10 text-xs font-bold tracking-widest uppercase text-blue-600 dark:text-blue-400 hover:bg-blue-600 hover:text-white transition-colors font-mono focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600"
            >
              Contact
            </a>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
              className="flex items-center px-6 border-l border-slate-200 dark:border-white/10 hover:bg-slate-200/50 dark:hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600 cursor-pointer"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
        </div>

        {/* Mobile Toggle */}
        <div className="flex md:hidden items-stretch ml-auto">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            className="flex items-center px-6 border-l border-slate-200 dark:border-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600 cursor-pointer"
          >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMenuOpen}
            className="flex items-center px-6 border-l border-slate-200 dark:border-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600 cursor-pointer"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full glass-frosted glass-rim border-b border-slate-200 dark:border-white/10 p-0 flex flex-col">
          {['About', 'Work', 'Stack', 'Contact'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={(e) => handleNavClick(e, item)}
              aria-current={item === 'About' && showAbout ? 'page' : undefined}
              className={`py-6 px-8 border-b border-slate-200/80 dark:border-white/10 text-xl font-bold uppercase tracking-tighter hover:text-blue-600 hover:pl-10 transition-all font-sans focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600 ${
                item === 'About' && showAbout ? 'text-blue-600 dark:text-blue-400' : ''
              }`}
            >
              {item}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}