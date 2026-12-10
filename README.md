# SIDDSON PHARMACEUTICALS PVT. LTD — Website

Modern, static 3-page (+ Privacy Policy route) brochure website built with **Vite + React + Tailwind CSS + Framer Motion + React Router + Lucide React**.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Updating Client Data (No Code Changes Required)

All editable client content lives under `src/data/`:

- `src/data/site.js` — Brand name, tagline, contact person (`Vishnu Bhajantri`), phone/WhatsApp (`7026399336`), Instagram (`@siddson_pharmaceuticals`), mission, vision, USP points, disclaimers, and editable stats.
- `src/data/products.js` — 13 pharmaceutical brand entries (currently realistic placeholders; replace with Siddson's official brand names, compositions, pack sizes, and MRP prices).
- `src/data/certifications.js` — Trust & compliance badge placeholders (replace with verified manufacturing partner certificates, licence numbers, and logos).
- `src/data/reviews.js` — Currently empty (`[]`) so no testimonials are fabricated; adding verified patient, chemist, or doctor review objects automatically switches the homepage Reviews section to the overlapping review-card grid.
