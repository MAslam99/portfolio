# Mohammad Aslam — Portfolio

Dark, premium portfolio for a **Full-Stack Developer & AI Enthusiast**, built with
**React 19 + TypeScript + Vite 8 + Tailwind CSS v4**. The visual language follows the
supplied design system: deep navy surfaces, `#0A65FA` / `#2E90FF` accents, **Inter** for
body copy and **Plus Jakarta Sans** for display type.

## What's inside

| Entry | What it is |
| --- | --- |
| `index.html` | The live one-page portfolio — sticky header, hero, about, skills, services, projects, case study, experience, achievements, testimonials, contact and footer. |
| `showcase.html` | The **11-screen showcase board** (1536 × 1024 design canvas) with the page frames, numbered labels and the design-system sidebar. Intended for screenshots / Behance-style exports. |

Both entries share the same screen components (`src/screens/*`), so the board and the
site can never drift apart.

## Run locally

```bash
npm install
npm run dev            # http://localhost:5173            → one-page site
                       # http://localhost:5173/showcase.html → showcase board
npm run build
npm run preview        # http://localhost:4173
```

`vite.config.ts` uses `base: './'`, so `dist/` works from any sub-path (for example
`https://<user>.github.io/portfolio/`).

## The header

The in-page header is the one from the reference screens — **not** the showcase strip:

- `MA.` wordmark and Home / About / Skills / Projects / Experience / Contact links.
- Blue **Download CV** pill on the right.
- Scrollspy highlights the section currently in view.
- Below 900 px the links collapse into a burger menu; the Download CV pill stays
  visible in the header (and is repeated in the menu).

The showcase strip (name, "Build • Innovate • Inspire", page count) exists only on
`showcase.html`, matching the reference board.

## CV

`public/Mohammad-Aslam-CV.pdf` is a real, one-page US-Letter CV linked from every
download button (`<a download>`). Its layout mirrors the supplied
`Ashfaque-Ali-CV-Template.pdf` (Computer Modern typography, small-caps section
headings, same spacing and hierarchy) and is generated from HTML:

```bash
npm run cv             # → public/Mohammad-Aslam-CV.pdf (and .shots/cv-preview.png)
```

Edit the content/style in `scripts/make-cv.mjs` and re-run the command. The Computer
Modern webfonts are bundled in `scripts/fonts/` and inlined into the HTML as data URIs.

## Portrait assets

The portrait uses the supplied DP (`Muhammad Aslam dp.WEBP`), background removed and
trimmed:

- `src/assets/aslam.png` — full transparent cutout (hero).
- `src/assets/aslam-waist.png` — waist-up crop (About portrait card).
- `src/assets/aslam-face.png` — square head-and-shoulders crop (testimonial avatar + CV).

Both are transparent PNGs, so the page gradients and glows show through.

## Responsive behaviour

- **≥ 901 px** — sections are authored on a 1440 px canvas and the site presents them
  at natural width; the showcase frames scale by `frame.w / 1440`.
- **≤ 900 px** — sections reflow: single-column hero with the portrait and tech badges
  stacked, two-column stats, single-column cards, compact type scale and the burger
  navigation. Verified at 390 px with **zero horizontal overflow**.
- **showcase.html** is a fixed design canvas (1536 × 1024), meant for capture rather
  than phone browsing.

## Capture scripts

Requires local Chrome at `C:/Program Files/Google/Chrome/Application/chrome.exe`
(override targets in the scripts if yours differs).

```bash
npm run build
npm run shot:board     # → ../portfolio-showcase.png  (1536 × 1024 @ 3×)
npm run shot:site      # → ../portfolio-site.png      (full 1440 px page)
npm run shot:mobile    # → ../mobile-1..4.png         (390 px page)
npm run shot:frames    # → .shots/f01..f11.png        (per-screen crops)
```

Environment overrides: `SHOT_W`, `SHOT_H`, `SHOT_SCALE`, `SHOT_OUT` for `shot.mjs`;
`SHOT_W` for `mobile-shot.mjs`.

## Project structure

```
src/
  site.tsx              One-page entry (index.html): sticky nav + 11 sections
  showcase.tsx          Board entry (showcase.html)
  Board.tsx             1536×1024 board: header, frames, design-system sidebar
  layout.ts             Design heights + frame geometry for all 11 screens
  screens/
    Home.tsx            Hero, tech badges, stats
    About.tsx           Portrait card, info bar, journey / goals
    Skills.tsx          Six skill groups
    Services.tsx        Four service cards
    Projects.tsx        Featured FYP + POS desktop app cards
    CaseStudy.tsx       AI-Driven Smart Coach Service Management System case study
    Journey.tsx         Experience timeline, education + Achievements/certificates
    Social.tsx          Testimonials, Contact form, Footer, DesignSystem
  ui.tsx                Nav, Wordmark, buttons, icons, screenshot mocks
  techIcons.ts          Inline Simple Icons paths (React, Node, Figma, …)
  index.css             Tokens, layout, all screen styles, responsive rules
scripts/
  make-cv.mjs           Builds the CV PDF
  shot.mjs              Board screenshot (3×)
  site-shot.mjs         Full desktop site screenshot
  mobile-shot.mjs       390 px screenshot in chunks
  frames.mjs            Per-frame crops from the board
  serve.mjs             Tiny static server helper used by the capture scripts
  fetch-icons.mjs       Regenerates src/techIcons.ts from Simple Icons metadata
public/
  Mohammad-Aslam-CV.pdf Downloadable CV
```

## Deploy to GitHub Pages

`.github/workflows/deploy.yml` builds the project and publishes `dist/` on every push
to `main`.

1. Push the repo to GitHub (`origin` is `https://github.com/MAslam99/portfolio.git`).
2. In **Settings → Pages**, set **Source** to **GitHub Actions** (one-time).
3. The site goes live at `https://maslam99.github.io/portfolio/`.

No path configuration is needed because `base` is relative.

## Placeholder content

The design is final; these details should be replaced with real values before sharing
widely:

- **Email:** `aslammushaikh@gmail.com` (used in About, Contact, Footer, CV and the `mailto:` form).
- **Location:** Pakistan.
- **Social links:** GitHub (`github.com/MAslam99`) and LinkedIn
  (`linkedin.com/in/mohammad-aslam-shaikh`). No other social accounts are linked.
- **Projects:** two projects are shown — the AI-Driven Smart Coach Service Management
  System (final-year project) and a Point of Sale desktop application. Links point to
  the GitHub profile; previews are hand-built HTML/CSS mocks (`Shot` in `ui.tsx`).
- **Company names and testimonials:** illustrative.
- **Certificates:** real certificates (ISPR internship, Google Cybersecurity, Google AI
  Essentials, QUEST 3rd Position, Govt. Pilot HSS Larkana appreciation, 3rd Larkana Talent
  Expo 2020) live in `public/certificates/`; the Achievements section links to them.
- **Phone:** none is published on the site.
