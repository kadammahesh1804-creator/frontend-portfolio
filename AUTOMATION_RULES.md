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
