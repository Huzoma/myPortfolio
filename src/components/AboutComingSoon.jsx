"use client"

import React, { useEffect } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function AboutComingSoon({ onClose, onExploreWork }) {
  useEffect(() => {
    window.scrollTo(0, 0);
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  return (
    <section
      aria-labelledby="about-hud-heading"
      className="relative min-h-[calc(100vh-5rem)] pt-20 pb-24 font-sans"
    >
      {/* HUD Breadcrumb Sub-Bar (mirrors ProjectDetails mobile truncation) */}
      <div className="w-full px-6 lg:px-12 py-3 flex justify-between items-center gap-4 border-b border-slate-200 dark:border-white/10 glass-frosted glass-rim sticky top-20 z-30">
        <div className="min-w-0 flex-1 font-mono text-[10px] md:text-xs tracking-widest text-slate-600 dark:text-slate-400 uppercase flex items-center gap-2">
          <span className="shrink-0 whitespace-nowrap">
            <span className="text-blue-600 dark:text-blue-400">SYSTEM</span> / ABOUT /
          </span>
          <span className="truncate text-slate-900 dark:text-white">COMPILING</span>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Return to portfolio"
          aria-keyshortcuts="Escape"
          className="group flex min-h-10 shrink-0 items-center gap-2 whitespace-nowrap text-[10px] md:text-xs font-bold tracking-widest uppercase text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-white transition-colors font-mono cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-blue-400 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#121212]"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          RETURN
          <span aria-hidden="true" className="hidden md:inline-block border border-slate-300 dark:border-white/20 px-1.5 py-0.5 text-[9px] text-slate-600 dark:text-slate-400 group-hover:border-blue-600 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            ESC
          </span>
        </button>
      </div>

      {/* Main HUD Card Container */}
      <div className="px-6 lg:px-20 pt-12 lg:pt-16 max-w-5xl mx-auto">
        <div className="border glass-frosted glass-rim p-8 md:p-12 lg:p-14 relative overflow-hidden">
          {/* Headline */}
          <h1
            id="about-hud-heading"
            className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tighter leading-[0.95] text-slate-900 dark:text-white mb-6 font-sans"
          >
            STILL REFACTORING MY{' '}
            <span className="text-blue-600 dark:text-blue-400">ORIGIN STORY.</span>
          </h1>

          {/* Body Copy */}
          <div className="border-l-2 border-blue-600 pl-5 md:pl-6 mb-10 max-w-3xl">
            <p className="text-slate-700 dark:text-slate-300 text-base md:text-lg leading-relaxed font-light">
              Turns out summarizing years of late-night debugging, architectural rabbit holes, and
              coffee-fueled deployments takes longer than spinning up a microservice. Instead of
              shipping a rushed wall of buzzwords, I&apos;m currently linting my bio for maximum
              signal and zero fluff.
            </p>
          </div>

          <button
            type="button"
            onClick={onExploreWork}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2.5 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white text-xs font-mono font-bold uppercase tracking-widest transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-blue-400 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#121212] sm:w-auto"
          >
            EXPLORE DEPLOYED WORK
            <ArrowRight size={14} aria-hidden="true" className="shrink-0" />
          </button>
        </div>
      </div>
    </section>
  );
}
