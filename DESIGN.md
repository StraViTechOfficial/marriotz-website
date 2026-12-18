# Marriotz design rules

> **Superseded on 17 December 2026 by `docs/plan.md`,** except section 6 (standing rules). Colours: charcoal, white and MEEP amber still stand.

**Status:** rewritten 17 December 2026 after the founder rejected the first Home. Sections 1, 2 and 6 are his word. Sections 3 to 5 are proposals he approves section by section.
Evidence: `research/08-rival-review.md` and the pictures in `research/captures/`.

## 1. What he wants
- **A proper, normal business website that looks cool.** Simple. Not overdone.
- **No storytelling.** No scroll story, no drawn scenes, no 3D look.
- **Two or three moving things on the whole page**: a windmill really turning, solar, electricity moving in the substation. Continuous animation or parallax, whichever looks better.
- For **all customers**, not one buyer.
- Real, good photographs. No blank areas.
- Desktop first, then phone. Both must be right.
- StraViTech's own sites are the bar for finish.

## 2. How we work
One section at a time: plan in a few lines, build, check on desktop and phone, show him, wait. The next section starts after he approves.

## 3. Look (proposed)
- White and near-black charcoal, with **MEEP amber** `#FCA80C` for the main button and small accents. Rivals are nearly all blue.
- Large sharp photographs carry the page. One clean sans typeface, chosen in section 1 and shown to him.
- One container width, one spacing scale, one button style in two kinds: filled amber and outline.
- **Navbar:** logo, five links, phone, one amber button. Clear over the hero, solid once scrolled. Proper full-screen menu on the phone.
- **Buttons:** "Get a quote" (main) and "WhatsApp" or "Call" (second). On the phone, both stay at the bottom of the screen.

## 4. The moving things (proposed, choose in the build)
| # | Where | What moves |
|---|---|---|
| 1 | Hero | Wide photo of turbines, lines and solar at golden hour. **Blades turn all the time.** Sky, hills and foreground shift at slightly different speeds on scroll |
| 2 | Substation section | Photo of the yard; **thin pulses of light run along the lines**, all the time |
| 3 | Solar and wind section | Panels tilt towards the light, or a band of sunlight crosses them, as the section scrolls in |

Everything else: short, quiet entrances and hover states at most. Blades are a separate cut-out layer turned about the hub, so they stay sharp and light. A looping video is the fallback if the cut-out does not look real.

## 5. Home, section by section (proposed)
1. Navbar and hero
2. Client logos and four figures
3. About, short, with a photo
4. Services, as photo tiles of different sizes
5. Substations and lines (moving thing 2)
6. Solar and wind (moving thing 3)
7. Who we work for: industry, utility, housing, IT and data centres, hotels
8. Projects, led by kV or MVA
9. Testimonials
10. Enquiry and footer

## 6. Standing rules
- Any relevant image may stand in for now. List it in `src/content/photos.ts`. No visible watermarks. Never caption a stand-in as a Marriotz project.
- Facts as marriotz.com states them. Never invent a project, number or quote.
- British spelling, short plain sentences. No "leading", "trusted", "one-stop", "innovative", "seamless", "sustainable future".
- Avoid the AI-template look: pills and small capitals above every heading, coloured words in headings, rows of identical icon cards, glow, popups, loading screens.
- Electrical drawings and lines must be right: an engineer will look.
- Works at 1440, 1024, 768 and 375 px, with no sideways scroll. Motion stops for people who ask for reduced motion. Text readable on photos. Touch targets 44 px.

### Added 18 Dec 2026 from the Home v3.1 review (R1 to R6) and later rulings that day
- **R1 Purpose, not surface.** Take what a reference's pattern is for and build it from our content. Never carry a template's signature marks (bracket labels, `(01)` numbers, monogram squares).
- **R2 Trade terms.** Plain means clear, not childish: load study, SLD, Electrical Inspector, energisation, LILO, bay extension.
- **R3 Every element has a job.** It informs or it does something. Decoration carries no text. No stat boxes beside things that already say the number.
- **R4 Scroll picks, the clock plays.** Scroll position chooses the step; the change plays on its own clock, smoothly, forward only. Never tie a drawing 1:1 to the scroll.
- **R5 Re-read the rulings** in `docs/decisions.md` before building a section.
- **R6 No slogans as headlines.** A headline says what the company does or what the section shows.
- **Say each fact once.** If a title, list or caption already says it, nothing else on the section repeats it: no label over a heading that says the same, no index that copies the cards below, no summary that lists the list.
- **No scroll snap, no scroll hijacking** on vertical scroll (it rocks on a trackpad). Sideways snap inside a card rail is fine.
- **Maps are true top views** (Mercator, north up), made by `tools/make-map.mjs`; never squashed or tilted.
- **2D only.** No WebGL, no 3D models, no blur.
