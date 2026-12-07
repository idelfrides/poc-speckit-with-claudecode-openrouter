---
name: cyber-emerald-neon-ui
description: Apply the Cyber Dark Ambient & Emerald Neon UI/UX design system when building, styling, or refactoring web applications, dashboards, developer platforms, or interactive frontend components. Use when the user requests a modern, elegant, futuristic, dark-mode green neon, glassmorphic, or high-contrast technical interface.
---

# Cyber Dark Ambient & Emerald Neon UI/UX

Apply this design system when creating or updating frontend interfaces, dashboards, and web components. It pairs a deep graphite-navy animated mesh background with subtle glassmorphism, crisp white typography, and high-impact Vivid Green (`#56FF95`) and Spring Green (`#1FFF93`) neon micro-interactions.

## 1. Visual Identity & Core Principles

- **Style**: Cyber Dark Ambient / Executive Tech Glassmorphism.
- **UX Goal**: Deliver an elegant, high-contrast, interactive experience with live ambient background motion and tactile neon elevation on hover and focus.
- **Contrast & Legibility Rule**:
  - Pair `#FFFFFF` (and `#E2E8F0` for secondary copy) against `#0B0E14` and `#00357A` surfaces.
  - Because `#56FF95` and `#1FFF93` are high-luminance neon greens, always use dark text (`#0B0E14`, `font-bold`) inside solid green buttons or filled badges to guarantee WCAG AAA contrast.

## 2. Color Palette & Design Tokens

### Core Palette
- **Canvas Background (Grafite Dark)**: `#0B0E14` — primary page background and base layer.
- **Deep Structural Accent (Azul Marinho / Navy Blue)**: `#00357A` — ambient gradient depth, elevated container tints, active tab surfaces, and secondary buttons.
- **Primary Neon Accent (Verde Vívido / Vivid Green)**: `#56FF95` — primary focal points, hover border ignition, neon glow shadows, active indicators, and primary CTAs.
- **Secondary Neon Accent (Verde Primavera / Spring Green)**: `#1FFF93` — interactive hover shifts, gradient stops, live telemetry pulses, and chart highlights.
- **Primary Foreground (Branco / White)**: `#FFFFFF` — primary headings, active navigation text, and high-priority data.

### Derived Surface & Semantic Tokens
- **Glassmorphic Card Surface**: `rgba(11, 14, 20, 0.85)` or `linear-gradient(145deg, rgba(0, 53, 122, 0.22), rgba(11, 14, 20, 0.92))` with `backdrop-filter: blur(14px)`.
- **Default Subtle Border**: `1px solid rgba(255, 255, 255, 0.09)` or `rgba(0, 53, 122, 0.55)`.
- **Secondary Body Text**: `#CBD5E1` (Slate 300) / `#94A3B8` (Slate 400) for muted metadata.
- **Semantic Status**:
  - **Online / Success**: `#1FFF93` (Spring Green)
  - **Warning / Pending**: `#F59E0B` (Amber)
  - **Critical / Alert**: `#EF4444` (Crimson Red)

## 3. Typography & Hierarchy

- **UI & Headlines**: Modern geometric sans-serif (`Inter`, `Plus Jakarta Sans`, `system-ui`, `sans-serif`).
  - **H1 / H2**: `text-2xl` to `text-4xl`, `font-black` (`900`), `#FFFFFF` with key emphasis words highlighted in `#56FF95` or gradient `#56FF95` → `#1FFF93`.
  - **H3 / Card Titles**: `text-base` to `text-lg`, `font-bold` (`700`–`800`), `#FFFFFF`.
  - **Body Copy**: `text-xs` to `text-sm`, `#CBD5E1`, `leading-relaxed`.
- **Technical Data & Telemetry**: Monospace (`JetBrains Mono`, `Fira Code`, `monospace`) for metrics, timestamps, URLs, status indicators, and `text-[10px]` / `text-xs` uppercase category badges.

## 4. Required CSS Utilities & Micro-Interactions

Include these styles in the project's global CSS (or Tailwind `@layer utilities` / `tailwind.config`) whenever implementing this system:

```css
/* 1. Ambient Moving Graphite & Navy Mesh Background */
@keyframes cyberEmeraldMesh {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

.cyber-emerald-bg {
  background: linear-gradient(-45deg, #0B0E14, #00357A, #0B0E14, #062147, #0B0E14);
  background-size: 400% 400%;
  animation: cyberEmeraldMesh 18s ease infinite;
}

/* 2. Glassmorphic Card + Supercharger Vivid Green Hover */
.cyber-emerald-card {
  background: linear-gradient(145deg, rgba(0, 53, 122, 0.22) 0%, rgba(11, 14, 20, 0.92) 100%);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1px solid rgba(255, 255, 255, 0.09);
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1),
              border-color 0.25s ease,
              box-shadow 0.28s ease,
              background 0.28s ease;
}

.cyber-emerald-card:hover {
  transform: translateY(-6px) scale(1.02);
  border-color: #56FF95;
  box-shadow: 0 0 28px rgba(86, 255, 149, 0.32),
              0 0 12px rgba(31, 255, 147, 0.2),
              0 16px 36px rgba(0, 0, 0, 0.65);
  z-index: 20;
}

/* 3. Primary Neon CTA Button */
.btn-vivid-green {
  background: linear-gradient(135deg, #56FF95 0%, #1FFF93 100%);
  color: #0B0E14;
  font-weight: 800;
  transition: transform 0.2s ease, box-shadow 0.25s ease, filter 0.2s ease;
}

.btn-vivid-green:hover {
  transform: translateY(-2px);
  box-shadow: 0 0 24px rgba(86, 255, 149, 0.55);
  filter: brightness(1.05);
}
```

### Chrome & Navigation Rules

- Sticky Header: 
bg-[#0B0E14]/90 backdrop-blur-md sticky top-0 z-40 border-b border-[#56FF95]/35.

- Footer: Solid #0B0E14 surface, top border border-t border-[#00357A], crisp #FFFFFF / #94A3B8 monospaced attribution text.

- Live Status Indicators: Pair #1FFF93 (Spring Green) dots with animate-ping / animate-pulse for active streams, real-time badges, or online statuses.


## 5. Layout Architecture Patterns

When structuring pages, landing experiences, or dashboards, apply these four patterns:

1. "Direct Answer" Hero Grid: Top-fold KPI and summary cards on .cyber-emerald-bg, featuring pulsing #1FFF93 status badges, #FFFFFF monospaced metrics, and .cyber-emerald-card hover elevation.

2. Navy & Neon Tabbed Navigation: Horizontal scrollable tab bar inside a #00357A/30 pill container; the active tab uses #FFFFFF text with a #56FF95 glowing underline or #56FF95 pill fill with #0B0E14 bold text.

3. Split-View Interactive Inspector: Master-detail layout with selectable items on the left (highlighted by #00357A active fill and #56FF95 left border) paired with a live detail panel on the right.

4. Emerald & Navy Data Visualization: Line, bar, and doughnut charts rendered on transparent backgrounds using #56FF95 (primary series), #1FFF93 (secondary series), #00357A (baseline/area fill), and #FFFFFF tooltips.


## 6. Verification Checklist
Before finalizing any UI implementation under this skill, confirm:

[ ] Root layout applies .cyber-emerald-bg (#0B0E14 ↔ #00357A 18s animated gradient).

[ ] Interactive cards implement .cyber-emerald-card (translateY(-6px) scale(1.02), #56FF95 border ignition, dual green glow shadow, z-20).

[ ] Solid #56FF95 / #1FFF93 buttons and badges use #0B0E14 dark text for maximum contrast.

[ ] Technical numbers, timestamps, badges, and URLs use font-mono.

[ ] Focus rings and active states consistently use #56FF95 and #1FFF93.