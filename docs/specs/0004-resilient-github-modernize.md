# Spec 0004: Brownfield Diagnostic, Resilient GitHub Boundary & Next.js 16 / React 19 / Tailwind v4 Modernization

- **Slice ID:** `0004`
- **Branch:** `chore/resilient-github-modernize` (branched from `feat/remove-background-grid`)
- **Status:** Active (Authorized for Autonomous Execution)
- **Governance:** Must comply with [`AGENTS.md`](../../AGENTS.md)
- **Read-Only Data Guardrail:** `src/lib/portfolioDB.json`, `src/lib/Data.js`, and `.env.local` are strictly read-only source-of-truth files.

---

## 1. Brownfield Diagnostic Audit Findings

### 1.1 Runtime Bugs & HCI Invariant #2 Gaps
1. **Unauthenticated Client-Side GitHub Fetch & Failure Crash (`src/lib/github.js:44–154`, `src/app/page.jsx:52`):**
   - `page.jsx` invokes `fetchGitHubProjects()` directly in the browser without caching or authentication, hitting `api.github.com` (60 req/hr unauthenticated limit) plus per-repo `raw.githubusercontent.com` requests.
   - Line 48 throws `new Error('Failed to fetch personal projects')` on `403` rate-limits or `5xx` responses; the outer `catch` returns `[]`, silently wiping the Selected Work grid without local fallback.
2. **Uncached Server GitHub Calls in Chat Route (`src/app/api/chat/route.js:19`):**
   - Calls uncached `fetchGitHubProjects()` on every `POST /api/chat` request, compounding rate-limit risk and response latency.
3. **Stale `imageError` State Across Project Navigation (`src/components/ProjectDetails.jsx:13`, `src/app/page.jsx:122`):**
   - Clicking `Initialize Next Project` swaps the `project` prop while keeping `<ProjectDetail>` mounted. If the previous project triggered `setImageError(true)`, the next project inherits `imageError === true` and displays the placeholder even when its `imageDetail` asset is valid. Fix by keying `<ProjectDetail key={selectedProject.id} ... />` in `page.jsx` and ensuring `type="button"` + `focus-visible` rings on `< RETURN` and `Initialize Next Project`.
4. **Initial Hydration Theme Sync (`src/app/layout.jsx:11–12`):**
   - `<html>` lacks default `dark` class and `suppressHydrationWarning`, causing `<Chatbot />` (mounted outside `<main>`) to render Light Mode tokens on first paint before `page.jsx`'s `useEffect` adds `dark` to `<html>`.
5. **Form Label Binding & Error Announcement (`src/components/Contact.jsx:80–130`):**
   - `<label>` elements lack `htmlFor`/`id` association with `<input>` / `<textarea>`, and `status === 'error'` lacks `role="alert"` / `focus-visible` ring styling.

### 1.2 Deprecated APIs & Legacy Config Audit (Next.js 16 / React 19 / Tailwind CSS v4)
1. **Unused Legacy Tailwind v3 Config (`tailwind.config.js`):**
   - Root `tailwind.config.js` uses v3 `module.exports` with obsolete `./components/...` paths (missing `./src/`) and redundant `theme.extend.fontFamily` (`--font-inter`, `--font-jetbrains-mono`). Active styling uses `@tailwindcss/postcss` (`postcss.config.mjs`) and Tailwind v4 `@import "tailwindcss";` + `@theme inline` in `src/app/globals.css`. Action: migrate/preserve font tokens in `src/app/globals.css` (`@theme inline`) and remove `tailwind.config.js`.
2. **Deprecated `next/image` `priority` Prop (`src/components/Hero.jsx:74`):**
   - Next.js 16.1.6 deprecates `priority` on `<Image>` (`@deprecated Use preload prop instead.` in `next/dist/shared/lib/get-img-props.d.ts`). Replace `priority` with `preload` and add responsive `sizes` on all `fill` `<Image>` instances (`Hero.jsx`, `ProjectCard.jsx`, `ProjectDetails.jsx`).
3. **Legacy Tailwind v3 Class Names (`src/components/Chatbot.jsx:147,230`, `src/components/TechStack.jsx:30`):**
   - Replace `flex-grow` with Tailwind v4 `grow` and `aspect-[4/5]` with `aspect-4/5` (matching `ProjectCard.jsx`'s `aspect-4/3`).
4. **React 19 & Next.js 16 Request API Check (Audited Clean):**
   - Scanned all `.js`/`.jsx` files under `src/`: zero `forwardRef` wrappers, zero redundant `useMemo`/`useCallback` hooks (project uses `reactCompiler: true`), and zero unawaited `params`/`searchParams`/`cookies`/`headers` route signatures.

---

## 2. Milestone 1: Resilient Server-Cached GitHub Boundary

1. **Server-Cached Pipeline (`src/lib/github.js`):**
   - Add server-only optional `Authorization: Bearer ${process.env.GITHUB_TOKEN}` header (plus `Accept: application/vnd.github+json` and `User-Agent`).
   - Cache GitHub fetches with Next.js Data Cache (`next: { revalidate: 3600 }`) and bounded `AbortSignal.timeout(6000)` per request so hung upstreams cannot stall SSR or `/api/chat`.
   - **Three-Tier Failure Recovery:**
     - **Tier 1:** Live GitHub personal (`Huzoma`) + org (`Beyound-Conversation`) repos merged with remote `portfolio.json`, `portfolioDB.json`, and `projectNarratives`.
     - **Tier 2:** If personal or org GitHub fetch returns `403` rate-limit, `404`, `5xx`, or times out, log a descriptive `console.warn` including the HTTP status (never throw an uncaught `Error`) and synthesize normalized fallback projects from read-only `src/lib/portfolioDB.json` (plus `src/lib/Data.js` template metadata if needed) matching the exact schema expected by `ProjectCard.jsx`, `ProjectDetails.jsx`, and `/api/chat/route.js`.
     - **Tier 3:** Client (`src/app/page.jsx`) fetches `/api/projects`; if `/api/projects` fails at the network layer, surface an inline `role="alert"` recovery banner with a `Retry` button rather than an empty dead-end grid.
2. **Cached Route Handler (`src/app/api/projects/route.js`):**
   - `GET` handler calling server-side `fetchGitHubProjects()` and returning a fresh `NextResponse.json({ projects, source }, { status: 200 })` (never forwarding raw upstream headers).
3. **Consumers:**
   - `src/app/page.jsx` fetches `/api/projects` instead of calling `api.github.com` from the browser.
   - `src/app/api/chat/route.js` calls the server-cached `fetchGitHubProjects()` directly.

---

## 3. Milestone 2: Next.js 16 / React 19 / Tailwind v4 Modernization & Bug Fixes

- Remove obsolete `tailwind.config.js` after ensuring `--font-inter` / `--font-jetbrains-mono` remain mapped cleanly in `src/app/globals.css`.
- Replace deprecated `priority` with `preload` in `src/components/Hero.jsx` and add `sizes` to `fill` `<Image>` elements in `Hero.jsx`, `ProjectCard.jsx`, and `ProjectDetails.jsx`.
- Fix `ProjectDetails.jsx` stale `imageError` across `onNext` transitions (`key={selectedProject.id}` in `page.jsx`), add `type="button"` and `focus-visible` rings.
- Fix `layout.jsx` initial `.dark` hydration alignment (`className="dark"` + `suppressHydrationWarning`).
- Bind `htmlFor`/`id` labels and `role="alert"` error feedback in `src/components/Contact.jsx`.
- Update `flex-grow` → `grow` in `Chatbot.jsx` and `TechStack.jsx` (`aspect-[4/5]` → `aspect-4/5`).
- Sync `docs/scope/scope.md` and `AGENTS.md` to document `/api/projects`, three-tier fallback recovery, and Next 16 / Tailwind v4 idioms.

---

## 4. Acceptance Criteria
- `src/lib/portfolioDB.json`, `src/lib/Data.js`, and `.env.local` remain completely unmodified (`git diff` empty for those paths).
- `GET http://localhost:3000/api/projects` returns HTTP `200` JSON with valid normalized project entries (even if GitHub API is rate-limited or offline).
- `npm run lint` and `npm run build` exit `0` with zero deprecation warnings.
- `git status` is clean on `chore/resilient-github-modernize`.
