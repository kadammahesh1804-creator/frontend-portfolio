# Chronos 01 — Kinetic Horology & Escapement Lab

An Awwwards-style, zero-build kinetic horology showcase and interactive mechanical watch movement laboratory built with **semantic HTML5, Tailwind CSS CDN, Vanilla JavaScript, GSAP 3.12.5 + ScrollTrigger, custom inline vector SVGs, and Web Audio API**.

> **Live Demo:** [`./index.html`](./index.html)  
> **Portfolio Gallery:** [`../../index.html`](../../index.html)

---

## Key Features & Motion Choreography

- **GSAP 3.12.5 + ScrollTrigger Choreography:**
  - Masked typographic hero reveal (`yPercent` slide-up) paired with a continuous inline SVG caliber cross-section (center wheel, escape wheel, balance wheel, and 60 precision bezel ticks).
  - Scroll-linked top progress ruler (`scaleX` scrub) and ScrollTrigger-scrubbed vertical transmission spine (`stroke-dashoffset`).
  - Staggered card reveals, magnetic buttons, and a precision loupe cursor on desktop fine pointers.
  - Full `prefers-reduced-motion` support via `gsap.matchMedia()` and CSS fallbacks.
- **Sub-Assembly Vector Blueprints:**
  - Switchable 4-tab schematic inspector (`Barrel & Mainspring`, `Going Gear Train`, `Lever Escapement`, `Balance & Hairspring`) with GSAP vector `stroke-dashoffset` line drawing and Replay Draw control.
- **Live Escapement & Beat-Rate Lab:**
  - Real-time `requestAnimationFrame` SVG simulation of the 15-tooth escape wheel, rocking pallet fork, and oscillating balance wheel.
  - Adjustable beat frequency (`2.5 Hz`, `3.0 Hz`, `4.0 Hz`, `5.0 Hz`), mainspring winding tension slider + `Wind Crown` button, and optional synthesized mechanical tick-tock acoustics via the **Web Audio API**.
- **Exploded Caliber Layer Inspector:**
  - Interactive 5-layer isometric stack with Explode/Collapse transition and individual sub-assembly visibility toggles.
- **Accessibility & Theme Persistence:**
  - Dark/light theme toggle persisted in `localStorage` under `'portfolio-theme'` and initialized from `prefers-color-scheme`.

---

## Disclaimer

Original educational frontend portfolio & kinetic horology study. No fabricated customer metrics, awards, or external image dependencies.

---

## Tech Stack

- Semantic **HTML5**
- **Tailwind CSS** (CDN) + Custom CSS
- **Vanilla JavaScript** (ES6+)
- **GSAP 3.12.5** & **ScrollTrigger** (CDN)
- **Inline SVG** mechanical blueprints
- **Web Audio API** (zero external audio files)
