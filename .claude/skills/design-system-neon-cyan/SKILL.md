---
name: design-system-neon-cyan
description: Apply the executive Dark Mode Neon Cyan UI/UX design system with animated backgrounds, deep navy surfaces, electric cyan glowing accents, and pronounced interactive hover effects. Use when the user asks for a professional, highly interactive, and impactful design.
---
# Neon Cyan Executive Dark Mode Design System (UI/UX)

This skill applies a high-contrast, executive dark-mode UI/UX design system to web development and design projects. It combines a deep graphite canvas, executive navy surfaces, and electric neon cyan accents for a modern, high-impact tech aesthetic.

## When to Use
- The user requests a "Neon Cyan", "Executive Dark Mode", or "Premium Tech Platform" theme.
- The user asks for a highly interactive, clean, and professional design for a web application.
- The user wants impactful hover effects, cyan glowing elements, and animated dark backgrounds.

## Core Design Principles

1. **Background & Atmosphere**
  - **Primary Background:** Deep graphite dark (`#0B0E14`) as the main canvas.
  - **Secondary / Elevated Surfaces:** Executive Deep Navy (`#1F428C`) and dark translucent navy gradients for cards, containers, and surface elevation.
  - **Animation:** The background MUST have smooth, continuous movement (e.g., animated gradients, subtle particle effects, or slowly shifting glowing orbs in `#1F428C` and `#00FEFC`) to feel alive. Avoid static, plain dark backgrounds.

2. **Color Palette & Accents**
  - **Base Canvas:** Grafite Dark (`#0B0E14`).
  - **Surface / Structural Accent:** Azul Executivo / Deep Navy (`#1F428C`).
  - **Primary Neon Accent:** Cyan Elétrico / Neon Cyan (`#00FEFC`).
  - **Highlight Variation:** Azul Elétrico / Vivid Cyan (`#00F0FF`) for active states, focus rings, and secondary interactive highlights.
  - **Typography & High-Contrast Text:** Branco Off-White (`#F4F6FB`) for primary headings and readable body copy.
  - Use `#00FEFC` and `#00F0FF` for borders, text highlights, icons, and primarily for glowing shadows (`box-shadow`).

3. **Interactivity & Hover States**
  - **Pronounced Highlights:** Hovering over ANY interactive element (cards, buttons, links) must produce a highly noticeable change.
  - **Effects:** Use a combination of scaling (`transform: scale(1.02)`), border color shifts toward `#00FEFC` / `#00F0FF`, and intense glowing shadows (`box-shadow` with `rgba(0, 254, 252, 0.35)` or `rgba(0, 240, 255, 0.45)`).
  - **Transitions:** All state changes must have smooth transitions (e.g., `transition: all 0.3s ease`).

4. **Header & Footer**
  - **Distinct Sections:** The header and footer must stand out clearly from the main `#0B0E14` content body.
  - **Styling:** Apply distinct background treatments to them, such as frosted glass effects (Glassmorphism) tinted with `#1F428C`, subtle `#00FEFC` gradient borders, or solid deep navy shades (`#1F428C`) that contrast with the main background.

5. **Animations & Polish**
  - **Entry Animations:** Elements should not just appear; they should fade in and slide up gracefully when the page loads or when scrolled into view.
  - **Shadows:** Use colored, cyan-tinted glowing shadows (`#00FEFC` / `#00F0FF`) instead of basic black drop shadows to fit the neon tech aesthetic.

## Gotchas
- Ensure the contrast between text (`#F4F6FB`) and the dark backgrounds (`#0B0E14` and `#1F428C`) remains high enough for readability; never use `#00FEFC` as a background behind light text without dark text (`#0B0E14`) inside buttons/badges.
- Do not overwhelm the UI with competing colors; keep the visual hierarchy disciplined around `#0B0E14` (canvas), `#1F428C` (structure), `#00FEFC` / `#00F0FF` (glow/accents), and `#F4F6FB` (text).