# Home page: seeded content

Everything on the Home page (`src/app/(site)/page.tsx`, `src/components/home2/`, `src/components/forms/`) that is **not** taken word for word from marriotz.com. The founder reviews it; the client confirms or replaces it before launch.

Facts used as marriotz.com states them (not seeded): 15+ years, 46+ projects, 45+ happy customers, 60+ team, ELV to EHV, EHV lines up to 220 kV, HT VCB panels up to 33 kV, 6300 A bus duct, MSEDCL/MSETCL/MIDC/PWD liaisoning, founder Mr. Md. Mustafa, project scopes, the six testimonials, the contact details.

| Section | Seeded item | Why / what to confirm |
|---|---|---|
| Hero | Headline "From Approval to Switch-On. End-to-End Electrical Solutions up to 220 kV." and the paragraph under it | Written for the draft from the services list; Adler's slogan not copied |
| Hero | Badge "Turnkey Electrical Contractor · ELV to EHV, up to 220 kV" | Built from marriotz.com wording; Adler shows a licence number here |
| Hero | Vertical side label "Turnkey Contractor" | Replaces Adler's "Class I Contractor" (Marriotz licence class unknown) |
| Ticker | Two rows of facts and service names | Facts and service names are from marriotz.com; the selection and wording is ours |
| Who we are | Heading "Turnkey Electrical Contractor · Headquartered in Pune" and the paragraph | Paraphrase of marriotz.com "Who we are" and About text |
| Who we are | "Led by Mr. Md. Mustafa ... with a team of 60+ engineers, supervisors and field staff" | 60+ = 18 named people plus field workers (founder's ruling) |
| Who we are | Values Quality / Safety / Trust and their one-liners | Adler's three values; lines worded from marriotz.com ("Quality Service", "sincerity, technical expertise, and dedication") |
| Who we are | Photo caption "From Approval to Switch-On", badge "15+ Years of Experience" | Caption written for the draft |
| Licences & credentials | Electrical Contractor Licence, Electrical Supervisor Certificate, Udyam (MSME), GSTIN: **all numbers and validities "to be confirmed"** | Not on marriotz.com. Need real numbers, issuing body, validity dates, and whether each exists at all. "Verify" links go to /contact ("Copy on request") until real verification URLs are known |
| Licences & credentials | Heading "Licensed, Registered, Approved" and the lead ("Copies are shared ... on request") | Written for the draft |
| Licences & credentials | Approvals strip naming Nipro India (132 kV, Shirwal) and Lenzing Modi India (Patalganga) | From marriotz.com project texts; client to confirm we may name them |
| Services | Section heading/lead; card texts come from `services.ts` (shell) | Note: `services.ts` says "bus duct up to 6400 A"; marriotz.com says **6300 A**. Home uses 6300 A |
| Industries | The five sector cards (titles, two-line texts) | Sectors from docs/brief.md; text written for the draft |
| Industries | PROOF lines: Nipro, Iljin, Lenzing Modi · MSEDCL Rastapeth, SMS Infrastructures (R-APDRP), Jyoti Structures · Tata Communications, Capgemini, Tech Mahindra · Marvel Realtors, Bramha Multicon, Hyatt Pune, Sharayu Toyota · T.S Wind Power | Real clients from marriotz.com; permission to name them to be confirmed |
| Industries | Photos for IT/data centre, housing and wind cards are internet stand-ins (see below) | Replace with Marriotz site photos when available |
| Projects | Voltage shown in the chip where Adler shows ₹ value; "HT & LT" where no voltage is stated | Marriotz publishes no contract values. No money figures invented |
| Projects | "Explore Complete Portfolio (46+ Projects)" | Uses the 46+ figure; the Projects page lists fewer by name |
| Differentiators | Four cards: EHV up to 220 kV, End-to-End Scope, Approvals Handled, Proven at Scale, with their key-fact boxes | Written for the draft from marriotz.com facts |
| Testimonials | Five stars on every testimonial | marriotz.com shows no ratings |
| Testimonials | Dark panel label "Client · <work>" (e.g. "132 kV tower line") | Work type inferred from each quote |
| Testimonials | Panel photo: lineman on a 220 kV line (internet stand-in) | Adler shows a dark photo here |
| FAQ | All seven answers | Written from marriotz.com facts; "Can you work from BOQs" answer leans on the "Design, Estimation" team role |
| FAQ | "Where do you work?" lists districts from the project list, plus Chennai (YM Motors testimonial) | Confirm Chennai and any other states |
| Proposal form | "Get back to you within 1–2 working days" | Adler's promise; client to confirm turnaround |
| Proposal form | Project-type and electrical-requirement options | Adapted from Adler to Marriotz services (AMC dropped: not offered on marriotz.com) |
| Proposal form | No backend: submit opens the visitor's email app addressed to projects@marriotz.com; files must be attached by hand | Needs a real form endpoint and file upload before launch |

## Images

| File | Used for | Source |
|---|---|---|
| `/photos/yard-from-above.jpg` | Who we are, framed photo | Client's own photo |
| `/photos/bus-duct.jpg` | Industries: Factories | Client's own photo |
| `/photos/switchyard.jpg` | Industries: Utilities | Client's own photo |
| `/projects/*.jpg` (via `FEATURED`) | Project cards | Client's own photos (500 px; soft on large screens) |
| `/img/home/data-centre.jpg` | Industries: IT & data centres | Wikimedia Commons, "BalticServers data center.jpg" |
| `/img/home/pune-housing.jpg` | Industries: Housing | Wikimedia Commons, "Pune West skyline - March 2017.jpg" |
| `/img/home/wind-farm-satara.jpg` | Industries: Wind power | Wikimedia Commons, "Windmills and sunset at Chalkewadi Satara, Maharashtra, India.jpg" |
| `/img/home/lineman-220kv.jpg` | Testimonial panel | Wikimedia Commons, "Lineman working on a 220kV electric cable.jpg" |
| `/video/*` | Hero background | Existing Marriotz hero film |

The Commons images are under Creative Commons licences that ask for attribution; add credits or replace them before launch.

## Home FAQ (home3/Faq.tsx, 19 Dec 2026)
| Item | What we wrote | Client to confirm |
|---|---|---|
| Order and "How do we start?" | New question: send the SLD or BOQ, load and site location; the design and estimation team prepares the estimate | That this is how they want enquiries to start |
| "What voltage levels and sites" | Voltage answer and the industries answer merged | Wording |
| Nudge | "A question about your own site or load? Call us or send it through the form below." with "Ask us" to the contact band | Wording |
