# Spec 0001: Progressive "Clear + Frosted" Liquid Glass UI

- **Slice ID:** `0001`
- **Branch:** `feat/liquid-glass-ui`
- **Status:** Draft — Awaiting User Approval (Do NOT edit `src/` until approved)
- **Governance:** Must comply with [`AGENTS.md`](../../AGENTS.md)

---

## 1. Objective & Visual Target

Evolve `my-portfolio`'s industrial minimalism aesthetic into a two-tier **"Clear + Frosted" Liquid Glass** system inspired by modern iOS glass surfaces:

1. **Frosted Tier (Base Diffusion):** Matches the frosted-card appearance—soft translucent fill, uniform backdrop diffusion (`blur()` + `saturate()`), subtle specular rim, and reliable contrast for text-heavy containers (`Navbar`, `ProjectCard`, `Chatbot` panel, `Hero` secondary CTA).
2. **Clear Tier (iOS Edge-Bending Refraction):** Matches the clear iOS-style refraction appearance—high-clarity optical core with crisp specular rim highlights and localized edge-bending refraction (`<feDisplacementMap>`) that bends underlying grid/content along the element perimeter. Applied selectively to high-leverage floating/status pills (`Hero` availability badge, `Chatbot` launcher button) on capable Chromium browsers, and gracefully falling back to **Frosted** elsewhere.

---

## 2. Architectural Trade-Offs: Cross-Browser Frosted vs. Chromium Clear

### 2.1 Why Standard CSS `backdrop-filter: blur()` Works Cross-Browser for Frosted
- `backdrop-filter: blur(...) saturate(...)` (paired with `-webkit-backdrop-filter`) is hardware-accelerated in Chromium (Blink), Safari (WebKit), and Firefox (Gecko).
- It requires no external pixel-displacement map, composites predictably in GPU render passes, and degrades cleanly when `@media (prefers-reduced-transparency: reduce)` disables `backdrop-filter`.
- Therefore, **Frosted** (`glass-frosted` + `glass-rim`) is the universal baseline layer guaranteed across all browsers and viewports.

### 2.2 Why Optical Edge-Bending ("Clear") Requires Scoped Inline SVG `<feDisplacementMap>`
- Pure CSS `backdrop-filter` only supports standard filter functions (`blur`, `saturate`, `brightness`, `contrast`); it cannot perform non-linear spatial refraction (bending pixels radially near an element's edges like curved glass).
- Spatial pixel warping of the backdrop requires an inline SVG `<filter id="liquid-glass-refract">` combining a radial/edge displacement gradient (`<feImage>` or `<feTurbulence>` / radial map) with `<feDisplacementMap in="SourceGraphic" ... scale="..." xChannelSelector="R" yChannelSelector="G" />`, applied via `backdrop-filter: url(#liquid-glass-refract) blur(...) saturate(...)`.
- **Browser Engine Reality & Progressive Scoping:**
  - **Chromium (Chrome / Edge / Arc / Brave):** Executes inline SVG `url(#...)` filters directly inside `backdrop-filter`, producing genuine edge-bending refraction over live DOM content underneath.
  - **Safari (WebKit) & Firefox (Gecko):** Either fail to pass backdrop pixels into SVG `<feDisplacementMap>` or drop the entire `backdrop-filter` declaration when `url(#...)` is included—leaving an unblurred, hard-to-read transparent box.
  - **Why `@supports` Alone Is Insufficient:** While `@supports (backdrop-filter: url(#liquid-glass-refract))` checks syntax parsing, Firefox and Safari often pass syntax checks for `url()` while failing to sample the backdrop at runtime.
  - **Mitigation Strategy:**
    1. Define the base `glass-lens` rule using standard `@supports (backdrop-filter: blur(1px))` (or `-webkit-backdrop-filter: blur(1px)`) so **all browsers** immediately receive a polished Frosted + Specular Rim (`glass-frosted` + `glass-rim`) baseline.
    2. Gate the SVG `backdrop-filter: url(#liquid-glass-refract)` override behind BOTH `@supports (backdrop-filter: url(#liquid-glass-refract))` AND a lightweight Chromium/Blink capability attribute (`html[data-liquid-refract="true"]`, set once client-side when Blink engine + non-reduced-transparency + non-reduced-motion are confirmed).
    3. Result: Chromium users see true Clear edge-bending refraction; Safari and Firefox users see crisp Frosted + Specular Rim glass with zero broken transparency.

---

## 3. Token & Component Contract

### 3.1 Verified Tailwind CSS v4 `@utility` Tokens (`src/app/globals.css`)

All glass styling MUST live in `src/app/globals.css` as Tailwind CSS v4 `@utility` classes backed by `:root` / `.dark` CSS custom properties—no scattered inline `backdrop-filter` or `filter` hacks in JSX.

| Utility Class | Visual Role | Light Mode Behavior | Dark Mode (`.dark`) Behavior | Reduced Transparency Fallback |
| :--- | :--- | :--- | :--- | :--- |
| `glass-frosted` | Universal Frosted base diffusion | `rgba(248, 250, 252, 0.78)` fill + `blur(16px) saturate(160%)` + subtle hairline border `rgba(15, 23, 42, 0.08)` | `rgba(18, 18, 18, 0.76)` fill + `blur(16px) saturate(160%)` + subtle hairline border `rgba(255, 255, 255, 0.12)` | `backdrop-filter: none`; high-opacity `rgba(248, 250, 252, 0.97)` / `rgba(18, 18, 18, 0.97)` |
| `glass-rim` | Specular edge highlight & depth border | Inset top/left highlight (`inset 0 1px 0 rgba(255, 255, 255, 0.85)`) + crisp outer hairline + soft ambient elevation shadow | Inset top/left highlight (`inset 0 1px 0 rgba(255, 255, 255, 0.18)`) + subtle inner edge glow + deep elevation shadow | Preserves crisp 1px solid hairline border and removes translucent glow artifacts |
| `glass-lens` | Progressive Clear optical edge-bending layer | High-clarity fill (`rgba(255, 255, 255, 0.36)`) + `glass-rim` + Chromium-gated `backdrop-filter: url(#liquid-glass-refract) blur(3px) saturate(175%)`; degrades to `glass-frosted` outside Chromium | High-clarity fill (`rgba(255, 255, 255, 0.08)`) + `glass-rim` + Chromium-gated `backdrop-filter: url(#liquid-glass-refract) blur(3px) saturate(175%)`; degrades to `glass-frosted` outside Chromium | `backdrop-filter: none`; solid/near-opaque pill fill preserving >= 4.5:1 text contrast |

> **Global Transition Guard (`src/app/globals.css`):** Retain the existing `*, *::before, *::after` transition rule for `background-color, border-color, color, fill, stroke`, and explicitly avoid transitioning `backdrop-filter` or `filter` globally to prevent compositor thrashing on theme toggle or scroll.

### 3.2 SVG Refraction Host (`src/components/LiquidGlassFilter.jsx` mounted in `src/app/layout.jsx`)
- Render one hidden, `aria-hidden="true"` `<svg className="pointer-events-none fixed h-0 w-0 opacity-0">` containing `<defs><filter id="liquid-glass-refract" ...>` with a smooth edge-bevel `<feImage>` displacement map + `<feDisplacementMap>` (and zero visual footprint).
- A lightweight `useEffect` sets `document.documentElement.dataset.liquidRefract = 'true'` only when running on Chromium/Blink and neither `prefers-reduced-transparency: reduce` nor `prefers-reduced-motion: reduce` is active.

### 3.3 Component Surface Mapping

| Component | Target Surface(s) | Applied Utilities | Preserved Invariants & Notes |
| :--- | :--- | :--- | :--- |
| **`src/components/Navbar.jsx`** | 1. Fixed top bar `<nav>` (replacing `bg-slate-50/90 dark:bg-[#121212]/95 ... backdrop-blur-sm`)<br>2. Mobile dropdown drawer (`isMenuOpen`) | `glass-frosted glass-rim` | Keep fixed `h-20`, `z-50`, grid-cell borders, and `#about` link intact (for Slice 0002). Add `aria-label` to theme toggle & menu buttons and `focus-visible` rings on links/buttons. Do NOT apply `backdrop-filter` to individual nav links inside `<nav>`. |
| **`src/components/Hero.jsx`** | 1. `"Available for hire"` status badge (replacing `backdrop-blur-sm`)<br>2. `"Download CV"` secondary CTA anchor (`bg-slate-50 dark:bg-white/5`)<br>3. Right-column portrait frame container | 1. `glass-lens` (Clear pill on Chromium, Frosted fallback)<br>2. `glass-frosted glass-rim`<br>3. `glass-rim` | Preserve the live-syncing Google Docs CV `href` untouched. Keep primary `"View Projects"` CTA solid `bg-blue-600` for primary visual hierarchy and >= 4.5:1 white text contrast. Add `focus-visible` ring tokens to both CTAs. |
| **`src/components/ProjectCard.jsx`** *(+ **`src/components/Projects.jsx`**)* | 1. Card root container (replacing `bg-slate-50 dark:bg-[#121212]`)<br>2. Category pill overlay (`{project.category}`) | 1. `glass-frosted glass-rim`<br>2. `bg-blue-600/90 glass-rim` (solid-tinted contrast guarantee; no extra `backdrop-filter`) | **Code-as-Truth Alignment:** Currently `Projects.jsx` defines an inline `ProjectCard` instead of importing `src/components/ProjectCard.jsx`. Slice 0001 will unify `Projects.jsx` to import `ProjectCard.jsx`, merging `ProjectCard.jsx`'s `imageError` fallback with `Projects.jsx`'s dynamic `project.status` indicator (`Featured`, `Completed`, `In Progress`, `Incomplete`). Convert card trigger to semantic `<button>` or keyboard-accessible `role="button"` + `tabIndex={0}` + `onKeyDown` (`Enter`/`Space`) with `focus-visible` ring. |
| **`src/components/Chatbot.jsx`** | 1. Floating `"Ask Uzoma AI"` launcher button<br>2. Chat window panel (replacing `bg-slate-900/95 dark:bg-[#0f0f0f]/95 backdrop-blur-md`)<br>3. Suggestion chips & AI Agent message bubbles | 1. `glass-lens` over deep blue translucent tint (`bg-blue-600/85`)<br>2. `glass-frosted glass-rim` (theme-aware Light/Dark or high-contrast dark frosted)<br>3. `glass-rim` border highlights ONLY (zero nested `backdrop-filter`) | **Strict HCI Invariants:** Preserve `<300ms` pending user bubble + `role="status"` `"Drafting reply…"` indicator, `requestPendingRef` lock, `resetChat` disabled guard, `messages.slice(1)` history slice, `break-words` bubbles, and inline `role="alert"` `"Couldn't get a reply."` + `Retry` button. Preserve `aria-label="Send message"` and add `aria-label` + `focus-visible` rings to Reset/Close/Toggle buttons. |

### 3.4 Approved File Scope for Implementation Phase (Slice 0001)
Only the following files may be edited or created once this spec is approved:
- `src/app/globals.css`
- `src/app/layout.jsx` (to mount `LiquidGlassFilter` once)
- `src/components/LiquidGlassFilter.jsx` (new, single SVG filter + capability detection)
- `src/components/Navbar.jsx`
- `src/components/Hero.jsx`
- `src/components/ProjectCard.jsx`
- `src/components/Projects.jsx` (import unified `ProjectCard` instead of duplicated inline copy)
- `src/components/Chatbot.jsx`

*(Out of scope for Slice 0001: `ProjectDetails.jsx`, `TechStack.jsx`, `Contact.jsx`, `Footer.jsx`, `src/lib/*`, `src/app/api/*`, `src/app/admin/*`.)*

---

## 4. Edge Cases & Performance Budget

### 4.1 Light Mode vs. Dark Mode Legibility
- **Light Mode Challenge:** Over bright `bg-slate-50` (`#f8fafc`) and architectural grid lines, overly transparent glass (`< 65%` alpha) can wash out `text-slate-600` (`#475569`) or `text-blue-600` (`#2563eb`).
  - **Contract:** `glass-frosted` in Light Mode uses `>= 0.78` alpha (`rgba(248, 250, 252, 0.78)`) and dark-neutral text (`text-slate-900` / `text-slate-700`). On `glass-lens` pills, text stays high-contrast (`text-blue-700` on light `"Available for hire"` pill; `text-white` over `bg-blue-600/85` on `"Ask Uzoma AI"` launcher).
- **Dark Mode Challenge:** Over `#121212` with `opacity-[0.05]` grid lines, pure black glass loses separation between cards and background.
  - **Contract:** `glass-frosted` in Dark Mode uses `rgba(22, 22, 26, 0.74)` paired with `glass-rim`'s `inset 0 1px 0 rgba(255, 255, 255, 0.18)` top-edge specular highlight so cards remain visibly elevated above `#121212`.
- **Chatbot Light Mode Parity:** Currently `Chatbot.jsx` hardcodes `bg-slate-900/95` / `bg-slate-900` footer even in Light Mode. In Slice 0001, `Chatbot.jsx` MUST maintain >= `4.5:1` contrast across every message bubble, timestamp, suggestion chip, input placeholder, `"Drafting reply…"` status text, and `"Retry"` link in both Light and Dark themes (either via theme-adaptive `glass-frosted` light/dark surfaces with paired text tokens, or high-contrast dark frosted panel with light/dark rim tokens—explicitly verified against WCAG AA in both modes).

### 4.2 `@media (prefers-reduced-transparency: reduce)` & Reduced Motion
- When `prefers-reduced-transparency: reduce` matches:
  - `glass-frosted`, `glass-lens` disable `backdrop-filter: none !important` and `url(#...)`.
  - Background opacity increases to `0.97` (`rgba(248, 250, 252, 0.97)` light / `rgba(18, 18, 18, 0.97)` dark; `bg-blue-600` solid on launcher).
  - `glass-rim` preserves crisp `1px` borders without specular blur halo.
- When `prefers-reduced-motion: reduce` matches:
  - Hover scale/translate transitions (`hover:scale-105`, `group-hover:-translate-y-1`) and `animate-pulse` / `animate-ping` dots are suppressed or use Tailwind's `motion-safe:` prefix (matching the existing `motion-safe:animate-bounce` pattern in `Chatbot.jsx`).

### 4.3 Mobile (`375px`) Performance Budget & Layer Cap
- **Simultaneous `backdrop-filter` Cap (`<= 4` per viewport):**
  - At `375px` mobile width, at most **4** `backdrop-filter` composited layers may be simultaneously visible in the viewport:
    1. Fixed `Navbar` (`1` layer)
    2. Floating `Chatbot` launcher OR open `Chatbot` panel (`1` layer)
    3. At most `1–2` visible `ProjectCard`s (or `Hero` status pill + `"Download CV"` CTA) in the fold.
- **Zero Nested `backdrop-filter` Rule:** Inner elements inside `Navbar`, `ProjectCard`, or `Chatbot` (message bubbles, suggestion chips, category badges, `Chatbot` header/footer bars) MUST NOT apply their own `backdrop-filter`. They use non-blurred translucent fills + `glass-rim` borders inside the single parent glass layer.
- **SVG Refraction Cap:** `glass-lens` (`url(#liquid-glass-refract)`) is restricted exclusively to small, fixed-size accent controls (`Hero` `"Available for hire"` badge and `Chatbot` floating toggle button)—never on scrolling full-width headers or repeating `ProjectCard` grids—ensuring smooth `60fps` touch scrolling at `375px` width.

---

## 5. Verifiable Acceptance Criteria

1. **Token Verification:** `src/app/globals.css` defines `@utility glass-frosted`, `@utility glass-rim`, and `@utility glass-lens` with valid Tailwind CSS v4 syntax and zero build warnings.
2. **Progressive Rendering Parity:**
   - In **Chromium** (Desktop & 375px mobile emulation): `Hero` availability badge and `Chatbot` launcher display Clear edge-bending refraction (`data-liquid-refract="true"` active); `Navbar`, `Hero` CV button, `ProjectCard`s, and `Chatbot` panel display Frosted + Specular Rim glass.
   - In **Non-Chromium / Fallback** (`data-liquid-refract` unset, e.g., Safari/Firefox behavior): `glass-lens` cleanly renders Frosted + Specular Rim without invisible/unblurred background regressions.
3. **Reduced Transparency Verification:** Emulating `prefers-reduced-transparency: reduce` in DevTools removes `backdrop-filter` across all glass utilities and renders `>= 97%` opaque surfaces with readable contrast.
4. **WCAG AA Contrast & Keyboard Accessibility:**
   - All text and interactive UI borders in `Navbar`, `Hero`, `ProjectCard`, and `Chatbot` pass WCAG AA (`>= 4.5:1` text, `>= 3:1` UI) in both Light and Dark themes.
   - Keyboard-only Tab navigation reaches every link, theme button, CV link, `ProjectCard`, and `Chatbot` control with visible `:focus-visible` rings and accurate `aria-label`s.
5. **HCI Chatbot & Portfolio Integrity:**
   - Sending a message in `Chatbot` renders the user bubble and `"Drafting reply…"` (`role="status"`) in `< 300ms`.
   - Simulating `/api/chat` failure shows `role="alert"` (`"Couldn't get a reply."`) and clicking `Retry` successfully resends the exact pending message.
   - `Projects.jsx` renders all dynamic GitHub projects with status badges (`Featured`, `Completed`, `In Progress`, `Incomplete`) and `imageError` fallback without layout shift or horizontal overflow at `375px`.
6. **Build & Lint Gates:** `npm run lint` and `npm run build` exit `0` inside `c:\Users\PC\Documents\my-portfolio\my-portfolio`.

---

## 6. Ordered Build Milestones (Post-Approval)

1. **M1 — Glass Tokens & Refraction Host:** Add `@utility glass-frosted`, `@utility glass-rim`, `@utility glass-lens`, theme variables, and `prefers-reduced-transparency` rules to `src/app/globals.css`; create `src/components/LiquidGlassFilter.jsx` and mount it in `src/app/layout.jsx`.
2. **M2 — Navigation & Hero Surfaces:** Apply `glass-frosted` / `glass-rim` / `glass-lens` and `aria-label` + `focus-visible` enhancements to `src/components/Navbar.jsx` and `src/components/Hero.jsx`.
3. **M3 — Unified ProjectCard Surface:** Unify `src/components/ProjectCard.jsx` (preserving `imageError` fallback + `project.status` badge + keyboard accessibility + `glass-frosted glass-rim`) and update `src/components/Projects.jsx` to consume it.
4. **M4 — Chatbot Glass & HCI Preservation:** Apply `glass-lens` (launcher) and `glass-frosted glass-rim` (panel, Light/Dark contrast-verified) to `src/components/Chatbot.jsx` while verifying `<300ms` pending feedback, `Retry` recovery, and `break-words`.
5. **M5 — Verification & Commit:** Run `npm run lint` and `npm run build`; verify `375px` mobile layout, Light/Dark contrast, `prefers-reduced-transparency`, and Chromium vs. non-Chromium fallback; commit on `feat/liquid-glass-ui`.
