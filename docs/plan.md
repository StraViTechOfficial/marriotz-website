# Site plan

Progress is in `docs/status.md`. The order of work is in `docs/roadmap.md`.

**Subject:** Marriotz takes power from the 132 kV line to the last socket, with the approvals.
**Reader:** a plant or project head, a developer, or a larger contractor, checking whether this firm can do the job.
**Action:** send a drawing or a load requirement, or call.

## Pages (17, plus a 404)
Home · Services · five service pages · Projects · six project pages · About · Contact · Privacy
Menu: Services, Projects, Approvals, About, Contact.

## Home
| # | Section | Job | Form |
|---|---|---|---|
| 1 | Opening | Say what they do, at what voltage, where | Headline over a full-width photograph of the switchyard |
| 2 | Follow the power (scene 1) | Show one firm covers the whole route | Held drawing. Stop 1, the 132 kV line, is built |
| 2b | Down to 230 volts | The rest of the route, in photographs | Four photos stepping down the page as the voltage falls. Built; whether it replaces drawn stops 2 to 7 is the founder's choice |
| 3 | Six projects | Evidence | Iljin large, five as rows with kV, capacity, place |
| 4 | Approvals | Show who does what | Plain table: Marriotz, the authority, you |
| 5 | Zurich Infra on the 132 kV tower line | One client's word | One large quote, almost empty section |
| 6 | The firm | Show the people and size | Founder, 15+ years, 46+ projects, 60+ people, in sentences |
| 7 | Clients | Recognition | Still set of logos |
| 8 | Send your drawing | Enquiry | Short form beside phone, email and address |

## Services
Overview: the five families placed on a voltage ladder from 132 kV to 230 V.

| Page | Covers | Sections |
|---|---|---|
| Substations and lines | EHV substations, lines, LILO, bay extensions | Opening; scene 2; what we build (ratings table); projects at this voltage; questions; enquiry |
| HT equipment | VCB panels, RMU, metering kiosk, transformers, capacitor banks, relay and metering panels | Opening photo; equipment with ratings; where each sits (still diagram); projects; questions; enquiry |
| Cables, bus ducts and panels | HT/LT cable, trays, bus duct, PCC, MCC, PLC, SCADA, control desks | Opening photo; a cable trench in section (still); panel types compared; projects; enquiry |
| Building electrical and solar | Internal and external electrification, lighting, earthing, lightning protection, solar | Opening; scene 3; by building type; projects; questions; enquiry |
| Approvals and charging | Load sanction, plan approval, inspection, charging permission | Opening; steps in order; who does what; documents needed; projects with approvals; questions; enquiry |

## Projects
- List: all projects in one table, filtered by voltage, sector and whether approvals were included. Completed and ongoing.
- Six pages: Iljin, Nipro, White Hills, Khed SEZ, DC&T, MSEDCL Rastapeth. Each: facts, what was needed, what was done, equipment, photos, related service.

## About
What the firm does; the founder; management and engineers; site team by role; what clients say (the remaining testimonials); office.

## Contact
Form (name and phone required; place, requirement, load and file optional), phone, WhatsApp, email, office map link.

## The three scenes

### 1. Follow the power: Home. Scrolling is distance
**Conveys:** one firm works at every point between the grid and the socket. Every stop names the work and a real project.

| Stop | Reading | Work | Project |
|---|---|---|---|
| Transmission line | 132 kV | Tower lines | Nipro |
| Line looped into the site | 132 kV | LILO, bay extension | Iljin |
| Substation and transformer | 132 to 22 kV | Substation building | Khed SEZ (33/11 kV, 20 MVA) |
| Switchgear and buried cable | 22 kV | VCB panels, HT cable | White Hills |
| RMU and transformer | 22 kV to 433 V | RMU, distribution transformer | DC&T (11 kV, 2000 kVA) |
| Bus duct and panel | 433 V | 6300 A bus duct, LT panels | White Hills or Orbittal |
| Distribution board and light | 230 V | Internal electrification | Capgemini, Hyatt |

Moves: hills slow, line and towers faster, equipment at normal speed, foreground fastest. The phase colours follow the reader. The reading falls.
Print each project's own voltage where it differs from the drawing. Check each project's stated scope before tying it to a stop: the Iljin text does not use the word LILO.

### 2. Bare plot to live substation: Substations page. Scrolling is time
**Conveys:** building and approvals run together, and a finished yard stays dead until the charging permission arrives.
View fixed. Survey, foundations and earth mat, gantries, equipment, transformer, cables and gravel, testing. A row of approvals fills alongside. Everything is complete but grey; the permission arrives; the three colours run through the yard.

### 3. Down through the building: Building page. Scrolling is depth
**Conveys:** how much electrical work sits behind a finished building.
No holding: one tall cutaway, read downwards. Roof (lightning protection, solar), office floor (lighting, boards), riser (cables, bus duct), plant room (panel, transformer, generator), below ground (earthing, incoming cable). Projects: Capgemini, Hyatt, Ahura, Sharayu Toyota.

## Client to confirm before launch (does not block the draft)
Licences for stand-in photos (marked `swap` in `src/content/photos.ts`); Licence and legal name; project roles and years; 132 kV and 220 kV work; experience, project and team figures; permission for names, logos, team and testimonials; original photos; an engineer's check of drawings and approval steps; where enquiries should be sent.
