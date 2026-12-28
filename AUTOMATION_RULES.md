# Automation Rules — Frontend Portfolio System

These rules govern every future project added to this repository so the portfolio stays fast, consistent, accessible, and recruiter-ready on any machine (including low-RAM Windows PCs).

---

## 1. Zero-Build Technical Stack

- **Allowed:** Semantic HTML5, Tailwind CSS via CDN (`https://cdn.tailwindcss.com`), Vanilla JavaScript (ES6+), CSS custom properties, inline SVGs, CSS patterns/gradients.
- **Disallowed:** Paid APIs, `node_modules`, bundlers (Webpack/Vite), CSS preprocessors, heavy frameworks, or unnecessary runtime dependencies.
- **Performance target:** Instant load, minimal DOM complexity, smooth rendering on 4GB RAM hardware.

---

## 2. Folder & Naming Standard

Every project must live in its own self-contained folder under `projects/`:

```text
projects/
└── <YYYY-MM-DD>_<project-slug>/
    ├── index.html   # Complete self-contained interactive project
    └── README.md    # Problem solved, features, tech stack, live demo link
```

- `YYYY-MM-DD` = creation date in ISO format.
- `project-slug` = lowercase kebab-case identifier (letters, numbers, hyphens only).
- Include a clean **Back to Portfolio** link (`../../index.html`) in the project navigation so reviewers can return to the gallery in one click.

---

## 3. Design & Accessibility Standards

- **Aesthetic:** Clean modern Swiss / minimalist layout with clear typographic hierarchy, disciplined spacing, hairline borders, and a restrained accent palette.
- **Responsive:** Mobile-first (`320px` through desktop widescreen), no horizontal page overflow.
- **Theme support:** Include a working Light / Dark mode toggle persisted in `localStorage` and initialized from `prefers-color-scheme`.
- **Accessibility:**
  - Valid `<!DOCTYPE html>`, `<html lang="en">`, `<title>`, and responsive viewport `<meta>`.
  - Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`).
  - Visible keyboard focus states, proper button/label associations, ARIA attributes (`aria-pressed`, `aria-expanded`, `aria-live`, `role="dialog"` where applicable).
  - Respect `prefers-reduced-motion`.
- **Interactivity:** Every project must ship with real, working JavaScript interactions (not static mockups).

---

## 4. Safety & Authenticity Rules

- **No secrets:** Never commit API keys, tokens, credentials, or `.env` files.
- **No fake metrics:** Do not invent customer counts, revenue stats, awards, testimonials, or Lighthouse scores. Label any illustrative values (such as sample pricing or exchange rates) clearly.
- **No broken assets:** Do not depend on fragile hotlinked stock images. Use inline SVGs and CSS geometric patterns unless verified local assets are explicitly provided.

---

## 5. Single Source of Truth Updates

When adding a new project, always update:

1. `projects/<YYYY-MM-DD>_<project-slug>/index.html` and `README.md`
2. `projects.json` with a new entry containing:
   - `title`, `slug`, `date`, `category`, `summary`, `tech`, `folder`, `liveUrl`, `accent`, `featured`
3. Root `README.md` project table (keep it aligned with `projects.json`).

---

## 6. Automated Verification Before Commit

Run the zero-dependency verification script from the repository root:

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\verify.ps1
```

Checks enforced:
- Required repository files exist.
- All HTML files pass structural checks (`<!DOCTYPE html>`, `<title>`, viewport meta).
- `projects.json` is valid JSON, contains required fields, matches real folders 1:1 (no missing or orphan folders).
- No `.env` files, leaked secret patterns, or broken local relative links exist.
- Root `index.html` dynamically loads and renders `projects.json`.

Never commit if verification fails.

---

## 7. Git Commit Standards

Use clear Conventional Commit messages:
- `feat: initial portfolio showcase + <project-name>`
- `feat(project): add <project-name>`
- `fix(<project-slug>): <short description>`
- `docs: update README or automation rules`

Always verify `git status` and `git diff` before pushing to `main` (which triggers automatic GitHub Pages deployment via `.github/workflows/deploy-pages.yml`).

---

## 8. Awwwards-Grade Aesthetic & Premium UI/UX Standard (Required for Every Future Project)

Every project generated in this repository—whether SaaS utility, e-commerce storefront, or creative GSAP showcase—must meet studio-grade editorial craft rather than flat wireframe cards:

1. **Loaded Editorial Typography Pairing:** Always load verified Google Fonts tailored to the domain (e.g., an expressive display serif/grotesk such as `Cormorant Garamond`, `Instrument Serif`, or `Syne` paired with a clean body font like `Plus Jakarta Sans` or `Inter` plus `JetBrains Mono` for tabular readouts). Never rely on plain system fallback fonts.
2. **Atmosphere, Depth & Restrained Palette:** Avoid generic boxy 1px borders everywhere. Use open editorial spacing, hairline dividers, tonal surface elevation, subtle film grain texture (inline SVG data URI), soft radial ambient lighting blooms, and domain-authentic palettes that look gallery-ready in **both Light and Dark modes**.
3. **Jewel-Grade Visual Centerpieces:** Hero visuals must feel sculpted and tactile—multi-layered inline SVGs with metallic/glass gradients, specular reflections, textures/patterns, or verified high-resolution photography (`HTTP 200`). Never ship crude bare-stroke diagrams.
4. **Fluid Motion Choreography & Tactile Micro-Interactions:** Include purposeful entrance reveals, smooth scroll-linked progress/parallax or pinned storytelling where appropriate, crisp underline/spring active states, magnetic CTAs, or custom fine-pointer cursors for creative slots—always wrapped safely with `prefers-reduced-motion` support.
5. **Effortless Premium UX:** Clear visual hierarchy, generous whitespace, WCAG AA contrast in both themes, responsive touch comfort from `320px` through widescreen, and tactile real-time feedback on every interactive control (live waveform/gauge/state transitions).

---

*Keep every commit clean, zero-build, and verified via `scripts/verify.ps1` before publishing.*
