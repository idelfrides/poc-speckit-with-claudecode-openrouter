---
name: cyber-dark-ambient-electric-neon-ui-ux
description: Apply the Cyber Dark Ambient & Electric Neon UI/UX design system when building, styling, or refactoring web applications, dashboards, developer platforms, or interactive frontend components. Use when the user requests a futuristic, cyberpunk, dark-mode neon, glassmorphic, or high-contrast technical interface.
---

# Cyber Dark Ambient & Electric Neon UI/UX

Apply this design system when creating or updating frontend interfaces, dashboards, and web components. It combines an animated dark mesh background, subtle glassmorphism, high-contrast typography, and reactive Electric Cyan neon micro-interactions.

## 1. Visual Identity & Core Principles

- **Style**: Cyber Dark Ambient / Futuristic Glassmorphism.
- **UX Goal**: Convey precision and live system telemetry through high contrast and responsive neon illumination on hover/focus.
- **Contrast Rule**: Always pair light slate/pure white text (`#FFFFFF`, `#F1F5F9`) against deep dark surfaces (`#050811` to `#131B2E`). Never use pure flat black (`#000000`) as the primary canvas.

## 2. Color Palette & Design Tokens

### Surfaces & Borders
- **Animated Mesh Background**: Linear gradient (`-45deg`, `400%` size) cycling smoothly over `18s` across `#050811`, `#0a0f1d`, `#0d1b2a`, `#111827`, and `#070e17`.
- **Cards & Containers**: `#0A0F1D`, `#131B2E`, or `rgba(15, 23, 42, 0.9)` with `backdrop-filter: blur(12px)`.
- **Default Borders**: `1px solid rgba(255, 255, 255, 0.08)` or `#1E293B`.

### Accents & Semantics
- **Primary Accent (Electric Cyan)**: `#00F0FF` — focal points, active tabs/links, focus rings, neon glow, live telemetry badges.
- **Secondary Accent (Alert Red)**: `#E30613` — primary destructive/critical CTA buttons, urgent alerts, brand marks.
- **Success / Online**: `#10B981` (Emerald) — active server states, positive metrics, confirmation pills.
- **Warning / Pending**: `#F59E0B` (Amber) — deadlines, technical warnings, pending states.

## 3. Typography & Hierarchy

- **UI & Headlines**: Sans-serif (`Inter`, `system-ui`, `sans-serif`).
  - **H1 / H2**: `text-2xl` to `text-3xl`, `font-black` (`900`), `#FFFFFF` with key phrases highlighted in `#00F0FF`.
  - **H3 / Section Titles**: `text-base` to `text-lg`, `font-bold` (`700`–`800`).
  - **Body Copy**: `text-xs` to `text-sm`, `#F1F5F9` or `#CBD5E1`, `leading-relaxed`.
- **Technical Data & Telemetry**: Monospace (`JetBrains Mono`, `Fira Code`, `monospace`) for timestamps, metrics, URLs, status indicators, and `text-[10px]` / `text-xs` uppercase category badges.

## 4. Required CSS Utilities & Micro-Interactions

Include these styles in the project's global CSS (or Tailwind `@layer utilities` / `tailwind.config`) whenever implementing this system:

```css
/* 1. Ambient Moving Background */
@keyframes gradientBG {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

.cyber-ambient-bg {
  background: linear-gradient(-45deg, #050811, #0a0f1d, #0d1b2a, #111827, #070e17);
  background-size: 400% 400%;
  animation: gradientBG 18s ease infinite;
}

/* 2. Glassmorphic Card + Supercharger Hover */
.cyber-card {
  background: rgba(15, 23, 42, 0.9);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1),
              border-color 0.25s ease,
              box-shadow 0.25s ease;
}

.cyber-card:hover {
  transform: translateY(-6px) scale(1.02);
  border-color: #00F0FF;
  box-shadow: 0 0 30px rgba(0, 240, 255, 0.4), 0 15px 35px rgba(0, 0, 0, 0.6);
  z-index: 20;
}
```

### Chrome & Navigation Rules
- Sticky Header: bg-[#050811]/90 backdrop-blur-md sticky top-0 z-40 border-b border-[#00F0FF]/40.

- Footer: Near-black surface (#050811), thin top border (border-t border-[#00F0FF]/40), monospaced attribution metadata.

- Live Status Indicators: Pair #10B981 or #00F0FF dots with animate-ping / animate-pulse for active streams or online systems.


## 5. Layout Architecture Patterns

When structuring full pages or dashboards, prefer these four patterns:

- "Direct Answer" Hero Grid: Top-fold KPI/summary cards featuring pulsing status badges, monospaced metrics, and .cyber-card hover elevation.

- Cyberpunk Tabbed Navigation: Horizontal scrollable tab bar where the active tab displays #00F0FF text glow and a 2px #00F0FF bottom indicator bar.

- Split-View Inspection Panel: Master-detail layout with clickable list items on the left and a real-time inspection pane (tags, metadata, syntax-highlighted code) on the right.

- Dark Neon Data Visualization: Charts (line, bar, doughnut) rendered on transparent backgrounds using #00F0FF, #10B981, #F59E0B, and #E30613 datasets with subtle #1E293B gridlines.

## 6. Verification Checklist

Before finishing any UI implementation under this skill, verify:

[ ] Root container uses .cyber-ambient-bg (18s animated mesh).

[ ] Interactive cards implement the Supercharger hover (translateY(-6px) scale(1.02), #00F0FF border, dual shadow, z-20).

[ ] Numbers, dates, badges, and system statuses use font-mono.

[ ] Focus rings and active navigation states use #00F0FF.
