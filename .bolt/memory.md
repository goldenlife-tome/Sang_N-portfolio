# Project memory

## Product intent & audience

- Personal professional portfolio site (Vite + React SPA), 20 routes: 7 primary pages (Home, About, Expertise, Projects, Experience, Architecture Lab, Contact) + 13 case-study detail pages.
- Case studies sourced from an authoritative manifest plus 13 narrative text files, parsed at build time into a single reusable detail template.
- Audience: prospective clients/employers reviewing the owner's software architecture and engineering work.

## Brand personality & voice

- Precise, evidence-first tone: reported numbers shown exactly (e.g., "1,500+ users", "80%", "12 seconds to under 2 seconds").
- Honest labeling culture: claims categorized as company-reported vs. employment-experience vs. user-reported.

## Visual design & UX direction

- Hero direction (user-driven): animated globe centerpiece — slow auto-rotating Earth with latitude/longitude lines, glowing land masses, orbital paths, and technology objects circling it, rendered in a canvas panel. Inspired by reference sites (globe landing pages, Orbita 3D, Threshold Rentals) as motion/style cues only — explicitly not to be copied.
- Case-study template: breadcrumb, hero, evidence label, full narrative, architecture figure with caption and enlarge option, source links, prev/next navigation.
- Components/patterns: project search with category/technology filters, result count, clear-filters, empty state; Architecture Lab gallery of 13 diagrams with lightbox; 7 interactive demos (Enterprise Scale Explorer, Invoice Automation Simulator, Performance Lab, API Mission Control, Release Control Room, Backend API Lab, AI Agent Studio) — all local, synthetic data, labeled, keyboard-accessible, resettable.
- Responsive: two-column About/Contact sections stack to single column on phones; mobile navigation implemented.
- Accessibility: skip link, keyboard-accessible demos, reduced-motion support, unique titles/descriptions per page, 404 page.

## Decisions, constraints & rationale

- Hero canvas replaced prior image-drift treatment with the rolling-globe composition (globe rotation, orbit paths, orbiting tech objects) per user preference.
- Contact page deliberately has no contact details yet; includes a local-only brief builder (no network submission) pending approved details.
- Site is a private preview: "Private preview / draft-review-required" banner plus `noindex` on every page; nothing published.
- Preview server is blocked in the build environment — runtime smoke tests impossible; validation relied on type check, production build (516 KB JS / 150 KB gzipped), and bundle-content checks (13 case titles, 27/27 WebP images confirmed).
- 27 images (26 case images + homepage concept illustration) served from existing folder, no duplication.
- SPA deep-link reloads rely on Vite's default SPA fallback; hosting must support it (noted in README).

## Open questions & assumptions

- Awaiting user's feedback on the new globe hero implementation (rotation speed, orbit styling, marker treatment are first-pass choices).
- Awaiting user's explicit approval of the 13 case studies before any publication.
- Awaiting approved contact details for the Contact page.
- Visual/layout checks at specific screen sizes not yet done by the user — recommend a quick look in the app preview despite responsive design.