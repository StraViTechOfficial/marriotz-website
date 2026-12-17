# Status: start here

Replace this file's contents as work moves. Never append history.

**Updated:** 17 December 2026
**Phase:** 1, built, **waiting for the founder's approval of the look.** Home went further than Phase 1 asked: the founder wanted real photographs and no blank areas (decision F9), so every section of Home exists.
**Running now:** the dev server on http://localhost:8090 (`npm run dev` if it is down). No agents.

## Next
1. Founder looks at Home. Fix what they say.
2. On approval, Phase 2 (`docs/roadmap.md`): lift Home's parts into shared parts, fill `docs/build-guide.md` section 3, then start the three builders.

## Waiting on the founder
| # | Question | Recommended |
|---|---|---|
| 1 | Is the look right? | |
| 2 | After the 132 kV line, should the route stay as the four photographs, or be drawn as six more scroll stops? | Keep the photographs |

## What exists
| Thing | Where |
|---|---|
| Home, all sections | `src/app/page.tsx`, `src/components/home/` |
| Drawn line, true perspective, from the figures in `research/04` | `npm run draw` runs `tools/draw/power.ts`, using `src/components/drawing/` |
| Photos and where each came from | `src/content/photos.ts`; made by `node tools/photos.mjs` |
| Type and colour specimen | `/specimen` |

Not started: the other 16 pages and the 404. Links to them lead to a plain "not found" for now.

## Known gaps
- The enquiry form does not send, and says so.
- Scene 1 has no progress mark or skip link yet; both come with the scene frame in Phase 2.
- Most client photos are 500 px wide. Ask Marriotz for the originals.
- The lead scored Home about 1.5 on the slop scale; nobody else has reviewed it.

## Told to the founder, outside the build
Marriotz's current enquiry form appears to send nowhere, judging by its code. Worth telling the client now.
