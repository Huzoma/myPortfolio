"use client"

import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';

export default function ProjectCard({ project, onOpen }) {
  const [imageError, setImageError] = useState(false);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onOpen(project);
    }
  };

  return (
    <article
      role="button"
      tabIndex={0}
      aria-label={`Open ${project.title} project details`}
      onClick={() => onOpen(project)}
      onKeyDown={handleKeyDown}
      className="group flex flex-col h-full border glass-frosted glass-rim hover:border-blue-600 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
    >
      {/* IMAGE CONTAINER */}
      <div className="relative w-full aspect-4/3 bg-linear-to-br from-slate-200 to-slate-300 dark:from-[#1a1a1a] dark:to-[#222] overflow-hidden border-b border-slate-200/80 dark:border-white/10">
        {/* Category Badge (solid-tinted contrast guarantee, no nested backdrop-filter) */}
        <div className="absolute top-0 right-0 bg-blue-600/90 glass-rim text-white text-[10px] font-bold px-3 py-1 uppercase tracking-widest z-20 font-mono">
          {project.category}
        </div>

        {/* Image Logic */}
        {project.imageCard && !imageError ? (
          <Image
            src={project.imageCard}
            alt={project.title}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            onError={() => setImageError(true)}
            className="absolute inset-0 w-full h-full object-contain grayscale group-hover:grayscale-0 transition-all duration-500"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-slate-600 dark:text-neutral-400 font-mono text-[10px] uppercase tracking-widest motion-safe:group-hover:scale-105 transition-transform duration-500">
            [ IMG_REF_{project.title.replace(/\s+/g, '_').toUpperCase()} ]
          </div>
        )}

        {/* Overlay Shine */}
        <div className="absolute inset-0 bg-linear-to-tr from-white/0 via-white/10 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-10"></div>
      </div>

      {/* TEXT CONTENT */}
      <div className="p-6 md:p-8 flex flex-col grow relative">
        {/* Dynamic Status Indicator */}
        <div className="flex items-center gap-2 mb-3">
          {(project.status === 'Good' || project.status === 'Featured') && (
            <>
              <div className="w-1.5 h-1.5 bg-amber-500 rounded-full motion-safe:animate-pulse shadow-[0_0_8px_rgba(245,158,11,0.8)]"></div>
              <span className="text-[10px] font-mono tracking-widest uppercase text-amber-700 dark:text-amber-400">
                Featured
              </span>
            </>
          )}
          {(project.status === 'Completed' || project.status === 'Done' || !project.status) &&
            project.status !== 'Good' &&
            project.status !== 'Featured' && (
              <>
                <div className="w-1.5 h-1.5 bg-blue-600 rounded-full shadow-[0_0_8px_rgba(37,99,235,0.8)]"></div>
                <span className="text-[10px] font-mono tracking-widest uppercase text-blue-700 dark:text-blue-400">
                  Completed
                </span>
              </>
            )}
          {(project.status === 'In Progress' ||
            project.status === 'WIP' ||
            project.status === 'In Development') && (
            <>
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full motion-safe:animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.8)]"></div>
              <span className="text-[10px] font-mono tracking-widest uppercase text-emerald-700 dark:text-green-400">
                In Progress
              </span>
            </>
          )}
          {(project.status === 'Incomplete' || project.status === 'Failed') && (
            <>
              <div className="w-1.5 h-1.5 bg-red-500 rounded-full motion-safe:animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.8)]"></div>
              <span className="text-[10px] font-mono tracking-widest uppercase text-red-700 dark:text-red-400">
                Incomplete
              </span>
            </>
          )}
        </div>

        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-bold uppercase tracking-tight text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors font-sans">
            {project.title}
          </h3>
          <ArrowUpRight
            size={20}
            className="text-slate-500 dark:text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1 transition-all shrink-0"
          />
        </div>

        <p className="text-sm text-slate-700 dark:text-neutral-300 font-mono leading-relaxed line-clamp-3">
          {project.description}
        </p>
      </div>
    </article>
  );
}
