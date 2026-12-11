// src/lib/profile.js

import { contactDetails } from './contactDetails';

export const profileMarkdown = `# Professional Profile: Uzoma

## Contact Details
- **Role**: Lead Frontend Engineer & Full Stack Developer
- **Availability**: Open for hire (contract or full-time roles)
- **GitHub**: ${contactDetails.githubUrl}
- **LinkedIn**: ${contactDetails.linkedInUrl}
- **Email**: ${contactDetails.email}
- **Base**: ${contactDetails.base}

## Core Philosophy
I specialize in creating immersive digital experiences and high-performance engineering for the web. I convert complex customer and business requirements into clean, optimized, and responsive code.

## Key Technologies
- **Frameworks**: Next.js (App Router, Server Actions, Dynamic Rendering), React (v19, hooks, component architecture).
- **Styling & Design**: Tailwind CSS (v4), Vanilla CSS, responsive layouts, glassmorphism, micro-animations, Figma.
- **Languages & VCS**: JavaScript (ES6+), Git, HTML5, CSS3.
- **Tools & Ecosystem**: Stripe & Paystack gateways, Local Storage state machines, Canvas API virtualization, Vercel deployments.

## Featured Projects (Ground-Truth Data)

### 1. Synergy Hotels & Suites (SHS)
- **Role**: Lead Full Stack Developer
- **Challenge**: Building a secure hotel booking engine and live room inventory control system that handles both online payments and manual front-desk inputs without scheduling conflicts.
- **Solution**: Developed a dynamic scheduling conflict checking algorithm and integrated local storage caching with a staff dashboard interface, preparing the portal for database-backed webhooks.
- **Status**: Good / Featured

### 2. Beyond Conversation Pitch
- **Role**: Full Stack Developer
- **Challenge**: Integrating secure payment gateways and optimizing React state for seamless ticket purchasing and media streaming without frame drops.
- **Solution**: Utilized Next.js server-side rendering for secure Stripe and Paystack API calls, optimizing React components to ensure high-performance media delivery.
- **Status**: Completed

### 3. Beacon Tech Job Aggregator
- **Role**: Lead Developer
- **Challenge**: Aggregating diverse job posting formats into a unified, reliable data structure while maintaining high frontend performance.
- **Solution**: Developed a robust Next.js data pipeline coupled with a minimalist Tailwind CSS interface to prioritize fast, accessible job discovery and automated application workflows.
- **Status**: Completed

### 4. Tutor Pulse Demo
- **Role**: Frontend Engineer
- **Challenge**: Designing an intuitive, cross-platform matching engine that pairs home-lesson tutoring jobs with qualified candidates dynamically.
- **Solution**: Built a responsive, state-driven React application utilizing modern component architecture to streamline the discovery and application process.
- **Status**: In Progress / WIP

### 5. Uskillng
- **Role**: Frontend Developer
- **Challenge**: Structuring a scalable e-learning ecosystem capable of handling varied course content and user progression tracking.
- **Solution**: Implemented a cohesive design system using Tailwind CSS within a Next.js framework to deliver a frictionless educational user experience.
- **Status**: Completed
`;
