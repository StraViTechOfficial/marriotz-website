# Marriotz website

New website for Marriotz Electromech & Engineering Projects (MEEP), a turnkey electrical contractor in Pune. Built by StraViTech in Next.js. The old site, marriotz.com, is a source of content and business facts only, never of design.

## Session start
1. Read `docs/status.md`: the phase, what is running, what is next.
2. Read `DESIGN.md`, `docs/plan.md` and `docs/roadmap.md`.
3. Say in two or three lines where we are and what comes next, then continue. Settled points are in `docs/decisions.md`; do not ask them again.

## File map
| Path | Holds |
|---|---|
| `docs/status.md` | Where we are. The lead keeps it current |
| `docs/plan.md` | Pages, sections, the three scenes |
| `docs/roadmap.md` | Phases, gates, why the work is split this way |
| `docs/agents.md` | Who builds what, file ownership, each agent's brief |
| `docs/build-guide.md` | Shared parts, wording, photos, checking. Every builder reads it |
| `docs/decisions.md` | Settled, proposed and rejected |
| `docs/handoff/` | Builders' notes |
| `DESIGN.md` | Look, scroll rules, slop reject list, the gate |
| `research/` | Seven reports. `07` (the business) before planning any section. `04` before drawing equipment, `03` before writing about approvals, `06` for the project table |
| `source/` | The old site's pages, text and photos |
| `tools/shot.cjs` | Screenshots |

`research/` and `source/` are internal. `research/` holds blunt notes about the client. Never publish, quote or send it, and never push either folder to a remote.

## Working with agents
The main session is the lead: it makes the shared parts, builds Home, and checks every page. Builders start only after the founder approves the first screen and the shared parts exist. Give each builder its brief from `docs/agents.md` and the paths to read; do not retype the documents. Update `docs/status.md` whenever a phase, page or agent changes state.

## Founder's rulings
- **First draft uses the client's content as it stands** on marriotz.com: names, projects, numbers, services, team, testimonials. Do not hold the draft back over mismatches. 60+ team members means the 18 named people plus field workers.
- **No AI slop at all.** The page must not read as an AI draft.
- **Three scroll scenes, never for the sake of it.** Each one conveys its content through the scrolling.
- **References are references.** Do not copy the look or effects of mohammedadilsyed.vercel.app.
- **The plan is played back and approved before building.**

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
- GSAP ScrollTrigger for scrubbing only. Hold scenes with CSS `position: sticky`, never GSAP `pin`. Use `svh`, never `dvh`, for scene heights.
- Every page is complete HTML before JavaScript. With reduced motion or no JS, each scene shows finished drawings with all its text.
- Check at 1440, 1024, 768 and 375 px, with reduced motion and with JS off.
