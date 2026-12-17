# Build guide: how pages stay one site

`DESIGN.md` says how the site looks and what is banned. This file says how everyone builds the same way.

## 1. Where content comes from
| Need | File |
|---|---|
| Old site's words, all pages | `source/text/` |
| Old site's photos | `source/images/`, overview in `source/contact-sheets/` |
| Project table: voltage, capacity, scope, approvals | `research/06-marriotz-facts.md` section 3 |
| Approval steps, voltage table, questions | `research/03-buyers-and-process.md` |
| Equipment shapes, sizes, order | `research/04-engineering-truth.md` |
| Scroll rules and scene notes | `research/05-scroll-craft.md` |

`source/` and `research/` are internal. Nothing in them is served by the site. Chosen photos are copied to `public/photos/`.

### Photos not to use
- `service-main.jpg` and `Sliderbanner-2.jpg` (Shutterstock notice)
- `services-5-2.jpg`, `services-5-14.jpg`, `Marvel-2.jpg`, `Walchandnagar-2.jpg` (another publisher's watermark). Check others for an "EEP" mark before use
- Stock scenes: handshakes, bulbs, wind farms, solar sunsets, living rooms, hotel rooms

Most project photos are 500 px wide. Show them at about that size or smaller, as captioned records. Never use them as full-width backgrounds.

**Likely real site photos, to favour:** switchyard with control room, men on the transformer plinth, cable trench, metering kiosk, overhead lines, earth pit, panels in the switchroom.

## 2. One voice
| Item | Rule |
|---|---|
| Company | "Marriotz" in text; full name once per page at most; "MEEP" only in the logo and quoted testimonials |
| Reader | "you"; the firm is "we". Headings are about the work or the reader |
| Voltage | `132 kV`, `22/0.433 kV`, `230 V`, with a space |
| Capacity | `16 MVA`, `2,000 kVA`, `6,300 A` |
| Places | Pune, Satara, Shirwal, Chakan: as the old site names them, spelling corrected |
| Clients | As the client writes its own name: Iljin Global India, Nipro India, Khed Economic Infrastructure, White Hills, DC&T Global, Tech Mahindra, Capgemini |
| Authorities | MSEDCL, MSETCL, MIDC, Electrical Inspector. Spell out on first use |
| Technical terms | One plain sentence the first time on each page: LILO, RMU, VCB, bay, charging |
| Main action | "Send your drawing" |
| Draft headline, Home | "From the 132 kV line to the last socket" |

**Example of the rewrite**
- Old: "High voltage substations designed for efficient and reliable power distribution. Engineered to ensure maximum safety and uninterrupted energy flow."
- New: "We build the yard that takes 132 kV from the transmission line and hands your plant 22 kV."

## 3. Shared parts
Filled in at the end of Phase 2: name, purpose, props, and when not to use it. Builders may not start until this table is complete.

| Part | Purpose | Props | Not for |
|---|---|---|---|
| *(Phase 2)* | | | |

## 4. Page frame
- Title: `<What the page is about> | Marriotz`. One description per page, written for it.
- One H1. Headings in order.
- Every page ends with the enquiry block, with its opening line written for that page.
- Service pages link to two or more projects; project pages link back to their service.
- All pages are unindexed until launch.

## 5. Making a service page its own
The five service pages share parts, not a layout. Each has one centre that no other page has:

| Page | Centre |
|---|---|
| Substations and lines | Scene 2 |
| HT equipment | Still diagram of where each item sits between the line and the plant |
| Cables, bus ducts and panels | Still section through a cable trench |
| Building electrical and solar | Scene 3 |
| Approvals and charging | The steps in order, and who does what |

## 6. Checking
```
LD_LIBRARY_PATH=/home/muqsit/.cache/pw-libs/x/usr/lib/x86_64-linux-gnu \
URL=http://localhost:8090/ FULL=1 node tools/shot.cjs /tmp/<your folder>
```
Options are at the top of `tools/shot.cjs`. Port 8080 belongs to another project; this site uses 8090.

Done means: the gate in `DESIGN.md` section 8 is passed, at four widths, with reduced motion and with JavaScript off, and you have looked at the pictures yourself.
