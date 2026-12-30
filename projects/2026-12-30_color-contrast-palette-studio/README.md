# ChromaLab — WCAG Contrast & Design Token Studio

An interactive, zero-build WCAG 2.1 color contrast analyzer, 50–950 shade ramp generator, color-vision deficiency simulator, and design token exporter built with semantic HTML5, Tailwind CSS, and Vanilla JavaScript.

> **Live Demo:** [`./index.html`](./index.html)  
> **Portfolio Gallery:** [`../../index.html`](../../index.html)

---

## Problem Solved

Designers and frontend developers frequently pick attractive color palettes that quietly fail WCAG readability requirements, lack consistent tint/shade scales, or break down for users with color-vision deficiencies or over photographic backgrounds.

**ChromaLab** brings every verification step into one lightweight workspace:

1. **Real-Time WCAG 2.1 Luminance Math:** Computes exact contrast ratios across **Surface**, **Ink**, **Primary**, and **Accent** tokens with live **AA Normal (4.5:1)**, **AA Large (3.0:1)**, and **AAA (7.0:1)** status badges plus a **4&times;4 pairwise matrix**.
2. **One-Click Contrast Auto-Fix:** Automatically tunes HSL lightness to satisfy AA or AAA thresholds while preserving hue and saturation.
3. **50–950 Shade Scale Generator:** Produces an 11-step Tailwind-ready palette ramp with per-swatch contrast ratios and click-to-copy HEX values.
4. **Color Vision Deficiency (CVD) Simulator:** Inline SVG `<feColorMatrix>` filters simulate **Protanopia**, **Deuteranopia**, **Tritanopia**, and **Monochrome** directly over the live UI and photography preview.
5. **Photography Scrim Tester:** Interactive scrim opacity slider paired with verified photography to test white overlay caption legibility.
6. **Production Token Export & Persistence:** Export tokens as **CSS Variables (`:root`)**, **Tailwind Config**, or **W3C Design Tokens JSON**, save favorite palettes in `localStorage`, and share palettes via URL hash.

---

## Tech Stack

- **HTML5** (semantic landmarks, ARIA live regions, accessible form associations)
- **Tailwind CSS** (via CDN, standard spacing & responsive utilities)
- **Vanilla JavaScript (ES6+)** (WCAG luminance/contrast engine, HSL binary tuning, clipboard & file download)
- **Inline SVG** (`<feColorMatrix>` CVD simulation filters & UI icons)
- **LocalStorage** (theme synchronization via `portfolio-theme` + saved custom palettes)

---

## Accessibility & Keyboard Shortcuts

- Press **`Space`** (outside form controls) to generate a new harmonious palette using the active harmony mode.
- Full keyboard navigation, visible `:focus-visible` outlines, `aria-pressed` / `aria-selected` states, and `prefers-reduced-motion` support.
