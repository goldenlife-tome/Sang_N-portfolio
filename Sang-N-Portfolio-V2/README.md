# Sang N — Portfolio V2

**Content and assets handoff (Step 18), not application source code.** This package contains 13 case studies, 27 optimized WebP files, the latest public-oriented profile, proposed 20-page site map, expertise map and supporting implementation notes.

## Use with GitHub
1. Extract this archive. Copy the **contents of the Sang-N-Portfolio-V2 folder** into the root of your existing local clone of Sang_N-portfolio; do not create a nested project folder.
2. Compare existing files first, preserve any application code, and back up or review older asset references. Avoid replacing unrelated README or application files without reviewing the diff.
3. Keep the separate Private Review archive local. It is not intended for a public repository.
4. Review the evidence and permissions in docs/publishing-checklist.md before committing or publishing in a public repository. Use a private staging repository if permission or individual contributions have not been confirmed.
5. After reviewing: git status --short; git add content public/assets docs README.md; git diff --cached --stat; git commit -m "Prepare portfolio V2 content and assets"; then push only when ready.
6. Import or connect the repository in Bolt.new using the forthcoming Step 19 master implementation prompt. These files do not contain an app, a package.json or a build command.

## Important inputs
- content/professional-profile.txt
- content/homepage.txt
- content/expertise.json
- content/site-map.json
- content/projects.json
- content/case-studies/
- public/assets/
- docs/

Use the content manifest for the canonical image paths and routes. Website public URLs use /assets/... (not /public/assets/...). All case study artwork is conceptual. Review source links and claims before publishing. Optional portrait and approved contact details are not included. No real client screenshots are bundled in this public-oriented package; original provided reference media are retained separately for rights and source review.
