# Marriotz website: new photos, handover for the developer

**From:** StraViTech (Irfan) · **Date:** 24 December 2026 · **Repo:** `StraViTechOfficial/marriotz-website` · **Made on:** `main` at commit **119aed1**

This replaces photos across the whole site. Irfan has approved every photo. You can give this file to Claude Code: open the website repo, unzip this folder next to it, and say "Follow HANDOVER.md".

## What is in the folder
| Item | What it is |
|---|---|
| `public/photos/stock/` | 188 new photos |
| `public/clients/` | 11 new client logos |
| `public/og/` | 44 link previews (what WhatsApp shows for a link), same names as now, so they replace the old ones |
| `1-approved-photos.patch` | All the code changes for the photos |
| `2-credits-and-google.patch` | Photo credits on the Privacy page, and stops us telling Google that stock photos are Marriotz jobs |

## Steps
1. Make a new branch from `main`. Check that `main` is still at 119aed1: `git log -1 --oneline`.
2. Copy everything in this folder's `public/` into the repo's `public/`.
3. Apply both patches, in this order:
   `git apply --3way 1-approved-photos.patch`
   `git apply --3way 2-credits-and-google.patch`
4. If `main` has moved on and a patch does not fit, use the numbered list below: each row says which photo goes where. **Keep the newer wording on the site** and change only the photo, its alt text and its caption. Exception: on the Gallery page the wording changes on purpose (see below).
5. Run `tools/og.mjs` once. The Gallery link preview still says "Electrical Project Photos"; it must say "Electrical Work Photos".
6. Run `npm run types` and `npm run build`, then go through the checklist at the end.

## Rules to keep
- These are stock photos. **Never write or suggest that they show a Marriotz job, site or person.** Captions say "representative photo" where needed; keep that.
- Do not use one photo for two different things. The only repeats are the same company or project shown on another page.
- No blurry photos. Do not bring back the photos listed under "Removed".
- Marriotz supplies and installs panels. It does not manufacture them, so captions must not say so.

## Changes that are more than a photo swap
- **Home:** the project cards (`RAIL` in `home3/Projects.tsx`) use the same photos as the project pages.
- **Project pages:** a project can have 1, 2 or 3 photos. Two photos stand side by side. Side photos now use `sizes` 36vw, because 20vw loaded a file that was too small and looked soft. Alt texts say "representative photo".
- **Gallery:** 34 new photos replace the 73 old ones: 14 in the opening and 20 cards. The heading, text and page title now say "electrical work", not "projects". The "Show all" button is gone. No photo names a client; add a `slug` to a photo when a real job photo comes in.
- **Contact:** three photos added, one per step.
- **Clients:** "Our clients by sector" has a photo for each client, and logos where we found one.
- **Link previews:** `JOB_PHOTO` in `seo.ts` now points to each project's first photo.

## The numbered list
"Ref" is the code used in our review notes. "In the code" is the file and line after both patches.

### Home page (`/`)

| No. | Ref | Where on the page | Old photo | New file | What it shows | In the code (after the patch) | Source | Licence |
|---|---|---|---|---|---|---|---|---|
| 1 | HOME-02 | Home, top of the page: small frame "Iljin, 132 kV" | `/photos/iljin-gate.jpg` | `/photos/stock/home-hero-iljin-tower.jpg` | A steel power line tower against a bright sky | `src/components/home3/Hero.tsx:8` | https://www.pexels.com/photo/9890855/ | Pexels, no credit needed |
| 2 | HOME-03 | Home, top of the page: small frame "Nipro, 132 kV" | `/photos/nipro-yard.jpg` | `/photos/stock/proj-yard-breakers.jpg` | A high-voltage yard with its switches | `src/components/home3/Hero.tsx:9`, `src/content/m/projects.ts:42` | https://www.pexels.com/photo/36137497/ | Pexels, no credit needed |
| 3 | HOME-04 | Home, top of the page: small frame "Khed SEZ, 33/11 kV" | `/photos/khed-yard.jpg` | `/photos/stock/home-hero-khed-substation.jpg` | A substation under a clear blue sky | `src/components/home3/Hero.tsx:10` | https://unsplash.com/photos/J7t5Ks8tpk8 | Unsplash, no credit needed |
| 4 | HOME-05 | "One electrical contractor, from design to handover", large photo | `/photos/yard-from-above.jpg` | `/photos/stock/home-about-lineman.jpg` | A lineman on a raised platform fixing a line clamp. He wears a helmet, face shield, gloves and a harness. | `src/components/home3/About.tsx:13` | https://unsplash.com/photos/shallow-focus-photo-of-man-fixing-steel-cable-kBKOaghy8mU | Unsplash licence, no credit needed |
| 5 | HOME-06 | "One electrical contractor, from design to handover", small photo | `/photos/men-on-transformer.jpg` | `/photos/stock/home-about-drawings.jpg` | Drawings on a table with a white helmet, a tape measure and a level. | `src/components/home3/About.tsx:25` | https://www.pexels.com/photo/white-helmet-and-spirit-level-on-paper-house-plan-8470842/ | Pexels licence, no credit needed |
| 6 | HOME-07 | Service card 1: Turnkey Electrification Projects | `/photos/cable-tray.jpg` | `/photos/stock/home-service-turnkey.jpg` | A complete substation: line entry, switchyard and transformer | `src/components/home3/Services.tsx:11` | https://unsplash.com/photos/electric-power-supply-in-brown-field-LrH6fCRfvHg | Unsplash licence, no credit needed |
| 7 | HOME-08 | Home, service card 2 (EHV Substations and Lines) | `/photos/switchyard.jpg` | `/photos/stock/home-service-tower.jpg` | A tall transmission tower, bright blue sky | `src/components/home3/Services.tsx:12` | https://www.pexels.com/photo/12978880/ | Pexels, no credit needed |
| 8 | HOME-09 | Service card 3: HT/LT Panels, Bus Duct & Automation | `/photos/bus-duct.jpg` | `/photos/stock/home-service-panels.jpg` | A finished panel room, one row of switchgear | `src/components/home3/Services.tsx:13` | https://www.pexels.com/photo/industrial-electrical-control-room-interior-33706880/ | Pexels licence, no credit needed |
| 9 | HOME-10 | Service card 4: Liaisoning, Approvals, Testing & Maintenance | `/photos/iljin-gate.jpg` | `/photos/stock/home-service-testing.jpg` | Checking a protection relay on a breaker panel | `src/components/home3/Services.tsx:14` | https://www.pexels.com/photo/employees-operating-industrial-machinery-10871565/ | Pexels licence, no credit needed |
| 10 | HOME-11 | Testimonial: Zurich Infra Structures, 132 kV tower line | `/projects/Nipro-2.jpg` | `/photos/stock/home-quote-pune-towers.jpg` | Transmission towers at sunset (representative photo) | `src/components/home3/Testimonials.tsx:20` | https://www.pexels.com/photo/electricity-towers-in-pune-during-sunset-37187461/ | Pexels licence, no credit needed |
| 11 | HOME-12 | Testimonial: Sai Electricals, HT/LT lines and substations | `/photos/khed-yard.jpg` | `/photos/stock/home-quote-substation-valley.jpg` | Substation with its power lines (representative photo) | `src/components/home3/Testimonials.tsx:21` | https://unsplash.com/photos/electrical-substation-in-mountain-valley-mR9LiAlRMNE | Unsplash licence, no credit needed |
| 12 | HOME-13 | Testimonial: Ajutech, turnkey electrification | `/projects/Ajutech-3.jpg` | `/photos/stock/home-quote-panel-wiring.jpg` | Checking the wiring inside a panel (representative photo) | `src/components/home3/Testimonials.tsx:22` | https://www.pexels.com/photo/electrician-working-with-cables-21812143/ | Pexels licence, no credit needed |
| 13 | HOME-14 | Testimonial: Stani Enterprises, turnkey electrification | `/projects/Stani-2.jpg` | `/photos/stock/home-quote-breaker-check.jpg` | Checking breaker connections (representative photo) | `src/components/home3/Testimonials.tsx:23` | https://www.pexels.com/photo/close-up-photo-of-a-man-checking-a-power-voltage-10871929/ | Pexels licence, no credit needed |
| 14 | HOME-15 | Testimonial: Bramha Multicon, LED lighting | `/projects/Bramha-3.jpg` | `/photos/stock/home-quote-lit-mill.jpg` | Lighting in a textile mill (representative photo) | `src/components/home3/Testimonials.tsx:24` | https://www.pexels.com/photo/a-man-in-blue-long-sleeves-walking-beside-the-industrial-machinery-8246483/ | Pexels licence, no credit needed |
| 15 | HOME-16 | Testimonial: YM Motors, HT/LT cabling and feeder pillars | `/photos/cable-trench.jpg` | `/photos/stock/home-quote-cable-connection.jpg` | Connecting power cables (representative photo) | `src/components/home3/Testimonials.tsx:25` | https://unsplash.com/photos/person-in-blue-denim-jeans-and-white-helmet-pe0KDeW4U6w | Unsplash licence, no credit needed |

### About (`/about`)

| No. | Ref | Where on the page | Old photo | New file | What it shows | In the code (after the patch) | Source | Licence |
|---|---|---|---|---|---|---|---|---|
| 16 | ABOUT-01 | Top slider, slide 1 | `/projects/Sliderbanner-4.jpg` | `/photos/stock/about-solar-crew-2.jpg` | A crew with a solar panel | `src/content/m/about-page.ts:17` | https://www.pexels.com/photo/men-holding-solar-panels-6158868/ | Pexels licence, no credit needed |
| 17 | ABOUT-02 | Top slider, slide 2 | `/projects/Iljin-3.jpg` | `/photos/stock/about-yard.jpg` | Line gantries in a substation yard | `src/content/m/about-page.ts:18` | https://www.pexels.com/photo/iron-poles-in-sunlight-25537595/ | Pexels licence, no credit needed |
| 18 | ABOUT-03 | Top slider, slide 3 | `/projects/Sliderbanner-1.jpg` | `/photos/stock/about-panel-electrician.jpg` | An electrician working inside a panel | `src/content/m/about-page.ts:19` | https://www.pexels.com/photo/man-in-hard-hat-and-eyeglasses-working-with-electric-equipment-17842834/ | Pexels licence, no credit needed |
| 19 | ABOUT-04 | Top slider, slide 4 | `/projects/Khed-2.jpg` | `/photos/stock/about-switch-room.jpg` | Rows of panels in a switch room | `src/content/m/about-page.ts:20` | https://www.pexels.com/photo/industrial-control-room-with-electrical-panels-38217230/ | Pexels licence, no credit needed |
| 20 | ABOUT-06 | Top slider, slide 6 | `/photos/bus-duct.jpg` | `/photos/stock/about-city-lines-2.jpg` | Transmission towers beside a city | `src/content/m/about-page.ts:22` | https://unsplash.com/photos/a-group-of-power-lines-and-towers-phPsBYZ3vtk | Unsplash licence, no credit needed |
| 21 | ABOUT-07 | Our company | `/photos/yard-control-room.jpg` | `/photos/stock/about-company-crew-2.jpg` | Seven men in helmets and safety vests standing together on a building site, seen from above. | `src/components/about3/AboutPage.tsx:68` | https://unsplash.com/photos/seven-construction-workers-standing-on-white-field-x-ghf9LjrVg | Unsplash licence, no credit needed |
| 22 | ABOUT-08 | A message from our leadership | `/photos/unloading-transformer.jpg` | `/photos/stock/about-pune-towers.jpg` | Looking straight up between tall buildings in Pune, towards the sky. | `src/components/about3/AboutPage.tsx:91` | https://www.pexels.com/photo/high-house-buildings-in-sunlight-23534110/ | Pexels licence, no credit needed |
| 23 | ABOUT-09 | Mission | `/projects/Khed-1.jpg` | `/photos/stock/about-mission-city.jpg` | Mumbai from above in the evening, with homes, towers and roads lit up. | `src/content/m/about-page.ts:62` | https://www.pexels.com/photo/aerial-view-of-mumbai-skyline-at-night-37352236/ | Pexels licence, no credit needed |
| 24 | ABOUT-10 | Vision | `/photos/switchyard.jpg` | `/photos/stock/about-vision-engineer.jpg` | An engineer in a white helmet and safety vest, arms folded, looking into the distance. A power line tower stands behind him. | `src/content/m/about-page.ts:65` | https://www.pexels.com/photo/construction-worker-in-front-of-power-line-tower-33689073/ | Pexels licence, no credit needed |
| 25 | ABOUT-11 | About, "Commitment" | `/photos/stock/about-commitment-panel.jpg` | `/photos/stock/about-commitment-engineer.jpg` | An engineer in helmet and safety vest, holding a checklist | `src/content/m/about-page.ts:68` | https://www.pexels.com/photo/a-man-in-yellow-hard-hat-holding-a-clipboard-8293670/ | Pexels, no credit needed |
| 26 | ABOUT-12 | Value 1: Sincerity | `/photos/cable-trench.jpg` | `/photos/stock/about-plans-on-site.jpg` | Two men going over drawings together beside a building under construction. | `src/content/m/about-page.ts:76` | https://www.pexels.com/photo/men-standing-and-looking-at-paper-on-car-24525165/ | Pexels licence, no credit needed |
| 27 | ABOUT-13 | Value 2: Technical expertise | `/photos/breaker-board.jpg` | `/photos/stock/about-expertise-meter-2.jpg` | Hands in protective gloves testing inside a panel, with a meter showing the reading. | `src/content/m/about-page.ts:78` | https://www.pexels.com/photo/man-fixing-electric-box-14319099/ | Pexels licence, no credit needed |
| 28 | ABOUT-14 | Value 3: Dedication | `/photos/iljin-gate.jpg` | `/photos/stock/about-site-worker.jpg` | A worker in a helmet and safety vest, crouched and focused on his work under a dark sky. | `src/content/m/about-page.ts:80` | https://www.pexels.com/photo/construction-workers-at-bridge-site-in-arunachal-pradesh-40716374/ | Pexels licence, no credit needed |
| 29 | ABOUT-15 | Value 4: Client focus | `/photos/cable-tray.jpg` | `/photos/stock/about-client-handshake.jpg` | A smiling man in a suit shaking hands with another man, a folder under his arm. | `src/content/m/about-page.ts:82` | https://www.pexels.com/photo/men-in-suits-shaking-hands-8815921/ | Pexels licence, no credit needed |
| 30 | ABOUT-16 | Our team: Projects and design | `/projects/Khed-2.jpg` | `/photos/stock/about-plan-check.jpg` | An engineer in a white helmet checking a plan held against a wall. | `src/content/m/about-page.ts:87` | https://www.pexels.com/photo/backview-of-an-engineer-holding-a-floor-plan-on-a-wall-8482551/ | Pexels licence, no credit needed |
| 31 | ABOUT-17 | Our team: Site engineering | `/projects/Iljin-3.jpg` | `/photos/stock/about-roof-solar.jpg` | A man in a helmet and bright work clothes holding drawings on a solar roof. | `src/content/m/about-page.ts:89` | https://www.pexels.com/photo/solar-technician-installing-solar-panels-6961110/ | Pexels licence, no credit needed |
| 32 | ABOUT-18 | Our team: Fitters and electricians | `/photos/men-on-transformer.jpg` | `/photos/stock/about-panel-test.jpg` | An electrician in a helmet, face shield and gloves working on a panel, with a meter beside him. | `src/content/m/about-page.ts:91` | https://unsplash.com/photos/electrician-testing-electrical-panel-LMb98OOtoYU | Unsplash licence, no credit needed |
| 33 | ABOUT-19 | About, link tile "Quality and safety" | `/photos/breaker-board.jpg` | `/photos/stock/about-tile-helmet.jpg` | A man in helmet and gloves working on wiring | `src/components/about3/AboutPage.tsx:190` | https://unsplash.com/photos/_2AlIm-F6pw | Unsplash, no credit needed |
| 34 | ABOUT-20 | About, link tile "Our electrical projects" | `/photos/rastapeth-dtc.jpg` | `/projects/dc-4.jpg` | A line pole on blue sky | `src/components/about3/AboutPage.tsx` | https://marriotz.com | client's own site |

### Services (`/services` and its four pages)

| No. | Ref | Where on the page | Old photo | New file | What it shows | In the code (after the patch) | Source | Licence |
|---|---|---|---|---|---|---|---|---|
| 35 | APPR-02 | Approvals and Testing: Load sanction | `/services/metering-kiosk.webp` | `/photos/stock/svc-load-papers.jpg` | Man at a desk checking papers with a pen | `src/content/m/service-pages.ts:660` | https://www.pexels.com/photo/man-in-white-long-sleeve-shirt-reading-7580649/ | Pexels licence, no credit needed |
| 36 | APPR-03 | Approvals and Testing: Plan approval | `/services/single-line-diagram.webp` | `/photos/stock/svc-plan-check.jpg` | Engineer in a white helmet checking a large drawing | `src/content/m/service-pages.ts:678` | https://www.pexels.com/photo/male-architect-looking-at-a-plan-layout-9405517/ | Pexels licence, no credit needed |
| 37 | APPR-04 | Approvals and Testing: Testing | `/services/testing.webp` | `/photos/stock/svc-panel-probe.jpg` | Gloved hands testing a panel with meter probes | `src/content/m/service-pages.ts:696` | https://unsplash.com/photos/electrician-testing-electrical-panel-with-multimeter-PkHf7BUWbtk | Unsplash licence, no credit needed |
| 38 | APPR-05 | Approvals and Testing: Electrical inspection | `/services/switch-room.webp` | `/photos/stock/svc-inspection-notes.jpg` | Man writing notes in front of an open electrical panel | `src/content/m/service-pages.ts:714` | https://www.pexels.com/photo/engineer-inspecting-electrical-control-panel-39174676/ | Pexels licence, no credit needed |
| 39 | APPR-06 | Approvals and Testing: Charging permission | `/services/iljin-gate.webp` | `/photos/stock/svc-control-buttons.jpg` | Control desk with green and red push buttons | `src/content/m/service-pages.ts:732` | https://www.pexels.com/photo/industrial-control-panel-with-colorful-buttons-32529354/ | Pexels licence, no credit needed |
| 40 | APPR-07 | Approvals and Testing: Maintenance after switch-on | `/services/ht-transformer.webp` | `/photos/stock/svc-line-maintenance.jpg` | Lineman in a helmet, face shield and harness working on high-voltage equipment | `src/content/m/service-pages.ts:750` | https://unsplash.com/photos/man-in-blue-orange-and-white-jacket-wearing-red-helmet-fW6lwDM26o0 | Unsplash licence, no credit needed |
| 41 | EHV-04 | Substations and Lines: LILO and bay extension | `/services/bushings.webp` | `/photos/stock/svc-line-entry.jpg` | Overhead lines coming down to a steel frame in a substation yard | `src/content/m/service-pages.ts:264` | https://www.pexels.com/photo/power-distribution-substation-18468536/ | Pexels licence, no credit needed |
| 42 | EHV-06 | Substations and Lines: HT cable, RMU and metering kiosk | `/services/cable-trench.webp` | `/photos/stock/svc-ht-cable-drums.jpg` | Drums of thick red power cable beside a road | `src/content/m/service-pages.ts:300` | https://www.pexels.com/photo/large-red-cable-reels-on-construction-site-35226802/ | Pexels licence, no credit needed |
| 43 | EHV-08 + APPR-08 | Substations and Lines, and Approvals and Testing: Project card: Nipro, Shirwal | `/services/nipro-yard.webp` | `/photos/stock/svc-card-132kv-yard.jpg` | A high-voltage substation yard, close up: steel towers, tall insulators and wires. | `src/components/clients5/ClientsPage.tsx:19`, `src/content/m/service-pages.ts:335`, `src/content/m/service-pages.ts:767` | https://www.pexels.com/photo/gray-and-black-power-transmission-station-236089/ | Pexels licence, no credit needed |
| 44 | EHV-09 | Substations and Lines: Project card: Iljin Global, Kesurdi | `/services/iljin-gate.webp` | `/photos/stock/svc-card-breakers.jpg` | A row of high-voltage switches (circuit breakers) with blue, yellow and red tops. | `src/components/clients5/ClientsPage.tsx:17`, `src/content/m/service-pages.ts:343` | https://www.pexels.com/photo/colorful-high-voltage-power-transformer-7867328/ | Pexels licence, no credit needed |
| 45 | EHV-10 | Substations and Lines: Project card: Khed SEZ, Rajgurunagar | `/services/khed-yard.webp` | `/photos/stock/svc-card-blue-sky.jpg` | Clean substation equipment close up, against a deep blue sky. | `src/content/m/service-pages.ts:351` | https://www.pexels.com/photo/high-voltage-electrical-substation-in-somerville-36358684/ | Pexels licence, no credit needed |
| 46 | PANEL-04 | Panels: MCC panels | `/services/motor-starters.webp` | `/photos/stock/svc-mcc-panels.jpg` | Long blue panel with a separate drawer and switch for each circuit | `src/content/m/service-pages.ts:472` | https://www.pexels.com/photo/industrial-electrical-control-panel-room-39639325/ | Pexels licence, no credit needed |
| 47 | PANEL-07 | Panels: PLC panels, SCADA and control desk | `/services/control-desk.webp` | `/photos/stock/svc-scada-room.jpg` | Operator at a desk in front of a wall of control screens | `src/content/m/service-pages.ts:526` | https://www.pexels.com/photo/advanced-control-room-in-el-agustino-lima-32529341/ | Pexels licence, no credit needed |
| 48 | PANEL-09 | Panels: AMF, changeover and DG synchronising panels | `/services/switch-room.webp` | `/photos/stock/svc-generators-pune.jpg` | Rows of green diesel generators in a yard | `src/content/m/service-pages.ts:558` | https://unsplash.com/photos/a-factory-with-a-lot-of-green-and-white-machinery-wUuq69GGLnU | Unsplash licence, no credit needed |
| 49 | TURN-01 | Turnkey: Top of page | `/services/turnkey.webp` | `/photos/stock/svc-turnkey-transformer.jpg` | Large power transformer with its high-voltage connections | `src/content/m/service-pages.ts:27` | https://unsplash.com/photos/electrical-transformer-in-power-substation-VuR4oHZ3ucc | Unsplash licence, no credit needed |
| 50 | TURN-02 | Turnkey: HT and LT systems | `/services/bus-duct.webp` | `/photos/stock/svc-panel-hall.jpg` | Long row of control panels in a bright switch room | `src/content/m/service-pages.ts:64` | https://www.pexels.com/photo/modern-control-room-with-electrical-panels-33706868/ | Pexels licence, no credit needed |

### Quality & Safety (`/quality-safety`)

| No. | Ref | Where on the page | Old photo | New file | What it shows | In the code (after the patch) | Source | Licence |
|---|---|---|---|---|---|---|---|---|
| 51 | QUAL-01 | Top of page | `/photos/men-on-transformer.jpg` | `/photos/stock/qual-panel-engineer.jpg` | An engineer in a helmet, gloves and safety glasses checking an electrical cabinet | `src/content/m/quality-page.ts:10` | https://www.pexels.com/photo/electrician-by-fuse-box-17842832/ | Pexels licence, no credit needed |
| 52 | QUAL-02 | Tests: Transformer | `/projects/Khed-3.jpg` | `/photos/stock/qual-transformer-bushings.jpg` | Bushings on top of a power transformer under a blue sky | `src/content/m/quality-page.ts:17` | https://unsplash.com/photos/electrical-insulators-on-power-transformer-dR3Fb6dBEc0 | Unsplash licence, no credit needed |
| 53 | QUAL-03 | Tests: HT cable | `/photos/cable-trench.jpg` | `/photos/stock/qual-ht-cable-prep.jpg` | Gloved hands preparing the end of a high-voltage cable in a trench | `src/content/m/quality-page.ts:31` | https://commons.wikimedia.org/wiki/File:20200907-TransfoAbbruch029.jpg | CC BY-SA 4.0, CREDIT NEEDED: MHM55, Wikimedia Commons, cropped |
| 54 | QUAL-04 | Tests: HT panels and VCB | `/projects/EVIO-4.jpg` | `/photos/stock/qual-ht-panels-breaker.jpg` | A row of HT panels with a circuit breaker pulled out on its trolley | `src/content/m/quality-page.ts:43` | https://commons.wikimedia.org/wiki/File:Umspannwerk_Wienerberg_09.JPG | CC BY-SA 4.0, CREDIT NEEDED: Braveheart, Wikimedia Commons, cropped |
| 55 | QUAL-05 | Tests: Earthing | `/projects/orbittal-Alfa-3.jpg` | `/photos/stock/qual-earth-rod.jpg` | Green and yellow earth wire clamped to an earth rod in the ground | `src/content/m/quality-page.ts:57` | https://commons.wikimedia.org/wiki/File:Fil_de_terre_et_piquet_de_terre.jpg | CC BY-SA 4.0, CREDIT NEEDED: Cjp24, Wikimedia Commons, cropped |
| 56 | QUAL-06 | Tests: LT panels and bus duct | `/photos/bus-duct.jpg` | `/photos/stock/qual-busbar-meter.jpg` | A gloved hand and a clamp meter at the busbars of an LT panel | `src/content/m/quality-page.ts:68` | https://www.pexels.com/photo/technician-measuring-electrical-panel-voltage-outdoors-35138694/ | Pexels licence, no credit needed |
| 57 | QUAL-07 | Electrical safety on site | `/projects/Iljin-3.jpg` | `/photos/stock/qual-harness.jpg` | A worker in a helmet and full-body harness on a ladder | `src/content/m/quality-page.ts:87` | https://www.pexels.com/photo/construction-worker-climbing-ladder-at-worksite-28812508/ | Pexels licence, no credit needed |

### Clients (`/clients`)

| No. | Ref | Where on the page | Old photo | New file | What it shows | In the code (after the patch) | Source | Licence |
|---|---|---|---|---|---|---|---|---|
| 58 | CLI-03 | Client card: Iljin Global India | `/projects/Iljin-1.jpg` | `/photos/stock/svc-card-breakers.jpg` | A row of high-voltage equipment with bright red, yellow and blue tops. | `src/components/clients5/ClientsPage.tsx:17`, `src/content/m/service-pages.ts:343` | https://www.pexels.com/photo/colorful-high-voltage-power-transformer-7867328/ | Pexels licence, no credit needed |
| 59 | CLI-05 | Client card: Nipro India | `/projects/Nipro-3.jpg` | `/photos/stock/svc-card-132kv-yard.jpg` | Close, sharp high-voltage equipment in an outdoor substation. | `src/components/clients5/ClientsPage.tsx:19`, `src/content/m/service-pages.ts:335`, `src/content/m/service-pages.ts:767` | https://www.pexels.com/photo/gray-and-black-power-transmission-station-236089/ | Pexels licence, no credit needed |
| 60 | CLI-06 | Client card: MSEDCL (Mahavitaran) | `/projects/sms-1.jpg` | `/photos/stock/cli-line-poles-mohali.jpg` | Concrete electricity poles with wires and cables, under a deep blue sky. | `src/components/clients5/ClientsPage.tsx:20` | https://www.pexels.com/photo/wires-on-electricity-construction-24525201/ | Pexels licence, no credit needed |
| 61 | LIST-01 | Ajutech | `/projects/Ajutech-3.jpg` | `/photos/stock/cli-list-approval-files.jpg` | A man checking a stack of files | `src/components/clients5/list.ts` | https://www.pexels.com/photo/7581022/ | Pexels, no credit needed |
| 62 | LIST-02 | Aryan Enterprises | `/projects/Aryan-2.jpg` | `/photos/stock/cli-list-breaker-row.jpg` | A neat row of breakers with coloured wires | `src/components/clients5/list.ts` | https://www.pexels.com/photo/28950842/ | Pexels, no credit needed |
| 63 | LIST-03 | Cummins India & Nipro India | `/projects/EVIO-3.jpg` | `/photos/stock/cli-list-orange-insulators.jpg` | Orange-topped high-voltage equipment | `src/components/clients5/list.ts` | https://www.pexels.com/photo/28912007/ | Pexels, no credit needed |
| 64 | LIST-04 | DY Power India | `/projects/Madhu-3.jpg` | `/photos/stock/cli-list-double-line.jpg` | A tower with lines on both sides | `src/components/clients5/list.ts` | https://www.pexels.com/photo/35380748/ | Pexels, no credit needed |
| 65 | LIST-05 | IH Engineered Elements | `/projects/IH-3.jpg` | `/photos/stock/cli-list-line-insulators.jpg` | A clean insulator holding a power line | `src/components/clients5/list.ts` | https://www.pexels.com/photo/29641993/ | Pexels, no credit needed |
| 66 | LIST-06 | Iljin Global India | `/projects/Iljin-3.jpg` | `/photos/stock/cli-list-yard-equipment.jpg` | High-voltage substation equipment, close up | `src/components/clients5/list.ts` | https://www.pexels.com/photo/37096792/ | Pexels, no credit needed |
| 67 | LIST-07 | Lenzing Modi India | `/projects/Lenzing-3.jpg` | `/photos/stock/cli-list-line-worker.jpg` | A worker in helmet and harness working on overhead cables | `src/components/clients5/list.ts` | https://unsplash.com/photos/utility-worker-repairing-overhead-power-lines-Q3WVbAfdOoY | Unsplash, no credit needed |
| 68 | LIST-08 | Nipro India | `/projects/Nipro-2.jpg` | `/photos/stock/cli-list-tower-below.jpg` | A tall transmission tower from below | `src/components/clients5/list.ts` | https://www.pexels.com/photo/27443349/ | Pexels, no credit needed |
| 69 | LIST-09 | Orbittal Electromech | `/projects/Orbittal-Electromech-2.jpg` | `/photos/stock/cli-list-transformer.jpg` | A transformer, close up | `src/components/clients5/list.ts` | https://unsplash.com/photos/white-and-gray-industrial-machine-UdEDm68XqQE | Unsplash, no credit needed |
| 70 | LIST-10 | S.M Power Solution | `/projects/sm-india-1.jpg` | `/photos/stock/cli-list-distribution-board.jpg` | A clean distribution board | `src/components/clients5/list.ts` | https://www.pexels.com/photo/35573433/ | Pexels, no credit needed |
| 71 | LIST-11 | Shri Mahavir Electromechanical | `/projects/Shri-1.jpg` | `/photos/stock/cli-list-transformer-close.jpg` | A pole transformer against the sky | `src/components/clients5/list.ts` | https://www.pexels.com/photo/39895171/ | Pexels, no credit needed |
| 72 | LIST-12 | Walchandnagar Industries | `/projects/Walchandnagar-1.jpg` | `/photos/stock/cli-list-power-yard.jpg` | A large outdoor substation | `src/components/clients5/list.ts` | https://unsplash.com/photos/a-bunch-of-power-lines-that-are-in-the-dirt-Vu38TclLaNo | Unsplash, no credit needed |
| 73 | LIST-13 | White Hills | `/projects/HITE-1.jpg` | `/photos/stock/cli-list-ht-isolators.jpg` | Large insulators under a deep blue sky | `src/components/clients5/list.ts` | https://www.pexels.com/photo/38948050/ | Pexels, no credit needed |
| 74 | LIST-14 | Capgemini India | `/projects/Cap-3.jpg` | `/photos/stock/cli-list-office-lights.jpg` | A bright office floor with ceiling lights | `src/components/clients5/list.ts` | https://www.pexels.com/photo/40325299/ | Pexels, no credit needed |
| 75 | LIST-15 | EFC | `/projects/EFC-2.jpg` | `/photos/stock/cli-list-office-desks.jpg` | A lit office with desks | `src/components/clients5/list.ts` | https://www.pexels.com/photo/6794966/ | Pexels, no credit needed |
| 76 | LIST-16 | Eon Hadapsar | `/projects/Eon-2.jpg` | `/photos/stock/cli-list-gurugram-offices.jpg` | A modern office building | `src/components/clients5/list.ts` | https://www.pexels.com/photo/5859965/ | Pexels, no credit needed |
| 77 | LIST-17 | Flip Spaces | `/projects/Flip-1.jpg` | `/photos/stock/cli-list-control-box.jpg` | The inside of a wired control box | `src/components/clients5/list.ts` | https://www.pexels.com/photo/28942196/ | Pexels, no credit needed |
| 78 | LIST-18 | Hyatt Pune | `/projects/Hyatt-3.jpg` | `/photos/stock/cli-list-hotel-lights.jpg` | Hotel ceiling lights | `src/components/clients5/list.ts` | https://www.pexels.com/photo/38926802/ | Pexels, no credit needed |
| 79 | LIST-19 | Marvel Realtors | `/projects/Marvel-1.jpg` | `/photos/stock/cli-list-mumbai-highrise.jpg` | A modern high-rise | `src/components/clients5/list.ts` | https://www.pexels.com/photo/30381635/ | Pexels, no credit needed |
| 80 | LIST-20 | Sharayu Toyota | `/projects/Sharayu-2.jpg` | `/photos/stock/cli-list-ceiling-lights.jpg` | Long ceiling lights in a large hall | `src/components/clients5/list.ts` | https://www.pexels.com/photo/26753121/ | Pexels, no credit needed |
| 81 | LIST-21 | Tata Communications | `/projects/tata-1.jpg` | `/photos/stock/cli-list-ht-insulators.jpg` | High-voltage insulators under a blue sky | `src/components/clients5/list.ts` | https://unsplash.com/photos/a-group-of-towers-with-wires-bqRMx-5FqXM | Unsplash, no credit needed |
| 82 | LIST-22 | Tech Mahindra | `/projects/Mahindra-3.jpg` | `/photos/stock/cli-list-hyderabad-tech-park.jpg` | An IT park | `src/components/clients5/list.ts` | https://www.pexels.com/photo/36926207/ | Pexels, no credit needed |
| 83 | LIST-23 | Ahura Builders | `/projects/Ahura-3.jpg` | `/photos/stock/cli-list-hazaribagh-flats.jpg` | A white block of flats | `src/components/clients5/list.ts` | https://www.pexels.com/photo/34968154/ | Pexels, no credit needed |
| 84 | LIST-24 | Bramha Multicon | `/projects/Bramha-1.jpg` | `/photos/stock/cli-list-pune-flats.jpg` | Blocks of flats with green hills | `src/components/clients5/list.ts` | https://www.pexels.com/photo/29285205/ | Pexels, no credit needed |
| 85 | LIST-25 | India Bulls | `/projects/India-Bulls-3.jpg` | `/photos/stock/cli-list-mumbai-tower.jpg` | A tall residential tower | `src/components/clients5/list.ts` | https://www.pexels.com/photo/38341175/ | Pexels, no credit needed |
| 86 | LIST-26 | Merlin Bhingarwala | `/projects/MERLIN-LT-2.jpg` | `/photos/stock/cli-list-bengaluru-flats.jpg` | A large block of flats | `src/components/clients5/list.ts` | https://www.pexels.com/photo/41667041/ | Pexels, no credit needed |
| 87 | LIST-27 | MSEDCL | `/projects/MSEDCL-Rastapeth-1.jpg` | `/photos/stock/cli-list-tower-clouds.jpg` | A power line tower under a bright sky | `src/components/clients5/list.ts` | https://www.pexels.com/photo/36636320/ | Pexels, no credit needed |
| 88 | LIST-28 | BVG India | `/projects/BVG-3.jpg` | `/photos/stock/cli-list-yard-frames.jpg` | Outdoor substation frames | `src/components/clients5/list.ts` | https://unsplash.com/photos/metal-electrical-utility-towers-against-sky-rxm67xMXw_o | Unsplash, no credit needed |
| 89 | LIST-29 | Shanti Construction | `/projects/SHANTI-3.jpg` | `/photos/stock/cli-list-meters.jpg` | A row of electricity meters | `src/components/clients5/list.ts` | https://www.pexels.com/photo/11924298/ | Pexels, no credit needed |
| 90 | LIST-30 | Stani Enterprises | `/projects/Stani-1.jpg` | `/photos/stock/cli-list-outdoor-boxes.jpg` | Outdoor electrical boxes with cables | `src/components/clients5/list.ts` | https://www.pexels.com/photo/37685875/ | Pexels, no credit needed |
| 91 | LIST-31 | DC&T Global | `/projects/dc-2.jpg` | `/photos/stock/cli-list-three-units.jpg` | Three grey units on a stand, with cables | `src/components/clients5/list.ts` | https://www.pexels.com/photo/41112160/ | Pexels, no credit needed |
| 92 | LIST-32 | Khed SEZ | `/projects/Khed-1.jpg` | `/photos/stock/cli-list-substation-transformer.jpg` | A substation with a big transformer | `src/components/clients5/list.ts` | https://unsplash.com/photos/a-lot-of-electrical-equipment-that-is-on-the-ground-jnoVECivNJU | Unsplash, no credit needed |
| 93 | LIST-33 | T.S Wind Power | `/projects/ts-3.jpg` | `/photos/stock/cli-list-gujarat-windmill.jpg` | A wind turbine | `src/components/clients5/list.ts` | https://www.pexels.com/photo/41841541/ | Pexels, no credit needed |

### Projects (`/projects` and the 40 project pages)

| No. | Ref | Where on the page | Old photo | New file | What it shows | In the code (after the patch) | Source | Licence |
|---|---|---|---|---|---|---|---|---|
| 94 | PROJ-01 | 132 kV Transmission Line & Substation Bay, Nipro (nipro-shirwal) | `/projects/Nipro-1.jpg` | `/photos/stock/proj-tower-below.jpg` | A tall transmission tower from below | `src/components/home3/Projects.tsx:16`, `src/content/m/projects.ts:42` | https://www.pexels.com/photo/27443349/ | Pexels, no credit needed |
| 95 | PROJ-01b | 132 kV Transmission Line & Substation Bay, Nipro (nipro-shirwal) | `/projects/Nipro-2.jpg` | `/photos/stock/proj-yard-breakers.jpg` | A high-voltage yard | `src/components/home3/Hero.tsx:9`, `src/content/m/projects.ts:42` | https://www.pexels.com/photo/36137497/ | Pexels, no credit needed |
| 96 | PROJ-02 | Two 33/11 kV Substations & 33 kV Line, Khed SEZ (khed-sez) | `/projects/Khed-1.jpg` | `/photos/stock/proj-substation-transformer.jpg` | A substation with a big transformer | `src/components/home3/Projects.tsx:17`, `src/content/m/projects.ts:59` | https://unsplash.com/photos/a-lot-of-electrical-equipment-that-is-on-the-ground-jnoVECivNJU | Unsplash, no credit needed |
| 97 | PROJ-03 | HT/LT Lines & Substations for MSEDCL, Vasai (sms-vasai) | `/projects/sms-1.jpg` | `/photos/stock/proj-sms-vasai.jpg` | A concrete pole carrying power lines on insulators, blue sky | `src/components/home3/Projects.tsx:18`, `src/content/m/projects.ts:75` | https://www.pexels.com/photo/16144311/ | Pexels, no credit needed |
| 98 | PROJ-04 | 33 kV Line & Distribution Transformer, Lenzing (lenzing-patalganga) | `/projects/Lenzing-1.jpg` | `/photos/stock/proj-line-worker.jpg` | A worker in helmet and harness working on overhead cables | `src/components/home3/Projects.tsx:19`, `src/content/m/projects.ts:91` | https://unsplash.com/photos/utility-worker-repairing-overhead-power-lines-Q3WVbAfdOoY | Unsplash, no credit needed |
| 99 | PROJ-04b | 33 kV Line & Distribution Transformer, Lenzing (lenzing-patalganga) | `/projects/Lenzing-2.jpg` | `/photos/stock/proj-line-pole-blue.jpg` | A line pole on clear blue sky | `src/components/home3/Projects.tsx:19`, `src/content/m/projects.ts:91` | https://www.pexels.com/photo/9209580/ | Pexels, no credit needed |
| 100 | PROJ-04c | 33 kV Line & Distribution Transformer, Lenzing (lenzing-patalganga) | `/projects/Lenzing-3.jpg` | `/photos/stock/proj-line-monopole.jpg` | A steel line pole with three pairs of arms | `src/components/home3/Projects.tsx:19`, `src/content/m/projects.ts:91` | https://www.pexels.com/photo/7663320/ | Pexels, no credit needed |
| 101 | PROJ-05 | 22 kV & 11 kV Overhead Lines, Lavasa (RGGVY) (msedcl-lavasa) | `/projects/Msedcl-1.jpg` | `/photos/stock/proj-tower-clouds.jpg` | A power line tower under a bright sky | `src/content/m/projects.ts:107` | https://www.pexels.com/photo/36636320/ | Pexels, no credit needed |
| 102 | PROJ-05b | 22 kV & 11 kV Overhead Lines, Lavasa (RGGVY) (msedcl-lavasa) | `/projects/Msedcl-2.jpg` | `/photos/stock/proj-concrete-pole.jpg` | A concrete pole and lines, clouds behind | `src/content/m/projects.ts:107` | https://www.pexels.com/photo/33136200/ | Pexels, no credit needed |
| 103 | PROJ-05c | 22 kV & 11 kV Overhead Lines, Lavasa (RGGVY) (msedcl-lavasa) | `/projects/Msedcl-3.jpg` | `/photos/stock/proj-pole-flowers.jpg` | A distribution pole with its wires, flowers in front | `src/content/m/projects.ts:107` | https://www.pexels.com/photo/19280593/ | Pexels, no credit needed |
| 104 | PROJ-06 | Project: MSEDCL Nagar Road (Jyoti Structures) | `/photos/stock/proj-jyoti-nagar-road.jpg` | `/photos/stock/proj-pole-pair.jpg` | Two transformers on a pole, blue sky | `src/content/m/projects.ts:123` | https://www.pexels.com/photo/utility-pole-with-power-transformers-under-blue-sky-36824300/ | Pexels, no credit needed |
| 105 | PROJ-07 | Residential Building Electrification, Ahura (ahura-punawale) | `/projects/Ahura-1.jpg` | `/photos/stock/proj-hazaribagh-flats.jpg` | A white block of flats | `src/content/m/projects.ts:138` | https://www.pexels.com/photo/34968154/ | Pexels, no credit needed |
| 106 | PROJ-07c | Residential Building Electrification, Ahura (ahura-punawale) | `/projects/Ahura-3.jpg` | `/photos/stock/proj-bengaluru-homes.jpg` | A white apartment tower | `src/content/m/projects.ts:138` | https://www.pexels.com/photo/28304970/ | Pexels, no credit needed |
| 107 | PROJ-08 | Mixed-Use Electrical Installation, Marvel (marvel-viman-nagar) | `/projects/Marvel-1.jpg` | `/photos/stock/proj-mumbai-highrise.jpg` | A modern high-rise | `src/content/m/projects.ts:153` | https://www.pexels.com/photo/30381635/ | Pexels, no credit needed |
| 108 | PROJ-08b | Mixed-Use Electrical Installation, Marvel (marvel-viman-nagar) | `/projects/Marvel-2.jpg` | `/photos/stock/proj-white-board.jpg` | A clean white distribution board | `src/content/m/projects.ts:153` | https://unsplash.com/photos/XBF5CEon_Tg | Unsplash, no credit needed |
| 109 | PROJ-08c | Mixed-Use Electrical Installation, Marvel (marvel-viman-nagar) | `/projects/Marvel-3.jpg` | `/photos/stock/proj-breaker-test.jpg` | A hand testing breakers in a wiring box | `src/content/m/projects.ts:153` | https://www.pexels.com/photo/257736/ | Pexels, no credit needed |
| 110 | PROJ-09 | CEIG Approval & Load Sanction, Ajutech (ajutech-rajgurunagar) | `/projects/Ajutech-1.jpg` | `/photos/stock/proj-signing-papers.jpg` | A man signing an official form at a desk | `src/content/m/projects.ts:167` | https://www.pexels.com/photo/955389/ | Pexels, no credit needed |
| 111 | PROJ-10 | 132 kV Grid Connectivity & Substation Work, Iljin (iljin-kesurdi) | `/projects/Iljin-1.jpg` | `/photos/stock/proj-yard-equipment.jpg` | High-voltage substation equipment, close up | `src/components/home3/Projects.tsx:20`, `src/content/m/projects.ts:183` | https://www.pexels.com/photo/37096792/ | Pexels, no credit needed |
| 112 | PROJ-11 | CEIG Approvals for 22 kV Supply, Tech Mahindra (tech-mahindra) | `/projects/Mahindra-1.jpg` | `/photos/stock/proj-hyderabad-tech-park.jpg` | An IT park | `src/content/m/projects.ts:201` | https://www.pexels.com/photo/36926207/ | Pexels, no credit needed |
| 113 | PROJ-12 | Office Electrical Installation, Flip Spaces (flip-spaces) | `/projects/Flip-1.jpg` | `/photos/stock/proj-control-box.jpg` | The inside of a wired control box | `src/content/m/projects.ts:215` | https://www.pexels.com/photo/28942196/ | Pexels, no credit needed |
| 114 | PROJ-13 | Indoor Substation & 630 kVA Transformers, Bramha (bramha-multicon) | `/projects/Bramha-1.jpg` | `/photos/stock/proj-pune-flats.jpg` | Blocks of flats with green hills | `src/content/m/projects.ts:231` | https://www.pexels.com/photo/29285205/ | Pexels, no credit needed |
| 115 | PROJ-13c | Indoor Substation & 630 kVA Transformers, Bramha (bramha-multicon) | `/projects/Bramha-3.jpg` | `/photos/stock/proj-green-panels.jpg` | A row of green HT panels with meters and buttons | `src/content/m/projects.ts:231` | https://unsplash.com/photos/pFAcFil_3L8 | Unsplash, no credit needed |
| 116 | PROJ-14 | Cogeneration Plant Electrical Work, Walchandnagar (walchandnagar) | `/projects/Walchandnagar-1.jpg` | `/photos/stock/proj-power-yard.jpg` | A large outdoor substation | `src/content/m/projects.ts:247` | https://unsplash.com/photos/a-bunch-of-power-lines-that-are-in-the-dirt-Vu38TclLaNo | Unsplash, no credit needed |
| 117 | PROJ-15 | 33 kV Transmission Lines for Wind Power, Satara (ts-wind-satara) | `/projects/ts-1.jpg` | `/photos/stock/proj-gujarat-windmill.jpg` | A wind turbine | `src/content/m/projects.ts:262` | https://www.pexels.com/photo/41841541/ | Pexels, no credit needed |
| 118 | PROJ-15b | 33 kV Transmission Lines for Wind Power, Satara (ts-wind-satara) | `/projects/ts-2.jpg` | `/photos/stock/proj-line-over-flowers.jpg` | A power line tower over green fields, blue sky | `src/content/m/projects.ts:262` | https://www.pexels.com/photo/34583683/ | Pexels, no credit needed |
| 119 | PROJ-16 | Overhead Lines & Underground Cabling, Ambernath (accurate-ambernath) | `/projects/Accurate-1.jpg` | `/photos/stock/proj-line-pole-sky.jpg` | A concrete pole with overhead lines, deep blue sky | `src/content/m/projects.ts:278` | https://www.pexels.com/photo/27247228/ | Pexels, no credit needed |
| 120 | PROJ-16c | Overhead Lines & Underground Cabling, Ambernath (accurate-ambernath) | `/projects/Accurate-3.jpg` | `/photos/stock/proj-concrete-line.jpg` | A concrete pole with overhead wires | `src/content/m/projects.ts:278` | https://www.pexels.com/photo/18415474/ | Pexels, no credit needed |
| 121 | PROJ-17 | Transformers, LT Panels & Cabling, Eon Hadapsar (eon-hadapsar) | `/projects/Eon-1.jpg` | `/photos/stock/proj-gurugram-offices.jpg` | A modern office building | `src/content/m/projects.ts:293` | https://www.pexels.com/photo/5859965/ | Pexels, no credit needed |
| 122 | PROJ-17b | Transformers, LT Panels & Cabling, Eon Hadapsar (eon-hadapsar) | `/projects/Eon-2.jpg` | `/photos/stock/proj-breaker-wiring.jpg` | Breakers and coloured wiring inside a panel | `src/content/m/projects.ts:293` | https://unsplash.com/photos/47jO5Y8nsYo | Unsplash, no credit needed |
| 123 | PROJ-17c | Transformers, LT Panels & Cabling, Eon Hadapsar (eon-hadapsar) | `/projects/Eon-3.jpg` | `/photos/stock/proj-hyderabad-homes.jpg` | White balconies of an apartment block | `src/content/m/projects.ts:293` | https://www.pexels.com/photo/7672061/ | Pexels, no credit needed |
| 124 | PROJ-18 | HT Lines & 200 kVA Transformers, IH Engineered (ih-engineered) | `/projects/IH-1.jpg` | `/photos/stock/proj-line-insulators.jpg` | A clean insulator holding a power line | `src/content/m/projects.ts:309` | https://www.pexels.com/photo/29641993/ | Pexels, no credit needed |
| 125 | PROJ-18b | HT Lines & 200 kVA Transformers, IH Engineered (ih-engineered) | `/projects/IH-2.jpg` | `/photos/stock/proj-conductor.jpg` | A line wire held by an insulator, close up | `src/content/m/projects.ts:309` | https://www.pexels.com/photo/16280458/ | Pexels, no credit needed |
| 126 | PROJ-19 | 33 kV Double Circuit Transmission Line, DY Power (dy-power-chakan) | `/projects/Madhu-1.jpg` | `/photos/stock/proj-double-line.jpg` | A tower with lines on both sides | `src/content/m/projects.ts:325` | https://www.pexels.com/photo/35380748/ | Pexels, no credit needed |
| 127 | PROJ-19c | 33 kV Double Circuit Transmission Line, DY Power (dy-power-chakan) | `/projects/Madhu-3.jpg` | `/photos/stock/proj-pole-top.jpg` | A pole top with three insulators, blue sky | `src/content/m/projects.ts:325` | https://www.pexels.com/photo/28265030/ | Pexels, no credit needed |
| 128 | PROJ-20 | HT/LT Cable Laying & Feeder Pillars, Stani (stani-enterprises) | `/projects/Stani-1.jpg` | `/photos/stock/proj-outdoor-boxes.jpg` | Outdoor electrical boxes with cables | `src/content/m/projects.ts:340` | https://www.pexels.com/photo/37685875/ | Pexels, no credit needed |
| 129 | PROJ-21 | HT/LT Cabling, Panels & Lighting, Capgemini (capgemini-hinjewadi) | `/projects/Cap-1.jpg` | `/photos/stock/proj-office-lights.jpg` | A bright office floor with ceiling lights | `src/content/m/projects.ts:355` | https://www.pexels.com/photo/40325299/ | Pexels, no credit needed |
| 130 | PROJ-22 | 33 kV Overhead Line & Underground Cabling, Mulshi (linear-mulshi) | `/projects/Linear-1.jpg` | `/photos/stock/proj-linear-mulshi.jpg` | Close view of disc insulators holding a line to a pole, blue sky | `src/content/m/projects.ts:371` | https://www.pexels.com/photo/7918925/ | Pexels, no credit needed |
| 131 | PROJ-22c | 33 kV Overhead Line & Underground Cabling, Mulshi (linear-mulshi) | `/projects/Linear-3.jpg` | `/photos/stock/proj-double-circuit-tower.jpg` | A tower with wires on both sides, blue sky | `src/content/m/projects.ts:371` | https://www.pexels.com/photo/11363198/ | Pexels, no credit needed |
| 132 | PROJ-23 | 2.5 MVA Transformer & Panels, Tata Communications (tata-communications) | `/projects/tata-1.jpg` | `/photos/stock/proj-ht-insulators.jpg` | High-voltage insulators under a blue sky | `src/content/m/projects.ts:388` | https://unsplash.com/photos/a-group-of-towers-with-wires-bqRMx-5FqXM | Unsplash, no credit needed |
| 133 | PROJ-24 | High Mast Lights & LT Panels, Sharayu Toyota (sharayu-toyota) | `/projects/Sharayu-1.jpg` | `/photos/stock/proj-ceiling-lights.jpg` | Long ceiling lights in a large hall | `src/content/m/projects.ts:403` | https://www.pexels.com/photo/26753121/ | Pexels, no credit needed |
| 134 | PROJ-25 | Hotel Electrical Work, Hyatt Pune (hyatt-pune) | `/projects/Hyatt-1.jpg` | `/photos/stock/proj-hotel-lights.jpg` | Hotel ceiling lights | `src/content/m/projects.ts:418` | https://www.pexels.com/photo/38926802/ | Pexels, no credit needed |
| 135 | PROJ-26 | 2.6 MVA Transformer, MCC & APFC Panels, Orbittal (orbittal-electromech) | `/projects/Orbittal-Electromech-1.jpg` | `/photos/stock/proj-transformer.jpg` | A transformer, close up | `src/content/m/projects.ts:434` | https://unsplash.com/photos/white-and-gray-industrial-machine-UdEDm68XqQE | Unsplash, no credit needed |
| 136 | PROJ-27 | 2 MVA Transformer & APFC Panels, Shri Mahavir (shri-mahavir-akola) | `/projects/Shri-1.jpg` | `/photos/stock/proj-transformer-close.jpg` | A pole transformer against the sky | `src/content/m/projects.ts:450` | https://www.pexels.com/photo/39895171/ | Pexels, no credit needed |
| 137 | PROJ-28 | High Mast Lights & Transformers, Cummins & Nipro (evio-cummins-nipro) | `/projects/EVIO-1.jpg` | `/photos/stock/proj-orange-insulators.jpg` | Orange-topped high-voltage equipment | `src/content/m/projects.ts:466` | https://www.pexels.com/photo/28912007/ | Pexels, no credit needed |
| 138 | PROJ-29 | Cable Trays, HT/LT Cabling & Panels, India Bulls (india-bulls) | `/projects/India-Bulls-1.jpg` | `/photos/stock/proj-mumbai-tower.jpg` | A tall residential tower | `src/content/m/projects.ts:482` | https://www.pexels.com/photo/38341175/ | Pexels, no credit needed |
| 139 | PROJ-30 | LT Cabling & Distribution Boards, Merlin (merlin-bhingarwala) | `/projects/MERLIN-LT-1.jpg` | `/photos/stock/proj-bengaluru-flats.jpg` | A large block of flats | `src/content/m/projects.ts:497` | https://www.pexels.com/photo/41667041/ | Pexels, no credit needed |
| 140 | PROJ-31 | LT Meters & Current Transformers (CTs), Shanti (shanti-construction) | `/projects/SHANTI-1.jpg` | `/photos/stock/proj-meters.jpg` | A row of electricity meters | `src/content/m/projects.ts:513` | https://www.pexels.com/photo/11924298/ | Pexels, no credit needed |
| 141 | PROJ-32 | 400 A Bus Duct, LT Cabling & Panels, S.M Power (sm-power-chinchwad) | `/projects/sm-india-1.jpg` | `/photos/stock/proj-distribution-board.jpg` | A clean distribution board | `src/content/m/projects.ts:529` | https://www.pexels.com/photo/35573433/ | Pexels, no credit needed |
| 142 | PROJ-33 | HT/LT Lines, RMUs & Feeder Pillars, Ratnagiri (prakash-ratnagiri) | `/projects/Prakash-1.jpg` | `/photos/stock/proj-prakash-ratnagiri.jpg` | Two linemen in helmets working between two poles | `src/content/m/projects.ts:545` | https://www.pexels.com/photo/35571322/ | Pexels, no credit needed |
| 143 | PROJ-33c | HT/LT Lines, RMUs & Feeder Pillars, Ratnagiri (prakash-ratnagiri) | `/projects/Prakash-3.jpg` | `/photos/stock/proj-line-mast.jpg` | A red and white line pole against clouds | `src/content/m/projects.ts:545` | https://www.pexels.com/photo/36944721/ | Pexels, no credit needed |
| 144 | PROJ-34 | Underground Cabling & Transformers, Rastapeth (msedcl-rastapeth) | `/projects/MSEDCL-Rastapeth-1.jpg` | `/photos/stock/proj-cables-down-pole.jpg` | A pole where the overhead line turns into cables running down it | `src/components/home3/Projects.tsx:21`, `src/content/m/projects.ts:560` | https://www.pexels.com/photo/15949038/ | Pexels, no credit needed |
| 145 | PROJ-34b | Underground Cabling & Transformers, Rastapeth (msedcl-rastapeth) | `/projects/MSEDCL-Rastapeth-2.jpg` | `/photos/stock/proj-pole-transformers.jpg` | Transformers mounted on a pole | `src/components/home3/Projects.tsx:21`, `src/content/m/projects.ts:560` | https://www.pexels.com/photo/15226608/ | Pexels, no credit needed |
| 146 | PROJ-35 | MSEDCL Substations, Lines & Underground Cables (msedcl-infra) | `/projects/msedcl-infra-1.jpg` | `/photos/stock/proj-msedcl-infra.jpg` | A pole top with brown and orange insulators, blue sky | `src/content/m/projects.ts:576` | https://www.pexels.com/photo/34278678/ | Pexels, no credit needed |
| 147 | PROJ-35c | MSEDCL Substations, Lines & Underground Cables (msedcl-infra) | `/projects/msedcl-infra-3.jpg` | `/photos/stock/proj-tower-crew.jpg` | A tower with a crew working on it | `src/content/m/projects.ts:576` | https://www.pexels.com/photo/26729216/ | Pexels, no credit needed |
| 148 | PROJ-36 | Substations, Power Transformers & Lines, BVG (bvg-india) | `/projects/BVG-1.jpg` | `/photos/stock/proj-yard-frames.jpg` | Outdoor substation frames | `src/content/m/projects.ts:591` | https://unsplash.com/photos/metal-electrical-utility-towers-against-sky-rxm67xMXw_o | Unsplash, no credit needed |
| 149 | PROJ-37 | HT/LT & UPS Panels, Cabling & Lighting, Aryan (aryan-enterprises) | `/projects/Aryan-1.jpg` | `/photos/stock/proj-breaker-row.jpg` | A neat row of breakers with coloured wires | `src/content/m/projects.ts:606` | https://www.pexels.com/photo/28950842/ | Pexels, no credit needed |
| 150 | PROJ-38 | Office Electrical Installation & Approvals, EFC (efc-limited) | `/projects/EFC-1.jpg` | `/photos/stock/proj-office-desks.jpg` | A lit office with desks | `src/content/m/projects.ts:621` | https://www.pexels.com/photo/6794966/ | Pexels, no credit needed |
| 151 | PROJ-39 | 4000 kVA OLTC Transformer & Bus Duct, White Hills (white-hills) | `/projects/HITE-1.jpg` | `/photos/stock/proj-ht-isolators.jpg` | Large insulators under a deep blue sky | `src/content/m/projects.ts:637` | https://www.pexels.com/photo/38948050/ | Pexels, no credit needed |
| 152 | PROJ-40 | Data Centre Electrical Work, DC&T Global (dct-global) | `/projects/dc-1.jpg` | `/photos/stock/proj-three-units.jpg` | Three grey units on a stand, with cables | `src/components/home3/Projects.tsx:22`, `src/content/m/projects.ts:653` | https://www.pexels.com/photo/41112160/ | Pexels, no credit needed |
| 153 | PROJ-A | Projects page, top: large photo | `/photos/yard-control-room.jpg` | `/photos/stock/proj-head-substation.jpg` | An outdoor substation with its steel frame and overhead wires | `src/components/projects3/ProjectsPage.tsx:12` | https://www.pexels.com/photo/36695590/ | Pexels, no credit needed |
| 154 | PROJ-B | Projects page, top: small photo 1 | `/photos/whitehills-transformer.jpg` | `/photos/stock/proj-head-crew.jpg` | Three men in helmets working from lift buckets | `src/components/projects3/ProjectsPage.tsx:13` | https://www.pexels.com/photo/17018103/ | Pexels, no credit needed |
| 155 | PROJ-C | Projects page, top: small photo 2 | `/photos/cable-trench.jpg` | `/photos/stock/proj-head-panel-open.jpg` | An open panel with neat rows of wiring | `src/components/projects3/ProjectsPage.tsx:14` | https://unsplash.com/photos/NAchd3UmxXo | Unsplash, no credit needed |

### Gallery (`/gallery`)

| No. | Ref | Where on the page | Old photo | New file | What it shows | In the code (after the patch) | Source | Licence |
|---|---|---|---|---|---|---|---|---|
| 156 | GAL-01 | Opening | none (new spot) | `/photos/stock/gal-transformer-pole.jpg` | Transformer on a pole structure | `src/components/gallery3/Flight.tsx:37`, `src/content/m/gallery.ts:14`, `src/content/m/gallery.ts:62` | https://unsplash.com/photos/lgBZ_GIqt3I | Unsplash, no credit needed |
| 157 | GAL-02 | Opening | none (new spot) | `/photos/stock/gal-glass-insulators.jpg` | Glass disc insulators on a line | `src/components/gallery3/Flight.tsx:38`, `src/content/m/gallery.ts:15`, `src/content/m/gallery.ts:63` | https://www.pexels.com/photo/18373861/ | Pexels, no credit needed |
| 158 | GAL-03 | Opening | none (new spot) | `/photos/stock/gal-panel-display.jpg` | Checking readings on a panel | `src/components/gallery3/Flight.tsx:39`, `src/content/m/gallery.ts:16`, `src/content/m/gallery.ts:64` | https://www.pexels.com/photo/32845663/ | Pexels, no credit needed |
| 159 | GAL-04 | Opening | none (new spot) | `/photos/stock/gal-pole-switch.jpg` | Pole-top switch and insulators | `src/components/gallery3/Flight.tsx:40`, `src/content/m/gallery.ts:17`, `src/content/m/gallery.ts:65` | https://unsplash.com/photos/HeU5iFfiTeE | Unsplash, no credit needed |
| 160 | GAL-05 | Opening | none (new spot) | `/photos/stock/gal-cable-pipes.jpg` | Pipes for underground cable | `src/components/gallery3/Flight.tsx:41`, `src/content/m/gallery.ts:18`, `src/content/m/gallery.ts:66` | https://unsplash.com/photos/aTG5LiE1nWc | Unsplash, no credit needed |
| 161 | GAL-06 | Opening | none (new spot) | `/photos/stock/gal-transformer-crew.jpg` | Working on a power transformer | `src/components/gallery3/Flight.tsx:42`, `src/content/m/gallery.ts:19`, `src/content/m/gallery.ts:67` | https://www.pexels.com/photo/20065002/ | Pexels, no credit needed |
| 162 | GAL-07 | Opening | none (new spot) | `/photos/stock/gal-line-tower.jpg` | Transmission line tower | `src/components/gallery3/Flight.tsx:43`, `src/content/m/gallery.ts:20`, `src/content/m/gallery.ts:68` | https://www.pexels.com/photo/34532812/ | Pexels, no credit needed |
| 163 | GAL-08 | Opening | none (new spot) | `/photos/stock/gal-panel-rack.jpg` | Control panel, wired inside | `src/components/gallery3/Flight.tsx:44`, `src/content/m/gallery.ts:21`, `src/content/m/gallery.ts:69` | https://unsplash.com/photos/dtbSMLkwVCI | Unsplash, no credit needed |
| 164 | GAL-09 | Opening | none (new spot) | `/photos/stock/gal-breaker-poles.jpg` | High-voltage breaker in the yard | `src/components/gallery3/Flight.tsx:45`, `src/content/m/gallery.ts:22`, `src/content/m/gallery.ts:70` | https://www.pexels.com/photo/38907931/ | Pexels, no credit needed |
| 165 | GAL-10 | Opening | none (new spot) | `/photos/stock/gal-concrete-pole.jpg` | Concrete line pole | `src/components/gallery3/Flight.tsx:46`, `src/content/m/gallery.ts:23`, `src/content/m/gallery.ts:71` | https://unsplash.com/photos/71N81d4xJ1s | Unsplash, no credit needed |
| 166 | GAL-11 | Opening | none (new spot) | `/photos/stock/gal-energy-meters.jpg` | Energy meters in rows | `src/components/gallery3/Flight.tsx:47`, `src/content/m/gallery.ts:24`, `src/content/m/gallery.ts:72` | https://unsplash.com/photos/0MKzwPmehRE | Unsplash, no credit needed |
| 167 | GAL-12 | Opening | none (new spot) | `/photos/stock/gal-outdoor-panels.jpg` | Outdoor panels on a plinth | `src/content/m/gallery.ts:25`, `src/content/m/gallery.ts:73` | https://www.pexels.com/photo/4089662/ | Pexels, no credit needed |
| 168 | GAL-13 | Opening | none (new spot) | `/photos/stock/gal-wall-conduits.jpg` | Wall boxes with their conduits | `src/content/m/gallery.ts:26`, `src/content/m/gallery.ts:74` | https://www.pexels.com/photo/3306057/ | Pexels, no credit needed |
| 169 | GAL-14 | Opening | none (new spot) | `/photos/stock/gal-lattice-tower.jpg` | Lines on a lattice tower | `src/content/m/gallery.ts:27`, `src/content/m/gallery.ts:75` | https://www.pexels.com/photo/12657190/ | Pexels, no credit needed |
| 170 | GAL-15 | Card, wide | none (new spot) | `/photos/stock/gal-long-control-desk.jpg` | Control desk | `src/content/m/gallery.ts:30` | https://unsplash.com/photos/2CakbXfm_gM | Unsplash, no credit needed |
| 171 | GAL-16 | Card, wide | none (new spot) | `/photos/stock/gal-yard-busbars.jpg` | Busbars and insulators in the yard | `src/content/m/gallery.ts:31` | https://unsplash.com/photos/Zy1mDOLhUB4 | Unsplash, no credit needed |
| 172 | GAL-17 | Card | none (new spot) | `/photos/stock/gal-power-transformer.jpg` | Power transformer with its oil tank | `src/content/m/gallery.ts:32` | https://unsplash.com/photos/CYX92RSTQUw | Unsplash, no credit needed |
| 173 | GAL-18 | Card | none (new spot) | `/photos/stock/gal-panel-electrician.jpg` | Wiring a control panel | `src/content/m/gallery.ts:33` | https://www.pexels.com/photo/27928762/ | Pexels, no credit needed |
| 174 | GAL-19 | Card | none (new spot) | `/photos/stock/gal-line-pole.jpg` | Line pole with its insulators | `src/content/m/gallery.ts:34` | https://www.pexels.com/photo/31689945/ | Pexels, no credit needed |
| 175 | GAL-20 | Card | none (new spot) | `/photos/stock/gal-cable-tray.jpg` | Cable tray under the ceiling | `src/content/m/gallery.ts:35` | https://unsplash.com/photos/8dxZfuDeQf8 | Unsplash, no credit needed |
| 176 | GAL-21 | Card | none (new spot) | `/photos/stock/gal-panel-room.jpg` | Panel room, full line-up | `src/content/m/gallery.ts:36` | https://unsplash.com/photos/s89Z5V0plTY | Unsplash, no credit needed |
| 177 | GAL-22 | Card | none (new spot) | `/photos/stock/gal-twin-transformers.jpg` | Two transformers on one pole | `src/content/m/gallery.ts:37` | https://unsplash.com/photos/ONBqQkBk7m0 | Unsplash, no credit needed |
| 178 | GAL-23 | Card | none (new spot) | `/photos/stock/gal-switch-panel.jpg` | Panel with switches and indicators | `src/content/m/gallery.ts:38` | https://www.pexels.com/photo/21046774/ | Pexels, no credit needed |
| 179 | GAL-24 | Card | none (new spot) | `/photos/stock/gal-cable-drums.jpg` | Cable drums ready to use | `src/content/m/gallery.ts:39` | https://www.pexels.com/photo/30367510/ | Pexels, no credit needed |
| 180 | GAL-25 | Card | none (new spot) | `/photos/stock/gal-tower-arms.jpg` | Tower arms with insulators | `src/content/m/gallery.ts:40` | https://www.pexels.com/photo/28697750/ | Pexels, no credit needed |
| 181 | GAL-26 | Card | none (new spot) | `/photos/stock/gal-breaker.jpg` | Breaker in its enclosure | `src/content/m/gallery.ts:41` | https://unsplash.com/photos/maXnRLszYY0 | Unsplash, no credit needed |
| 182 | GAL-27 | Card | none (new spot) | `/photos/stock/gal-pole-transformer.jpg` | Pole transformer with its switch | `src/content/m/gallery.ts:42` | https://unsplash.com/photos/fMqob9FAcf0 | Unsplash, no credit needed |
| 183 | GAL-28 | Card | none (new spot) | `/photos/stock/gal-cable-rows.jpg` | Cables laid side by side | `src/content/m/gallery.ts:43` | https://unsplash.com/photos/5hGHETUrtRM | Unsplash, no credit needed |
| 184 | GAL-29 | Card | none (new spot) | `/photos/stock/gal-desk-meters.jpg` | Meters and lamps on a control desk | `src/content/m/gallery.ts:44` | https://www.pexels.com/photo/27926530/ | Pexels, no credit needed |
| 185 | GAL-30 | Card | none (new spot) | `/photos/stock/gal-tension-pole.jpg` | Pole where the lines are pulled tight | `src/content/m/gallery.ts:45` | https://www.pexels.com/photo/36389462/ | Pexels, no credit needed |
| 186 | GAL-31 | Card | none (new spot) | `/photos/stock/gal-green-transformers.jpg` | Pole transformers with their cables | `src/content/m/gallery.ts:46` | https://www.pexels.com/photo/35982105/ | Pexels, no credit needed |
| 187 | GAL-32 | Card | none (new spot) | `/photos/stock/gal-breaker-row.jpg` | Breakers in two rows | `src/content/m/gallery.ts:47` | https://unsplash.com/photos/HrPtg-HH6_k | Unsplash, no credit needed |
| 188 | GAL-33 | Card | none (new spot) | `/photos/stock/gal-copper-core.jpg` | Copper core of a cable | `src/content/m/gallery.ts:48` | https://www.pexels.com/photo/28286034/ | Pexels, no credit needed |
| 189 | GAL-34 | Card | none (new spot) | `/photos/stock/gal-pump-panel.jpg` | Operating a pump panel | `src/content/m/gallery.ts:49` | https://www.pexels.com/photo/16442680/ | Pexels, no credit needed |

### Contact (`/contact`)

| No. | Ref | Where on the page | Old photo | New file | What it shows | In the code (after the patch) | Source | Licence |
|---|---|---|---|---|---|---|---|---|
| 190 | CON-01 | An engineer calls you back | none (new spot) | `/photos/stock/con-formal-call.jpg` | A man in a suit on a phone call at a desk, writing notes | `src/components/contact3/ContactPage.tsx:18` | https://www.pexels.com/photo/36766677/ | Pexels, no credit needed |
| 191 | CON-02 | Site visit and load study | none (new spot) | `/photos/stock/con-site-notes.jpg` | A man in a helmet and safety vest, writing on a clipboard inside an industrial building | `src/components/contact3/ContactPage.tsx:19` | https://www.pexels.com/photo/28196491/ | Pexels, no credit needed |
| 192 | CON-03 | Scope and quotation | none (new spot) | `/photos/stock/con-quotation.jpg` | A hand on a calculator, over technical drawings | `src/components/contact3/ContactPage.tsx:20` | https://www.pexels.com/photo/5921494/ | Pexels, no credit needed |

### Client logos (new, in `public/clients/`)

| No. | Ref | Client | File | Source | Right company? |
|---|---|---|---|---|---|
| 193 | LOGO-01 | Cummins India | `/clients/cummins.webp` | https://www.cummins.com/en-in | Yes. Shown beside the Nipro logo already on the site. |
| 194 | LOGO-02 | DY Power India | `/clients/dy-power.webp` | http://power.dy.co.kr/ | Yes. The Pune company is listed as a foreign subsidiary, with this site. |
| 195 | LOGO-03 | Lenzing Modi India | `/clients/lenzing.webp` | https://www.lenzing.com/ | Yes, but it is the Lenzing group logo, not a Lenzing Modi one. |
| 196 | LOGO-04 | S.M Power Solution | `/clients/sm-power.webp` | https://smpowersol.com/ | Likely. The site says "Pro SM Power Solutions", also in Chinchwad. Ask Marriotz. |
| 197 | LOGO-05 | Walchandnagar Industries | `/clients/walchandnagar.webp` | https://walchand.com/ | Yes. It is their 100-year logo (1908-2008), small and a little soft. Only the grey background was cleaned. |
| 198 | LOGO-06 | White Hills | `/clients/whitehills.webp` | https://efclimited.in/ | Likely. Whitehills Interior is linked to EFC, another client in this list. Ask Marriotz. |
| 199 | LOGO-07 | EFC | `/clients/efc.webp` | https://efclimited.in/ | Yes. |
| 200 | LOGO-08 | Hyatt Pune | `/clients/hyatt.webp` | https://commons.wikimedia.org/wiki/File:Hyatt_Logo.svg | Yes, the Hyatt brand logo. Check it against the hotel. |
| 201 | LOGO-09 | India Bulls | `/clients/indiabulls.webp` | https://www.indiabulls.com/ | Ask Marriotz which Indiabulls company it was. The real-estate company has since been renamed Embassy Developments. |
| 202 | LOGO-10 | Merlin Bhingarwala | `/clients/merlin.webp` | https://www.pune.merlinprojects.com/ | Yes. The Elementa 2 project is on this site, and a property listing names Merlin Bhingarwala as its builder. |
| 203 | LOGO-11 | DC&T Global | `/clients/dct-global.webp` | https://www.dcntglobal.com/ | Yes. |

## Removed from project pages
Too soft to show. The files can stay in the repo, but should not be shown there.
- `nipro-shirwal`: `/projects/Nipro-3.jpg` (religious symbol on the panel)
- `khed-sez`: `/projects/Khed-1.jpg` (blurry)
- `sms-vasai`: `/projects/sms-1.jpg` (blurry)
- `sms-vasai`: `/projects/sms-3.jpg` (blurry)
- `jyoti-nagar-road`: `/projects/jyoti-1.jpg` (blurry)
- `jyoti-nagar-road`: `/projects/jyoti-2.jpg` (blurry)
- `iljin-kesurdi`: `/projects/Iljin-Shirwal-3.jpg` (blurry)
- `flip-spaces`: `/projects/Flip-1.jpg` (blurry)
- `walchandnagar`: `/projects/Walchandnagar-3.jpg` (blurry)
- `ts-wind-satara`: `/projects/ts-3.jpg` (blurry)
- `dy-power-chakan`: `/projects/Madhu-1.jpg` (blurry)
- `sharayu-toyota`: `/projects/Sharayu-4.jpg` (blurry)
- `hyatt-pune`: `/projects/Hyatt-3.jpg` (blurry)
- `orbittal-electromech`: `/projects/Orbittal-Electromech-3.jpg` (blurry)
- `shri-mahavir-akola`: `/projects/Shri-3.jpg` (blurry)
- `merlin-bhingarwala`: `/projects/MERLIN-LT-2.jpg` (blurry)
- `merlin-bhingarwala`: `/projects/MERLIN-LT-3.jpg` (blurry)
- `shanti-construction`: `/projects/SHANTI-2.jpg` (blurry)
- `shanti-construction`: `/projects/SHANTI-3.jpg` (blurry)
- `prakash-ratnagiri`: `/projects/Prakash-3.jpg` (blurry)
- `msedcl-rastapeth`: `/projects/MSEDCL-Rastapeth-2.jpg` (blurry)
- `msedcl-infra`: `/projects/msedcl-infra-2.jpg` (blurry)
- `white-hills`: `/projects/HITE-2.jpg` (blurry)

Also removed: the third photo of `ih-engineered`, because it showed the same yard as Nipro.

## Photo credits (required by the licence)
Patch 2 adds these to the "Photo credits" part of the Privacy page. Do not remove them while the photos are in use.
| Photo | By | Licence |
|---|---|---|
| `qual-ht-cable-prep.jpg` | MHM55, Wikimedia Commons (cropped) | CC BY-SA 4.0 |
| `qual-ht-panels-breaker.jpg` | Braveheart, Wikimedia Commons (cropped and brightened) | CC BY-SA 4.0 |
| `qual-earth-rod.jpg` | Cjp24, Wikimedia Commons (cropped) | CC BY-SA 4.0 |
| `/services/substations.webp` (already on the site) | Saiphani02, Wikimedia Commons | CC BY 4.0 |

**Hero video:** `videoCredits` in `src/content/photos.ts` lists three clips that also need a credit on the site. A new hero video is being made. If the current one goes live first, add those three credits too.

## Small clean-up
- `docs/seeded/gallery.md` still describes the old 73 photos.
- In `Gallery.module.css`, the styles `.more` and `[data-late]` are no longer used.

## Waiting for Marriotz (does not stop your work, but settle it before launch)
1. Permission to show each client logo.
2. Are S.M Power, White Hills and India Bulls the right companies? Other firms have similar names.
3. Nine clients have no logo yet, and the Walchandnagar logo is small.
4. Do they own the photos that came from marriotz.com?
5. An engineer should check the captions of PANEL-04, QUAL-03, QUAL-04, LIST-30, LIST-31, PROJ-33, PROJ-34, GAL-05, GAL-09 and GAL-30.

## Checklist when done
- [ ] `npm run types` and `npm run build` finish without errors
- [ ] Every page opens on a laptop and a phone, with no missing photos
- [ ] Home: three small photos at the top and the project cards are sharp
- [ ] Project pages with one photo (`sms-vasai`), two (`khed-sez`) and three (`capgemini-hinjewadi`) look tidy
- [ ] Privacy page shows the photo credits
- [ ] `/sitemap.xml` has no `/photos/stock/` addresses
- [ ] The Gallery link preview says "Electrical Work Photos"
- [ ] Send Irfan the preview link before it goes live
