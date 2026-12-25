# Frontend Developer Portfolio

A clean, zero-build-step showcase of responsive, accessible web interfaces crafted with semantic HTML5, Tailwind CSS (CDN), and Vanilla JavaScript. Every project is self-contained, fast-loading, and deployed automatically to GitHub Pages on push to `main`.

> **Live Portfolio:** https://kadammahesh1804-creator.github.io/frontend-portfolio/  
> *(Update this URL if you publish the repository under a different name or username.)*

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-CDN-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla_ES6+-F7DF1E?style=flat-square&logo=javascript&logoColor=111111)
![GitHub Pages](https://img.shields.io/badge/Hosted_on-GitHub_Pages-181717?style=flat-square&logo=github&logoColor=white)
![Zero Build](https://img.shields.io/badge/Build_Step-None-16A34A?style=flat-square)

---

## Built Projects

All projects are indexed from [`projects.json`](./projects.json) and rendered dynamically in [`index.html`](./index.html).

### Creative & GSAP Motion

| # | Project | Date | Tech Stack | Live Demo | Notes |
| --- | --- | --- | --- | --- | --- |
| 03 | **teenage engineering — Vector-Animated Showcase** | 2026-12-25 | HTML5, CSS3, Vanilla JS, GSAP, ScrollTrigger, Inline SVG, Web Audio API | [Open Demo](./projects/2026-12-25_teenage-engineering-studio/index.html) | [README](./projects/2026-12-25_teenage-engineering-studio/README.md) |

### E-Commerce

| # | Project | Date | Tech Stack | Live Demo | Notes |
| --- | --- | --- | --- | --- | --- |
| 02 | **Blue Bottle Coffee — Specialty Storefront** | 2026-12-25 | HTML5, Tailwind CSS, Vanilla JS, LocalStorage, Real Photography | [Open Demo](./projects/2026-12-25_blue-bottle-ecommerce/index.html) | [README](./projects/2026-12-25_blue-bottle-ecommerce/README.md) |

### SaaS & Product UI

| # | Project | Date | Tech Stack | Live Demo | Notes |
| --- | --- | --- | --- | --- | --- |
| 01 | **Strata — SaaS Pricing & Plan Comparator** | 2026-12-25 | HTML5, Tailwind CSS, Vanilla JS, ARIA, Inline SVG | [Open Demo](./projects/2026-12-25_saas-pricing-comparator/index.html) | [README](./projects/2026-12-25_saas-pricing-comparator/README.md) |

---

## Repository Architecture

```text
frontend-portfolio/
├── .github/
│   └── workflows/
│       └── deploy-pages.yml          # Free automatic GitHub Pages deployment
├── projects/
│   └── YYYY-MM-DD_<project-slug>/
│       ├── index.html                # Self-contained interactive project
│       └── README.md                 # Case study, features, tech used
├── scripts/
│   └── verify.ps1                    # Zero-dependency pre-commit verifier
├── .gitignore
├── .nojekyll
├── AUTOMATION_RULES.md               # Standards for future automated projects
├── index.html                        # Master gallery (loads projects.json)
├── projects.json                     # Single source of truth for all projects
└── README.md
```

### Why Zero-Build?
- **Portable & fast:** Runs smoothly in any modern browser and on low-spec hardware without `node_modules` or heavy bundlers.
- **Inspectable:** Recruiters and hiring managers can read clean, well-structured HTML, CSS utilities, and Vanilla JS directly.
- **Reliable deployment:** Pushing to `main` runs a lightweight GitHub Actions workflow that publishes directly to GitHub Pages.

---

## Local Preview & Verification

Because `index.html` loads `projects.json` via `fetch()`, preview it over HTTP rather than opening directly with `file://`:

- **VS Code:** Right-click `index.html` → *Open with Live Server*
- **Python (if installed):** `python -m http.server 8000` then open `http://localhost:8000`

Run the automated quality & integrity check before committing:

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\verify.ps1
```

---

## Open to Opportunities

I am actively looking for **Frontend Developer / Web Developer** opportunities where I can build crisp, accessible, user-focused interfaces.

- **GitHub:** [github.com/kadammahesh1804-creator](https://github.com/kadammahesh1804-creator)
- **LinkedIn:** *(Add your LinkedIn profile URL here)*
- **Email:** *(Add your preferred public contact email here)*

---

*Built with zero-build standards documented in [`AUTOMATION_RULES.md`](./AUTOMATION_RULES.md).*
