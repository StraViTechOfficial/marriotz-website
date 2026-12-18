# Marriotz website

New website for Marriotz Electromech & Engineering Projects (MEEP), a turnkey electrical contractor in Pune. Built by StraViTech in Next.js. The old site, marriotz.com, is a source of content and business facts only, never of design.

## Session start
1. Read `docs/status.md`, then what it lists under "Read".
2. Say in two or three lines where we are and what comes next, then continue. Settled points are in `docs/decisions.md`; do not ask them again.

## File map
| Path | Holds |
|---|---|
| `docs/status.md` | Where we are. The lead keeps it current |
| `docs/plan.md` | **The plan.** Home's 11 sections, references, video, map |
| `docs/brief.md` | What Marriotz does: services, projects by district, contact |
| `docs/roadmap.md` | Old plan, superseded |
| `docs/agents.md` | Old plan, superseded |
| `docs/build-guide.md` | Wording table and photo warnings still hold; the rest is superseded |
| `docs/decisions.md` | Settled, proposed and rejected |
| `docs/handoff/` | Builders' notes |
| `DESIGN.md` | Only section 6, standing rules, still holds |
| `research/` | Eight reports and `captures/`. `08` (rivals on screen) and `07` (the business) before planning any section. `04` before drawing equipment, `03` before writing about approvals, `06` for the project table |
| `source/` | The old site's pages, text and photos |
| `tools/shot.cjs` | Screenshots |

`research/` and `source/` are internal. `research/` holds blunt notes about the client. Never publish, quote or send it, and never push either folder to a remote.

## Working with agents
The main session designs and builds, one section at a time. No builder agents until the founder has approved the look.

## Founder's rulings
- **First draft uses the client's content as it stands** on marriotz.com: names, projects, numbers, services, team, testimonials. Do not hold the draft back over mismatches. 60+ team members means the 18 named people plus field workers.
- **No AI slop at all.** The page must not read as an AI draft.
- **A normal, professional business website. No storytelling, no drawn or 3D-looking scenes.** Follow basegrid.webflow.io and kontrek.webflow.io for layout and animation, with our content and code (`docs/plan.md`). Hero has a background video.
- **For all customers,** not one kind of buyer.
- **Section by section,** desktop then phone. He approves each before the next.
- **Real photographs, no blank areas.** Any relevant image may stand in for now.
- **References are references.** Do not copy the look or effects of mohammedadilsyed.vercel.app.

## Working rules
1. Plan a section (its job, its form, its real content) before coding it. Then build it, look at it, score it, fix it.
2. One section at a time. Never generate a whole page in one pass.
3. Use tokens by name. If a value is missing, add it to the tokens with a reason.
4. When a slop tell appears, rewrite the element so it is not needed. Do not shrink, mute or restyle it.
5. Never invent a project, number, quote, date, licence or certificate. Use what the client's site says, or leave it out.
6. Equipment drawings follow `research/04-engineering-truth.md`. Engineers will look at them.
7. Keep the list of claims the client must confirm before launch in `docs/plan.md`. It does not block the draft.
8. The draft stays unindexed until launch.
9. Commit or deploy only when the founder says so.

## Technical ground rules
- Next.js App Router, TypeScript, plain CSS with tokens and CSS Modules. No Tailwind, no UI kit, no smooth-scroll library.
- GSAP ScrollTrigger for parallax; CSS for continuous motion. Move only `transform` and `opacity`. Use `svh`, never `dvh`.
- Every page is complete HTML before JavaScript, and still readable with reduced motion.
- Check at 1345 x 600 first (the founder's real window), then 1440, 1024, 768 and 375 px, with reduced motion and with JS off.
