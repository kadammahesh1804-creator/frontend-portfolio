# Strata — Interactive SaaS Pricing & Plan Comparator

A responsive, zero-build SaaS pricing experience designed with Swiss minimalist typography, accessible controls, and real-time client-side cost calculation.

> **Live Demo:** [`./index.html`](./index.html)  
> **Portfolio Gallery:** [`../../index.html`](../../index.html)

---

## Problem Solved

Static pricing tables force buyers to do mental math when estimating seat counts, annual discounts, or regional currencies — and make it tedious to spot what actually changes between plans.

**Strata** solves this with a single clean interface where users can:
1. Switch billing cycles (**Monthly** vs. **Annual -20%**) and see immediate savings.
2. Adjust team seats (`1`–`100`) with a smooth range slider or quick-select presets.
3. Convert displayed prices across **USD, EUR, GBP, and INR** (static illustrative rates).
4. Filter the feature comparison matrix or toggle **Differences only** to isolate tier upgrades.
5. Generate an itemized estimate modal with one-click **Copy summary** for sharing.

---

## Key Features

- **Real-time pricing engine:** Computes included seats, additional seat fees, annual savings, and cap warnings with `tabular-nums` alignment so digits never jitter.
- **Responsive feature matrix:** Categorized comparison table with horizontal scroll support on mobile viewports, live search, and a differences-only switch.
- **Accessible quote modal:** Keyboard `Escape` handling, ARIA dialog roles, focus restoration on close, and Clipboard API copy with legacy fallback.
- **Accessible FAQ accordion:** Expand/collapse controls wired with `aria-expanded` and `aria-controls`.
- **Theme persistence:** Light/dark mode toggle synchronized with the root portfolio via `localStorage` and `prefers-color-scheme`.
- **Zero external image dependencies:** Custom geometric SVG logo mark and UI icons inline.

---

## Tech Stack

- Semantic **HTML5**
- **Tailwind CSS** (via CDN)
- **Vanilla JavaScript** (ES6+)
- **Inline SVG** icons & logo mark
- **ARIA** landmarks, states, and live regions

---

## Note on Illustrative Data

All pricing tiers and FX conversion multipliers (`1 USD = 0.92 EUR = 0.79 GBP = 84 INR`) are static demonstration figures requiring no external API keys or network calls.
