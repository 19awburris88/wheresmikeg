# WheresMikeG

Personal brand website for **Mike Gillis** — Indianapolis-based digital marketer, food & lifestyle content creator, event host, and co-founder of WDRFA.

Built with React 19 + Vite 8.

---

## What's inside

| Section | Description |
|---|---|
| Hero | Full-bleed intro with animated headline and scroll cue |
| Story | Mike G's background, 10+ years in the game, animated stat counter |
| Stats Strip | 4 key numbers (events, years, wine labels, brand partners) with live count-up |
| Food & Lifestyle | 3-card grid showcasing Indy's dining and brunch scene |
| Events | Featured event + 3-card grid (Sunday Funday, Sunset Sundays, NYE Gala, Launch Parties) |
| Wine Collaboration | Daniel's Vineyard partnership — Reflection & Sherrce labels |
| Moments | Drag-to-scroll photo strip of candid moments |
| Work With Me | Brand partnership ticker + services offered |
| Contact | Contact form with subject selector |
| Footer | Links, social handles, copyright |

## Features

- Custom animated loader
- Scroll progress bar
- Smooth scroll-reveal animations (IntersectionObserver)
- Custom cursor with lag effect
- Floating CTA button
- Drag-to-scroll moments strip
- Animated stats counter
- Marquee ticker (infinite scroll)
- Film grain texture overlay
- Active nav link tracking
- Fullscreen mobile menu
- Google Fonts (Lora serif for body copy)

## Brand palette

| Name | Hex |
|---|---|
| Midnight Black | `#111315` |
| Bone White | `#f3f0e9` |
| Steel Blue | `#4e6882` |
| Burnished Copper | `#c16a3d` |
| Vineyard Burgundy | `#6a3a42` |
| Taupe | `#8d7767` |
| Sand | `#d7c8b0` |

## Stack

- [React 19](https://react.dev/)
- [Vite 8](https://vite.dev/)
- CSS custom properties — no Tailwind, no CSS modules
- Google Fonts (Lora)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

```bash
npm run build   # production build → dist/
npm run preview # preview the production build locally
```

## Project structure

```
src/
  App.jsx        # all sections, state, effects
  index.css      # all styles
  assets/        # images (logo, profile photos, event photos, food photos, wine photos)
public/
  favicon.png    # site icon (mikeglogo)
index.html       # Google Fonts link, OG meta tags, page title
```

---

© WheresMikeG. All rights reserved.
