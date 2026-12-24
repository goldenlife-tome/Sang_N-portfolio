# Project memory

## Product intent & audience

- Personal professional portfolio site (Vite + React SPA), 20 routes: 7 primary pages (Home, About, Expertise, Projects, Experience, Architecture Lab, Contact) + 13 case-study detail pages.
- Case studies sourced from an authoritative manifest plus 13 narrative text files, parsed at build time into a single reusable detail template.
- Audience: prospective clients/employers reviewing the owner's software architecture and engineering work.

## Brand personality & voice

- Precise, evidence-first tone: reported numbers shown exactly (e.g., "1,500+ users", "80%", "12 seconds to under 2 seconds").
- Honest labeling culture: claims categorized as company-reported vs. employment-experience vs. user-reported.

## Visual design & UX direction

- **Redesign implemented (v3): "architecture intelligence" editorial system**, fully replacing the space/planet metaphor the user had outgrown.
  - Homepage: two-column editorial hero; interactive capability-graph canvas as the single continuously animated visual (nodes for Power Platform, .NET, cloud, AI, APIs, data; animated data pulses, subtle grid depth, proximity highlighting).
  - Old ambient space canvas no longer mounted; homepage hero no longer a full-screen scene.
  - One shared surface language for inner pages: calmer cards, consistent borders, one hover language, restrained/shorter page transitions.
  - Motion reserved for the hero graph and meaningful interactions; global tilt and constant ambient loops removed.
  - Mobile menu rewritten to expose real open/closed state.
- Case-study template: breadcrumb, hero, evidence label, full narrative, architecture figure with caption and enlarge option, source links, prev/next navigation.
- Components/patterns: project search with category/technology filters, result count, clear-filters, empty state; Architecture Lab gallery of 13 diagrams with lightbox; 7 interactive demos (Enterprise Scale Explorer, Invoice Automation Simulator, Performance Lab, API Mission Control, Release Control Room, Backend API Lab, AI Agent Studio) — all local, synthetic data, labeled, keyboard-accessible, resettable.
- Responsive: two-column About/Contact sections stack on phones; mobile navigation implemented.
- Accessibility: skip link, keyboard-accessible demos, reduced-motion support, unique titles/descriptions per page, 404 page.

## Decisions, constraints & rationale

- Hero evolution: image-drift → Earth-globe composition → fully procedural space scene → current architecture-graph editorial design. User explicitly rejected recognizable imagery, then asked for a full creative redesign ("be creative, don't stay stuck on current state"), which granted license to discard the space metaphor entirely.
- Lesson learned: this user prefers bold reinvention over incremental polish; earlier "no changes" visual audit recommendation was effectively superseded by the user's redesign mandate.
- Design principle established: exactly one signature animated visual per site; everything else stays quiet — tradeoff accepted of less spectacle for stronger credibility/readability.
- Contact page deliberately has no contact details yet; includes a local-only brief builder (no network submission) pending approved details.
- Site is a private preview: "Private preview / draft-review-required" banner plus `noindex` on every page; nothing published.
- Preview server is blocked in the build environment — runtime smoke tests impossible; validation relies on type check, production build, and bundle-content checks. Redesign passes typecheck and production build.
- 27 images (26 case images + homepage concept illustration, now unused by hero) served from existing folder, no duplication.
- SPA deep-link reloads rely on Vite's default SPA fallback; hosting must support it (noted in README).

## Open questions & assumptions

- User has not yet reacted to the completed architecture-graph redesign; expect iteration on the new hero/graph look and validate direction early.
- Awaiting user's explicit approval of the 13 case studies before any publication.
- Awaiting approved contact details for the Contact page.
- Visual/layout checks at specific screen sizes not yet done by the user — recommend a quick look in the app preview despite responsive design (build environment cannot render a browser).