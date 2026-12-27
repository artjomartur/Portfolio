# Nouva — Converted React + Vite + TypeScript App

- **Source export folder:** `/Users/artjombecker/GitHub/Portfolio/framer-nouva-template-fresh-mirror-b9xv` (`https://nouva-template.framer.website/`)
- **Target stack:** React 19, TypeScript, Vite, CSS variables & modular stylesheets (`src/styles/tokens.css`, `src/styles/sections.css`).

## Setup & Commands

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Notes & Limitations

- All static assets from the Framer export are stored under `public/assets/`.
- Framer runtime scripts (`script_main`, `editorbar`, etc.) were replaced with native React state and `IntersectionObserver` hooks (animated stat counters, monthly/yearly pricing switch, FAQ accordion, mobile menu drawer, scroll reveal).
- Server-side authentication, checkout, and form backends are not included in static Framer exports; CTA buttons currently link to `#pricing` or `#top`.
