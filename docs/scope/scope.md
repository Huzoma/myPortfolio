# Portfolio Product Scope & Vertical Slice Roadmap

**Project:** `my-portfolio` (Next.js 16.1.1 / React 19.2.0 / Tailwind CSS v4)  
**Design Baseline:** Industrial Minimalism evolving toward Progressive "Clear + Frosted" Liquid Glass

---

## 1. Shipped Baseline (Enrolled from Code-as-Truth)

The following capabilities are already implemented in the repository and MUST remain intact across all future vertical slices:

1. **Dynamic GitHub Projects Pipeline**
   - **Files:** `src/lib/github.js`, `src/app/api/projects/route.js`, `src/lib/portfolioDB.json`, `src/lib/Data.js`, `src/app/page.jsx`, `src/components/Projects.jsx`, `src/components/ProjectCard.jsx`, `src/components/ProjectDetails.jsx`
   - **Behavior:** Server-cached (`revalidate: 3600`) `/api/projects` endpoint fetches personal (`Huzoma`) and organization (`Beyound-Conversation`) GitHub repositories (with optional server-side `GITHUB_TOKEN`), deduplicates personal-over-org repos, merges remote `portfolio.json` narratives with `portfolioDB.json` and fallback narratives, and falls back gracefully to local `portfolioDB.json` / `Data.js` on GitHub errors or rate limits. Renders status badges (`Featured`, `Completed`, `In Progress`, `Incomplete`) and `next/image` cards with `imageError` recovery.

2. **Gemini 3.5 Flash Lite Co-Pilot**
   - **Files:** `src/components/Chatbot.jsx`, `src/app/api/chat/route.js`, `src/lib/gemini.js`, `src/lib/profile.js`
   - **Behavior:** Floating 24/7 recruiter assistant powered by `gemini-3.5-flash-lite` via direct REST API, grounded on `profileMarkdown` and live GitHub project context. Includes optimistic `<300ms` `"Drafting reply…"` feedback, `break-words` message bubbles preventing URL overflow, `messages.slice(1)` + turn-alternation normalization, `requestPendingRef` lock, and inline `Retry` recovery on error. (Supported by internal agent endpoints under `src/app/admin/agent/` and `src/app/api/agent/`.)

3. **Live-Syncing Google Docs CV Button**
   - **Files:** `src/components/Hero.jsx`, `src/components/Chatbot.jsx`
   - **Behavior:** Direct PDF export links (`?format=pdf`) to Uzoma's live Google Docs CV from both the Hero CTA group (`Download CV`) and the Chatbot footer (`Download Uzoma CV`).

4. **Mobile Breadcrumb Truncation**
   - **Files:** `src/components/ProjectDetails.jsx`
   - **Behavior:** Sticky project detail header uses `min-w-0 flex-1`, `shrink-0 whitespace-nowrap` on `SYSTEM / PROJECTS /`, and `truncate` on `{project.title}` paired with a `shrink-0` `< RETURN` button to prevent text wrapping or horizontal overflow at `375px` mobile width.

5. **Theme & Contact Foundation**
   - **Files:** `src/app/layout.jsx`, `src/app/page.jsx`, `src/app/globals.css`, `src/components/Navbar.jsx`, `src/components/TechStack.jsx`, `src/components/Contact.jsx`, `src/components/Footer.jsx`
   - **Behavior:** Class-based `.dark` theme toggle (`@custom-variant dark (&:is(.dark *));`), ambient radial background depth, 6-card `TechStack` grid, and Formspree-backed `Contact` form with submitting/success/error states.

---

## 2. Ordered Vertical Slices

| Slice | Status | Branch | Spec | Summary |
| :--- | :--- | :--- | :--- | :--- |
| **0001** | **Complete** | `feat/liquid-glass-ui` | [0001-liquid-glass-ui.md](../specs/0001-liquid-glass-ui.md) | Progressive "Clear + Frosted" Liquid Glass UI: Tailwind v4 `@utility` glass tokens (`glass-frosted`, `glass-rim`, `glass-lens`), Chromium-scoped SVG `<feDisplacementMap>` edge-bending refraction, Light/Dark contrast parity, and `prefers-reduced-transparency` fallbacks across `Navbar`, `Hero`, `ProjectCard`, and `Chatbot`. |
| **0002** | **Complete** | `feat/about-coming-soon` | [0002-about-coming-soon.md](../specs/0002-about-coming-soon.md) | Interactive HUD "About" Coming-Soon Page: Wire `Navbar.jsx` `About` navigation target (`#about`) to `AboutComingSoon.jsx` with `< RETURN` / `ESC` support, `[ RUN QUICK DIAGNOSTIC ]` telemetry cycler, escape actions (`< RETURN TO BASE`, `EXPLORE DEPLOYED WORK`, `ASK UZOMA'S CO-PILOT`), and Slice 0001 Liquid Glass styling. |
| **0003** | **Complete** | `feat/remove-background-grid` | [0003-remove-background-grid.md](../specs/0003-remove-background-grid.md) | Background Grid Removal & Glass Depth Tuning: Remove repeating background grid overlays (`page.jsx`, `Hero.jsx`) while preserving subtle ambient radial depth and Light/Dark Liquid Glass separation. |
| **0004** | **Complete** | `chore/resilient-github-modernize` | [0004-resilient-github-modernize.md](../specs/0004-resilient-github-modernize.md) | Resilient Server-Cached GitHub Boundary & Modernization: Route project fetching through `/api/projects` (`revalidate: 3600`) with three-tier local fallback (`portfolioDB.json` / `Data.js`), remove unused v3 `tailwind.config.js`, replace deprecated `next/image` `priority` with `preload`, and fix `ProjectDetails` `imageError` reset + hydration/accessibility diagnostics. |
| **0005** | **In Review** | `chore/resilient-github-modernize` | [0005-ux-polish-and-cta-clarity.md](../specs/0005-ux-polish-and-cta-clarity.md) | Simplify About, add verified footer links, show Lagos as the base, refine the availability status and Co-Pilot mark, and surface project actions with an honest deployment state. |
