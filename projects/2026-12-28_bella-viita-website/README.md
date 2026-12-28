# BELLA VIITA° — Editorial Fragrance Website

> **Live Demo:** [`./index.html`](./index.html)  
> **Portfolio Gallery:** [`../../index.html`](../../index.html)

A 6-page luxury perfumery website built with semantic HTML5, Tailwind CSS (CDN), vanilla JavaScript, GSAP + ScrollTrigger, and Lenis smooth scrolling.

## Visual Direction
- **Canvas**: Warm porcelain alabaster (`#FAF9F6`) with subtle dot grain and soft surface cream (`#F2EFE9`)
- **Accents**: Deep Plum (`#3F2242`), Soft Smoked Lavender (`#ECE4EF`), Warm Driftwood Amber (`#B38A62`)
- **Typography**: `Instrument Serif` (editorial display & italics) paired with `Plus Jakarta Sans` (clean UI & body)
- **Motion**: Masked split-line hero reveals, floating parallax note cards with animated SVG Bezier connectors, scroll-scrubbed circular stamp, clip-path image wipes, custom precision cursor, magnetic pill buttons, and top reading progress rail

## Pages Included
1. `index.html` — Overview (Hero, marquee, philosophy, accord trio, dark edition showcase, curated editions, 4-step process, FAQ accordion, newsletter)
2. `collection.html` — Permanent wardrobe with working category filters, full 6-SKU catalog, discovery spotlight, format comparison table, and gifting notes
3. `notes.html` — Interactive Top / Heart / Base layer explorer, botanical ledger, sillage intensity bars, and layering rituals
4. `craft.html` — Atelier showcase, bottle anatomy, 6-week cold maceration timeline, and material responsibility
5. `journal.html` — Editorial essays with interactive full-article reader modal, studio quote, and visual archive
6. `contact.html` — Concierge inquiry form, direct channels, private fitting details, and shipping/care FAQ

## Project Structure
```text
bella-viita-website/
├── index.html
├── collection.html
├── notes.html
├── craft.html
├── journal.html
├── contact.html
├── css/styles.css
├── js/main.js
├── js/animations.js
└── assets/images/
```

## How to Run Locally
1. Unzip `bella-viita-website.zip`.
2. Open `index.html` directly in Chrome/Edge/Safari, or serve locally with VS Code **Live Server** (recommended for smooth font & asset loading).
3. No build step, npm install, or paid backend is required.

## External Dependencies (Require Internet)
- Google Fonts (`Instrument Serif`, `Plus Jakarta Sans`)
- Tailwind CSS Play CDN (`cdn.tailwindcss.com`)
- GSAP 3.12.7 + ScrollTrigger (`cdn.jsdelivr.net`)
- Lenis 1.1.18 (`cdn.jsdelivr.net`) — gracefully falls back to native scroll if offline

## Customization Notes
- Update prices, titles, and product descriptions inside `PRODUCTS` in `js/main.js` and the matching HTML cards.
- Replace `concierge@bellaviita.example` and the demo checkout/form handlers with Web3Forms, Google Apps Script, or Shopify/Razorpay links when launching live.
- Sample copy, pricing (INR), and batch details are clearly framed editorial draft copy for showcase purposes.

## Free Deployment (Zero CLI Needed)
- **Netlify Drop**: Drag and drop the unzipped `bella-viita-website` folder onto `app.netlify.com/drop`.
- **GitHub Pages (GitHub Desktop)**: Push the folder to a GitHub repository using GitHub Desktop, then enable **Pages → Deploy from branch (main)**.
