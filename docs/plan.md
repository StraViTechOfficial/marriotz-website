# Plan: the Home page

Agreed by the founder on 17 December 2026. This replaces the old plan in full (it is in git at `bc98c5d`).
Progress is in `docs/status.md`. All content comes from `docs/brief.md`.

**Goal:** a professional electrical contractor's website, with the look and motion of two references and Marriotz's own content.
**Done when:** all 11 sections are built and approved one by one, on desktop and phone.

## References
| Use | Site | Saved strip in `research/captures/picked/` |
|---|---|---|
| Layout and animation | https://basegrid.webflow.io | `basegrid.jpg` |
| Layout and animation | https://kontrek.webflow.io | `kontrek.jpg` |
| Electrical feel: the founder liked it better than the other electrical sites | https://www.oconnellelectric.com | `oconnell.jpg` |
| Section order only | https://www.jpr.com.au | `jpr.jpg` |

Follow the references' layout, spacing, type sizes and motion closely, with our own code. Do not take their code, photos, text or logos. Open the live page before each section: strips do not show motion.
The founder did not want the look of the five large companies (Quanta, VINCI, L&T, Kinden, Elecnor).

## Sections
"His word" is what the founder asked for. "Proposed" is mine: he may change it when the section comes up.

| # | Section | His word | Proposed |
|---|---|---|---|
| 1 | Navbar | Proper, very professional | Kontrek: solid dark bar, small logo, links in the centre, amber quote button |
| 2 | Hero | A video running in the background, with text that properly conveys what Marriotz does | BaseGrid's text block: headline, one line and buttons together on the left, centred in height |
| 3 | Figures and client logos | A continuous marquee, "trusted by" | Logos run in the marquee. The four figures stand still beside or above it, so they can be read |
| 4 | About | Proper image and layout, like BaseGrid and Kontrek | BaseGrid: large photo with short text |
| 5 | Services | As suggested | BaseGrid: large cards that stack on scroll |
| 6 | Industries we serve | As suggested | Photo tiles |
| 7 | Projects | As suggested, named by kV and MVA | Cards with photo, client, kV or MVA, place |
| 8 | Where we have worked | Map of India, heat map or better. Clicking a place or project opens that project | See "The map" below. Its position after Projects is mine |
| 9 | How we work | As suggested | Approvals, build, switch-on. Kontrek's plan, build, deliver block |
| 10 | Testimonials | As suggested; he liked how the templates show these | BaseGrid: heading stays in the centre, quotes move past on both sides |
| 11 | Contact and footer | As suggested | Form, phone, WhatsApp, address, large name |

The map needs a page for each project, so simple project pages are part of this work.

## The video
- Show what Marriotz does: substation, switchyard, power lines, crew, panels. Read `docs/brief.md` first.
- `source/images/header-39-video.mp4` was checked: food-plant pipework. Do not use it.
- **Done (F21):** made by us from five freely licensed photographs (`tools/hero-video.cjs`, `tools/hero-encode.sh`). Client site footage can replace them later.
- Pexels, Pixabay and Unsplash refused scripts earlier. Wikimedia Commons answers them. If a good clip can only be downloaded by hand, give him the link.
- 10 to 20 seconds, silent, looping, about 5 MB at most, with a still picture for slow phones and reduced motion. Dark enough for white text.
- Never caption a stock clip as Marriotz's own work. Show him two or three choices before building.

## The map
- Every located project is in Maharashtra: 30 of 39, across 8 districts. Nothing is outside the state. A heat map of all India would show one spot.
- Proposed: the India outline with Maharashtra lit, next to or zooming into Maharashtra with its districts shaded by number of projects, and a marker for each place. Hover shows client, kV and place. Click opens the project page. Show this to him before building.
- Library to try first: `react-simple-maps` (d3-geo and TopoJSON, plain SVG). Check that it works with React 19; if not, use `d3-geo` directly.
- District shapes: github.com/udit-001/india-maps-data or github.com/guneetnarula/indian-district-boundaries. Neither is checked against the Survey of India. India's outer border, including Jammu & Kashmir and Ladakh, must match the official map.
- Nine projects have no stated place. List them beside the map; do not guess a pin.

## Rules learned from the rejected hero
- Check at **1345 x 600** first: that is the founder's real window. Then 1440, 1024, 768 and 375.
- Logo small. Headline, text and buttons in one block, centred in height. Nothing stranded at the bottom.
- No text over busy parts of a picture.
- No visible pause button floating on the hero. If a looping video needs one, keep it small, and ask him.

## Client to confirm before launch (does not block the draft)
Licences for stand-in photos (the video's credits are in `videoCredits`, `src/content/photos.ts`; three CC BY need a credit line on the site); the name behind the unnamed red-P client logo; licence and legal name; project roles and years; 132 kV and 220 kV work; experience, project and team figures; permission for names, logos, team and testimonials; original photos; places of the nine unplaced projects; where enquiries should be sent; whether +91 89287 71438 is on WhatsApp and who answers it.
Added with Home v3.1 (18 Dec): in "How a project runs", whether Marriotz does protection coordination and fault-level/earthing studies in-house; whether it inspects equipment at the makers' works or only receives test certificates; whether it handles MSETCL connectivity and bay approvals itself; whether testing uses its own instruments; whether every job gets an as-built file; whether it offers O&M or AMC. Also: Zurich Infra Structures' quote paired with the Nipro 132 kV line; the service-card captions; 46+ projects claimed against 40 listed.
