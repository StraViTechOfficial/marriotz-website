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
| F21a | (21 Dec) Founder: the photo slideshow leaves the hero. Until Marriotz's own film exists, the hero plays the StraViTech website's hero film as a stand-in, so the client sees a real video will be there |
| F21b | (21 Dec) Founder had SEO wording v03 applied (content writer's patch, agreed with Irfan): Home, footer, /services and the 4 service pages. "Up to 220 kV" now shown as capability (lifts the 132 kV hold; finished jobs stay 132 kV); services "across India", finished work "across Maharashtra". New claims for the client to confirm: `docs/seeded/seo-content.md`. Two placeholder photos to replace (panels AMF item, approvals maintenance item) |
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

## 18 Dec 2026: Motion plan for the rest of the site (agreed by the founder with STITCH-DESIGNER)
Full text: `~/stravitech/site-factory/STATUS.md`, "Marriotz motion plan". Each step still needs the founder's approval before it is built.
- Replaces plan-v3's "one animated section per page at most" and the "still pages" of phase 5.
- Home: "How a project runs" stays the main animation. Client references: the founder asked this session for one client per screen (pinned, photo half), which goes beyond the plan's "quote and photo change together"; his ask stands.
- Services page: the four services one at a time (reference suffolk.com "How we build"). CSS sticky, about two screens; scroll picks the service; the photo wipe plays on its own clock; services also clickable. Phone, reduced motion, no JS: four plain photo cards. The 8-step process section goes, with nothing in its place (he rejected Home's six steps and a load/voltage tool).
- Each of the four service pages opens with its own 2D hero that plays once in about 5 s, then stays finished; heading and quote button visible at once. Turnkey: cutaway building, power in, floors light, solar on the roof. Substations & Lines: single-line diagram draws itself, 132 kV in, breaker, transformer, 22 kV out. Panels: door opens, main live, feeders on, control screen updates. Approvals: file collects load sanction, plan approval, inspection, charging permission, then supply on; no authority logos or seals, no promised times.
- Everywhere else: one small movement per section (about 0.5 s, once); About now gets them too. Still banned: site-wide fade-ups, parallax, tilt, count-ups, scroll snap, 3D.
- Order: his verdict on Home, then Services section, then the Substations hero only, he checks it on his laptop, then the other three heroes, then small movements, Home first.
- An engineer must check every equipment drawing before launch. Photos `services-5-*.jpg` (16 at 1000 px) are enough to start; some look like stock and one carries an "EEP" mark: the client replaces those.

## 18 Dec 2026: How a project runs, new left panel (founder via STITCH-DESIGNER)
- Founder called the stage cards "real bad", "raw info thrown on face"; approved STITCH's mock-up (`~/stravitech/site-factory/builds/marriotz-home/stage-panel/index.html`), which replaces the 4a stacking cards.
- One list of six named stages, all visible; the current one opens (larger name, amber line, one sentence, "You receive" with a document icon per item); finished stages get an amber tick; names are buttons (desktop: scroll to the band). Phone: finished drawing on top, tap to open. Drops the card deck, 01-06 rail, intro, "Stage 0X / 06" and bullets.
- Keeps Elevation, the GSAP timeline, forward-only build, six bands, native scroll. No JS: all six open. Panel height fixed across stages (grid-template-rows transition allowed). List follows scroll both ways, drawing forward only. Dropped test detail (IR, ratio, BDV, relay) moves to service pages; kept in process.ts until then.

## 19 Dec 2026: How a project runs, final cards built
- Founder approved STITCH's `final.html` ("yes go ahead"); the list, bento, grid and diagram versions were turned down. Built into Home: stacking cards (number, name, four ticked points, "You receive"), six plain clickable bars, no intro, no "Stage 0X / 06". Columns 40 / 60. Phones: one card at a time with bars and Previous / Next, finished drawing on top. No JS and reduced motion on desktop: all six cards as a list.
- Text in `HOME_STAGES` (process.ts); `STAGES` keeps the full detail for the service pages.

## 19 Dec 2026: How a project runs, one swipe per stage and auto-advance
- Founder: needing a long scroll (one 60svh band) per stage was "really bad UX". Now the section is one screen; it holds when its top reaches the bar, and while it holds one scroll gesture of any size moves one stage (up goes back). Trackpad momentum after a step is absorbed (a gesture counts once; 0.9 s between steps). Down at 06 or up at 01 releases the page. Keys (arrows, Page Up/Down, Space) step too; bars jump.
- Auto-advance: each stage's bar fills in 5 s (about the time to read ~25 words), then the next card comes; stops at 06; any swipe, key or click restarts the count; pauses while the pointer is on the cards, while the section is not held, or when the tab is hidden. Phones: same 5 s with bars and Previous / Next. Reduced motion: no auto-advance. The page never scrolls by itself.
- This is a deliberate exception to "no scroll hijack" for this one section, at the founder's request. No CSS snap anywhere.
- 19 Dec: founder marked Home "How a project runs" done (relayed by STITCH-DESIGNER). Next for Services: STITCH proposes a working mock-up of the Services section (four services, one at a time) for his approval first; do not start that section until the founder confirms which way.
- 19 Dec fix: the hold did not catch in real Chrome (it glides each scroll past an exact stop point). Now the section is 140svh: the frame stays put over a short stretch and the reader is held anywhere in it (entering from above); at the ends the page jumps past the stretch and scrolls on. Tested with Chrome's smooth scrolling on.
- 19 Dec, night fix (founder: "serious bugs, sometimes shows all cards"): a mouse wheel was trapped (notches 120 ms apart read as one endless gesture, all swallowed); now a notch counts as a new gesture. A fast spin that jumped the whole stretch now holds too. A jump back no longer slides every card across the deck. Touch screens of any width get Previous / Next instead of the hold. Tests: tools/swipe-test.cjs (trackpad) passes unchanged.

## 19 Dec 2026: Content source rule (founder)
- marriotz.com (`source/`) is the first source for every fact. Where it says nothing, use the seeded content (`docs/seeded/`, lines marked SEED in `src/content/m/`) without asking. New seeded lines go into `docs/seeded/` for the client to confirm.
- About redo approved: page head with 3-photo slider, who we are + figures, from the founder, "Range of work" voltage selector (the one animated section), why clients choose us as claim + proof rows, team in tabs, next links + contact. Mock-up in Stitch first. Research: `research/09-about-pages.md`.
- 19 Dec, later: founder found the Stitch About mock-up "very simple". **About becomes a scroll story** (exception to "no storytelling", About only): continuity between chapters, real photos, scroll motion (reveals, rotation, scale, pinned moments) with GSAP; no drawn or 3D scenes, no substation drawing, no redundant information. Three research agents first, then a proposal for his approval.
- 19 Dec, later still: founder dropped the scroll story ("lets not have story"). About = the Stitch v2 layout as simple professional cards and screens, each with a simple animation (reveals, small scale/rotate settle, tab crossfades). Story proposal kept in `docs/plan-about-story.md` as rejected.

## 19 Dec 2026: About page, final direction of the day (founder)
- Layout kept (hero + Our company + dark band + timed tabs + four cards + team tabs + next + contact). Content is about the company, not the business offer: no voltage/project lists, services or approvals proofs on About.
- Hero: text left, photo deck right (small photo grows into the big slot every 4.5 s, next opens in the small slot; pauses on hover/off screen). Both photos move together on scroll (different speeds caused an overlap bug).
- Tabs: the amber line is a 6 s progress bar that auto-advances; pauses only while hovering the active tab, off screen or tab hidden; no amber focus border on click.
- Tone: company voice, established professional firm. "Owner-led", "modest beginning", founder in the hero and personal phone numbers rejected as "narcissistic, cheap". Leaders appear only in "A message from our leadership", by name and role.
- Founding year held until the client confirms (IndiaMART 2019 vs site "15+ years").
- Services is being handled in another session. Next here: Projects.

## 19 Dec 2026: Projects page and the map (founder)
- /projects: head, filter browser with Grid (default) / Map views, contact band. Projects only from marriotz.com; head line seeded and logged.
- The district map is removed from Home and lives only on /projects (say it once). Project pages stay simple and link back to /projects.
- 19 Dec night: Quality & Safety and Clients rebuilt in the v3 manner (founder: "go ahead, build it"). Q&S shows tests by equipment, three checks before charging, safety, handover documents; no ISO, incident figures or time limits. Clients ties every logo and name to its project; testimonials as a list, not the Home strip.
- 19 Dec night: footer wordmark gets "Electromech / & Engineering Projects" beside MARRIOTZ in Bricolage Grotesque 500 (founder picked from nine upright options; italics and Compote rejected/declined). Plan-v3 step 6 clean-up done.

## 23 Dec 2026: founder's wording round
- Years in business shown as **7+** everywhere (replaces 15+ from marriotz.com). Scope order written "EHV to ELV".
- Home h1: "Government licensed turnkey electrical contractors & suppliers for industry". About band heading: "All electrification, from liaisoning to handover".
- Service 04 title: "Liaisoning, Approvals & Testing" (no "Maintenance" in the title).
- "How a project runs" lines reworded by him (BOM not BOQ, plan approval not drawing approval, Gram-Panchayat not road-crossing, MSETCL/MSEDCL). See `src/content/m/process.ts`.
- Favicon is the logo's amber M on dark; Home tab title leads with "Marriotz".
- SEO wording v04 (About, Projects, project pages, Quality & Safety, Clients, Contact) applied.

## 23 Dec 2026: How a project runs, engine rebuilt from the root (founder: swipes lost, page runs past, not smooth)
Causes found, each reproduced by a failing case in `tools/swipe-test.cjs` before the fix:
- Gentle swipes ignored: a gesture was judged from one wheel event's size. Now events are grouped into gestures; a gesture steps once after 3 px of travel.
- A second quick swipe lost: it fell in a 0.9 s lock-out and was thrown away. Now the lock-out is 0.42 s and a swipe made inside it plays when the card is up.
- No hold when coming back up; it scrolled past. Now it holds from both sides (first stage from above, last from below).
- Auto-advance never ran with the pointer resting on the cards (pause on hover). Hover pause removed.
- Two stages for one swipe on a busy machine: late frames merge wheel events, and size-based rules read that as a new push. Now judged by speed, with event times.
- Page-wide: the blocking wheel listener was on the whole page all the time. Now it exists only near the section.
- Projects rail (next section) could scroll 32 px vertically and swallowed the wheel: page moved in 1 of 8 swipes over it. `overflow-y: hidden`.
Changes he will notice: stretch is one screen (section 200svh); dwell 4 s (was 5); card slide 0.55 s (was 0.8); a mouse notch during a card's arrival is dropped, a trackpad swipe is kept.

## 24 Dec 2026: Gallery page (founder)
- New page `/gallery` after graphic-designing.pronttera.com: photos fly past on scroll, a statement, then every photo as a card. In the menu after Projects.
- He approved: photos chosen (stock, repeats, watermarks out; list in `docs/seeded/gallery.md`), whole page dark, lightning and an overhead line behind it. This page is an exception to "no storytelling, no parallax"; still no WebGL and no wheel trapping.
- A photo marriotz.com shows under two clients carries no client name.
- Every site change to it: run `tools/gallery-test.cjs` (23 cases).

## 24 Dec 2026: Launch answers (founder)
- Enquiries go to projects@marriotz.com. Sent by SMTP with the `nodemailer` library from the site's server; the mailbox app password goes into the hosting settings (`.env.example`), never into the code.
- +91 89287 71438 is on WhatsApp: confirmed.
- The Gmail address is **marriotzelectromech@gmail.com** (marriotz.com had it misspelt). The area is spelt **Rahatani** everywhere.
- Social links: marriotz.com only links to the bare home pages of x.com, instagram.com and facebook.com, so the new site shows none.
- "7+ years", "government licensed", and client names and logos: approved.
- The Home film stays as it is for now.
- Google Business Profile: the client is to complete it (phone, website, category, hours).

## 24 Dec 2026: Clients page rebuilt (founder: "finalize and push and host")
- First try, a wall of client names in large type with filters and one details card, rejected. Do not bring it back.
- Built after research on 19 client pages (Ramp, Linear, BaseGrid and others): photo head with all logos; six major clients pass a heading that stays, each with voltage and capacity in large figures; all 33 named clients by sector, where rows light on scroll and the photo beside them changes; ten main contractors; two large and four smaller testimonials; contact.
- No second dark block button near the footer's "Work with us" (he saw them as the same thing).
- Client to send: names behind "45+ clients" (33 are named), original logo files, larger project photos.

## 24 Dec 2026: Home's opening (founder)
- Five ideas not based on the logo were set aside; he wants it based on the logo. Of three logo versions he chose his own: a line, the screen parts, the MEEP logo, then through its bolt into the page. **On black, not white.**
- Only the opening is new: the page, film, text and buttons under it stay as they were, with no added movement.
- The hero film loads during the opening but waits on its first frame, and starts as the opening ends or is skipped.
- Plays on landing on Home, once per tab, about 2.3 s; any input ends it; none with reduced motion. All ideas and research: `research/entrance-library/` (internal).

## 24 Dec 2026: photo round (Irfan's handover, then the founder: "keep the current images and these")
- Irfan's handover (stock photos for the whole site, 11 logos, credits) is applied on `main`. His list, with each photo's source and licence: `docs/handoff/photos-handover-irfan-2026-12-24.md`. Main as it was before: branch `main-before-photos-2026-12-24`.
- Founder left the choices to us. The rule we used: **stock for large slots, the client's own photos wherever a client or a project is named.** The client's files are 500 px, so they are only shown small (cards, side photos, lists).
- Own photos again: Home's three hero frames and project cards, the Clients page (six cards and the sector list), the three project cards on service pages, About's three team photos (stock people beside real names read as staff).
- Project pages: stock leads where it is the only sharp photo and carries a visible "Representative photo" tag; own photos carry none. Khed, DC&T and Shanti now lead with their own photos.
- Gallery: stock opening, then 87 cards. Founder, same night: "add the old own photos, maximum, it is their own gallery". So all 73 photos he approved earlier are back (72 cards and one in the opening) and stock is the smaller part (15 cards). 24 show first, then "Show all", as before.
- Left out for good: stock that shows American or Japanese equipment (round socket meters, pole-mounted cans). 48 unused stock files were deleted; they are in Irfan's zip.
- Exception: Vasai's own three photos are blurred, so its Home card shows stock. Ask the client for one.
- Still open from Irfan's list: permission for logos; S.M Power, White Hills and Indiabulls may be the wrong companies; an engineer reads the captions.

## 24 Dec 2026, night: SEO, speed and small fixes (founder: "full technical SEO, shimmer, page insights, services hover, improve the dropdown, credit us")
- The site is closed to Google only by the launch switch (`SITE_LIVE`); everything else for search was already in place and passes `tools/seo-check.cjs`.
- Alt text on every content picture; stock is called "representative photo" (`src/lib/seo/alt.ts`).
- Loading photos show a moving grey band (`src/lib/shimmer.ts`).
- The browser's plain dropdown is replaced, with a mouse, by our own list (`src/components/forms/Select.tsx`): enquiry form and project filters. Phones keep the browser's picker. Test: `tools/select-test.cjs`.
- Services panel in the header: a closing panel could open itself again after a scroll or a press outside; a click on the arrow shut what the pointer had just opened; it opened when the pointer only crossed the word. All fixed. Test: `tools/nav-test.cjs` (30 cases).
- Footer: "Website by StraViTech", a followed link to https://www.stravitech.com, opening in a new tab.
- Small labels (`--faint`) are darker, #676e75, to pass the 4.5:1 contrast rule; the three step numbers on Contact use `--brand-head`.
- Quality & Safety, laptops: the tabs are drawn from the first paint (they used to fold after the script loaded and moved the page).
- **Home film replaced (founder, same night):** his own film (bare land, survey, approved drawing, the substation built and lit, the MEEP logo; 25.5 s, loops). Files `public/video/film*.mp4` (wide 3.2 MB AV1 / 5.2 MB H.264; phone 960 px, 1.3 / 1.8 MB) and `film-still*`; the still is the film's first frame, so film and still match. Not rotated or trimmed. The first film's files (`hero*.mp4`, `still*`) stay in the folder, unused. Told him: the film carries an AI-generator mark bottom right, its own captions and logo card sit under the headline, and the still is bare land.


## 25 Dec 2026: three client logos and the MD India project (founder)
- EFC, Belding and TCC Concept logos added to the Clients page, taken from efclimited.in, belding.ltd and tccltd.in. Not added to Home's logo strip (he asked for the Clients page). List: `ADDED` in `src/content/m/clients-list.ts`.
- Belding links to the DC&T Global project: DC&T's own logo says "A Belding India Company". TCC Concept has no project named, so its logo is not a link and it is not in the list by sector.
- New ongoing project `/projects/md-india-mundhwa` (41st), words from his note only. Client EFC (I) Limited; the older EFC project now uses the same full name, so EFC is one client with two projects.
- Its photos are the four EFC interiors he sent (`public/photos/efc/`) and one stock photo of breakers and wiring. All carry "Representative photo": they show finished offices and the job is under way.
- efclimited.in lists Whitehills as its own interiors company, so our White Hills logo is probably the right one. Client to confirm.

## 25 Dec 2026, evening: new Home film, moving client logos (founder)
- **Home film replaced again:** his new film (digging, survey, approved drawing, the substation built and lit, the MEEP logo; 117 MB, 32.8 s, with sound). Served as `public/video/film3*`, made by `tools/film-encode.mjs`, no sound. `film*` and `hero*` stay in the folder, unused.
- The only change to the picture: it ended by fading into the *older* opening shot, a jump at every loop; the fade is remade into its own first shot.
- **Laptops: headline and film logo stay as he made them.** A version with the logo smaller and further right, for a wider gap, was built and he had it reverted. Do not bring it back.
- **Tall screens** (his phone shows the "desktop site", 980 px wide, where the logo was cut and ran into the headline): from 900 px up and taller than wide, the film stands above the words with the whole logo, and the type is larger. Test: `tools/hero-gap-test.cjs`.
- **Clients page logos:** rows moving in opposite directions, and **all 19 clients on the screen at every moment**, no waiting: each row's list is exactly one window wide. 2 rows on laptops, 3 on tablets, 5 on phones (`clients5/LogoRows.tsx`, order in `clients-list.ts`). A first version with a longer strip was rejected. Test: `tools/logo-rows-test.cjs`.
- Home's "Trusted by" strip: its logos loaded only as they slid in, so on a phone it passed blank. They now load with the page.
- **Clients page, major clients:** eight equal cards in four rows. MD India (EFC) is second, tagged "Ongoing"; DC&T Global, also under way, was added to fill the new row. A large card across both columns was rejected by the founder: keep the cards one size.
- His answers: TCC Concept's job, skip (logo stays without a link); MD India is a separate project; its missing site photos and load are no issue.
