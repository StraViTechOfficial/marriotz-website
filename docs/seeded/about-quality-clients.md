# Seeded content: About, Quality & Safety, Clients

These lines are not on marriotz.com. They were written for the draft so that the pages can follow adlercontracts.in section by section. The client must confirm or replace each one before launch. Data files: `src/content/m/about.ts`, `quality.ts`, `clients-page.ts`, `team.ts`.

## About (/about)
| Where | Seeded text | Note |
|---|---|---|
| Intro heading | "Powering Possibilities." | Kept from the reference layout. Replace it with the client's own line if they have one |
| Intro paragraph | Rewritten from the marriotz.com About and Home text | The facts are real; only the wording is new |
| Banner subline | "Turnkey electrical contractor, ELV to EHV, up to 220 kV" | Taken from site facts |
| Vision | "To be the electrical contractor industry, utilities and builders call first…" | marriotz.com has no vision statement. The mission is real |
| Pillars lead | "At Marriotz, these four values guide every drawing…" | The four pillars come from the marriotz.com "Why choose" list |
| "What sets Marriotz apart" intro and its five points | Taken from site facts (in-house capability, MSEDCL/MSETCL/MIDC/PWD, 220 kV, sincerity…) | Wording is new |
| Team section | Chip "60+ team members", badge "Supervisor on every site", caption text | The badge is a claim the client must confirm |
| Five strength cards | Turnkey, Approvals, EHV, Experienced Team, Solar & Automation | Facts come from the brief; wording is new |
| Commitment card | "Tested Before Handover", "Inspection support included" | Claim to confirm |
| Framework cards | Chips "Tested before handover" and "Permit-to-work", the four points each, footers "Applied on every project" and "Marriotz standard" | Practice claims to confirm. **No ISO or other certificate is claimed** (Adler shows "ISO/Quality Compliant"; dropped) |
| Training box | "Skilled crews", "Toolbox talk before work", three photo labels, six training topics | Practice claims to confirm |
| Meet Our Team | 18 names, roles and experience are real (our-team.txt). "And 40+ field engineers, fitters & electricians" comes from 60+ minus the 18 named people | Adler's "Strategic Collaborations" grid has been reused for the team, because Marriotz names no partner firms |

## Quality & Safety (/quality-safety)
Apart from the team facts (60+ members; Mr. Mahesh Warkade, Supervision Head HT/LT & Substation, 14 years), all text on this page is seeded. marriotz.com says almost nothing about quality or safety.
| Where | Seeded text |
|---|---|
| Banner | "Every project has its own quality plan and its own safety plan. A supervisor is on site every working day…" |
| Four figures | "100% tested before charging" and "Daily toolbox talks" are claims. Adler's "0 lost-time incidents" and "134 workers trained" were **not** copied, because no such figures exist |
| Quote | "Safe crews and tested systems are what let a site be switched on once, and stay on." |
| Quality framework (6 points) and safety framework (6 points) | ITP, approved drawings, stage tests, MTCs, inspection documents, supervision; safety plans, method statements, PTW and lockout, induction, toolbox talks, PPE |
| Training curriculum (7) | PPE, HT rules, work at height, lifting and rigging, cable laying, testing, first aid |
| Documents (8) and chip "Handed over with every project" | |
| Evidence captions | Each caption describes the activity in its photo. Three of the five photos are stock (see below) |
| Tender band | "Need Quality & Safety Documents for Your Tender?" and its text. The "Request pre-qualification pack" button goes to /contact |

No licence class (Adler's "Grade I / Class I"), ISO certificate or incident record is claimed anywhere.

## Clients (/clients)
| Where | Seeded text |
|---|---|
| Banner subline | "Utilities, factories, IT parks, builders and hotels across Maharashtra trust Marriotz with their power." |
| Line of business under each name (hover) | General descriptions of each firm, written for the draft |
| Unnamed logo (red P with a bolt) | Shown as "Client name to be confirmed" |
| Three name-only cells | Hyatt Pune, Lenzing Modi and Walchandnagar Industries are real clients from the project list, but no logo file exists for them. Swap in logos when the client supplies them |
| Permission | The client must confirm permission to show every logo |

## Stock photos (stand-ins, not Marriotz sites)
| File | Source | Used on |
|---|---|---|
| public/img/about/banner-drawings.jpg | Unsplash photo-1503387762-592deb58ef4e | About banner |
| public/img/about/site-crew.jpg | Unsplash photo-1541888946425-d81bb19240f5 | About team photo |
| public/img/about/worker-ppe.jpg | Pexels 2760241 | About safety framework |
| public/img/about/height-work.jpg | Unsplash photo-1531834685032-c34bf0d84c77 | About training; Q&S evidence |
| public/img/about/electrician-panel.jpg | Unsplash photo-1621905251189-08b45d6a269e | About training |
| public/img/quality/banner-site-crew.jpg | Unsplash photo-1504307651254-35680f356dfd | Q&S banner |
| public/img/quality/site-briefing.jpg | Pexels 8961065 | Q&S evidence "Toolbox Talk" |
| public/img/quality/testing-db.jpg | Pexels 257736 | Q&S evidence "Testing" |
| public/img/quality/worker-helmet.jpg | Pexels 585419 | Downloaded, not used |
| public/img/clients/banner-towers.jpg | Unsplash photo-1486406146926-c627a92ad1ab | Clients banner |

The client's own photos are also used: /photos/bus-duct.jpg (quality framework), /photos/unloading-transformer.jpg (training), /photos/cable-tray.jpg and /photos/men-on-transformer.jpg (evidence).

## About redo, 19 Dec (`src/content/m/about-page.ts`)
| Where | Seeded | Note |
|---|---|---|
| Who we are heading | "From the approval to the switch-on" | Home headline wording |
| Range of work | One line per voltage tab, grouping of projects by voltage | Projects and voltages from the project list |
| Why clients choose | Proof line under each of the four marriotz.com reasons | From project facts (6300 A, 33 kV VCB, T.S Wind Power) |
| Photos | `photos/yard-from-above.jpg` (Wikimedia), `img/about/site-crew.jpg` (stock) | Stand-ins, captions do not claim them as Marriotz |

## About, company and owner content (19 Dec, `src/content/m/about-page.ts`)
| Where | Seeded | Note |
|---|---|---|
| Hero heading | "Electrical engineering and contracting, ELV to EHV" | Lead paraphrases marriotz.com About ("across India, covering ELV to EHV systems") |
| Leadership message | Two lines in the company's voice, signed by both directors | Built from marriotz.com lines; client must approve |
| Vision and its support line | "To be the electrical contractor industry, utilities and builders call first..."; "Growing from Pune across Maharashtra..." | marriotz.com has no vision |
| Values | One line under each of Sincerity, Technical expertise, Dedication, Client focus | The four values are named on marriotz.com |
| Founding year | Left out | IndiaMART says 2019; the site says 15+ years. Client to confirm |
| Photos | No portrait of Md. Mustafa or Arfa Husain, no office or team photo | Ask the client |

## Quality & Safety v3 (19 Dec 2026, `src/content/m/quality-page.ts`) — replaces the Adler-style page above
| Where | Seeded | Note |
|---|---|---|
| Head line | "Every installation is tested by our engineers, checked by the utility and inspected by the Electrical Inspectorate before it is charged…" | Practice claim to confirm |
| Tests by equipment (5 tabs) | Standard pre-commissioning tests for transformer, HT cable, HT panels & VCB, earthing, LT panels & bus duct (research/04) | Client confirms which they carry out; no test standard or value printed |
| Three checks | Our tests; MSEDCL/MSETCL checks; Electrical Inspectorate plan approval and charging permission (research/03) | No time limits printed |
| Safety | Permit to work, toolbox talk, work at height and lifting, PPE | Practice claims. Supervisor (Mahesh Warkade, 14 years) is real |
| Handover list | Test reports, as-built drawings, charging permission, makers' certificates, O&M manuals | Claim to confirm; "sample test report" button goes to /contact |
| Photos | Khed-3, cable-trench, EVIO-4, orbittal-Alfa-3, bus-duct, Iljin-3, men-on-transformer | All from marriotz.com |

## Clients v3 (19 Dec 2026, `src/content/m/clients-list.ts`) — replaces the Adler-style page above
| Where | Seeded | Note |
|---|---|---|
| Head line | "Utilities, factories, IT campuses, builders and hotels. 33 clients across 40 projects…" | Counts from the project list |
| Logo → project links and roles ("Client", "Main contractor") | Our mapping from the project texts | Jyoti, Accurate, Madhu and Orbittal appear as main contractors there |
| Directory | Every client on the project list by sector; MSEDCL divisions shown as one client | |
| Lines of business per logo (old page) | Dropped | |
