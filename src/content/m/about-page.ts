// About page (19 Dec: about the company and its owner). Facts from marriotz.com (source/text/about-us.txt, home.txt,
// projects.txt, our-team.txt); lines marked SEED are written for the draft and listed in
// docs/seeded/about-quality-clients.md.

export const HEAD = {
  lines: ["Electrical engineering", "and contracting company"], // SEED
  // marriotz.com About: "complete electrical and MEP solutions across India, covering ELV to EHV systems"
  lead: "Marriotz Electromech & Engineering Projects is an electrical company based in Pune. We design, supply, install, test and commission HT and LT systems, panels, and substations and lines up to 220 kV, for industry, utilities and buildings across India.",
  figures: [
    { v: "7+", k: "Years of experience" },
    { v: "46+", k: "Projects completed" },
    { v: "45+", k: "Clients served" },
    { v: "60+", k: "Team members" },
  ],
  // The photo deck, people at work early. Free stock except hv-breaker; captions say what is in the frame and never claim a project.
  deck: [
    { src: "/photos/stock/about-solar-crew-2.jpg", alt: "A crew with a solar panel" },
    { src: "/photos/stock/about-yard.jpg", alt: "Line gantries in a substation yard" },
    { src: "/photos/stock/about-panel-electrician.jpg", alt: "An electrician working inside a panel" },
    { src: "/photos/stock/about-switch-room.jpg", alt: "Rows of panels in a switch room" },
    { src: "/photos/hv-breaker.jpg", alt: "HV breakers in a switchyard" },
    { src: "/photos/stock/about-city-lines-2.jpg", alt: "Transmission towers beside a city" },
  ],
};

// Our company: SEED wording (SEO, 23 Dec), facts from marriotz.com Home "Who we are" and About.
export const COMPANY = {
  title: "A government licensed electrical contractor",
  paras: [
    "Marriotz Electromech & Engineering Projects (MEEP) is a government licensed turnkey electrical contractor and supplier. We handle the whole electrical job: design and consultancy, MSEDCL liaisoning and approvals, supply, installation, testing and commissioning, and maintenance after handover. The work runs from EHV to ELV: transmission lines and substations, HT panels, and building wiring and ELV systems.",
    "Our own engineers, supervisors, fitters and electricians carry out each stage, so one team stays responsible from liaisoning to handover. Over 7+ years we have completed 46+ projects across Maharashtra, for factories, IT parks, housing, hotels and MSEDCL.",
  ],
  // Founding year left out until the client confirms it (IndiaMART says 2019; the site says 15+ years; founder ruled 7+ years on 23 Dec 2026)
  glance: [
    ["Company", "Marriotz Electromech & Engineering Projects (MEEP)"],
    ["Headquarters", "Metro 9 Business Centre, Rahatani, Pune"],
    ["Scope", "EHV to ELV: HT and LT systems, panels, substations and lines up to 220 kV, rooftop solar"],
    ["Clients", "Industry, utilities, IT and data centres, housing, hotels and commercial buildings"],
    ["Approvals", "Liaisoning with MSEDCL, MSETCL, MIDC, PWD and the Electrical Inspector (CEIG)"],
    ["Maintenance", "Transformer maintenance, oil filtration and thermography testing"],
    ["Where we work", "Sites across India; completed projects across Maharashtra"],
    ["Team", "60+ engineers, supervisors, fitters and electricians"],
  ] as [string, string][],
};

// Leadership message: in the company's voice ("we"), signed by its two directors. Built from marriotz.com lines.
export const LEADERSHIP = {
  title: "A message from our leadership",
  message: [ // SEED (wording); the client must approve it
    "Every project we take on is built on a foundation of sincerity, technical expertise and dedication.",
    "Our clients measure us by results. We are committed to engineering excellence, and to results that speak for themselves.",
  ],
  signers: [
    { name: "Md. Mustafa", role: "Founder & Managing Director" },
    { name: "Arfa Husain", role: "Managing Director" },
  ],
};

// Mission, vision and commitment: tabs with the timed amber bar
export type Statement = { tab: string; sub: string; text: string; more: string; photo: string; alt: string };
export const PURPOSE: Statement[] = [
  { tab: "Mission", sub: "Why we work", photo: "/photos/stock/about-mission-city.jpg", alt: "A city lit up in the evening",
    text: "To deliver superior solutions that enhance performance, ensure efficiency, and maximize operational capacity.", // marriotz.com
    more: "We specialize in executing turnkey electrification projects, built on a foundation of sincerity, technical expertise, and dedication." }, // marriotz.com
  { tab: "Vision", sub: "Where we are going", photo: "/photos/stock/about-vision-engineer.jpg", alt: "An engineer looking ahead in front of a power line tower",
    text: "To be the electrical contractor that industry, utilities and builders call first: for safe work, clean approvals and power switched on when promised.", // SEED (about.ts)
    more: "Growing from Pune across India, one well-built project at a time." }, // SEED
  { tab: "Commitment", sub: "What we promise", photo: "/photos/stock/about-commitment-engineer.jpg", alt: "An engineer in helmet and safety vest holding a checklist",
    text: "We are committed to engineering excellence and delivering results that speak for themselves.", // marriotz.com
    more: "Our commitment to excellence ensures optimal performance, efficiency, and long-term value for every client." }, // marriotz.com
];

// Values named on marriotz.com: "built on a foundation of sincerity, technical expertise, and dedication" and a
// "client-focused approach". The line under each is SEED.
export const VALUES = [
  { title: "Sincerity", photo: "/photos/stock/about-plans-on-site.jpg", alt: "Two men going over drawings at a site",
    text: "Straight answers on scope, cost and time, and the work done the way it was agreed." },
  { title: "Technical expertise", photo: "/photos/stock/about-expertise-meter-2.jpg", alt: "Testing a panel with a meter, in protective gloves",
    text: "Design, estimation and supervision done in-house, from LT panels to EHV lines." },
  { title: "Dedication", photo: "/photos/stock/about-site-worker.jpg", alt: "A worker in helmet and safety vest on a site",
    text: "A hard-working, experienced team that sees each job through to charging." },
  { title: "Client focus", photo: "/photos/stock/about-client-handshake.jpg", alt: "Two men shaking hands outside a building",
    text: "A professional approach, measured by the client's complete satisfaction." },
];

export const TEAM_GROUPS: { name: string; note: string; photo: string; alt: string; people: string[] }[] = [
  { name: "Projects and design", note: "Plans, designs, estimates and supervises each job", photo: "/projects/Khed-2.jpg", alt: "An engineer in a substation yard",
    people: ["Mr. Md. Shahid Jamal", "Mr. Thomas Fernandes", "Mr. Mahesh Warkade", "Mr. Akbar Ali"] },
  { name: "Site engineering", note: "Leads the work on site, day to day", photo: "/projects/Iljin-3.jpg", alt: "Two men working high on a line structure",
    people: ["Mr. Nurul Husain", "Mr. Vishal Tukaram Dhawale", "Mr. Surendar Maravi", "Mr. Rakesh Maravi"] },
  { name: "Fitters and electricians", note: "Erects, wires, terminates and tests", photo: "/photos/men-on-transformer.jpg", alt: "Fitters on top of a power transformer",
    people: ["Mr. Rakesh Warkade", "Mr. Rupesh Warkade", "Mr. Mangal Warkade", "Mr. Jalaluddin", "Mr. Vishwanath Dhurve", "Mr. Md Javed Ahmed", "Mr. Md Anwar Ansari", "Mr. Aashif Ansari"] },
];
