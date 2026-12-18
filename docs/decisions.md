# Decisions

Settled points. Do not ask them again. Change one only when the founder does.

## Ruled by the founder (17 December 2026)
| # | Decision |
|---|---|
| F1 | New website in Next.js. The old site is a reference for content and business only |
| F2 | Three scroll scenes. Each matches the business and conveys its content through scrolling, never for the sake of it |
| F3 | mohammedadilsyed.vercel.app is a reference only. Its look and effects are not copied |
| F4 | The first draft uses the names, projects, numbers and other content on marriotz.com as they stand. No nitpicking at this stage |
| F5 | 60+ team members means the 18 named people plus field workers |
| F6 | No AI slop at all. The slop research is part of the project's rules |
| F7 | Several agents build in parallel, with the lead building too. The number is the lead's choice; three was the founder's suggestion |
| F8 | Work is documented so that a cleared session and every agent can work from the files, with a uniform result |

| F9 | Use real photographs wherever a section needs one; no blank areas. Any relevant image may stand in for now, from the client's site or elsewhere. The founder will replace them before launch |
| F10 | Plan, look, three builders and local git (P1 to P7) approved |
| F11 | First Home rejected in full. Restart from five references, section by section, desktop then phone, with parallax scrolling and no drawn 3D-looking scene. Overrides F2, F10 and P1 to P4 wherever they conflict |
| F12 | A normal business website that looks cool. No storytelling by animation. Two or three moving elements: turning windmill, solar, electricity in the substation; parallax or continuous |
| F13 | Not aimed at the factory head. The site speaks to all customer segments |
| F14 | Headless Chromium may be used to look at websites for this project |

| F15 | The turning-windmill hero is rejected: logo too large, headline at the top, text stranded at the bottom, pause button |
| F16 | Follow BaseGrid and Kontrek for layout and animation, with Marriotz's content. Overrides F12's windmill, solar and electricity elements |
| F17 | Home has the lead's ten sections, plus a map of where Marriotz has worked that opens the project when clicked |
| F18 | Hero has a video running behind the text. Client logos run in a continuous marquee |
| F19 | The sites of the world's largest electrical companies are not the model. O'Connell Electric is the electrical site he liked best |
| F20 | (17 Dec) Navbar approved: Kontrek's solid dark bar, centred condensed capitals, amber quote button, Services panel with the four groups and a photo, full-screen dark phone menu |
| F21 | (17 Dec) No paid stock. The hero video is made by us from freely licensed photographs, with camera movement through each photo. Approved: towers at dusk, Jamshedpur switchyard, crane lift, breakers, electrician at a panel |
| F22 | (17 Dec) Hero text and buttons approved by going on to the next section: "Turnkey electrical projects, from 132 kV to the last switch", one line, Get a quote and WhatsApp |
| F23 | (17 Dec) Every section is optimised and responsive from the day it is built, not later |

## Proposed by the lead, approved by the founder (F10)
| # | Proposal | Why |
|---|---|---|
| P1 | Scenes: follow the power (Home), bare plot to live substation (Substations), down through the building (Building electrical) | Scrolling means distance, time and depth in turn |
| P2 | One scene per page | Scenes that hold the screen tire readers when stacked |
| P3 | Enamel grey ground, MEEP amber for logo and main button, wires take the three phase colours only when live | Taken from the client's own panels, logo and trade |
| P4 | Anek Latin for display, Hind for text | Indian foundries; suits bilingual equipment plates |
| P5 | 17 pages and a 404, as in `docs/plan.md` | Covers all the old site's content and the buyer questions found in research |
| P6 | Lead plus three builders, then one fresh reviewer | One scene per drawing builder; see `docs/roadmap.md` |
| P7 | Local git repository, commit at each gate, nothing pushed | Safety with several agents editing |

## Rejected
| Idea | Why |
|---|---|
| Paid stock video (Shutterstock) | He wants free only (F21) |
| Mixkit clips marked "Restricted" | Personal use only, not allowed on a business site |
| Photos from Rawpixel | Faint watermarks on the files |
| Bending steel from a depth effect | Lattice towers warped; engineers would notice. Steel shots use a flat camera move instead |
| Company timeline by year | The old site gives no founding year or project dates, so it would mean inventing them |
| Warm paper with orange | Too close to a recognised AI look: cream, serif, terracotta |
| Stop 1 sharing the opening screen | The opening now leads with a photograph (F9); the drawn scene follows it |
| Archivo for display | Compared at `/specimen`. Reads as a plain grotesque; Anek sets the headline tighter and shares a family with Devanagari |
| Dark site | Close to StraViTech's own site and the reference site |
| WebGL or real 3D | Heavy on mid-range phones; layered 2D gives the depth needed |
| GSAP pinning, smooth scroll | Jumps on phones and route-change faults; native scroll is kept |
| Metering kiosk inside scene 1 | It belongs to a 22/33 kV customer's intake, not after a 132 kV yard |
| Two agents building one page | Splits the voice and causes file clashes |
| All pages in one pass by one agent | The slop research names this as a cause of sameness |

## Later, not in the first draft
Guides ("Which supply voltage do you need?", LILO, bay extension, inspector approval) · kW to kVA calculator · project sheets as PDF · Marathi version · deployment and domain

## 18 Dec 2026: v2 follows adlercontracts.in
Founder ruling: replicate adlercontracts.in as it is (pages, sections, layout) for Marriotz, in Marriotz amber and charcoal, with Marriotz content; seed what is missing and list it in `docs/seeded/`; any internet image may stand in for the draft; animations after the full build. Supersedes the BaseGrid/Kontrek direction and the 11-section plan. The previous Home is kept at `/oldhome`. Builder agents approved for this build.

## 18 Dec 2026: motion, 3D and the split of work
- Founder ruled "go wild with all": GSAP ScrollTrigger, parallax and real 3D on every page. Replaces the earlier "no storytelling, no drawn or 3D-looking scenes".
- Option A: Adler's page list stays as the sitemap; every section's look and layout gets redesigned. Adler's look is not the target any more.
- Split: work1 (main session) leads the build: repo, sitemap, content, routing, performance, integration, the small motion toolkit. STITCH-DESIGNER leads the signature motion: wire, substation scene (3D), Maharashtra map, projects rail, any 3D. It prototypes in its lab (/home/muqsit/stravitech/site-factory/builds/marriotz-home/) and delivers React components into src/components/motion/<piece>/ only.
- At most one big scene per page.

## 18 Dec 2026: Home pace review adopted
- Home is 10 sections: Hero, Logos, Why us, Services, 3D substation, one client quote, Projects rail, Industries (plain list), Map, Form then FAQ. Credentials and Differentiators cut; the other testimonials moved to /clients.
- Licence, supervisor, Udyam and GSTIN claims removed from every page until the client sends real numbers; then one line by the form.
- Hero keeps "220 kV"; client to confirm (largest named project is 132 kV).
- Testimonials carry no star ratings (marriotz.com has none). Form asks only name, phone and what they need.

## 18 Dec 2026: Home v3, BaseGrid manner, one animated section
- Founder rejected the wire, the 3D substation and the 3D map as sluggish and cartoonish. All removed, with three.js and the site-wide motion toolkit (heading reveals, fade-ups, parallax, tilt, count-ups, charge line).
- The main session works alone; STITCH-DESIGNER stopped.
- Home follows BaseGrid's sections and details (bracket labels, block buttons with arrow box, notched photos, stacking service cards, scattered testimonials, split FAQ, dark closing band, white footer with a huge wordmark) with Marriotz content.
- One animated section per page. On Home: "How we work", a line drawing of a substation that builds as you scroll beside six plain steps. No slogans like "blueprint to switch-on".

## 18 Dec 2026: Home v3.1, the founder's review (plan: docs/plan-home-v3.1.md, approved with option A)
- Bracket labels `{ ... }` removed from the whole site; slogans removed; hero headline is a plain statement.
- Logos run as a marquee (F18). Service cards rebuilt inside. Testimonials tied to real projects. Map becomes a project explorer with a page per project; the four figure boxes leave Home.
- "How we work": six stages in the trade's terms, and a real-time 3D miniature substation (three.js, option A) that builds forward only, one step per scroll, each change on its own clock, then turns slowly. This reverses "WebGL rejected" and the earlier 3D rejection for this one section.
- Standing rules R1 to R6 in plan-home-v3.1 apply to every page.

## 18 Dec 2026: How we work, 3D replaced by a 2D elevation
- Founder rejected the three.js model: too heavy (needs a GPU; failed on his own Chrome), blurry (tilt-shift), too small, green. three.js, postprocessing and n8ao removed.
- Middle ground, after STITCH's "comes to life" drawing which he liked: a flat side elevation of the power chain in one inline SVG (build/Elevation.tsx), crisp lines and flat fills, cement ground, no grass or trees, amber only for live power. Drawing 63% of the width, cards 37%.
- Same step engine: one stage per scroll, forward only. Still approved, then the build animation. No breaker button and no hover labels (founder ruled them out).
- No WebGL anywhere on the site.

## 18 Dec 2026: How we work, build animation redone
- Founder: the build must be smooth and stepwise, grow from the ground up, and the current must run along the wires as in STITCH's drawing; cards and drawing in step.
- One GSAP timeline replaces the CSS stage flags and the SMIL pulses: pieces are uncovered from the footing upward (no squashing), the transformer comes down on a hoist, conductors and current are drawn along their paths in order, then dashes keep running along the live wires.
- Exception to "move only transform and opacity": stroke-dashoffset on a few SVG paths, to draw lines and current along their length. Paint-only and cheap at this size; nothing else needed it.
- Scroll snap removed from this section: on a trackpad it fought the swipe's momentum and rocked the page back and forth. Free native scroll, six equal bands, one per stage.

## 18 Dec 2026: Selected projects get motion and Adler-style cards
- Founder asked for this section to be enhanced like Adler's portfolio, with animation and better cards. Home now has a second moving section (a light arrival and a sideways rail), at his request; the "one animated section per page" rule bends for it.
- Horizontal scroll snap on the rail is fine; vertical scroll snap stays banned (see the How-we-work entry).
- Map of Maharashtra is a true top view (Mercator), never squashed or tilted. Made at build time by tools/make-map.mjs with d3-geo and topojson (dev dependencies only).
