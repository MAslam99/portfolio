# Muhammad Aslam — Portfolio

Dark, premium portfolio for a Full-Stack Developer & UI/UX Designer.
Built with **React 19 + TypeScript + Vite 8 + Tailwind CSS v4** (design tokens live in `src/index.css`).

## What's inside

| Page | What it is |
| --- | --- |
| `index.html` | The one-page portfolio — hero, about, skills, services, projects, experience, achievements, testimonials, contact, footer. |
| `showcase.html` | A 6400 × 3660 presentation board showing all 11 screens plus the design-system panel (used for case-study / Behance-style exports). |

## Run locally

```bash
npm install
npm run dev          # http://localhost:5173        → one-page site
                     # http://localhost:5173/showcase.html → showcase board
```

## Build & preview

```bash
npm run build
npm run preview      # http://localhost:4173
```

`vite.config.ts` uses `base: './'`, so the generated `dist/` works from any
sub-path (e.g. GitHub Pages at `/portfolio/`).

## Screenshots (optional)

The capture scripts render `dist/` with `puppeteer-core` using the local Chrome
at `C:/Program Files/Google/Chrome/Application/chrome.exe`:

```bash
npm run build
npm run shot:site     # → ../portfolio-site.png  (full one-page capture)
npm run shot:board    # → ../portfolio-showcase.png
npm run shot:frames   # → .shots/f01..f12.png     (per-screen crops)
```

## Project structure

```
src/
  Board.tsx            6400×3660 canvas, frame grid + labels
  screens/             Home, About, Skills, Services, Projects, CaseStudy,
                       Journey (Experience, Achievements), Social (Testimonials,
                       Contact, Footer, DesignSystem)
  ui.tsx               Nav, Chip, Btn, AppShot, Portrait
  brand.tsx            Brand SVGs (lucide v1 dropped brand icons)
  index.css            Design tokens (.screen, .card, .nav, .btn, .frame-shell)
  site.tsx            One-page site entry (index.html)
  showcase.tsx        Board entry (showcase.html)
scripts/               serve.mjs, shot.mjs, site-shot.mjs, frames.mjs, measure*.mjs
```

Every screen is authored at a **1440 px** design width (Case Study 2880,
Design System 1440) and scaled inside its frame, so text stays crisp on the board.
The one-page site scales that same 1440 px canvas to the viewport width.

## Placeholder content

This is a demo/portfolio template — the following are placeholders and should be
replaced with real details before sharing widely:

- **Email:** `hello@muhammadaslam.dev` · **Phone:** `+92 300 123 4567`
  (set in `src/screens/Social.tsx` via `CONTACT_EMAIL` and the `tel:` link)
- **Portrait & avatars:** Unsplash stock photos (`PORTRAIT` in `src/ui.tsx`)
- **Project "screenshots":** hand-built HTML/CSS mocks (`AppShot` in `src/ui.tsx`)
- **Company names, testimonials, awards:** fictional
- **CV:** no PDF is bundled — the "Download CV" buttons are decorative

External links currently point to the GitHub profile
[`github.com/MAslam99`](https://github.com/MAslam99). LinkedIn, X and Dribbble
icons have no URLs yet.
