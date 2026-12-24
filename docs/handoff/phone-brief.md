# Phone redesign: brief for page agents (24 Dec 2026)

The founder approved the laptop pages. Phones still show the laptop page squeezed into one column. Redesign YOUR page(s) for phones so
they feel made for a phone, with real motion that suits touch. His words: "I don't want a simple, just no animations. I want proper
phone-like animations... don't touch the laptop version... every little detail, every size."

Read first: CLAUDE.md, src/styles/tokens.css, the ui-without-slop skill (Skill tool), your page's files, and your page's
"before" pictures in /tmp/claude-1000/s/025475192659/scratchpad/base (sheets of 390 px screens, left to right).

## Hard rules
1. **Laptop stays exactly as it is.** Everything from 900 px up is frozen: put CSS inside `max-width` queries (899px or less; reuse the
   file's own breakpoints where they fit) and gate JS with matchMedia. `tools/phone.sh desk-lock.cjs check <your pages>` must say
   "laptop version unchanged". It compares boxes, not motion, so also read your own diff: no laptop animation code path may change.
   NEVER run `desk-lock.cjs save`: it would overwrite the baseline. If it reports a change you did not cause, tell the lead.
2. **Edit only the files you own** (in your task). Need a change elsewhere? Put it in your report, do not make it. Other agents are editing
   this same folder now. The lead owns header, menu, footer, WhatsApp button, tokens, both enquiry forms, not-found. The SEO agent owns
   src/app/**, next.config.ts and src/content/m/** wording. No new wording, claims, names or numbers: rearrange what is there.
   A short control word (Next, Show more, Filter) is fine.
3. No git commits, stash, checkout, reset or clean. The tree holds uncommitted work (the whole gallery). No `next build`, no installs,
   no restart of the dev server (port 8090, already running). Never open a visible browser or use Claude in Chrome.
4. Next.js, plain CSS Modules, tokens by name, GSAP already installed. Nothing new. Move only transform and opacity; svh, never dvh.
5. Everything is readable without JavaScript and with reduced motion. Nothing essential only on hover.

## What a good phone page means here
- **Its own composition**, not a stacked laptop page. Pick the right phone form for each section: a swipe rail with the next card
  peeking (native scroll, touch snap `x mandatory` is allowed on sideways touch rails only), an accordion, tabs in a scrolling row, a
  full-width photo with text over it, a bottom sheet, a sticky bar inside a long section. Vary them; do not turn everything into rails.
- **Shorter.** Fewer screens to swipe, nothing lost: long lists open on demand or load in steps, but links to every project and
  service stay in the HTML for Google.
- **Motion with a purpose that follows the finger**: press feedback on everything tappable, swipe with an index that follows, drawers and
  accordions that ease open, small once-only entrances (transform + opacity, 0.35 to 0.6 s), and ONE stronger moment per page.
  No vertical scroll snap, no scroll trapping, no long pinned stretches, no autoplay that moves the text someone is reading, no blur, no WebGL.
  Text must never be seen half faded or missing: an entrance starts as it comes into view and never leaves an empty screen on a fast swipe.
- Text 16 px for reading, nothing under 12 px; one clear step between heading, lead and body. Tap targets 44 px high with room between.
  Section padding on phones about 3 to 3.5 rem, not the laptop's. Sides align to --pad-x.
- Leave the bottom-right 72 px free of the only control in a row: the WhatsApp button floats there.
- Photographs large and well cropped for portrait; `sizes` correct so phones do not download laptop images; no layout jump.
- Founder dislikes: slogans, bracket labels, repeated information, template looks, italics, heavy 3D.

## Test like this (all through tools/phone.sh: it limits browsers on this machine; it queues by itself)
- `OUT=<your scratch folder> tools/phone.sh phone.cjs /page` then LOOK at the sheets with Read. W=390 by default.
- Widths: 320, 360, 390, 430, 600, 768 and landscape (W=844 H=390). RM=1 reduced motion. NOJS=1 first screen without JavaScript.
- Interactions need your own small Playwright script (copy how phone.cjs swipes; require tools/kit.cjs by absolute path; run it with
  tools/phone.sh /abs/path/script.cjs): swipe the rail and check the index, open and close things, tap targets, Back. Also swipe FAST
  through the page and take pictures mid-way: no empty areas.
- Keep every run to about a minute: one or two pages and one or two widths each, and start independent runs together in one call
  (parallel tool calls). Never drop a check to save time; split it.
- Faults to reach: 0 OVERFLOW, WIDE, CUT TEXT, SMALL TEXT, IOS ZOOM, ERROR; SMALL TAP only for links inside running text.
- Run `npx tsc --noEmit` before you finish and make sure your files have no errors.

Loop: plan the page section by section, build a section, look, score it 1 to 10 against "would an experienced designer sign this on a phone",
fix anything under 8, go on. Look again at the whole page at the end.

## Report (under 40 lines)
What each section is now on a phone, and its motion · files changed · test results as they really came out, failures included · what you
could not check · changes you need from others · anything wrong you noticed (content, photos, links) but did not touch.
