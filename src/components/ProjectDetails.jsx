"use client"

import React, { useEffect } from 'react';
import { ArrowUpRight, ArrowRight, ArrowLeft, Github } from 'lucide-react';
import Image from 'next/image';

/* PROJECT DETAIL VIEW (Updated for Light/Dark Mode)
  - Fixed issue where background was hardcoded to black.
  - Now uses 'bg-slate-50 dark:bg-[#121212]' to respect the theme toggle.
*/

export default function ProjectDetail({ project, onClose, onNext }) {
  const [imageError, setImageError] = React.useState(false);
  const liveUrl = project.links?.live;
  const sourceUrl = project.links?.github;

  useEffect(() => {
    window.scrollTo(0, 0);
    const handleEsc = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#121212] text-slate-900 dark:text-white selection:bg-blue-600 selection:text-white pb-20 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 duration-500 absolute top-0 left-0 w-full z-100 font-sans transition-colors">
       
       {/* 1. Top Bar Navigation */}
       <div className="w-full px-6 lg:px-12 py-3 flex justify-between items-center gap-4 border-b glass-frosted glass-rim sticky top-0 z-50 transition-colors">
          <div className="min-w-0 flex-1 font-mono text-[10px] md:text-xs tracking-widest text-slate-600 dark:text-slate-300 uppercase flex items-center gap-2">
             <span className="shrink-0 whitespace-nowrap">
                <span className="text-blue-600 dark:text-blue-400">SYSTEM</span> / PROJECTS /
             </span>
             <span className="truncate text-slate-900 dark:text-white">{project.title}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Return to portfolio"
            aria-keyshortcuts="Escape"
            className="group flex min-h-10 shrink-0 items-center gap-2 whitespace-nowrap text-[10px] md:text-xs font-bold tracking-widest uppercase hover:text-blue-600 dark:hover:text-white transition-colors text-slate-600 dark:text-slate-300 font-mono cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-blue-400 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#121212]"
          >
             <ArrowLeft size={14} aria-hidden="true" />
             RETURN
             <span aria-hidden="true" className="hidden md:inline-block border border-slate-300 dark:border-white/20 px-1 py-0.5 text-[9px] text-slate-600 dark:text-slate-400 group-hover:border-blue-600 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">ESC</span>
          </button>
       </div>

       {/* 2. Hero and project actions */}
       <div className="bg-linear-to-b from-slate-200 to-slate-50 dark:from-slate-800 dark:to-[#121212] px-6 pt-8 pb-12 md:pt-12 lg:px-20 lg:py-16 transition-colors">
          <span className="mb-4 inline-block bg-blue-600 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-white">
             {project.category}
          </span>
          <h1 className="wrap-break-word font-sans text-4xl leading-none font-black uppercase tracking-tighter text-slate-900 dark:text-white sm:text-5xl md:text-7xl lg:text-8xl">
             {project.title}
          </h1>

          <div className="mt-6 flex flex-wrap gap-3">
             {liveUrl ? (
                <a
                   href={liveUrl}
                   target="_blank"
                   rel="noopener noreferrer"
                   className="inline-flex min-h-12 items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 font-mono text-xl/6 font-bold uppercase tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-blue-400 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#121212]"
                >
                   Live Preview <ArrowUpRight size={16} aria-hidden="true" className="shrink-0" />
                </a>
             ) : (
                <button type="button" disabled className="inline-flex min-h-12 cursor-not-allowed items-center justify-center border border-slate-500 bg-slate-200 px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-slate-700 dark:border-slate-400 dark:bg-slate-800 dark:text-slate-200">
                   DEPLOYMENT IN PROGRESS
                </button>
             )}

             {sourceUrl && (
                <a
                   href={sourceUrl}
                   target="_blank"
                   rel="noopener noreferrer"
                   className="inline-flex min-h-12 items-center justify-center gap-2 border glass-frosted glass-rim border-slate-500 hover:border-blue-600 dark:border-slate-400 dark:hover:border-blue-400 px-4 py-2 font-mono text-sm font-bold uppercase tracking-wide text-slate-900 hover:text-blue-700 dark:text-white dark:hover:text-blue-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-blue-400 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#121212]"
                >
                   Source Code <Github size={16} aria-hidden="true" className="shrink-0" />
                </a>
             )}
          </div>
       </div>

       {/* 3. Info Grid (Tech & Mission) */}
       <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 px-6 lg:px-20 py-20 border-b border-slate-200 dark:border-white/10 transition-colors">
          {/* Left: Specs */}
          <div className="lg:col-span-4 space-y-12">
             {/* Tech Stack */}
             <div>
                <h3 className="text-[10px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest mb-6 font-mono">Technologies</h3>
                <div className="flex flex-wrap gap-3">
                   {project.tags.map(tag => (
                      <span key={tag} className="border border-slate-300 dark:border-white/20 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-slate-700 dark:text-slate-300 hover:border-blue-600 hover:text-blue-600 transition-colors cursor-default font-mono">
                         {tag}
                      </span>
                   ))}
                </div>
             </div>
             {/* Role & Year */}
             <div>
                <h3 className="text-[10px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest mb-4 font-mono">Role & Year</h3>
                <div className="flex justify-between items-end border-b border-slate-300 dark:border-white/20 pb-3 font-mono text-slate-900 dark:text-white">
                   <span className="font-bold text-sm md:text-base">{project.details.role}</span>
                   <span className="font-bold text-sm md:text-base">{project.year}</span>
                </div>
             </div>
          </div>

          {/* Right: Mission */}
          <div className="lg:col-span-8">
             <h3 className="text-2xl md:text-3xl font-black uppercase mb-6 font-sans text-slate-900 dark:text-white">Mission</h3>
             <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 font-light leading-relaxed">
                {project.description}
             </p>
          </div>
       </div>

       {/* 4. Deep Dive Section */}
       <div className="space-y-20 px-6 lg:px-20 py-20">
          {/* Challenge & Solution Grid */}
          <div className="grid md:grid-cols-2 gap-12 md:gap-24">
             <div>
                <h3 className="text-blue-600 dark:text-blue-400 font-bold text-xs uppercase tracking-widest mb-4 font-mono">The Challenge</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm md:text-base">
                   {project.details.challenge}
                </p>
             </div>
             <div>
                <h3 className="text-blue-600 dark:text-blue-400 font-bold text-xs uppercase tracking-widest mb-4 font-mono">The Solution</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm md:text-base">
                   {project.details.solution}
                </p>
             </div>
          </div>

          {/* Figure Image */}
          <div className="w-full aspect-video bg-slate-200 dark:bg-[#1a1a1a] relative border border-slate-300 dark:border-white/10 group overflow-hidden transition-colors">
             <div className="absolute top-4 left-4 bg-slate-900 dark:bg-black text-white text-[10px] font-mono px-2 py-1 uppercase border border-slate-500 dark:border-white/20 z-10">
                FIG 2.0
             </div>

             {project.imageDetail && !imageError ? (
                <Image
                   src={project.imageDetail}
                   alt={project.title}
                   fill
                   sizes="(min-width: 1024px) calc(100vw - 10rem), calc(100vw - 3rem)"
                   onError={() => setImageError(true)}
                   className="absolute inset-0 w-full h-full object-contain opacity-90"
                />
             ) : (
                <div className="w-full h-full bg-linear-to-br from-slate-300 to-slate-100 dark:from-white/5 dark:to-transparent"></div>
             )}

             <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                {(!project.imageDetail || imageError) && (
                   <span className="font-mono text-xs text-slate-700 dark:text-slate-400 uppercase tracking-widest">[ SYSTEM VISUALIZATION ]</span>
                )}
             </div>
          </div>
       </div>

       {/* 5. Next Project Button */}
       <div className="px-6 lg:px-20 pt-10 pb-20 flex justify-center border-t border-slate-200 dark:border-white/5 mx-6 lg:mx-20 transition-colors">
          <button 
            type="button"
            onClick={() => onNext(project.id)}
            className="group mt-20 bg-blue-600 text-white font-bold uppercase tracking-widest py-5 px-12 hover:bg-blue-500 transition-all flex items-center gap-4 text-xs md:text-sm font-mono cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
             Initialize Next Project <ArrowRight size={18} className="motion-safe:group-hover:translate-x-1 transition-transform" />
          </button>
       </div>
    </div>
  )
}
