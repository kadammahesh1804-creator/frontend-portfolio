# teenage engineering — Vector-Animated Showcase (GSAP Concept)

An Awwwards-style, zero-build vector-animated tribute inspired by **Teenage Engineering** (founded 2005 in Stockholm, Sweden), crafted with **HTML5, CSS, Vanilla JavaScript, GSAP 3.12.5, ScrollTrigger, custom inline SVGs, and Web Audio synthesis**.

> **Live Demo:** [`./index.html`](./index.html)  
> **Portfolio Gallery:** [`../../index.html`](../../index.html)

---

## Real Brand Facts Featured

- **Founded:** 2005, Stockholm, Sweden by Jesper Kouthoofd, David Eriksson, Jens Rudberg, and David Möllerstedt.
- **Featured hardware (publicly documented specs & retail prices):**
  - **OP-1 field** (2022, $1,999) — 32-bit float stereo signal path, 4-track tape, 24h USB-C battery, Bluetooth MIDI.
  - **EP-133 K.O. II** (2023, $329) — 999 sample slots, 4 groups / 99 patterns, velocity mechanical keys, Punch-in FX 2.0.
  - **OB-4** (2020, $599–$679) — Magic Radio & Bluetooth speaker, 72h radio / 40h Bluetooth battery, Disk Mode.
  - **TX-6** (2022, $1,199) — 6 stereo input mixer (12-ch USB multitrack), 24-bit / 48 kHz interface, machined aluminum body.
  - **TP-7** (2023, $1,499) — Motorized aluminum tape reel, 128 GB storage, 24-bit / 96 kHz USB interface, 3× TRRS jacks.

---

## Animation & Interactive Highlights

- **GSAP + ScrollTrigger choreography:**
  - Masked hero kinetic headline entrance & coordinate fade.
  - Scroll-linked top progress ruler and animated SVG timeline spine (`stroke-dashoffset` scrub).
  - Staggered reveal cards and smooth tab transitions.
- **Custom interactive inline SVG schematics:**
  - **Hero OP-1 field deck:** playable **Web Audio API mini synthesizer** (`C4`–`C5`) with animated OLED oscilloscope and spinning color-coded rotary encoders.
  - **5 hardware vector blueprints:** spinning motorized reel (`TP-7`), pulsing acoustic drivers (`OB-4`), moving automation fader (`EP-133 K.O. II`), animated mixer faders (`TX-6`), and oscilloscope draw-in (`OP-1 field`).
- **Tactile polish:** Magnetic CTA buttons, subtle desktop crosshair cursor (`pointer: fine`), infinite marquee banner, audio mute toggle, and full `prefers-reduced-motion` support via `gsap.matchMedia()`.
- **Theme persistence:** Light/dark mode synced with the root portfolio via `localStorage`.

---

## Disclaimer

Unofficial frontend portfolio concept created for educational and design-engineering showcase purposes. Product names, specifications, and heritage belong to Teenage Engineering AB. Not affiliated with or endorsed by Teenage Engineering AB.

---

## Tech Stack

- Semantic **HTML5**
- **Tailwind CSS** (CDN) + Custom CSS keyframes
- **Vanilla JavaScript** (ES6+)
- **GSAP 3.12.5** & **ScrollTrigger** (CDN, verified HTTP 200)
- **Inline SVG** vector blueprints
- **Web Audio API** (zero external audio files)
