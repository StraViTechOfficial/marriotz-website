# Agents: who builds what

One lead, three builders at the same time, one reviewer at the end.

| Role | Pages | Scene |
|---|---|---|
| **Lead** | Home; all shared parts; final pass | 1 Follow the power |
| **Builder A: Substations** | Substations and lines; HT equipment; Approvals and charging | 2 Bare plot to live substation |
| **Builder B: Buildings** | Building electrical and solar; Cables, bus ducts and panels | 3 Down through the building |
| **Builder C: Proof and company** | Services overview; Projects list; six project pages; About; Contact; Privacy | None |
| **Reviewer** | Reads every page. Changes nothing | None |

## File ownership
Edit only what you own. This is what stops agents overwriting each other.

| Path | Owner |
|---|---|
| `src/styles/`, `src/fonts/`, `src/components/site/`, `src/components/parts/`, `src/components/scene/`, `src/components/drawing/`, `src/content/`, `src/app/layout.tsx`, `src/app/page.tsx`, config, `package.json` | Lead |
| `src/components/home/` | Lead |
| `src/app/services/substations-lines/`, `src/app/services/ht-equipment/`, `src/app/services/approvals/`, `src/components/substations/` | A |
| `src/app/services/building-electrical/`, `src/app/services/cables-panels/`, `src/components/buildings/` | B |
| `src/app/services/page.tsx`, `src/app/projects/`, `src/app/about/`, `src/app/contact/`, `src/app/privacy/`, `src/components/company/` | C |
| `docs/handoff/<a, b or c>.md` | That builder |
| `CLAUDE.md`, `DESIGN.md`, all other `docs/` | Lead |

**Need a shared part changed?** Do not edit it and do not make your own version. Write the request in your handoff file and message the lead. Carry on with other work meanwhile.

## Rules for every builder
1. Read first, in full: `CLAUDE.md`, `DESIGN.md`, `docs/plan.md`, `docs/build-guide.md`, then the files your brief names.
2. Before code, write each section's job, form and real content in your handoff file. If two neighbours share a form, change one.
3. Build one section at a time. Screenshot it, look at it, score it, fix it, then go on.
4. Use only shared parts and tokens. Drawings use the shared kit, so a transformer looks the same on every page.
5. Facts come from `src/content/` and `source/text/`. Never invent. Never copy the old wording.
6. Use the server the lead runs at http://localhost:8090. Do not start your own, do not run a production build, do not install packages, do not commit.
7. Screenshots: `tools/shot.cjs`. Never open the founder's browser.
8. Do not start further agents.
9. After your first page, report and stop until the lead replies.

**Report:** what is built, the slop score with each tell found, sections you are least sure of, shared changes you need, claims the client must confirm. Under 300 words, with screenshot paths.

## Brief: Builder A, Substations
**Read also:** `research/04-engineering-truth.md` (all), `research/03-buyers-and-process.md` (all), `research/05-scroll-craft.md` (rules and the bare-plot scene).
**First page:** Substations and lines, with scene 2.
**Scene 2 must convey:** the yard can be finished and still be dead. Building and approvals advance together; when the charging permission arrives, the three colours run through the yard. If a reader misses that, the scene has failed.
**Take care with:**
- The true order of construction and of equipment in a bay.
- Approvals: use the current authority names and the August 2026 change noted in the research. Give no promised times or fees.
- LILO needs two line bays. It is not a tee-off.
- The 220 kV service is shown as the client states it. No project is tied to it.

## Brief: Builder B, Buildings
**Read also:** `research/04-engineering-truth.md` (indoor equipment, common mistakes), `research/05-scroll-craft.md` (rules and the cutaway scene).
**First page:** Building electrical and solar, with scene 3.
**Scene 3 must convey:** how much electrical work sits behind a finished building. The reader goes down as they scroll. The screen is never held.
**Take care with:**
- Indian sockets, boards and earthing pits.
- Dry-type transformers have three resin coils and no fins.
- The Cables page must not repeat the Building page's layout. Its centre is the still drawing of a cable trench in section.
- Solar is presented as a service. No project is tied to it.

## Brief: Builder C, Proof and company
**Read also:** `research/06-marriotz-facts.md` (project table), `research/01-indian-peers.md` and `research/02-global-peers.md` (project pages, enquiry forms), `source/text/projects.txt`.
**First page:** the Iljin project page.
**These pages must convey:** this firm has done this work, at this voltage, in this role.
**Take care with:**
- Iljin appears twice on the old site. It is one project.
- Say where a main contractor was involved, when the old site says so.
- Project pages share a record format, but lead with what differs in each job.
- People without photos are set as names, roles and years. No placeholder portraits, no personal phone numbers.
- The draft's form must not pretend to send. Show a clear draft note until a destination is set.

## Brief: Reviewer
You built none of this. Read `DESIGN.md` section 8 and `~/design-playbook/02-tell-catalogue.md`. View every page at 1440 and 375 px and scroll through the three scenes. Do not read the handoff notes or anyone's scores.

Report, worst first: each tell with its place and weight, the total per page, the six tests per page, what each scene conveyed to you in one sentence, places where pages do not look like one site, engineering errors, broken links, facts that disagree with `source/text/`. Change nothing.
