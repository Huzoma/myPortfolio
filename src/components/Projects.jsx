"use client"

import React from 'react';
import ProjectCard from './ProjectCard';

/* PROJECT SECTION
  - Renders the Selected Work grid using the unified ProjectCard component.
*/

export default function Projects({ projects, onOpen }) {
  return (
    <section id="work" className="mb-40 px-6 lg:px-20 pt-24">
      <div className="mb-16 border-b border-slate-200 dark:border-white/10 pb-8">
        <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-slate-900 dark:text-white font-sans">
          <span className="text-blue-600">02.</span> Selected Work
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} onOpen={onOpen} />
        ))}
      </div>
    </section>
  );
}
