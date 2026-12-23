# Project memory

## Product intent & audience

- Personal professional portfolio site (Vite + React SPA), 20 routes: 7 primary pages (Home, About, Expertise, Projects, Experience, Architecture Lab, Contact) + 13 case-study detail pages.
- Case studies sourced from an authoritative manifest plus 13 narrative text files, parsed at build time into a single reusable detail template.
- Audience: prospective clients/employers reviewing the owner's software architecture and engineering work.

## Brand personality & voice

- Precise, evidence-first tone: reported numbers shown exactly (e.g., "1,500+ users", "80%", "12 seconds to under 2 seconds").
- Honest labeling culture: claims categorized as company-reported vs. employment-experience vs. user-reported.

## Visual design & UX direction

- Homepage hero is now a cinematic full-bleed section (Fountain-inspired, per user reference — cue only, not copied): full-screen canvas behind the headline instead of a split/boxed card.
  - Self-turning 3D Earth (realistic Earth texture on a sphere, curvature, day-side highlight, limb shading, glowing blue atmosphere halo), positioned right-of-center on desktop.
  - Four glass tech cards (Power Platform, C#/.NET, Azure AI, API) circle the globe on tilted dashed orbits with glowing pulse trails.
  - Sparkles: 140 twinkling background stars (some with cross-ray flares) + 26 faster sparkles swirling around the globe.
  - Mouse parallax: stars drift one way while globe/sparkles/orbits shift the other, smoothly eased.
  - Soft dark gradient behind headline/buttons for readability; stacks gracefully on phones.
- Reduced-motion visitors get a calm static frame; rotation speed and sparkle density are tunable knobs.
- Case-study template: breadcrumb, hero, evidence label, full narrative, architecture figure with caption and enlarge option, source links, prev/next navigation.
- Components/patterns: project search with category/technology filters, result count, clear-filters, empty state; Architecture Lab gallery of 13 diagrams with lightbox; 7 interactive demos (Enterprise Scale Explorer, Invoice Automation Simulator, Performance Lab, API Mission Control, Release Control Room, Backend API Lab, AI Agent Studio) — all local, synthetic data, labeled, keyboard-accessible, resettable.
- Responsive: two-column About/Contact sections stack on phones; mobile navigation implemented.
- Accessibility: skip link, keyboard-accessible demos, reduced-motion support, unique titles/descriptions per page, 404 page.

## Decisions, constraints & rationale

- Hero evolution: image-drift treatment → rolling-globe composition → current full-bleed cinematic scene (Fountain.com reference) per user request. Canvas sits behind content; prior glass tech cards retained as orbiting elements.
- Contact page deliberately has no contact details yet; includes a local-only brief builder (no network submission) pending approved details.
- Site is a private preview: "Private preview / draft-review-required" banner plus `noindex` on every page; nothing published.
- Preview server is blocked in the build environment — runtime smoke tests impossible; validation relied on type check, production build (516 KB JS / 150 KB gzipped), and bundle-content checks (13 case titles, 27/27 WebP images confirmed).
- 27 images (26 case images + homepage concept illustration) served from existing folder, no duplication.
- SPA deep-link reloads rely on Vite's default SPA fallback; hosting must support it (noted in README).

## Open questions & assumptions

- Awaiting user feedback on the new full-bleed cinematic hero (rotation speed, sparkle density, parallax strength are first-pass choices, easy to tune).
- Awaiting user's explicit approval of the 13 case studies before any publication.
- Awaiting approved contact details for the Contact page.
- Visual/layout checks at specific screen sizes not yet done by the user — recommend a quick look in the app preview despite responsive design.