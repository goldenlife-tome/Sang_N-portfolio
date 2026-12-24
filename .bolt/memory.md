# Project memory

## Product intent & audience

- Personal professional portfolio site (Vite + React SPA), 20 routes: 7 primary pages (Home, About, Expertise, Projects, Experience, Architecture Lab, Contact) + 13 case-study detail pages.
- Case studies sourced from an authoritative manifest plus 13 narrative text files, parsed at build time into a single reusable detail template.
- Audience: prospective clients/employers reviewing the owner's software architecture and engineering work.

## Brand personality & voice

- Precise, evidence-first tone: reported numbers shown exactly (e.g., "1,500+ users", "80%", "12 seconds to under 2 seconds").
- Honest labeling culture: claims categorized as company-reported vs. employment-experience vs. user-reported.

## Visual design & UX direction

- Homepage hero is a fully generated cinematic deep-space scene (Fountain-inspired direction — cue only, not copied), now the third iteration: user rejected both earlier image-drift and Earth-texture treatments.
  - Entirely procedural canvas — no image assets in the hero; centered oversized headline and actions instead of a split/boxed layout.
  - Dark navy cosmic background with animated nebula haze, 220 twinkling stars with occasional flares.
  - Floating glowing planets with rings, large luminous planetary horizon across the lower half, orbit lines with four labeled architecture nodes (PP, .NET, AI, API).
  - Smooth cursor-reactive parallax; reduced-motion visitors get a calm static frame.
- Case-study template: breadcrumb, hero, evidence label, full narrative, architecture figure with caption and enlarge option, source links, prev/next navigation.
- Components/patterns: project search with category/technology filters, result count, clear-filters, empty state; Architecture Lab gallery of 13 diagrams with lightbox; 7 interactive demos (Enterprise Scale Explorer, Invoice Automation Simulator, Performance Lab, API Mission Control, Release Control Room, Backend API Lab, AI Agent Studio) — all local, synthetic data, labeled, keyboard-accessible, resettable.
- Responsive: two-column About/Contact sections stack on phones; mobile navigation implemented.
- Accessibility: skip link, keyboard-accessible demos, reduced-motion support, unique titles/descriptions per page, 404 page.

## Decisions, constraints & rationale

- Hero evolution: image-drift → Earth-globe composition → current fully procedural scene. User explicitly rejected the Earth image and asked for a closer match to Fountain.com's first-screen style, urging creative freedom. Lesson: prefer original procedural/gradient-based scenes over recognizable imagery for this user.
- Visual audit (latest pass, no changes made): the site reads as two different products — cinematic space homepage vs. restrained engineering dashboard — with too many simultaneous animations competing for attention. Recommended direction: a calmer "animated architecture system" — keep one memorable canvas node-graph visual matched to the navy/blue design tokens, remove global tilt and constant ambient motion, simplify hero hierarchy, reserve animation for meaningful interactions (tradeoff: less spectacle, stronger credibility/readability). Next step is this focused redesign, not adding more effects.
- Contact page deliberately has no contact details yet; includes a local-only brief builder (no network submission) pending approved details.
- Site is a private preview: "Private preview / draft-review-required" banner plus `noindex` on every page; nothing published.
- Preview server is blocked in the build environment — runtime smoke tests impossible; validation relies on type check, production build (516 KB JS / 150 KB gzipped), and bundle-content checks (13 case titles, 27/27 WebP images confirmed; hero image no longer referenced).
- 27 images (26 case images + homepage concept illustration) served from existing folder, no duplication; homepage illustration now unused by hero.
- SPA deep-link reloads rely on Vite's default SPA fallback; hosting must support it (noted in README).

## Open questions & assumptions

- User has not yet responded to the "animated architecture system" redesign recommendation (single node-graph hero, calmer motion, tighter token alignment) — awaiting approval before touching animation/motion code.
- Hero look revised twice already; expect further iteration and validate direction early before adding polish.
- Awaiting user's explicit approval of the 13 case studies before any publication.
- Awaiting approved contact details for the Contact page.
- Visual/layout checks at specific screen sizes not yet done by the user — recommend a quick look in the app preview despite responsive design.