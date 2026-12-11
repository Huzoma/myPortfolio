# Spec 0002: Interactive HUD "About" Coming-Soon View

- **Slice ID:** `0002`
- **Branch:** `feat/about-coming-soon`
- **Status:** Active (Authorized for Autonomous Execution)
- **Governance:** Must comply with [`AGENTS.md`](../../AGENTS.md) and reuse Slice 0001 Liquid Glass tokens (`glass-frosted`, `glass-rim`, `glass-lens`)

---

## 1. Objective & Navigation Integration

Wire the existing `About` navigation target (`#about` in `src/components/Navbar.jsx`) to an interactive, humorous HUD "Coming Soon" view (`src/components/AboutComingSoon.jsx`) matching `src/components/ProjectDetails.jsx`'s overlay/breadcrumb pattern (`< RETURN` + `ESC` keyboard shortcut) and Slice 0001's Progressive Liquid Glass aesthetic.

---

## 2. Content & Interactive Contract

### 2.1 Sticky HUD Breadcrumb Header
- Mirrors `ProjectDetails.jsx` mobile breadcrumb truncation (`min-w-0 flex-1`, `shrink-0 whitespace-nowrap` prefix, `truncate` title) using `glass-frosted glass-rim` (zero nested `backdrop-filter`).
- Left breadcrumb: `SYSTEM / ABOUT / COMPILING...`
- Right button: `< RETURN` with `ESC` keycap hint (`hidden md:inline-block`), triggering `onClose`.

### 2.2 Main Liquid Glass HUD Card (`glass-frosted glass-rim`)
- **Status Tag (`glass-lens`):** `SYS_MODULE: ABOUT_UZO // STATUS: COMPILING...`
- **Headline:** `STILL REFACTORING MY ORIGIN STORY.`
- **Body Copy:**
  > Turns out summarizing years of late-night debugging, architectural rabbit holes, and coffee-fueled deployments takes longer than spinning up a microservice. Instead of shipping a rushed wall of buzzwords, I'm currently linting my bio for maximum signal and zero fluff.

### 2.3 Interactive Novelty (`[ RUN QUICK DIAGNOSTIC ]`)
- Client-side synchronous button (`< 16ms` instant React state update) cycling through **3 witty system-telemetry facts** about Uzoma:
  1. `TELEMETRY_01 // BUILD_RUNTIME`: Powered by Next.js, Tailwind CSS, and an unreasonable tolerance for 2:00 AM edge cases.
  2. `TELEMETRY_02 // CAFFEINE_TO_COMMIT`: Converts espresso shots into clean TypeScript/React components with ~99.4% fewer console logs in prod.
  3. `TELEMETRY_03 // DEPLOYMENT_HABIT`: Refuses to call a UI "done" until it survives 375px mobile viewports and a strict linter pass.
- Output container uses `aria-live="polite"` and `glass-rim` (without nested `backdrop-filter`) so each click immediately announces and displays the active telemetry readout (`DIAGNOSTIC 01/03`..`03/03`).

### 2.4 Escape Actions
1. **`< RETURN TO BASE`** — closes the About HUD and returns to the main portfolio view.
2. **`EXPLORE DEPLOYED WORK`** — closes the About HUD and scrolls smoothly to `#work`.
3. **`ASK UZOMA'S CO-PILOT`** — dispatches `window.dispatchEvent(new CustomEvent('uzo:open-chatbot'))`, listened to by `src/components/Chatbot.jsx`, opening the Gemini Co-Pilot drawer immediately.

---

## 3. Approved File Scope (Slice 0002)
- `docs/specs/0002-about-coming-soon.md`
- `docs/scope/scope.md`
- `src/components/AboutComingSoon.jsx` (new)
- `src/app/page.jsx` (wire `showAbout` state, `#about` hash sync, `onOpenAbout`, `onExploreWork`)
- `src/components/Navbar.jsx` (wire `About` link to `onOpenAbout`, active state, and clean view reset when clicking `Work` / `Stack` / `Contact`)
- `src/components/Chatbot.jsx` (add `'uzo:open-chatbot'` window event listener to open chat drawer)

---

## 4. Accessibility, Contrast & Performance Invariants
- **WCAG AA Contrast:** All HUD labels, body copy, telemetry readouts, and buttons maintain `>= 4.5:1` contrast in both Light (`bg-slate-50`) and Dark (`bg-[#121212]`) themes.
- **Layer Cap (`375px` mobile):** Only the sticky HUD top bar (`glass-frosted`), main HUD card (`glass-frosted`), status pill (`glass-lens`), and floating `Chatbot` button/panel (`<= 4` simultaneous `backdrop-filter` layers) use backdrop filters.
- **Keyboard & Motion:** `ESC` closes the About HUD; all interactive buttons have visible `:focus-visible` rings; pulse/hover animations use `motion-safe:`.
