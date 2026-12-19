# Services, Projects and Contact: seeded and derived content

Everything on `/services`, `/services/<slug>`, `/projects` and `/contact` that marriotz.com does not state word for word.

## Seeded (not on marriotz.com, written for the draft)

| Where | Seeded item | Why / what to confirm |
|---|---|---|
| `/services` methodology band | The 8 steps and their one-line texts (Site survey & load study → Design & drawings → Load sanction & plan approval → BOQ & procurement → Erection & installation → Testing → Inspection & charging → Handover) | Adler has an 8-step process; the old site has none. Steps come from Marriotz's own service names. Client to confirm the order and wording |
| `/services` | Section lead "Turnkey electrification, EHV substations and lines, HT/LT panels and automation, and statutory approvals for industry, utilities and buildings." | Summary of the old site's services |
| `/services/<slug>` dark card | "Share your BOQ, single line diagram or load details … for a technical review and quotation." | Adler's card promises a quote "within 24 hours"; we dropped the time promise. Client can add one |
| `/projects` cards | Voltage chip on the photo (where Adler shows ₹ value). Where no voltage is stated the chip reads "Approvals" | No contract values exist; nothing invented |
| `/projects` cards | `title` (short project name), `summary`, `work` (work awarded) and `deliverables` in the modal | Short forms written from each project's old-site text; the full text is shown unchanged under "Overview & Engineering Scope" |
| `/projects` | `category` for each project (Utility, Industrial, Commercial, Infrastructure, Residential, Renewable) | Our grouping |
| `/projects` place "Maharashtra" | Tech Mahindra, India Bulls, Merlin Bhingarwala, Shanti Construction, MSEDCL Infra Projects, BVG India, Aryan Enterprises, EFC, White Hills, DC&T Global | Old site states no town. Most name MSEDCL, so Maharashtra is safe; client to give the towns |
| `/projects` places from the town named | e.g. Shirwal → "Shirwal, Satara", Vasai → "Vasai, Palghar", Kalyan zone → "Ambernath, Thane", Walchandnagar → "Walchandnagar, Pune", Eon → "Hadapsar, Pune" | District worked out by us |
| `/projects` status | EFC, White Hills and DC&T Global shown as Ongoing, the other 37 as Completed | As the old site's tabs; client to update |
| `/projects` modal | "Completed (100%)" chip on the photo | Adler's wording |
| `/contact` second card | "Project Sites – Maharashtra: Pune, Satara, Raigad, Palghar, Thane, Ratnagiri and Akola districts" | Adler has a branch office here; Marriotz has one office. Districts are from the project list |
| `/contact` hours | "Mon to Sat, 9:30 am to 6:30 pm (IST)" | From `company.ts` (seeded by the lead) |
| `/contact` hours card | "Contact: Mr. Md. Mustafa, Founder & Managing Director" | Adler names a contact person; client to confirm who should be named |
| `/contact` proposal card | "…get back to you within 1–2 working days." | Adler's promise, kept. Client to confirm |

## Data changes in `src/content/m/projects.ts`

- 40 projects: every card on marriotz.com's Projects page. The old site shows Iljin Global twice with the same text; it is one project here and carries both sets of photos (6).
- Not included: three projects that exist only in the old page's hidden code (Orbittal, Murtizapur; YM Motors lighting; Orbittal for Alfa Biomed), and the "Sai Electricals" testimonial client, which has no project card.
- `scope` is the old site's text word for word, with the stray "/p>" after EVIO and a double full stop after Capgemini removed. Typos such as "tairiff" are kept.
- New optional fields: `contractor` (the firm the work came through, where the old site names one), `work`, `deliverables`.
- The six `featured` entries keep their slugs and their existing client, title and summary text.

## Images

| File | Source | Used on |
|---|---|---|
| `public/img/services/switchgear-testing-v2.jpg` | Wikimedia Commons, "Systems testing in the service switchgear room of a power substation located in Queens" (cropped to remove the date stamp) | `/services` banner |
| `public/img/projects/switchyard.jpg` | Wikimedia Commons, "Switchyard of electric substation 750kV" | `/projects` banner |
| `/projects/Sliderbanner-2.jpg` | Client's own (old site slider) | `/contact` banner |
| `/projects/<Client>-N.jpg` | Client's own project photos | Project cards and modal |

Watch: some client photos carry the "EEP" (Electrical Engineering Portal) watermark, e.g. Khed photo 2 in the modal gallery. See `research/06` 2f.

## /projects page (19 Dec 2026)
| Where | Seeded | Why |
|---|---|---|
| Projects head line | "Substations, tower lines, transformer centres, panels and statutory approvals for utilities, industry, commercial buildings and housing. 40 projects, 3 of them under way, in 8 districts of Maharashtra." | marriotz.com's Projects page has only the titles "Projects / Completed / Ongoing". Counts are worked out from the 40 projects listed there; the site's own "46+ projects" figure is not repeated here |
| Head photos | yard-control-room, whitehills-transformer, cable-trench | Client's own photos from marriotz.com |

## /contact v3 (19 Dec 2026)
| Where | Seeded | Why |
|---|---|---|
| Lead after "Discuss your electrification needs." | "Tell us about the site and the load, and an engineer will take it from there." | marriotz.com line kept; the second sentence is ours |
| After you send (3 steps) | Engineer calls back; site visit and load study where needed; scope and quotation | Practice to confirm; no reply time promised (the old "1–2 working days" is dropped) |
| Form fields | Name, company, phone, email, kind of work (4 services + not sure), site location, load or voltage, message | Opens the visitor's email app; needs a real form service before launch |
| Map | Google Maps embed (no API key) of "Metro 9 Business Centre, Rahatni, Pune 411017" | Founder asked for it, after krishamechatronics.com |
| Dropped | Sliderbanner-2.jpg banner (matches a Shutterstock picture), office hours (seeded, unconfirmed) | |
