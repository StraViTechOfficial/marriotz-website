# Status: start here

Replace this file's contents as work moves. Never append history.

**Updated:** 19 December 2026, night
**Phase:** Projects, Quality & Safety, Clients and Contact built 19 Dec night (Contact: `src/components/contact3/`, Google map embed), (all wait for his look). Q&S: `src/components/quality3/` + `content/m/quality-page.ts` (equipment tabs, 7 s bar, the one movement). Clients: `src/components/clients3/` + `content/m/clients-list.ts` (logo wall with hover/tap work line, directory by sector, testimonials as a reading list). Clean-up done 19 Dec night: 46 old files no route reached were deleted (about, clients, contact, quality, projects, page, home2 except HeroVideo, forms/ProposalForm, old content files); history in git. STITCH then removed its unused services files and ui.tsx. Services pages are built by STITCH-DESIGNER (waiting for his look). Projects page: Files: `src/components/projects3/`, explorer grid view in `src/components/home3/ProjectExplorer.tsx` (views prop, ?view=map), `Explorer` export in `Reach.tsx`; project pages link back to /projects. Founder ruled: the map left Home (19 Dec night); it lives only on /projects. Home's rail button reads "All 40 projects"; service cards and About link to /projects; a hairline now separates the black rail from the black testimonials. Services is being done in another session: do not touch it.
**SAFE TO CLEAR:** yes. Nothing running except the dev server (8090) and a static server on 8775 (Stitch About mock-up). Last commit `41660b4`; everything since is uncommitted: commit or push only when the founder says.

## Read
1. `docs/decisions.md`: all 19 Dec entries (content source rule, About direction, tone).
2. `docs/plan-v3.md` step table (Projects = step 4: "grid + details modal kept"), and `docs/brief.md` projects by district.
3. `research/06-marriotz-facts.md` (project table, photo warnings) and `research/08-rival-review.md` before planning.
4. Look at http://localhost:8090/projects and /projects/<slug> at 1345 x 600 as they stand; Home's projects rail and map explorer (`src/components/home3/Projects*.tsx`, `ProjectExplorer.tsx`) already show projects: say it once.

## Next
0. Home "How a project runs" bugs fixed 19 Dec night (mouse wheel trap, fast-spin skip, all-cards flash on jump back, tablets): see decisions. Rest of Home checked at 1345 and 375: no errors, no overflow. Projects plan played back to the founder; build after his yes.
1. Projects page: plan first (job, form, real content from `src/content/m/projects.ts`), play it back to the founder in a few lines, then build section by section, desktop then phone. Research references if he asks (Stitch CLI works: see About below).
2. Still waiting for his look: Home testimonials and FAQ, project rail, map explorer, About (final).

- 19 Dec night: STITCH-DESIGNER is restyling the top menu on all pages (founder's request): leave `src/components/ui/SiteHeader.tsx` and `.module.css` to it.

- **19 Dec night, LOCK (founder via STITCH-DESIGNER):** only Home, /services and the four service pages are visible until he says "unlock". STITCH moves the other route files (about, projects, quality-safety, clients, contact, oldhome) into `src/app/(site)/_locked/` and swaps next/link for a site Link that makes links to hidden pages inert. Rules while locked: import Link from "@/components/ui/Link" (never next/link); internal addresses passed as props to client components go through visible() on the server; no new folders in src/app; locked page files live in `src/app/_locked/site/<name>/` (editable, not served). Switch: `tools/pages.sh lock | unlock | status`; run unlock only when the founder says "unlock" (then tell STITCH). Git (19 Dec night, STITCH): main has local commit 09cbb3c with the visible site only (not pushed; docs uncommitted). Hidden pages stay on disk, ignored via .git/info/exclude, stored on local branch `full-site`. After changing a hidden page run `tools/pages.sh save`; after adding files for one run `tools/pages.sh lock`; run `tools/pages.sh check` before any commit. Never `git clean -x`, never push `full-site`, main pushed to origin on the founder's word (19 Dec night, 0ae9476); the repo is public, so research/ and source/ stay git-ignored and full-site is never pushed. Footer: founder picked Bricolage Grotesque (lab option 4) for "Electromech / & Engineering Projects" beside MARRIOTZ; built in SiteFooter (cqi sizes, stacks under 640 px). Font lab removed.

## Services handoff (STITCH-DESIGNER, 19 Dec)
- **LATEST (19 Dec night): STITCH-DESIGNER builds /services and /services/[slug] itself in this repo, at the founder's request.** Its paths: src/app/(site)/services/**, src/components/services/**, src/content/m/service-pages.ts, public/services/**. Do not edit those. Everything below about handoffs is void.
- Founder approved the /services mock-up: http://localhost:8774/dial.html; source `~/stravitech/site-factory/builds/marriotz-home/services-directory/` (build.mjs section A, README.md; line.html is the rejected one). Build it after Projects.
- One held screen: true circle with the photo on the left, list on the right; scroll picks the service, disc half-turn 0.9 s, photo opens like a fan; 5 s auto-turn with pause button; stacked blocks under 900 px wide or 520 px tall, reduced motion, no JS. Replaces the four boxes; the 8-step process section still goes. 4 services, 22 items (names in build.mjs). Page-change on click is in the same file.
- Do not add back: rim numbers, rings, ticks, moving light, slow photo zoom, oval. Do not print 220 kV. "Terminal station" unconfirmed; photos p1, p2, p4 are stand-ins.
- /services/<name> pages (founder, 19 Dec, later): stay simple, like the live /services/turnkey-electrical-projects page, with small section-by-section animations; no held screens, no scroll lock. He rejected STITCH's big Substations & Lines mock-up. Keep the existing pages as they are until STITCH sends the approved design.
- **ON HOLD (STITCH, 19 Dec, latest):** do not build the four service pages; founder wants them restyled like Home/About (square, notched, condensed headings, different list layouts). STITCH redesigns Turnkey first and sends a new handoff. Nothing built from the earlier handoff.
- 19 Dec, later: STITCH sent the four /services/<slug> mock-ups to build (Turnkey approved by him; the other three use the same frame, not yet seen): http://localhost:8774/pages/{turnkey,substations,panels,approvals}.html; source `~/stravitech/site-factory/builds/marriotz-home/services-directory/pages/` (data.mjs, page.css, page.js, build.mjs, img/, README.md). Replaces PageBanner + ServiceDetail; keep our header/footer/WhatsApp; make links internal. Normal scroll; enquiry card CSS-sticky, in flow under 1024 px; photo uncovers once 0.65 s, ticks draw, questions open smoothly. Hold "Terminal station" (hold: true); no 220 kV; credit or replace Wikimedia/Flickr photos; drop Sliderbanner-2.jpg (Shutterstock match).
- Founder said he wants the services pages attached to the main site next: order of Services vs Projects to be confirmed with him.
- Client to confirm "up to 220 kV" in live titles and footer (highest listed job is 132 kV).

## About, as built 19 Dec
- Files: `src/components/about3/AboutPage.tsx`, `AboutMotion.tsx`, `AboutPage.module.css`; content `src/content/m/about-page.ts` (SEED lines listed in `docs/seeded/about-quality-clients.md`).
- Sections: hero (heading lines rise, photo deck), Our company + company at a glance, A message from our leadership (dark band, crew photo turns and settles), Mission/Vision/Commitment tabs with 6 s amber progress bar, Our values (4 photo cards), team tabs (3 groups), next links, contact band.
- `src/app/layout.tsx` has `suppressHydrationWarning` on <html>: About marks <html> before paint so its head opens without a flash.
- Rejected on the way (kept for reference): scroll story `docs/plan-about-story.md`; Stitch mock-up at http://127.0.0.1:8775/screens/about/About.html (`~/stravitech/site-factory/builds/marriotz-home/about-stitch/`, Stitch project 3178300913048993857, `stitch` CLI is logged in).

## Rulings to remember
- Content: marriotz.com first, seeded docs where silent; log new seeds. Never invent dates, numbers, licences.
- Tone: company voice, established firm; no owner-led / founder-centred copy.
- Motion: simple, one movement per section, transform/opacity/clip-path; auto-advancing tabs use a visible progress bar and pause only on hover of the active item. No long pinned sections, no story scenes, no 3D.

## Waiting
1. Founder: verdicts above; bus duct 6300 A or 6400 A.
2. Client: founding year; approval of the leadership message and vision; photos of directors, office, team; licence class and number; claims in `docs/plan.md` and `docs/seeded/`.

## Rig
- `tools/look.sh` (SEL/F/FULL/RM/NOJS) screenshots; `tools/scrollshot.cjs` full page after scrolling (reveals fired). Headless Chromium needs LD_LIBRARY_PATH=/home/muqsit/.cache/pw-libs/x/usr/lib/x86_64-linux-gnu; Playwright lives at /home/muqsit/stravitech/offertag-full/offertag-website/web/node_modules/playwright.
- `tools/swipe-test.cjs`: trackpad test of Home "How a project runs".
- Phone checks: measure sideways overflow.
- Port 8774 belongs to another session (services mock-up): leave it.

## State of the code
Dev server http://localhost:8090. Home sections `src/components/home3/`; About `src/components/about3/`; project pages `src/app/(site)/projects/`. Old first Home: /oldhome.
