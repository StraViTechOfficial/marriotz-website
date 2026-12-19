# Plan: Home v3.1, the founder's review of 18 Dec 2026

STATUS: proposed, waiting for the founder's approval. Nothing below is built yet.
GOAL: fix the seven points he raised on Home v3, and the causes behind them, one section at a time.
DONE WHEN: each section below is approved at 1345 x 600 and on a phone.

## Why these changes were needed (root causes)
| # | Cause | What it produced | Rule from now on |
|---|---|---|---|
| R1 | Copied the reference's surface, not its purpose | `{ WHAT WE DO }` labels, `(01)` numbers, monogram squares, scattered cards | Take what a pattern is for; build it from our content. Never carry a template's signature marks |
| R2 | "Plain words" read as "simple words" | "Site visit", "Power on": reads like a brochure for homeowners | Plain means clear, not childish. Use the trade's own terms: load study, SLD, Electrical Inspector, energisation |
| R3 | Elements with no job | Stat boxes beside the map, labels on a decorative drawing, quotes with no project | Every element must inform or do something. Decoration carries no text |
| R4 | Motion tied 1:1 to the scroll position | Half-drawn, broken-looking lines while scrolling | Scroll picks the step; the change itself plays on its own clock, smoothly, and only forward |
| R5 | Rulings not re-read before building | Still logo row although F18 says marquee | Re-read `docs/decisions.md` before each section |
| R6 | Slogans as headlines | "From the 220 kV line to the last switch" | Headlines say what the company does. No slogans anywhere |

## Order of work (each step: build, look, score, fix, then his approval)
| # | step | status (18 Dec, uncommitted) |
|---|---|---|
| 1 | Site-wide: labels and the hero headline | done, approved |
| 2 | Client logo marquee | done, approved |
| 3 | Service cards | done, approved |
| 4a | How we work: stage cards, copy, step engine | done, approved |
| 4b | How we work: drawing + stage cards | DONE 19 Dec: founder marked it done (final cards, one swipe per stage, 5 s auto-advance) |
| 4c | Selected projects (Home 6): Adler-style project cards on a rail | built 18 Dec, waiting for his look |
| 5 | Project map with project list, plus a page for each project | built 18 Dec, waiting for his look |
| 6 | Client references (testimonials) | built 18 Dec |
| 6b | Testimonials, better | built 18 Dec after a study of 29 sites, waiting for his look |
| 7 | Docs: decisions, status, standing rules, claims to confirm | done 18 Dec: R1 to R6 and the day's rulings in DESIGN.md section 6 |

### 4b as built (read before improving it; revised 18 Dec after the founder's "smooth, stepwise, like STITCH" note)
- `src/components/home3/build/Elevation.tsx`: one inline SVG, viewBox 0 84 1120 458, ground G=470. The markup is the finished drawing. PIECES (tower, gantry, la1, cvt, iso, ct, cb, la2, tr, room, plant), conductors LINE_IN, SPANS, YARD, TAPS, CABLE, and ROUTES (the three phases, the yard chain, the cable) for the current. Hooks: data-peg, data-ghost, data-footing, data-mat, data-trench, data-piece, data-knife (isolator blade), data-hoist, data-draw (strung, in pulling order), data-route, data-lamp, data-win.
- `BuildMotion.tsx`: step engine plus one paused GSAP timeline, a segment per stage: 1 pegs go in; 2 dashed design plotted left to right (clip wipe); 3 pegs out, footings, earth mat, trench; 4 each piece uncovered from the ground up (clip rect per piece), transformer lowered on a hoist, design fades; 5 earth wire, each phase, the yard, droppers and cable drawn along their length; 6 isolator closes, current runs route by route, panel lamps then plant windows light, then `data-flowing` starts the running dashes (CSS). Native scroll, no snap (founder, 18 Dec: snap rocked the page on a trackpad). The section's scroll is six equal bands (60svh each), one per stage; going back needs 15% of a band, so a boundary never flickers. The timeline plays forward to the stage on its own clock, at 2 to 3 times speed when the reader is ahead, always in order. Cards follow `data-at` (CSS, both ways).
- `Elevation.module.css`: look only, plus the flow dashes. Phones: finished drawing, flow starts on view. Reduced motion and no JS: finished, no flow.
- `Build.module.css`: layout 37% cards / 63% drawing; short-window rules for 1345 x 600; phone: drawing is a 46rem swipe strip.
- Ruled out by the founder: WebGL/3D, blur, grass and trees, breaker button, hover labels.

## 1. Site-wide: labels and headline
- Remove the bracket label everywhere: the `Label` component in `home3/kit.tsx` and every use. Replacement: no label where the heading already says it (most sections). Where a section needs one, a 1 px rule across the top of the section with a small sentence-case label in muted text under its left end ("Services"), and optional count or link at the right end. No capitals, brackets, dashes or icons.
- Service card numbers `(01)` become `01 / 04` in the card's header row.
- The inner pages carry Adler's "— WHO WE ARE —" eyebrows; they take the same treatment when each page is redone (plan-v3 phases 2 to 5).
- Hero: delete "From the 220 kV line to the last switch". New H1, a plain statement: **"Turnkey electrical contractor for industry, utilities and buildings"**. The lead line stays (approvals, substations, lines, panels and wiring across Maharashtra). Also remove "to the last switch" from `content/m/about.ts`. This also clears the open question about 220 kV in the hero.

## 2. Client logo marquee (Home 2)
- Full-width band straight under the hero. Left: a fixed plain label "Clients include". Right: the marquee runs from the first pixel, all 16 named logos (the unnamed one stays out until the client names it).
- CSS only: one track holding the list twice (second copy `aria-hidden`), `translateX(-50%)` loop at about 35 px/s; spacing as padding on each item so the loop point never jumps. Edges fade with `mask-image`. Pauses on hover and keyboard focus.
- Logo sizes evened by area (already in `clients.ts`), heavy marks nudged down by eye. Single tone grey, colour on hover.
- Reduced motion or no JS: the logos sit still in a wrapped grid, no duplicate.

## 3. Service cards (Home 4)
Keep the stacking cards (CSS sticky); rebuild what is inside each card.
- Header row across the card: `01 / 04`, the service group, and "See the service →" at the right, with a hair rule under it.
- Title and a two-line summary in proper terms.
- A facts strip from what marriotz.com states: voltage range, typical work, authorities handled (for example "Up to 33 kV · HT/LT panels, bus duct · MSEDCL").
- Capabilities as a two-column list (six items where the site has them, not four).
- Large photo on the right with a caption naming the site or equipment, and "Related projects: N →" that opens the project map filtered to that kind of work (counts from the real project list).
- Depth while stacking: the card underneath scales to about 0.96 and darkens slightly as the next one arrives. CSS scroll-driven animation where supported, plain stack elsewhere; no script. This is a small second motion on Home: say no and it stays a plain stack.
- Phone: a normal list of cards, no stacking.

## 4. How we work (Home 5), the page's one big motion section

### 4a. Left: stage cards and copy
Names and terms follow how Hitachi Energy, Siemens Energy, L&T, KEC, Kalpataru and Sterling and Wilson describe delivery, plus the Maharashtra approval path (`research/03`). Intro: "Every job runs through the same six stages, from load assessment to energisation, with approvals handled alongside the engineering."

| # | Stage | What happens | Client receives |
|---|---|---|---|
| 01 | Load study and feasibility | Site survey, audit of the existing installation, maximum demand, supply voltage and contract demand, route and right-of-way survey | Load schedule and preliminary SLD |
| 02 | Design and engineering | SLD, GA and layout drawings, cable and equipment sizing with fault-level and voltage-drop checks, earthing and lightning protection, protection coordination, BOQ | Approved SLD, drawings and BOQ |
| 03 | Statutory approvals | Load sanction or enhancement, MSETCL connectivity and bay approval for EHV work, Electrical Inspector drawing approval, MIDC, PWD and road-crossing permissions | Load sanction and approved drawings |
| 04 | Procurement and inspection | Vendor drawing approval, approved makes, inspection with routine test certificates, expediting to site | Inspected equipment with test certificates |
| 05 | Installation and erection | Foundations and earth mat, tower erection and stringing or HT cable laying and jointing, transformer, panel, RMU and bus duct erection, terminations | Installation complete to approved drawings |
| 06 | Testing and energisation | IR, ratio, BDV, relay secondary injection and earth resistance tests, Inspector's inspection and charging permission, metering, charging and handover | Charging permission, test reports, as-built drawings |

- Each stage is a card. As you go forward the next card slides up over the last, the way the service cards stack, with a progress rail `03 / 06` and the stage name.
- The copy stands on its own. It does not describe the model.
- Six items for the client to confirm are in the claims list (in-house protection studies, works inspection, MSETCL handling, own test kit, as-built file, AMC).

### 4b. Right: a 3D substation model (the "paperweight")
A finished miniature, like an architect's table model, in the manner of NRG's "Build your data center". It carries no labels and no voltages; the "132 kV line in" and "22 kV to the plant" tags go.

What NRG does (studied frame by frame on 18 Dec): pre-rendered 3D films of a matte, clay-like table model on a plinth; the site first appears as a flat glowing plan on the ground, rises as glass wireframe, then turns solid and gets its colour and lights; soft shadows and a shallow focus make it read as a real miniature. Each scroll moves the film forward to the next stop and the film plays smoothly to it.

Our model: one square plinth, gravel yard, earthed boundary fence and gate, approach road, two terminal lattice towers bringing a line in, a lattice gantry, bays with arresters, CVT, isolator with earth switch, CT and breaker on their structures, busbars on post insulators, two power transformers with radiators, conservator and bushings and a firewall between them, cable trench, a control room building with lit windows, lighting masts, a few trees outside the fence. Drawn to `research/04` so engineers find nothing wrong.

Build sequence, one stage per scroll step:
1. Blueprint: the plan draws itself flat on the plinth in thin pale lines
2. Lines rise into a 3D wireframe
3. The structures turn solid in matte grey, like a white-card model
4. Colour and materials come in: galvanised steel, transformer grey, brown porcelain, gravel, grass, the building
5. Energised: windows and mast lights come on, soft amber pulses run along the conductors
6. Camera eases out; the finished model turns slowly on its plinth, without end

Scroll behaviour:
- The section holds the screen for six steps. Any scroll, small or large, moves exactly one step and settles there (ScrollTrigger snap). Native scroll stays; no smooth-scroll library.
- Each change plays over about 1.2 s on its own clock, eased, whatever the scroll speed. Nothing is ever half-drawn.
- Forward only. Scroll back up and the left cards go back, the model does not. Once complete it stays complete and keeps turning, through leaving and returning to the section or the page, until the page is reloaded.

How it is made (founder to choose):
- **A. Real-time 3D in the browser (recommended).** three.js, the model built in code (no model file). The miniature look comes from matte materials, one warm key light with soft shadows, ambient occlusion and a slight tilt-shift blur. Sharp at any size, rotates forever, every stage in exact step with the cards. Loaded only when the section comes near, renders only while on screen, pixel ratio capped. About 200 KB of script.
- B. Pre-rendered film, like NRG: the same model rendered in Blender and played to each stop. Closest to NRG's finish, but each change means hours of rendering on this machine (no graphics card), and the turn at the end is a fixed loop.
- Fallbacks either way: weak phones, reduced motion and no JavaScript get a still render of the finished model and all six cards as a list.

This reverses two earlier rulings ("WebGL rejected" and the rejected 3D substation). The earlier one looked cartoonish because it was bright-coloured geometry with flat light; the table-model look, soft shadow and shallow focus are what make NRG's read as real. I will show stills of stages 1, 3 and 6 for approval before wiring the scroll.

## 4c. Selected projects (Home 6), as built 18 Dec
Founder: "enhance this like Adler, use animations, better cards". `home3/Projects.tsx`, `Projects.module.css`, `ProjectsMotion.tsx`.
- Cards after Adler's portfolio cards, in our dark style: photo 16:10 with its own photo stepper (dots, 1/3, arrows on hover), status (Completed / Ongoing) and voltage on the photo; sector and place, title, two-line summary, spec (client, capacity or work), "View project". Whole card links to the project.
- The six featured projects on a sideways rail (native scroll with horizontal snap points), three in view at 1345 px, about two at 1024, one and a bit on a phone. Prev/next buttons and a 03 / 06 progress line by the heading.
- Arrival, once: cards rise in one after another, a dark panel slides off each photo. Hover: photo eases in, arrow nudges, amber border.
- No JS: the rail still scrolls, buttons and counters hidden. Reduced motion: no arrival.
- Found, not fixed: without JS the sticky header loses its background on every section (older than this work).

## 5. Project map and project pages (Home 7)
- Remove the four figure boxes and the headline "Trusted across Maharashtra". Heading: "Projects across Maharashtra".
- Left: flat 2D district map (geoBoundaries data we hold, credit kept). Districts with work are shaded by count and carry a count pin. Hover shows "Pune, 20 projects". Click selects the district.
- Right: the full project list (all 40), each row: title, client, place, voltage, status. Filters above it: sector chips with counts (Utility, Industrial, Commercial, Infrastructure, Residential, Renewable) and Completed / Ongoing. Picking a district or a filter narrows the list and the map together; the count updates ("12 projects"). Hovering a row lights its district. Choice kept in the URL (`?district=Pune&sector=Industrial`).
- Projects without a stated town are listed under "Location not stated", not pinned.
- Each row opens its own page, `/projects/[slug]`, 40 pages made from `content/m/projects.ts`: title, client, main contractor, place, voltage, capacity, status, the scope text, deliverables, photos, a small map with its district, two related projects, and the enquiry button. The Projects index keeps working; old `#slug` links redirect.
- Keyboard: districts are buttons; a district menu does the same job. Phone: the list first, "Show map" opens the map. No JS: the list grouped by district, every link works.

### 5, as built 18 Dec
- `home3/Reach.tsx` (server: map outlines, rows) and `home3/ProjectExplorer.tsx` (client: filters, map shading, list, URL). Sector chips with counts, a Work menu (the four services, `?work=` from the service cards), a District menu (also "Location not stated"), and All / Completed / Ongoing. Map districts shaded by count of the current choice; click a district or its pin; hovering a list row lights its district. URL `?district=&sector=&status=&work=`.
- `content/m/projects.ts`: `districtOf` (last district named in `place`), `servicesOf`, `projectBySlug`, `relatedTo`.
- `/projects/[slug]` (40 pages, `components/project/ProjectPage.tsx`): status, sector, voltage, title, summary; photos beside a facts box with "Discuss a similar project" and the phone; scope text and key items; district map (left out when no town is stated); two related projects.
- Home cards and hero now link to `/projects/<slug>`; old `/projects#<slug>` links go to the page.
- Map look (founder, 18 Dec: "2D, from the library, visually appealing, not so simple"), from site-factory/library map-02 (Fourjaw: dot map, black callout tags), map-01 (Blue Star: callouts with leader lines), map-04 (O'Connell: graded fills), map-05 (Yodezeen: faint grid). Districts are dot fields (SVG patterns), grey without work and amber by count; picked district dark with amber dots. Black tags with leader lines for every district with work (coast tags out in the sea), Pune marked as head office with a slow pulse ring, faint sheet grid, north arrow, legend. Tags drop in on arrival.
- Shape (founder: "stretchy, isometric; give a true top view"): the old lab data squashed the height to 0.66. Regenerated by `tools/make-map.mjs` from geoBoundaries IND ADM2 (full detail) with d3-geo (Mercator fitted to the state) and topojson-simplify (shared borders kept): 800 x 660, north up, plus the state OUTLINE. Dev-only libraries; nothing extra ships to the browser. Rerun: `node tools/make-map.mjs <geoBoundaries-IND-ADM2.geojson> 0.02`.
- Phone: the map is a 42rem strip you swipe (as the elevation), list below. No "Show map" toggle.

## 6. Client references (Home 8)
The current scattered cards go. A reference is believable when it is tied to real work.
- Left: the six clients as a vertical selector, each with name, work type and place, and a thin progress bar on the active one. No autoplay.
- Right: the chosen quote in full (no "…" cuts), large, and under it a reference strip: work delivered, place, and where a matching project exists, its photo and "See the project →" to its page.
- Matches: Ajutech, Stani Enterprises and Bramha Multicon have their own projects; Zurich Infra Structures matches the Nipro 132 kV line (client to confirm). Sai Electricals and YM Motors show work type and place only.
- Keyboard arrows move between clients. Phone: swipeable cards, one at a time, with a `2 / 6` count.

### 6, as built 18 Dec
- `home3/Testimonials.tsx` (server, joins quotes to projects) and `home3/References.tsx` (client). Left: six clients as tabs (number, name, work · place), amber bar on the chosen one; arrow keys, Home and End move. Right: the quote in full, client and place, then a strip: project photo, title, place and "See the project" (Zurich, Ajutech, Stani, Bramha) or "Work delivered" (Sai, YM Motors). Phone: swipe cards with "02 / 06". No JS: all six quotes listed. No autoplay.

### 6b. Testimonials, better (next session)
Founder, 18 Dec checkpoint: "I need better testimonials, so we continue here." Not yet said what is wrong.
- Start by asking what "better" means (look, content, motion) with the current section on screen.
- Look first in the section library (type testimonials) and at research/08 rivals; take purpose, not surface (R1).
- Keep: quotes word for word, tied to project pages, no autoplay, no star ratings, no invented portraits.
- Open: Zurich ↔ Nipro match still to be confirmed by the client.

### 6b, as built 18 Dec (fourth version: BaseGrid's section, enhanced)
- Rejected before it: list + card; pinned one client per screen ("worst utility"); the sideways strip was replaced at his ask: "copy basegrid's testimonials, replicate, enhance its utility, business view".
- BaseGrid's mechanics (measured): the heading is CSS sticky, centred in the screen, while two columns of cards scroll past at page speed, the right column starting higher; no JS on the cards. Ours: `home3/Testimonials.tsx`, CSS only, no client component.
- Enhanced: the centre holds the heading and "Discuss your project" (to /contact), not a bracket label. Cards are business references, not portraits: notched project site photo with the project title; facts (status, voltage, place; work and place for Sai and YM Motors); the quote in full; client and work; "See the project". Reading order right, left, right...
- Length 3.8 screens at 1345 x 600 (BaseGrid 3.8), 2.8 at 1440 x 900. Heading rises once on arrival where the browser supports scroll-driven CSS; elsewhere it is simply there.
- Phone (< 900 px): heading on top, the six as a sideways swipe strip in reading order. No JS: identical.

### FAQ (Home 9), improved 19 Dec
- Founder: "ours is good enough, just enhance UI/UX a bit". Research (26 FAQ sections, 13 contractor sites) kept for later: Vercel, Mews Unfold, Attio, Secured Engineers.
- Same split. Left (sticky on desktop): heading and one line with "Ask us" down to the contact band (founder: no full contact card here). Right: all seven questions, numbered 01-07, ordered by what buyers ask first; "How do we start?" added, industries folded into voltage (`HOME_FAQ` in content/m/faqs.ts).
- One open at a time (`<details name>`); smooth open to auto height (::details-content, interpolate-size), answer fades up 6 px after 0.12 s, plus folds to minus, amber edge on the open row. Each answer ends with a link to its service or page. No JS needed; reduced motion opens without movement.

### Services, redone 18 Dec (founder: "better UI/UX", then "no redundant things")
- Every fact once. Head: heading left; lead and "All services →" right. No section label (the heading says it), no index (it repeated the cards).
- Card: index and "See the service" bar; title; the six capabilities in a ruled two-column list; "For" (the sectors, said nowhere else) and, for approvals, "With" the authorities; photo with caption and related-project count. The summary paragraph and the facts strip are gone (both repeated the list). `short` and `facts` stay in content for the service pages.

## 7. Docs to update once approved
- `docs/decisions.md`: a new entry for this review (labels gone, slogan gone, 3D model allowed as the one motion section, forward-only build, map list with project pages, the R1 to R6 rules).
- `DESIGN.md` section 6: add R1 to R6 as standing rules.
- `docs/plan-v3.md`: add Home v3.1; inner pages inherit R1 to R6.
- `docs/plan.md` claims list: Zurich and Nipro pairing, the six process items, 46 vs 40 projects.
- `docs/status.md`.
