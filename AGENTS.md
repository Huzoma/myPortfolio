# AGENTS.md — Portfolio Engineering & HCI Governance Rulebook

This file defines non-negotiable engineering, accessibility, and scope invariants for `my-portfolio` (Next.js 16 + React 19 + Tailwind CSS v4). All contributors and coding agents MUST inspect and follow these rules before modifying code.

---

## 1. Instantaneous Perception & Feedback
- **Sub-300ms Pending States:** Every asynchronous user action MUST trigger immediate visual feedback (`< 300ms`, ideally synchronous on the click/submit event) before network I/O completes.
  - **`src/components/Chatbot.jsx`:** Preserve `setPendingMessage({ text, failed: false })` and the `role="status"` `"Drafting reply…"` indicator so the user's message and typing indicator appear instantaneously on send.
  - **`src/components/Contact.jsx`:** Preserve immediate transition to `status === 'submitting'` (`Loader2` spinner + `"TRANSMITTING..."` label) on form submission.
  - **`src/app/page.jsx`:** Preserve the `role="status"` `"Initializing System Data..."` loading state while `/api/projects` resolves.

## 2. Honest Controls & Failure Recovery
- **Explicit Error Boundaries & Recovery:** Never swallow errors silently into a dead-end UI or fake success state.
  - **`src/lib/github.js` & `src/app/api/projects/route.js`:** Preserve the server-cached (`revalidate: 3600`) three-tier GitHub boundary—never call `api.github.com` directly from browser client components, never throw uncaught errors on GitHub `403`/`404`/`5xx`/timeouts (log `console.warn` and serve normalized fallback projects from `portfolioDB.json` / `Data.js`), and preserve `page.jsx`'s `role="alert"` + `Retry` recovery if `/api/projects` fails at the network layer.
  - **`src/components/Chatbot.jsx` & `src/app/api/chat/route.js`:** Preserve `requestPendingRef` concurrency locking, `resetChat` disabled guard while `isLoading`, safe history slicing (`messages.slice(1)`), and the inline `role="alert"` (`"Couldn't get a reply."`) + `Retry` button (`handleSend(pendingMessage.text)`).
  - **`src/lib/gemini.js`:** Preserve `generateChatResponse` turn-alternation normalization and empty-response rejection so invalid chat histories never break the Gemini API contract.
  - **`src/components/Contact.jsx`:** Preserve `'error'` state feedback (`role="alert"` + `"ERROR - TRY AGAIN"`) and `htmlFor`/`id` label bindings allowing immediate resubmission without losing form inputs.
  - **`src/components/ProjectCard.jsx` & `src/components/ProjectDetails.jsx`:** Preserve `imageError` fallback rendering and `key={selectedProject.id}` on `<ProjectDetail>` in `src/app/page.jsx` so navigating between projects resets `imageError` cleanly.

## 3. Directory & Sandbox Boundary
- **Workspace Root:** Execute all terminal commands (`npm run dev`, `npm run build`, `npm run lint`, `git`, etc.) strictly inside the inner `my-portfolio` directory containing `package.json` (`c:\Users\PC\Documents\my-portfolio\my-portfolio`).
- **No Unapproved Side Effects:** Do not write project artifacts outside the repository workspace, and do not modify environment secrets (`.env.local`) or unrelated configuration files.

## 4. Design Token & Accessibility Integrity
- **UI Design Skill:** Read and apply [UI Craft and Design Principles](.agents/skills/ui-craft-and-design-principles/SKILL.md) before UI design, component refinement, or visual hierarchy work.
- **Tailwind CSS v4 Tokens:** Define reusable glass and surface utilities via verified `@utility` directives and CSS custom properties in `src/app/globals.css` (which uses `@import "tailwindcss";`, `@theme inline`, and `@custom-variant dark (&:is(.dark *));`). Do NOT scatter ad-hoc inline `backdrop-filter` or SVG `filter` hacks across JSX components.
- **WCAG AA Contrast:** Maintain at least `4.5:1` contrast for normal/mono body text and `3:1` for large headings and essential UI boundaries across both Light (`bg-slate-50`) and Dark (`bg-[#121212]`) themes.
- **Reduced Transparency & Motion:** Every translucent or refractive surface MUST honor `@media (prefers-reduced-transparency: reduce)` with a high-opacity (`>= 95%`) fallback and `backdrop-filter: none`. Respect `prefers-reduced-motion: reduce` for animations and hover transforms.
- **Keyboard Focus & ARIA Semantics:** Preserve all existing `aria-label`, `role="status"`, `role="alert"`, `aria-hidden`, and `outline-ring/50` focus rules. Any interactive control modified in a slice (buttons, links, clickable cards) MUST maintain visible `:focus-visible` focus rings and descriptive accessible names.

## 5. Scoped Changes & Code-as-Truth Discipline
- **Slice-Only Edits:** Modify ONLY the files explicitly listed in the active spec under `docs/specs/`. Never perform unrequested global refactors.
- **Read-Only Source Data:** Never delete, overwrite, or corrupt `src/lib/portfolioDB.json`, `src/lib/Data.js`, or `.env.local` during refactoring slices.
- **Verify Against Code-as-Truth:** Always read target files before proposing or applying edits. Known codebase realities to respect:
  - `src/components/Projects.jsx` consumes the unified `src/components/ProjectCard.jsx` (with both `project.status` badges and `imageError` fallback).
  - `src/components/Navbar.jsx` wires `#about` to `src/components/AboutComingSoon.jsx` via `src/app/page.jsx`.
  - Tailwind CSS v4 is configured exclusively via `@tailwindcss/postcss` and `@theme inline` / `@utility` in `src/app/globals.css` (do not reintroduce a v3 `tailwind.config.js`). Use v4 `grow` / `aspect-4/5` and Next.js 16 `<Image preload />` (never deprecated `priority`).
  - `src/app/globals.css` defines a global color transition rule (`*, *::before, *::after`); keep expensive properties (`backdrop-filter`, `filter`) excluded from global wildcard transitions.
  - Always verify builds with `npm run build` (and `npm run lint`) after completing any code slice.
