---
name: cyber-salmon-ocean-ui
description: Apply the Abyssal Dark & Vibrant Salmon Ocean-Wave UI/UX design system when building, styling, or refactoring web applications, dashboards, developer platforms, or interactive frontend components. Use when the user requests a modern, elegant, high-impact dark-mode interface with vibrant salmon accents and an animated ocean wave background.
---

# Abyssal Dark & Vibrant Salmon Ocean-Wave UI/UX

Apply this design system when creating or updating frontend interfaces, dashboards, and web components. It combines a deep graphite canvas (`#0B0E14`), layered animated ocean waves in abyssal dark blue (`#063A63`), glassmorphic cards, crisp white typography (`#FFFFFF`), and high-energy vibrant salmon (`#FF751F`) micro-interactions.

## 1. Visual Identity & Core Principles

- **Style**: Abyssal Dark Glassmorphism / Dynamic Ocean-Wave Tech UI.
- **UX Goal**: Deliver an elegant, warm-meets-technical, high-contrast experience featuring fluid horizontal ocean wave motion in the background and tactile salmon-glow elevation on hover and focus.
- **Contrast & Legibility Rule**:
  - Pair `#FFFFFF` (and `#E2E8F0` for secondary copy) against `#0B0E14` and `#063A63` surfaces.
  - Because `#FF751F` is a high-luminance warm salmon-orange, use `#0B0E14` (`font-extrabold`) or crisp `#FFFFFF` with high contrast on solid `#FF751F` buttons and badges, and reserve `#FF751F` text for bold highlights, icons, and active states on dark surfaces.

## 2. Color Palette & Design Tokens

### Core Palette
- **Canvas Background (Grafite Dark)**: `#0B0E14` — primary page background and deep abyssal base.
- **Ocean Wave & Structural Accent (Azul Escuro / Dark Blue)**: `#063A63` — animated ocean wave layers, elevated container tints, active tab surfaces, and secondary buttons.
- **Primary High-Impact Accent (Salmão / Salmon)**: `#FF751F` — focal points, hover border ignition, warm neon glow shadows, active indicators, wave crest highlights, and primary CTAs.
- **Primary Foreground (Branco / White)**: `#FFFFFF` — primary headings, active navigation text, and key metrics.

### Derived Surface & Semantic Tokens
- **Glassmorphic Card Surface**: `linear-gradient(145deg, rgba(6, 58, 99, 0.28) 0%, rgba(11, 14, 20, 0.90) 100%)` with `backdrop-filter: blur(14px)`.
- **Default Subtle Border**: `1px solid rgba(255, 255, 255, 0.09)` or `rgba(6, 58, 99, 0.65)`.
- **Secondary Body Text**: `#CBD5E1` (Slate 300) / `#94A3B8` (Slate 400) for muted metadata.
- **Semantic Status**:
  - **Online / Active**: `#10B981` (Emerald)
  - **Highlight / Warm Alert**: `#FF751F` (Salmon)
  - **Critical / Error**: `#EF4444` (Crimson Red)

## 3. Typography & Hierarchy

- **UI & Headlines**: Modern geometric sans-serif (`Inter`, `Plus Jakarta Sans`, `system-ui`, `sans-serif`).
  - **H1 / H2**: `text-2xl` to `text-4xl`, `font-black` (`900`), `#FFFFFF` with key emphasis words highlighted in `#FF751F`.
  - **H3 / Card Titles**: `text-base` to `text-lg`, `font-bold` (`700`–`800`), `#FFFFFF`.
  - **Body Copy**: `text-xs` to `text-sm`, `#CBD5E1`, `leading-relaxed`.
- **Technical Data & Telemetry**: Monospace (`JetBrains Mono`, `Fira Code`, `monospace`) for metrics, timestamps, URLs, status indicators, and `text-[10px]` / `text-xs` uppercase category badges.

## 4. Animated Ocean Wave Background & Micro-Interactions

### A. Layered Ocean Wave Background Architecture
Render a fixed, non-interactive (`pointer-events: none; z-index: 0`) multi-layer SVG wave container at the bottom or across the viewport of the `#0B0E14` canvas, while keeping main content in `relative z-10`:

```html
<!-- Ocean Wave Background Layer -->
<div class="ocean-wave-stage" aria-hidden="true">
  <svg class="ocean-waves" xmlns="[http://www.w3.org/2000/svg](http://www.w3.org/2000/svg)" viewBox="0 24 150 28" preserveAspectRatio="none">
    <defs>
      <path id="gentle-wave" d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z" />
      <linearGradient id="salmon-crest" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#063A63" stop-opacity="0.35" />
        <stop offset="50%" stop-color="#FF751F" stop-opacity="0.22" />
        <stop offset="100%" stop-color="#063A63" stop-opacity="0.35" />
      </linearGradient>
    </defs>
    <g class="wave-parallax">
      <use href="#gentle-wave" x="48" y="0" fill="rgba(6, 58, 99, 0.35)" />
      <use href="#gentle-wave" x="48" y="3" fill="url(#salmon-crest)" />
      <use href="#gentle-wave" x="48" y="5" fill="rgba(6, 58, 99, 0.65)" />
      <use href="#gentle-wave" x="48" y="7" fill="#063A63" />
    </g>
  </svg>
</div>
```

### B. Required CSS Utilities & Animations

```css

/* 1. Deep Graphite Canvas & Ocean Wave Motion */
body, .ocean-canvas {
  background-color: #0B0E14;
  color: #FFFFFF;
}

.ocean-wave-stage {
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  overflow: hidden;
  background: radial-gradient(circle at 50% 15%, rgba(6, 58, 99, 0.38) 0%, #0B0E14 70%);
}

.ocean-waves {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 32vh;
  min-height: 180px;
  max-height: 340px;
}

@keyframes oceanWaveDrift {
  0% { transform: translate3d(-90px, 0, 0); }
  100% { transform: translate3d(85px, 0, 0); }
}

.wave-parallax > use:nth-child(1) {
  animation: oceanWaveDrift 16s cubic-bezier(0.55, 0.5, 0.45, 0.5) infinite;
  animation-delay: -2s;
}
.wave-parallax > use:nth-child(2) {
  animation: oceanWaveDrift 12s cubic-bezier(0.55, 0.5, 0.45, 0.5) infinite;
  animation-delay: -3s;
}
.wave-parallax > use:nth-child(3) {
  animation: oceanWaveDrift 9s cubic-bezier(0.55, 0.5, 0.45, 0.5) infinite;
  animation-delay: -4s;
}
.wave-parallax > use:nth-child(4) {
  animation: oceanWaveDrift 7s cubic-bezier(0.55, 0.5, 0.45, 0.5) infinite;
  animation-delay: -5s;
}

/* 2. Glassmorphic Card + Supercharger Salmon Hover */
.ocean-salmon-card {
  background: linear-gradient(145deg, rgba(6, 58, 99, 0.28) 0%, rgba(11, 14, 20, 0.90) 100%);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1px solid rgba(255, 255, 255, 0.09);
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1),
              border-color 0.25s ease,
              box-shadow 0.28s ease;
}

.ocean-salmon-card:hover {
  transform: translateY(-6px) scale(1.02);
  border-color: #FF751F;
  box-shadow: 0 0 28px rgba(255, 117, 31, 0.35),
              0 0 14px rgba(6, 58, 99, 0.55),
              0 16px 36px rgba(0, 0, 0, 0.65);
  z-index: 20;
}

/* 3. Primary Vibrant Salmon CTA Button */
.btn-salmon-glow {
  background: linear-gradient(135deg, #FF751F 0%, #FF8E47 100%);
  color: #0B0E14;
  font-weight: 800;
  transition: transform 0.2s ease, box-shadow 0.25s ease, filter 0.2s ease;
}

.btn-salmon-glow:hover {
  transform: translateY(-2px);
  box-shadow: 0 0 24px rgba(255, 117, 31, 0.55);
  filter: brightness(1.06);
}

```

### Chrome & Navigation Rules

- Sticky Header: 
bg-[#0B0E14]/90 backdrop-blur-md sticky top-0 z-40 border-b border-[#FF751F]/40.

- Footer: Solid #0B0E14 / #063A63 deep transition surface, top border border-t border-[#FF751F]/35, crisp #FFFFFF / #94A3B8 monospaced attribution text.

- Live Status Indicators: Pair #FF751F (Salmon) or #10B981 dots with animate-ping / animate-pulse for active streams, real-time badges, or live alerts.


## 5. Layout Architecture Patterns

When structuring pages, landing experiences, or dashboards, apply these four patterns:

1. "Direct Answer" Hero Grid: Top-fold KPI and summary cards floating above .ocean-wave-stage, featuring pulsing #FF751F status badges, #FFFFFF monospaced metrics, and .ocean-salmon-card hover elevation.

2. Abyssal & Salmon Tabbed Navigation: Horizontal scrollable tab bar inside a #063A63/40 pill container; the active tab uses #FFFFFF text with a #FF751F glowing underline or #FF751F pill fill with #0B0E14 bold text.

3. Split-View Interactive Inspector: Master-detail layout with selectable items on the left (highlighted by #063A63 active fill and #FF751F left border) paired with a live detail panel on the right.

4. Ocean & Salmon Data Visualization: Line, bar, and doughnut charts rendered on transparent backgrounds using #FF751F (primary series), #FFFFFF (secondary crisp series), #063A63 (area fill/baseline), and #FF751F border tooltips.


## 6. Verification Checklist

Before finalizing any UI implementation under this skill, confirm:

[ ] Root layout includes #0B0E14 canvas and .ocean-wave-stage multi-layer animated SVG ocean waves (#063A63 + #FF751F crest) behind z-10 content.

[ ] Interactive cards implement .ocean-salmon-card (translateY(-6px) scale(1.02), #FF751F border ignition, dual salmon/navy glow shadow, z-20).

[ ] Solid #FF751F buttons and filled badges use #0B0E14 dark text for maximum contrast.

[ ] Technical numbers, timestamps, badges, and URLs use font-mono.

[ ] Focus rings, active navigation states, and primary CTAs consistently use #FF751F paired with #063A63 structural depth.