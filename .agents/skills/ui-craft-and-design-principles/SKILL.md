---
name: ui-craft-and-design-principles
description: Design user interfaces, refine existing UI components, and improve visual hierarchy while preserving the project design system and making actions clear.
---

# UI Craft and Design Principles

1. Extend the existing design tokens, typography, and surface geometry. In this portfolio, use `glass-frosted`, `glass-rim`, and `glass-lens` for their established roles. Keep electric blue (`#2563EB`), `font-mono` technical labels, and crisp geometric framing.
2. Render availability and other status indicators as passive text and marks. Reserve button styling, hover feedback, and focus for actions. Give `Live Preview` the strongest button signifier and place it with `Source Code` above the fold. Use a clear disabled label when an action is unavailable.
3. Apply Hick’s Law by removing duplicate navigation, decorative telemetry boxes, and badges that compete with the primary action.
4. Apply Fitts’s Law by keeping navigation focused and limiting the footer to three verified social or contact links. Give navigation and footer targets at least 40px of hit area and clear `:focus-visible` rings.
5. Use geometric brand marks and a single directional icon per action. Avoid four-point sparkle stars, fake ECG pulse icons, and `<` text arrows paired with icon arrows.

Check the result in Light and Dark modes, including narrow screens, keyboard focus, and the existing reduced-motion and reduced-transparency behavior.
