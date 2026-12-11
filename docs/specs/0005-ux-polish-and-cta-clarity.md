# Slice 0005 — UX Polish and CTA Clarity

Implement and review this slice on `chore/resilient-github-modernize`. Apply the portfolio governance rules and the UI design skill to the existing Liquid Glass surfaces. [AGENTS.md](../../AGENTS.md) · [UI Craft and Design Principles](../../.agents/skills/ui-craft-and-design-principles/SKILL.md)

## Changes

1. Keep the About headline, body copy, and frosted glass card. Remove the diagnostics, module badge, and extra card actions. Keep the breadcrumb return and Escape shortcut, with `EXPLORE DEPLOYED WORK` as the card's only CTA.
2. Replace the footer dots with GitHub, LinkedIn, and email icon links. Use the two exact social URLs from the Co-Pilot profile and the address from Contact. Share the public contact details between the footer, Contact, and the runtime Co-Pilot profile. Give each link an accessible name, a visible focus ring, and a target of at least 40px.
3. Show `Lagos` as the base in Contact and both profile sources. Ground Co-Pilot contact and location answers in the verified profile details.
4. Present `AVAILABLE FOR HIRE` as a compact, passive status in `glass-frosted glass-rim`, with a motion-safe emerald dot and `font-mono` typography.
5. Place `Live Preview` and `Source Code` beneath the project title, ahead of the case study. Use solid blue for `Live Preview` and frosted glass for `Source Code`. Normalize missing deployment URLs to `null` across the project data tiers so the disabled `DEPLOYMENT IN PROGRESS` state appears when needed. Keep the Co-Pilot launcher and use a geometric `U` monogram in the open drawer header.

## Files in Scope

- `AGENTS.md`, `.agents/skills/ui-craft-and-design-principles/SKILL.md`, `docs/scope/scope.md`, and this spec
- `src/app/page.jsx`, `src/components/AboutComingSoon.jsx`, `src/components/Footer.jsx`, `src/components/Contact.jsx`, `src/components/Hero.jsx`, `src/components/ProjectDetails.jsx`, and `src/components/Chatbot.jsx`
- `src/lib/contactDetails.js`, `src/lib/profile.js`, `src/lib/profile.md`, `src/lib/gemini.js`, and `src/lib/github.js`

## Acceptance Criteria

- About opens from `#about`, returns via the breadcrumb or Escape, and scrolls to Selected Work through its single CTA. The scroll skips animation when reduced motion is enabled. The Co-Pilot opens from its floating launcher.
- The three footer links use the verified destinations and remain reachable by keyboard in both themes. The public source under `src/` contains no mention of the removed city.
- On mobile and desktop, the project actions appear in the title area. A configured deployment opens its URL. Missing deployments, repository URL fallbacks, and the sample URL in `Data.js` produce a disabled preview control. The source link opens the repository when available.
- The availability indicator stays outside the tab order and its dot stays still with reduced motion. Updated glass surfaces use the existing reduced-transparency fallbacks and retain readable contrast and visible focus in Light and Dark modes.
- Project loading, fallback, and image recovery, Co-Pilot pending and retry behavior, and Contact form feedback meet the invariants in `AGENTS.md`.
- `npm run lint` and `npm run build` exit `0`. Leave the changes unstaged for review.
