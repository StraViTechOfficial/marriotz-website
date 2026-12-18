# Status: start here

Replace this file's contents as work moves. Never append history.

**Updated:** 18 December 2026, 17:20
**Phase:** Home v3.1 step 6b: **make the Home testimonials better** (founder at the checkpoint: "I need better testimonials, so we continue here"). Then plan-v3 phase 3 (Services index and four service pages).
**SAFE TO CLEAR:** yes. Nothing running; all work on disk, uncommitted (commit only when the founder says).

## Read
1. `docs/plan-home-v3.1.md`: step table, "6, as built" and "6b" (what to do now), plus each "as built" note.
2. `DESIGN.md` section 6 (standing rules, incl. R1 to R6 and 18 Dec rulings).
3. `docs/decisions.md`, last five entries.
4. Look at http://localhost:8090, section "What clients say about the work", at 1345 x 600 and 375.

## Next
1. 6b testimonials: BUILT (see plan-home-v3.1 "6b, as built"); waiting for his look and his changes.
2. His verdict on everything built today (all waiting): Home 4b build animation, 4c project cards rail, 5 map explorer + `/projects/<slug>`, Services (no repeats), 6 references, and the new About page.
3. plan-v3 phase 3: Services index and 4 service pages on `components/page/PageHead.tsx`. Then Projects index, Quality & Safety, Clients, Contact, clean-up (plan-v3 phase 6).

## Rulings today (logged in docs/decisions.md, DESIGN.md §6, plan-home-v3.1)
- No vertical scroll snap or hijack (rocked on his trackpad); scroll picks the stage, each change on its own clock.
- Build drawing: grows from the ground, hoist, stringing, current along routes, then flowing dashes (STITCH-like).
- Projects section: Adler-style cards on a rail with arrival motion (his ask; bends "one animated section").
- Map: 2D from the library (dot districts, black callout tags), true top view (d3-geo + topojson, `tools/make-map.mjs`).
- Say each fact once: no label repeating a heading, no index copying cards, no summary listing the list.

## Waiting
1. Founder: verdict on 6b testimonials and the verdicts listed in Next 2.
2. Founder: bus duct 6300 A or 6400 A (both on marriotz.com).
3. Client: claims list in `docs/plan.md` (incl. Zurich quote ↔ Nipro project match; 46+ vs 40 projects).

## Rig
- `tools/look.sh` (SEL/F/FULL/RM/NOJS). Headless Chromium needs LD_LIBRARY_PATH=/home/muqsit/.cache/pw-libs/x/usr/lib/x86_64-linux-gnu.
- Motion tests: simulate trackpad swipes (small wheel steps with momentum); scrollY must never go backward on a forward swipe.
- Phone checks: measure sideways overflow (grid items need `minmax(0, 1fr)` when a child is wider).
- Map data rebuild: `node tools/make-map.mjs <geoBoundaries-IND-ADM2.geojson> 0.02` (source: geoboundaries.org gbOpen IND ADM2).
- Section library: `~/stravitech/site-factory/library` (thumbs/, index.json; `node tools/find.mjs --type testimonials`).
- STITCH-DESIGNER (another session) is planning scroll effects with him, read-only; it was sent today's section list and motion rulings.

## State of the code
Uncommitted. Dev server http://localhost:8090. Old first Home: /oldhome.
