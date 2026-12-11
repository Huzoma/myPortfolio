// src/lib/github.js

import localDB from './portfolioDB.json';
import { projectsData } from './Data';

const GITHUB_USERNAME = 'Huzoma';
const GITHUB_ORGS = ['Beyound-Conversation'];
const REVALIDATE_SECONDS = 3600;
const GITHUB_TIMEOUT_MS = 6000;

// Fallback narratives retained for ultimate resilience
const projectNarratives = {
  'myportfolio': {
    role: 'Lead Frontend Engineer',
    challenge:
      'Overcoming strict Linux case-sensitivity on Vercel for dynamic image rendering and managing complex Flexbox stacking contexts across diverse mobile viewport widths.',
    solution:
      'Engineered a strict lowercase asset pipeline via Git MV commands and implemented responsive utility constraints to guarantee fluid layout scaling without horizontal overflow.',
  },
  'beyond-conversation-pitch': {
    role: 'Full Stack Developer',
    challenge:
      'Integrating secure payment gateways and optimizing React state for seamless ticket purchasing and media streaming without frame drops.',
    solution:
      'Utilized Next.js server-side rendering for secure Stripe and Paystack API calls, optimizing React components to ensure high-performance media delivery.',
  },
  'beacon': {
    role: 'Lead Developer',
    challenge:
      'Aggregating diverse job posting formats into a unified, reliable data structure while maintaining high frontend performance.',
    solution:
      'Developed a robust Next.js data pipeline coupled with a minimalist Tailwind CSS interface to prioritize fast, accessible job discovery and automated application workflows.',
  },
  'tutor-pulse-demo': {
    role: 'Frontend Engineer',
    challenge:
      'Designing an intuitive, cross-platform matching engine that pairs home-lesson tutoring jobs with qualified candidates dynamically.',
    solution:
      'Built a responsive, state-driven React application utilizing modern component architecture to streamline the discovery and application process.',
  },
  'uskillng': {
    role: 'Frontend Developer',
    challenge:
      'Structuring a scalable e-learning ecosystem capable of handling varied course content and user progression tracking.',
    solution:
      'Implemented a cohesive design system using Tailwind CSS within a Next.js framework to deliver a frictionless educational user experience.',
  },
  'synergy-hotels-suites-shs': {
    role: 'Lead Full Stack Developer',
    challenge:
      'Building a secure hotel booking engine and live room inventory control system that handles both online payments and manual front-desk inputs without scheduling conflicts.',
    solution:
      'Developed a dynamic scheduling conflict checking algorithm and integrated local storage caching with a staff dashboard interface, preparing the portal for database-backed webhooks.',
  },
};

const KNOWN_REPO_OWNERS = {
  'beyond-conversation-pitch': 'Beyound-Conversation',
};

function getServerGitHubHeaders() {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'my-portfolio-server',
  };
  if (typeof window === 'undefined' && process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  return headers;
}

function getDeploymentUrl(value, sourceUrl) {
  if (typeof value !== 'string') return null;

  try {
    const url = new URL(value);
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return null;
    if (url.hostname === 'your-project.vercel.app') return null;
    if (url.href.replace(/\/$/, '') === sourceUrl?.replace(/\/$/, '')) return null;
    return url.href;
  } catch {
    return null;
  }
}

function buildFallbackProjects() {
  const dbEntries = Object.entries(localDB || {});
  if (dbEntries.length > 0) {
    return dbEntries.map(([slug, entry], index) => {
      const narrative = {
        ...projectNarratives[slug],
        ...entry,
      };
      const owner = KNOWN_REPO_OWNERS[slug] || GITHUB_USERNAME;
      const repoUrl = `https://github.com/${owner}/${slug}`;
      return {
        id: `fallback-${slug}`,
        title: slug.replace(/-/g, ' '),
        category: narrative.tags?.[0] || 'Development',
        figure: `FIG ${index + 2}.0`,
        year: '2025',
        imageCard: `/images/${slug}-card.jpg`,
        imageDetail: `/images/${slug}-detail.jpg`,
        tags: Array.isArray(narrative.tags) && narrative.tags.length > 0 ? narrative.tags.slice(0, 3) : ['Next.js'],
        description: narrative.description || 'Portfolio project.',
        status: narrative.status || 'Completed',
        links: {
          github: repoUrl,
          live: getDeploymentUrl(narrative.links?.live, repoUrl),
        },
        details: {
          role: narrative.role || 'Lead Developer',
          challenge:
            narrative.challenge ||
            'See the GitHub repository README for a detailed breakdown of technical challenges.',
          solution:
            narrative.solution ||
            'Implemented efficient logic and modern architecture to solve the core problem.',
        },
      };
    });
  }

  return (projectsData || []).map((item, index) => ({
    id: `fallback-${item.id || index}`,
    title: item.title,
    category: item.category || 'Development',
    figure: `FIG ${index + 2}.0`,
    year: item.details?.year || '2025',
    imageCard: item.coverImage || '',
    imageDetail: item.coverImage || '',
    tags: Array.isArray(item.techStack) ? item.techStack.slice(0, 3) : ['Development'],
    description: item.summary || 'No description provided.',
    status: 'Completed',
    links: {
      github: item.links?.github === 'https://github.com/yourusername/project' ? null : item.links?.github || null,
      live: getDeploymentUrl(item.links?.live, item.links?.github),
    },
    details: {
      role: item.details?.role || 'Lead Developer',
      challenge:
        item.details?.challenge ||
        'See the GitHub repository README for a detailed breakdown of technical challenges.',
      solution:
        item.details?.solution ||
        'Implemented efficient logic and modern architecture to solve the core problem.',
    },
  }));
}

export async function getCachedProjectsPayload() {
  const headers = getServerGitHubHeaders();

  try {
    const userRes = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&direction=desc`,
      {
        headers,
        next: { revalidate: REVALIDATE_SECONDS },
        signal: AbortSignal.timeout(GITHUB_TIMEOUT_MS),
      }
    );

    if (!userRes.ok) {
      console.warn(
        `[github] Personal repos fetch returned HTTP ${userRes.status}; serving local fallback projects.`
      );
      return { projects: buildFallbackProjects(), source: 'fallback' };
    }

    const userRepos = await userRes.json();
    if (!Array.isArray(userRepos)) {
      console.warn('[github] Unexpected personal repos payload shape; serving local fallback projects.');
      return { projects: buildFallbackProjects(), source: 'fallback' };
    }

    const orgResults = await Promise.all(
      GITHUB_ORGS.map(async (org) => {
        try {
          const res = await fetch(
            `https://api.github.com/orgs/${org}/repos?sort=updated&direction=desc`,
            {
              headers,
              next: { revalidate: REVALIDATE_SECONDS },
              signal: AbortSignal.timeout(GITHUB_TIMEOUT_MS),
            }
          );
          if (!res.ok) {
            console.warn(`[github] Org repos fetch for "${org}" returned HTTP ${res.status}; skipping.`);
            return [];
          }
          const data = await res.json();
          return Array.isArray(data) ? data : [];
        } catch (orgErr) {
          console.warn(`[github] Org repos fetch for "${org}" failed; skipping.`, orgErr?.message || orgErr);
          return [];
        }
      })
    );

    const allOrgRepos = orgResults.flat();
    const personalRepoNames = new Set(userRepos.map((repo) => repo.name.toLowerCase()));
    const uniqueOrgRepos = allOrgRepos.filter(
      (repo) => !personalRepoNames.has(repo.name.toLowerCase())
    );

    const allRepos = [...userRepos, ...uniqueOrgRepos];
    const portfolioRepos = allRepos.filter(
      (repo) => !repo.fork && (repo.description || localDB[repo.name.toLowerCase()]?.description)
    );

    if (portfolioRepos.length === 0) {
      console.warn('[github] Zero portfolio repos matched filter; serving local fallback projects.');
      return { projects: buildFallbackProjects(), source: 'fallback' };
    }

    const mappedProjects = await Promise.all(
      portfolioRepos.map(async (repo, index) => {
        const repoNameLower = repo.name.toLowerCase();
        const topics = repo.topics || [];
        const dbEntry = localDB[repoNameLower] || {};

        let projectStatus = dbEntry.status;
        if (!projectStatus) {
          const isWIP =
            topics.includes('wip') ||
            topics.includes('in-progress') ||
            topics.includes('incomplete');
          const isGood = topics.includes('good') || topics.includes('featured');
          if (isGood) {
            projectStatus = 'Good';
          } else if (isWIP) {
            projectStatus = 'In Progress';
          } else {
            projectStatus = 'Completed';
          }
        }

        const description =
          repo.description || dbEntry.description || 'No description provided.';

        const cleanTopics = topics.filter(
          (t) => !['wip', 'in-progress', 'incomplete', 'good', 'featured', 'done'].includes(t)
        );
        const tags =
          cleanTopics.length > 0
            ? cleanTopics.slice(0, 3)
            : dbEntry.tags || [repo.language || 'Code'];

        let remoteNarrative = {};
        const owner = repo.owner?.login;
        const branch = repo.default_branch || 'main';
        if (owner) {
          const url = `https://raw.githubusercontent.com/${owner}/${repo.name}/${branch}/portfolio.json`;
          try {
            const res = await fetch(url, {
              next: { revalidate: REVALIDATE_SECONDS },
              signal: AbortSignal.timeout(4000),
            });
            if (res.ok) {
              remoteNarrative = await res.json();
            }
          } catch {
            // Optional remote narrative missing or timed out; local fallback applies
          }
        }

        const narrative = {
          ...projectNarratives[repoNameLower],
          ...dbEntry,
          ...remoteNarrative,
        };

        return {
          id: repo.id,
          title: repo.name.replace(/-/g, ' '),
          category: repo.language || 'Development',
          figure: `FIG ${index + 2}.0`,
          year: new Date(repo.created_at).getFullYear().toString(),
          imageCard: `/images/${repoNameLower}-card.jpg`,
          imageDetail: `/images/${repoNameLower}-detail.jpg`,
          tags,
          description,
          status: projectStatus,
          links: {
            github: repo.html_url,
            live: getDeploymentUrl(repo.homepage, repo.html_url),
          },
          details: {
            role: narrative.role || 'Lead Developer',
            challenge:
              narrative.challenge ||
              'See the GitHub repository README for a detailed breakdown of technical challenges.',
            solution:
              narrative.solution ||
              'Implemented efficient logic and modern architecture to solve the core problem.',
          },
        };
      })
    );

    return { projects: mappedProjects, source: 'github' };
  } catch (error) {
    console.warn('[github] Upstream fetch failed; serving local fallback projects.', error?.message || error);
    return { projects: buildFallbackProjects(), source: 'fallback' };
  }
}

export async function fetchGitHubProjects() {
  const { projects } = await getCachedProjectsPayload();
  return projects;
}
