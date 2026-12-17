# Status: start here

Replace this file's contents as work moves. Never append history.

**Updated:** 17 December 2026, at a checkpoint before /clear
**Phase:** design restart, ready to build **section 1: navbar and hero**.
The first Home (`src/app/page.tsx`, `src/components/home/`, `src/components/drawing/`) is **rejected in full**. Do not reuse its look. It stays in git at `2e2cb38`.

## Read
1. `DESIGN.md`: new and short. What the founder wants, and the proposed look and sections.
2. `research/08-rival-review.md`: what the rivals look like and whom they serve. Look at these in `research/captures/`: `giga`, `suzlon`, `adanigreen`, `poweron`, `stravitech`.
3. `research/07-business.md` sections 2, 6 and 7 for services, numbers and projects. Its advice to lead with the factory head and to tell the "still dead" story was **rejected**.

`docs/plan.md`, `docs/roadmap.md`, `docs/agents.md` and `docs/build-guide.md` describe the old plan. Only the wording table and photo warnings in the build guide still hold.

## Next
1. Find the hero picture: turbines, lines and solar at golden hour, at least 2,400 px wide, with a turbine that can be cut out. Any source.
2. Remove the old Home from the page. Build navbar and hero only: turning blades, light parallax, "Get a quote" and "WhatsApp".
3. Check at 1440, 1024, 768 and 375 px. Look at it beside `giga.jpg` and `stravitech.jpg`. If it is not as good, fix it before showing.
4. Show the founder desktop, then phone. Wait for approval before section 2.

## Waiting on the founder
Nothing blocks section 1. He judges the look there: colours, typeface, how the windmill moves.

## Tools
- `npm run dev` serves the site on http://localhost:8090. Not running now.
- `tools/look.sh <folder>` takes screenshots (options in `tools/shot.cjs`). `tools/capture.cjs` captures outside sites. Headless Chromium is approved by the founder for both.
- Claude in Chrome was not available in this session.
- Openverse and Wikimedia Commons answer image searches by script. Unsplash, Pexels and Pixabay refuse scripts.
- Ports 8080 and 8791 belong to other projects.

No builder agents until the founder has approved the look.
