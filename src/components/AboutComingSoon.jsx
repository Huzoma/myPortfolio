"use client"

import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowUpRight, MessageSquare, Terminal, Activity } from 'lucide-react';

const DIAGNOSTIC_FACTS = [
  {
    code: 'TELEMETRY_01 // BUILD_RUNTIME',
    metric: '99.98% UPTIME',
    detail:
      'Powered by Next.js, Tailwind CSS, and an unreasonable tolerance for tracking down 2:00 AM edge cases.',
  },
  {
    code: 'TELEMETRY_02 // CAFFEINE_TO_COMMIT',
    metric: '1.42 ESPRESSO / PR',
    detail:
      'Converts dark roast into resilient UI components with fewer silent catch blocks and zero guesswork.',
  },
  {
    code: 'TELEMETRY_03 // MOBILE_DISCIPLINE',
    metric: '375PX VERIFIED',
    detail:
      'Refuses to call a layout shipped until it survives narrow mobile viewports, keyboard navigation, and strict lint gates.',
  },
];

export default function AboutComingSoon({ onClose, onExploreWork }) {
  const [diagnosticIndex, setDiagnosticIndex] = useState(0);
  const [scanCount, setScanCount] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  const handleRunDiagnostic = () => {
    setDiagnosticIndex((prev) => (prev + 1) % DIAGNOSTIC_FACTS.length);
    setScanCount((prev) => prev + 1);
  };

  const handleAskCopilot = () => {
    window.dispatchEvent(new CustomEvent('uzo:open-chatbot'));
  };

  const activeFact = DIAGNOSTIC_FACTS[diagnosticIndex];

  return (
    <section
      aria-labelledby="about-hud-heading"
      className="relative min-h-[calc(100vh-5rem)] pt-20 pb-24 font-sans"
    >
      {/* HUD Breadcrumb Sub-Bar (mirrors ProjectDetails mobile truncation) */}
      <div className="w-full px-6 lg:px-12 py-5 flex justify-between items-center gap-4 border-b border-slate-200 dark:border-white/10 glass-frosted glass-rim sticky top-20 z-30">
        <div className="min-w-0 flex-1 font-mono text-[10px] md:text-xs tracking-widest text-slate-600 dark:text-slate-400 uppercase flex items-center gap-2">
          <span className="shrink-0 whitespace-nowrap">
            <span className="text-blue-600 dark:text-blue-400">SYSTEM</span> / ABOUT /
          </span>
          <span className="truncate text-slate-900 dark:text-white">COMPILING</span>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="group flex shrink-0 items-center gap-3 whitespace-nowrap text-[10px] md:text-xs font-bold tracking-widest uppercase text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-white transition-colors font-mono cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        >
          &lt; RETURN{' '}
          <span className="hidden md:inline-block border border-slate-300 dark:border-white/20 px-1.5 py-0.5 text-[9px] text-slate-600 dark:text-slate-400 group-hover:border-blue-600 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            ESC
          </span>
        </button>
      </div>

      {/* Main HUD Card Container */}
      <div className="px-6 lg:px-20 pt-12 lg:pt-16 max-w-5xl mx-auto">
        <div className="border glass-frosted glass-rim p-8 md:p-12 lg:p-14 relative overflow-hidden">
          {/* Status Pill (Clear glass-lens) */}
          <div className="inline-flex items-center gap-3 border border-blue-600/35 bg-blue-600/12 dark:bg-blue-500/15 px-3.5 py-2 mb-8 glass-lens max-w-full">
            <span className="w-2 h-2 shrink-0 bg-blue-600 dark:bg-blue-400 motion-safe:animate-pulse shadow-[0_0_8px_rgba(37,99,235,0.8)]" />
            <span className="text-blue-700 dark:text-blue-300 text-[10px] md:text-xs font-bold tracking-widest uppercase font-mono break-words">
              SYS_MODULE: ABOUT_UZO // STATUS: COMPILING...
            </span>
          </div>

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

          {/* Interactive Diagnostic Module (Zero nested backdrop-filter) */}
          <div className="border glass-rim bg-slate-900/[0.04] dark:bg-white/[0.04] p-6 mb-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5 pb-4 border-b border-slate-200/80 dark:border-white/10">
              <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-widest text-slate-700 dark:text-slate-300">
                <Terminal size={15} className="text-blue-600 dark:text-blue-400 shrink-0" />
                <span>LIVE_BIO_DIAGNOSTIC</span>
              </div>
              <button
                type="button"
                onClick={handleRunDiagnostic}
                className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 text-[11px] font-mono font-bold uppercase tracking-widest transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 w-full sm:w-auto"
              >
                <Activity size={14} />
                [ RUN QUICK DIAGNOSTIC ]
              </button>
            </div>

            <div aria-live="polite" className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-widest">
                <span className="text-blue-700 dark:text-blue-400 font-bold">
                  {activeFact.code}
                </span>
                <span className="text-slate-600 dark:text-slate-400">
                  DIAGNOSTIC 0{diagnosticIndex + 1}/0{DIAGNOSTIC_FACTS.length} ·{' '}
                  {activeFact.metric}
                  {scanCount > 0 ? ` · PASS #${scanCount}` : ''}
                </span>
              </div>
              <p className="text-sm font-mono text-slate-800 dark:text-slate-200 leading-relaxed">
                {activeFact.detail}
              </p>
            </div>
          </div>

          {/* Escape Actions */}
          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-4">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-4 border glass-rim bg-white/60 dark:bg-white/[0.06] hover:border-blue-600 text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 text-xs font-mono font-bold uppercase tracking-widest transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              <ArrowLeft size={14} />
              &lt; RETURN TO BASE
            </button>

            <button
              type="button"
              onClick={onExploreWork}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-4 bg-blue-600 hover:bg-blue-700 text-white text-xs font-mono font-bold uppercase tracking-widest transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              EXPLORE DEPLOYED WORK
              <ArrowUpRight size={14} />
            </button>

            <button
              type="button"
              onClick={handleAskCopilot}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-4 border glass-rim bg-white/60 dark:bg-white/[0.06] hover:border-blue-600 text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 text-xs font-mono font-bold uppercase tracking-widest transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              <MessageSquare size={14} />
              ASK UZOMA&apos;S CO-PILOT
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
