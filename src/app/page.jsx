"use client"

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import TechStack from '@/components/TechStack';
import Projects from '@/components/Projects';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import ProjectDetail from '@/components/ProjectDetails';
import AboutComingSoon from '@/components/AboutComingSoon';

export default function Home() {
  const [darkMode, setDarkMode] = useState(true);
  const [selectedProject, setSelectedProject] = useState(null);
  const [showAbout, setShowAbout] = useState(false);
  
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [projectsError, setProjectsError] = useState(false);

  // Dark Mode Logic
  const toggleTheme = () => setDarkMode(!darkMode);
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Sync #about URL hash on mount and hashchange
  useEffect(() => {
    const syncHash = () => {
      if (window.location.hash === '#about') {
        setSelectedProject(null);
        setShowAbout(true);
      }
    };
    syncHash();
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  const loadProjects = async () => {
    setLoading(true);
    setProjectsError(false);
    try {
      const response = await fetch('/api/projects');
      if (!response.ok) {
        throw new Error(`Projects API returned HTTP ${response.status}`);
      }
      const data = await response.json();
      setProjects(Array.isArray(data?.projects) ? data.projects : []);
    } catch (error) {
      console.warn('Failed to load projects from /api/projects:', error);
      setProjectsError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  // Handlers
  const clearAboutHash = () => {
    if (typeof window !== 'undefined' && window.location.hash === '#about') {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  };

  const handleProjectSelect = (project) => {
    setShowAbout(false);
    clearAboutHash();
    setSelectedProject(project);
  };

  const handleBack = () => {
    setSelectedProject(null);
    setShowAbout(false);
    clearAboutHash();
  };

  const handleOpenAbout = () => {
    setSelectedProject(null);
    setShowAbout(true);
    if (typeof window !== 'undefined' && window.location.hash !== '#about') {
      window.history.replaceState(null, '', '#about');
    }
  };

  const handleExploreWork = () => {
    setSelectedProject(null);
    setShowAbout(false);
    clearAboutHash();
    requestAnimationFrame(() => {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      document.getElementById('work')?.scrollIntoView({ behavior: reduceMotion ? 'instant' : 'smooth' });
    });
  };

  const handleNextProject = (currentId) => {
    const currentIndex = projects.findIndex(p => p.id === currentId);
    const nextIndex = (currentIndex + 1) % projects.length;
    setSelectedProject(projects[nextIndex]);
    window.scrollTo(0, 0);
  };

  return (
    <main className={`min-h-screen transition-colors duration-200 ease-linear font-sans selection:bg-blue-600 selection:text-white ${darkMode ? 'dark bg-[#121212] text-white' : 'bg-slate-50 text-slate-900'}`}>
      
      {/* Subtle Ambient Depth (replaces background grid) */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none"
        style={{ backgroundImage: 'var(--ambient-backdrop)' }}
      />

      <Navbar 
        toggleTheme={toggleTheme} 
        darkMode={darkMode} 
        onBack={handleBack}
        onOpenAbout={handleOpenAbout}
        showAbout={showAbout}
        selectedProject={selectedProject}
      />

      {selectedProject ? (
        <ProjectDetail 
          key={selectedProject.id}
          project={selectedProject} 
          onClose={handleBack} 
          onNext={handleNextProject} 
        />
      ) : showAbout ? (
        <AboutComingSoon
          onClose={handleBack}
          onExploreWork={handleExploreWork}
        />
      ) : (
        <>
          <Hero />
          <TechStack />
          
          {/* LOADING & RECOVERY STATES */}
          {loading ? (
             <div role="status" className="flex justify-center py-20">
               <span className="font-mono text-sm text-blue-600 motion-safe:animate-pulse uppercase tracking-widest">
                 Initializing System Data...
               </span>
             </div>
          ) : projectsError ? (
             <div role="alert" className="flex flex-col items-center gap-4 py-20 px-6 text-center">
               <span className="font-mono text-sm text-red-600 dark:text-red-400 uppercase tracking-widest">
                 Unable to load project telemetry.
               </span>
               <button
                 type="button"
                 onClick={loadProjects}
                 className="border glass-frosted glass-rim px-6 py-3 font-mono text-xs font-bold uppercase tracking-widest hover:border-blue-600 hover:text-blue-600 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
               >
                 Retry
               </button>
             </div>
          ) : (
             /* PASS THE FETCHED PROJECTS HERE */
             <Projects projects={projects} onOpen={handleProjectSelect} />
          )}

          <Contact />
        </>
      )}

      <Footer />
    </main>
  );
}
