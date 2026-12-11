# Spec 0003: Remove Background Grid & Tune Liquid Glass Surface Contrast

- **Slice ID:** `0003`
- **Branch:** `feat/remove-background-grid`
- **Status:** Active (Authorized for Autonomous Execution)
- **Governance:** Must comply with [`AGENTS.md`](../../AGENTS.md)

---

## 1. Code-as-Truth Grid Audit

Scanning all `.css`, `.js`, and `.jsx` files under `src/` identified two repeating grid overlays:
1. `src/app/page.jsx` (lines 107–110): Global fixed `40px × 40px` CSS `linear-gradient` grid (`opacity-[0.03] dark:opacity-[0.05]`).
2. `src/components/Hero.jsx` (line 62): Right-column portrait backdrop `20px × 20px` CSS `linear-gradient` grid (`opacity-[0.05]`).

No grid rules exist in `src/app/globals.css` or any other component.

---

## 2. Design Strategy: Grid-Free Ambient Depth & Surface Separation

Removing the hard 1px grid lines eliminates visual noise behind text and translucent cards, while preserving subtle ambient depth so **Frosted** (`glass-frosted`) and **Clear** (`glass-lens`) surfaces retain clear visual separation:

1. **Ambient Depth Layer (`src/app/page.jsx`):**
   - Replace the global fixed `40px` grid overlay with a zero-compositor-cost `pointer-events-none fixed inset-0` CSS `radial-gradient` ambient glow (soft upper-right blue aura `rgba(37, 99, 235, 0.06)` light / `0.10` dark + subtle lower-left cool slate/cyan tone). Uses pure CSS `background-image` without `filter: blur()` or `backdrop-filter`, adding **0** GPU blur layers at `375px`.
2. **Hero Portrait Column (`src/components/Hero.jsx`):**
   - Remove the `20px × 20px` grid overlay and use a subtle directional tonal gradient (`bg-linear-to-br from-slate-100 via-slate-100 to-blue-50/70 dark:from-[#0f0f0f] dark:via-[#111318] dark:to-[#0d1526]`) behind the framed portrait.
3. **Liquid Glass Contrast Tuning (`src/app/globals.css`):**
   - Slightly sharpen `--glass-frosted-border`, `--glass-rim-border`, `--glass-rim-highlight`, and `--glass-rim-shadow` in `:root` (Light) and `.dark` (Dark) so cards, `Navbar`, `AboutComingSoon`, and `Chatbot` maintain crisp edge definition against the cleaner grid-free canvas without sacrificing WCAG AA text contrast.

---

## 3. Approved File Scope (Slice 0003)
- `docs/specs/0003-remove-background-grid.md`
- `docs/scope/scope.md`
- `src/app/page.jsx`
- `src/components/Hero.jsx`
- `src/app/globals.css`

---

## 4. Verification Criteria
- Zero `linear-gradient(..., 1px, transparent 1px)` grid patterns remain anywhere in `src/`.
- Layout spacing (`min-h-screen`, `Hero`, `TechStack`, `Projects`, `Contact`, `AboutComingSoon`), animations, and `prefers-reduced-transparency` fallbacks remain intact.
- `npm run lint` and `npm run build` exit `0`.
