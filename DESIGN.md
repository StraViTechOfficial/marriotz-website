# Marriotz design rules

**Sources:** StraViTech's AI-slop research (`~/stravitech/website-prototype/research/ai-slop/`, all files), its page principles, and `~/design-playbook/`.
**Status:** sections 1 and 4 to 8 are in force. Sections 2 and 3 (look and type) were approved on 17 December 2026.

## 1. Why pages look AI-made
A page looks generated when nobody made its decisions. Every open choice (font, colour, corner, section order, headline, animation) falls to the most common answer, and readers recognise the combination.

Banning things only moves us to the next cliche. These are already recognised looks, so we avoid all of them:
- Purple gradient, Inter, centred headline, three icon cards
- Near-black with one bright accent and glow
- Cream paper, serif headlines, terracotta accent
- Broadsheet: hairline rules everywhere, square corners, dense columns
- Blueprint pastiche: grid paper, crop marks, mono labels (our own judgement)

So the rule is: **every visible choice traces to something true about Marriotz, its work or its reader.** "It looks premium" is not a reason.

## 2. The look: taken from the switchroom and the site (proposed)
| Part | Choice | Where it comes from |
|---|---|---|
| Ground | Enamel grey `#E6E7E3`, lighter surface `#F3F3F0`, deeper panel `#C9CCC6` | The painted steel of HT and LT panels in their photos |
| Ink | `#1D211F`, secondary `#4A504C` | Panel lettering |
| Brand | MEEP amber `#FCA80C`, always with ink text on it | Sampled from their logo. Main button and logo only |
| Live conductors | Red `#C8322B`, yellow `#E0A100`, blue `#1F5FA8` | The R-Y-B phase colours used in Indian electrical work |
| Dead conductors | Grey `#8A908B` | No power, no colour |
| Landscape | Red soil, dry grass, basalt, pale sky | Maharashtra sites. Inside scenes only |

**Signature: colour means live.** Conductors are grey until they carry power, then take their three phase colours. The same rule holds in every drawing on the site. Phase colours never decorate headings, buttons or borders.

Large areas of flat colour and real photographs separate sections, not a rule between every block. Equipment is drawn as solid, shaded shapes in true proportion, not outline icons.

## 3. Type (proposed, confirm with a specimen)
- **Display: Anek Latin.** By Ek Type, an Indian foundry, with a matching Devanagari, as on bilingual plates on electrical equipment in Maharashtra. Its width range lets voltages be set wide and headings tight.
- **Text: Hind,** by Indian Type Foundry.
- Tabular figures for all ratings. Display at least three times body size. Body 17-18 px, never under 15 px.
- No mono "tech" labels, no italic accent words.

## 4. Layout and sections
1. Each section has one job, stated in a sentence before it is built. Its form follows the job: statement, travel, evidence, table, quote, people, invitation.
2. No two neighbouring sections share a skeleton.
3. The heading carries the point. The page's headings, read alone, tell the story.
4. Uneven splits over equal columns. One dense section, one nearly empty one.
5. A list or a table before a card. No cards inside cards.
6. Corner radius by role: 2 px controls, 0 for photos and plates. No shadows on page elements.
7. One main action per page, in amber. Other actions are text links.

## 5. Scroll scenes
**The test:** if a still picture makes the same point, the scene is cut. The scroll must be the meaning: distance, time or depth.
1. One scene per page, three on the site, each with a different kind of movement.
2. Native scroll. Never capture or slow it.
3. A held scene lasts 3 to 4 screens on desktop, 5 to 7 stops, about 25 words a stop. Go longer only if testing shows it reads well.
4. Text holds still while it is read. Layers move at different speeds for depth.
5. Show where the reader is, and give a skip link.
6. The menu stays reachable.
7. Phones get their own arrangement: picture held at the top with text scrolling beneath, or stacked stills.
8. Every stop is real text in the page and a correct still picture.
9. Only transform and opacity move in HTML and SVG layers.
10. Engineering accuracy beats drama. No sparks, no lightning bolts.

Nothing else on the page moves on scroll. Hover changes colour only.

## 6. Pictures and proof
- Real site photos first, captioned with what and where. No filters. Small source files are shown small, never stretched.
- No stock handshakes, hard hats, bulbs with grass in them, wind farms or solar sunsets.
- No images with a visible watermark or copyright notice. Otherwise any relevant image may stand in until launch (decision F9); mark it `swap` in `src/content/photos.ts`.
- One photo is used for one project only. A stand-in is never captioned as a Marriotz project.
- No placeholder portraits or initials. Without a photo, a person is a name, a role and years.
- Client logos stand still.
- Testimonials appear with the client's name, as on the client's site.

## 7. Words
- British spelling, sentence case, short sentences, present tense.
- Say what the thing is and does. Replace adjectives with ratings: kV, MVA, kVA, amps, place.
- The headline must pass the swap test: a competitor could not use it unchanged.
- Say "approvals" and "documentation", never "contacts".
- Never promise approval times. State the firm's role on each project as its site states it.
- Rewrite all old copy. Keep the facts, drop the phrasing.

**Never:** leading, trusted, one-stop, innovative, cutting-edge, world-class, seamless, robust, end-to-end, solutions, excellence, sustainable future, powering tomorrow, unlock, empower, elevate, leverage, transform, journey, "not X but Y", groups of three abstract nouns, "-ing" tails, rhetorical question headlines, exclamation marks, strings of dashes.

## 8. The gate (every section, before it is shown)

### Reject list
Any of these means rewrite:
- **Type:** small all-caps label or pill above a heading; a coloured, italic or gradient word in a heading; mono labels; a subheading that repeats the heading
- **Colour:** gradients, glow, glass, grain, near-black with neon
- **Layout:** centred hero over a card grid; hero, logos, three features, testimonials, call to action in that order; three or six equal icon cards; bento grids; a coloured stripe on a card; numbers 01/02/03 where order means nothing; one radius and shadow everywhere; the same section skeleton repeated
- **Decoration:** dot or grid backgrounds, particles, orbs, globes, sparkles, emoji, icon tiles, status pills, pulsing dots, fake dashboards
- **Motion:** fade-up on scroll, staggered grids, marquees, count-up numbers, typewriter or rotating words, smooth scroll, cursor followers, tilt, hover lift, carousels
- **Proof:** stock people, initials avatars, invented numbers or quotes

### Score
Strong tell 2, medium 1, weak 0.5, using `~/design-playbook/02-tell-catalogue.md`. **Show nothing above 2.**

### Six tests
1. **Swap:** put a rival's logo on it. It must stop making sense.
2. **Founder:** would the owner say the headline aloud to a client?
3. **Similar prompt:** would a fresh model make this page? It must not.
4. **Evidence:** is there something only Marriotz has?
5. **Signature:** can you name the one memorable thing, with everything else quieter?
6. **Removal:** would anyone miss each line, label, surface and movement? Cut what nobody would miss.

### Craft floor
Contrast 4.5:1; visible focus; touch targets 44 px; inputs 16 px or larger; no sideways scroll at 375 px; lines of 45 to 80 characters; works without JS and with reduced motion; designed 404 and form errors; main content visible within 2.5 s on a mid-range phone.

Pages meant for the client are reviewed by someone who did not build them.
