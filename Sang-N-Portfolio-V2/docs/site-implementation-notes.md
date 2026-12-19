# Portfolio V2 implementation handoff

This is a content-and-asset package, not a runnable website. Step 19 will supply the master build prompt.

## Canonical source order
1. content/professional-profile.txt: latest public-oriented professional profile; preserve dates, overlapping roles and achievement wording.
2. content/projects.json: definitive project metadata, routes, category, accent, images, source links and evidence context.
3. content/case-studies/: narrative and caption text. Include qualifications; do not display editorial instructions or technical filenames.
4. content/expertise.json: two equally prominent engineering foundations and supporting capability groups.
5. content/site-map.json: proposed seven main pages and 13 project pages.
6. content/homepage.txt and docs/homepage-concept.txt: homepage content and composition, reconciled to canonical case study titles.
7. docs/portfolio-v2-visual-direction.txt and docs/interactive-experiences.md: design and optional demo requirements.

## Build requirements
Use original dark-first typography, colors and visual identity. Render case studies from the index without adding unsupported claims; the full public detail route may be held until the corresponding review is complete. Homepage feature order: Power Platform (07), .NET (12), AI (13), invoice (08), API (10), ALM (11), only once approved. Category filters may group related projects; do not assign unconfirmed implementation technologies. Use root-relative /assets/... URLs for public files, not /public/assets/... in browser requests.
Render named source links as external links with appropriate attribution. Show the company's product/case context separately from Sang N's personal contribution. Do not publish 01–04 as individually delivered work until the scope is confirmed. Cases 05–06 summarize documented employment work and should not be framed as one confirmed deployment. Cases 07–13 are user-reported achievements.
Use accessible HTML text for all metrics. Use architecture captions and alt descriptions; mark images conceptual. No proprietary UI replica or unapproved screenshot. Add no fake real-world production metric to a simulation.
Use responsive layouts, appropriately sized WebP media, keyboard focus and navigation, reduced-motion and static fallbacks. Homepage globe artwork is sufficient; interactive 3D is optional. An accessible expertise map can be rendered from expertise.json, with no missing diagram dependency.
Authentic portrait is not supplied in this package; omit the portrait or show a neutral initials mark until Sang N supplies an approved portrait. No invented identity, contact information, current employment, client affiliations, job title, testimonial or certification detail; no public display of freelance rate. No real contact form submission or link unless an approved destination exists. Do not publish placeholder emails or profile links.
The full master implementation prompt is not part of this step; do not generate duplicate frameworks or project files prematurely.
