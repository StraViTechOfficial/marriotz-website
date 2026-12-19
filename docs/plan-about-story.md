# About as a scroll story: REJECTED 19 Dec 2026 (founder: "lets not have story"). Kept for reference.

Research: `research/09-about-pages.md` plus three agent reports this session (techniques: Codrops StickySections, Sticky Grid Scroll, Telescope zoom, NRK; companies: Rosendin, Huston Electric, Gurtz, McCarthy, Arup, Ørsted, NRG data-centre story).

## Thread: follow the power down
Each chapter is one step down the supply, backed by a real Marriotz job. Different from Home's "How a project runs" (that goes through time for one job; this goes through equipment and voltage across many jobs).
A small voltage marker stays at the side and rolls to the next value at each chapter: 220 kV, 132 kV, 33 kV, 22/11 kV, 415 V, 230 V, sun. Text only, no drawing.
Hand-off: each chapter ends on a close photo and the next opens wide.

| # | Chapter | Real content | Motion (one per chapter) |
|---|---|---|---|
| 0 | Opener: "Turnkey electrical contractor, Pune" | ELV to EHV, in-house capability | Split headline slides apart onto a full-bleed switchyard photo that grows 0.6 to 1 (pin ~150vh) |
| 1 | Lines up to 220 kV | Nipro 132 kV tower line and bay; Iljin 22 to 132 kV, 16 MVA, liaisoning MSETCL/MSEDCL/MIDC/PWD | Photo opens from a band to full bleed (clip-path), captions step over it |
| 2 | 33/11 kV substations | Khed SEZ: two substations, 2 x 5 MVA + six feeders, one 10 MVA, 33 kV line | Sticky photo, three captions, photo crossfades per caption |
| 3 | The network | MSEDCL work: R-APDRP Vasai, Nagar Road, Rastapeth, Lavasa, Ambernath, Ratnagiri | Grid of job photos zooms into one (cable trench), which becomes the next background |
| 4 | Transformer and panel room | Unload, plinth, HT VCB to 33 kV, PCC/MCC, bus duct 6300 A; Tata Comm, White Hills 4,000 kVA, DC&T 2,000 kVA | Photos arrive turned and settle into a stack, in the order of the job (rotation the founder asked for) |
| 5 | Inside the building | Trays, boards, lighting, earthing: Capgemini, Hyatt, Sharayu Toyota, Marvel, Bramha | Stacked cards: each client card slides over the last, which shrinks back |
| 6 | Solar and automation | Rooftop solar, PLC/SCADA, T.S Wind Power 33/22 kV | Short clip reveal |
| 7 | The people | Md. Mustafa's words (mission), named team in tabs, 60+ | Quote lines rise out of a mask; team tabs |
| 8 | Close | Links: project map, how a project runs; contact band | none |

Rules: transform, opacity, clip-path only; GSAP ScrollTrigger with matchMedia; no smooth-scroll library; each pin about 150vh or less; phone: no pins, reveals play once; reduced motion and no JS: plain chapters with every photo and fact in the HTML.

Dropped: the "Range of work" selector (the story does its job), the four pillars, the stock crew photo, figures shown on Home.

## Photo problems
- Most client photos are about 500 px: fine as insets, not full screen. Full-bleed candidates: `projects/Sliderbanner-1/3/4.jpg`, `photos/switchyard.jpg`.
- `photos/yard-from-above.jpg` is a Wikimedia photo, not Marriotz; current About and the Stitch mock-up caption it as Marriotz. Fix.
- Stand-ins needed (free, Commons/Unsplash): 220 kV line with stringing crew, rooftop solar with crew, Indian site crew at a transformer.
