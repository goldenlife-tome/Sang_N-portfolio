# Sang N — Portfolio V2 (Private Development Preview)

Power Platform & C#/.NET Architect portfolio. React + TypeScript + Vite + React Router.
All 20 routes implemented: 7 primary pages, 13 case-study detail pages.

**Status: all 13 case studies are draft-review-required. This is a private preview — do not publish or deploy
publicly until content is explicitly approved.** `index.html` carries `noindex, nofollow`, and every page title is
suffixed "(Private Preview)". Client-side hiding and noindex are not confidentiality guarantees; do not host the
preview on a public URL.

## Setup

```bash
npm install
npm run dev       # local development
npm run build     # type-check + production build to dist/
npm run preview   # serve the production build locally
```

## Source layout

- `Sang-N-Portfolio-V2/content/` — authoritative source content (do not edit lightly):
  - `projects.json` — 13-project manifest (routes, assets, evidence, captions, featured order)
  - `expertise.json` — two foundations + six connecting capabilities
  - `site-map.json` — definitive 20-route list
  - `professional-profile.txt`, `homepage.txt` — profile and homepage copy
  - `case-studies/*.txt` — 13 case narratives (parsed at build time, one shared template)
- `Sang-N-Portfolio-V2/public/` — 27 WebP images, served at `/assets/…` (configured as Vite's public directory;
  nothing is duplicated)
- `src/data/` — typed data layer: JSON imports, profile parser, case-study text parser
- `src/pages/` — one component per route; all 13 detail pages share `ProjectDetail.tsx`
- `src/demos/` — seven optional local simulations (see below)
- `src/styles/global.css` — design tokens and all styling (dark enterprise theme, no CSS framework)

## Routing / hosting fallback

Deep links use HTML5 history routing with a catch-all 404 page. Any SPA host must serve `index.html` for unknown
paths (Vite dev and `vite preview` do this automatically; most static hosts need a rewrite rule, e.g.
`/* → /index.html`).

## Updating content or assets

Edit the files under `Sang-N-Portfolio-V2/content/` and the manifest; pages read them at build time. Case-study
text files follow a fixed structure (title, subtitle, `Evidence:`/`Category:`/`Company:`/`Client:` header lines,
ALL-CAPS section headings, `-` bullets and `1.` numbered lists). Replace images in
`Sang-N-Portfolio-V2/public/assets/` keeping the same filenames, or update the paths in `projects.json`.

## Demos — limitations

Seven optional, deterministic, client-side simulations (07 Enterprise Scale Explorer, 08 Invoice Automation
Simulator, 09 Performance Lab, 10 API Mission Control, 11 Release Control Room, 12 Backend API Lab, 13 AI Agent
Studio) live on their case pages. All use synthetic data only: no live APIs, models, payments, credentials or
uploads; nothing is transmitted. They are clearly labeled as conceptual demos and are not evidence of the reported
outcomes.

## Publication review checklist

1. Obtain explicit approval for every case study's personal scope, claims and disclosures (evidence labels on each
   page distinguish company-reported, employment-experience and user-reported content).
2. Add approved contact details to `/contact` (none are invented in this preview).
3. Remove the private-preview review banner and `noindex` meta only after approval.
4. Configure the SPA hosting fallback, then deploy. Do not host the preview on a public URL before approval.
