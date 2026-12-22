# MUGIZH — Child & Family Development Website

Phase 1 responsive website for **MUGIZH (முகிழ்) — Child & Family Development** (*Understand. Nurture. Flourish.*).

## Structure

* `site/` — React + Vite + React Router web application
  * `src/data/siteContent.js` — Centralized CMS-ready content file (copy, services, therapy pathways, schools, programmes, founder profile, resources)
  * `src/styles/theme.css` — Brand design tokens (`#155E53`, `#FDF5E1`, `#F59E2A`, `#8F5892`), typography (`Plus Jakarta Sans`, `Poppins`, `Noto Sans Tamil`), and responsive layouts
  * `src/components/` — Header/Navbar, Footer, Floating WhatsApp button, Layout, Icons, PageHero, CTA Banner
  * `src/pages/` — All 10 core routes (`/`, `/about`, `/services`, `/child-development-therapy`, `/for-schools`, `/programmes`, `/resources`, `/book-consultation`, `/privacy`, `/terms`)
  * `public/assets/` — Trimmed transparent PNG logo and editorial visuals

## Local Development

```bash
cd site
npm install
npm run dev
```

## Production Build

```bash
cd site
npm run build
```
# Mugizh-Wellness
