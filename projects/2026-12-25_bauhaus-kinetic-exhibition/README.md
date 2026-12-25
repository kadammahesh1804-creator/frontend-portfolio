# bauhaus 1919 — Kinetic Geometry Exhibition (GSAP Concept)

An Awwwards-style, zero-build kinetic geometry exhibition inspired by the **Staatliches Bauhaus** (1919–1933), built with **semantic HTML5, Tailwind CSS CDN, Vanilla JavaScript, GSAP 3.12.5 + ScrollTrigger, and custom inline vector SVGs**.

> **Live Demo:** [`./index.html`](./index.html)  
> **Portfolio Gallery:** [`../../index.html`](../../index.html)

---

## Real Historical Milestones & Prototypes Featured

- **Three Cities (1919–1933):**
  - **Weimar (1919–1925):** Founded by Walter Gropius uniting fine arts and workshop craft.
  - **Dessau (1925–1932):** Shift toward industrial manufacturing ("Art and Technology—a New Unity") under Gropius, Hannes Meyer, and Ludwig Mies van der Rohe.
  - **Berlin (1932–1933):** Final private operation in an abandoned telephone factory until closure in July 1933.
- **Four Canonical Prototypes:**
  - **Model B3 "Wassily" Chair (1925–26)** — Marcel Breuer (tubular steel & canvas/leather slings).
  - **MT 49 Tea Infuser & Strainer (1924)** — Marianne Brandt (silver, ebony, geometric sphere & cross-foot).
  - **MT 8 "Bauhaus" Table Lamp (1924)** — Wilhelm Wagenfeld & Carl Jakob Jucker (opal glass dome & cylindrical shaft).
  - **Universal Alphabet (1925)** — Herbert Bayer (single-case geometric sans-serif constructed from circles and straight lines).

---

## Animation & Interactive Highlights

- **GSAP 3.12.5 + ScrollTrigger choreography:**
  - Masked typographic hero entrance (`yPercent` slide-up) and continuous orbital vector diagram.
  - Top scroll-linked progress ruler (`scaleX` scrub) and ScrollTrigger-scrubbed SVG chronology spine (`stroke-dashoffset`).
  - Staggered milestone and axiom card reveals, magnetic CTAs, and precision architectural cursor on fine pointers.
  - Full `prefers-reduced-motion` support via `gsap.matchMedia()`.
- **Animated Vector Blueprints:** Switchable 4-tab schematic inspector with GSAP `stroke-dashoffset` line drawing and Replay Draw control.
- **Kandinsky 1923 Form-Color Lab:** Real-time interactive SVG composition studio with sliders, 3 historical presets (`1923 Triad`, `Light Modulator`, `Homage Stack`), and one-click SVG markup copy.
- **Theme Persistence & Optional Chimes:** Light/dark mode saved under `localStorage` key `portfolio-theme`, plus optional Web Audio API harmonic chimes on hero triad interaction.

---

## Disclaimer

Unofficial educational and frontend portfolio concept celebrating public historical Bauhaus works (1919–1933).

---

## Tech Stack

- Semantic **HTML5**
- **Tailwind CSS** (CDN) + Custom CSS keyframes
- **Vanilla JavaScript** (ES6+)
- **GSAP 3.12.5** & **ScrollTrigger** (CDN)
- **Inline SVG** vector blueprints
- **Web Audio API** (zero external audio assets)
