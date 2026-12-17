# Roadmap

| # | Phase | Who | Output | Gate |
|---|---|---|---|---|
| 0 | Research, rules, plan | Lead and six research agents | `research/`, `DESIGN.md`, `docs/` | Done |
| 1 | First screen | Lead alone | Home opening plus the first stop of scene 1, in real type and colour | **Founder approves the look** |
| 2 | Foundation | Lead alone | Shared parts listed below | Lead's check; one sample page built from the parts alone |
| 3 | Pages | Lead and three builders at once | All pages, each scored | Lead reads every page against `DESIGN.md` section 8 |
| 4 | Uniformity pass | Lead alone | One voice, one spacing, no repeated layouts, links work | Production build and lint pass |
| 5 | Fresh-eyes review | One new agent that built nothing | Scored findings, worst first | Lead fixes; score 2 or under on every page |
| 6 | Review | Founder, then the client | Corrections, the client's confirmations | Founder's word |

## Why this split
- **Shared parts come before parallel work.** If agents start without them, each invents its own button, spacing and transformer.
- **One scene per drawing builder.** Scenes are the hardest work, so no agent carries two.
- **Split by page family, never within a page.** Each page keeps one author and one voice.
- **Three builders, not more.** A fourth would own only small pages, and every extra agent adds checking for the lead.
- **The reviewer built nothing,** so they see what the builders have stopped seeing.

## Phase 1: first screen
1. Set up Next.js in this folder without disturbing the existing files. Read the installed version's own docs first.
2. Specimen: Anek Latin and Hind, the colours, a voltage figure, a button, a table row. Compare with one alternative typeface before settling.
3. Build the opening and the first stop: tower, three grey conductors turning live, hills, red soil, a person for scale.
4. Check at 1440, 1024, 768 and 375 px, with reduced motion and no JavaScript. Score it.
5. Show the founder. Stop until they approve.

## Phase 2: foundation
| Part | Place |
|---|---|
| Tokens, base styles, fonts | `src/styles/`, `src/fonts/` |
| Header, footer, phone menu, enquiry block and form, 404 | `src/components/site/` |
| Page parts: opening, ratings table, project row, question list, photo with caption, quote, wrap | `src/components/parts/` |
| Scene frame: sticky hold, progress, skip link, text stops, still version | `src/components/scene/` |
| Drawing kit: conductor (dead or live), tower, pole, gantry, transformer, HT panel, RMU, LT panel, cable, earth pit, person, ground | `src/components/drawing/` |
| Data: company, projects, people, clients, testimonials, service families, with types | `src/content/` |
| Photos chosen, resized and listed with their project | `public/photos/`, `src/content/photos.ts` |
| Parts page, unindexed | `/parts` |

The foundation is ready when `docs/build-guide.md` section 3 lists every part with its props, and a builder could make a page without asking anything.

## Phase 3: pages
Briefs and file ownership are in `docs/agents.md`. The lead starts all three builders in one message, then builds Home.

**Checkpoint after the first page:** each builder finishes one page, reports, and waits. The lead compares the three side by side, corrects drift, then releases the rest. This catches differences when they are cheap to fix.

## Phase 4: uniformity pass
- Screenshot every page at 1440 and 375 px and view them together.
- Same thing, same name: one spelling and unit style for every client, rating and place.
- No two neighbouring sections share a skeleton; no two service pages read as one page with the words swapped.
- Titles, descriptions, headings, links, form, 404.

## If a session is cleared midway
`docs/status.md` holds the phase, each page's state, and any agent still working. Builder notes are in `docs/handoff/`. Start again from those, not from memory.
