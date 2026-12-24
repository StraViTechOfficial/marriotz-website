// Quality & Safety page (v3, 19 Dec 2026). marriotz.com says almost nothing about quality or safety, so this page
// is SEED except the team facts (Mr. Mahesh Warkade, Supervision Head HT/LT & Substation, 14 years; our-team.txt).
// The tests are standard pre-commissioning practice (research/04); the client confirms which they carry out.
// The three checks follow research/03 (Electrical Inspectorate under the Energy Department, never "under PWD").
// No certificate, licence class, incident figure or time limit is claimed. Logged in docs/seeded/about-quality-clients.md.

export const Q_HEAD = {
  title: "Electrical testing, quality and safety",
  lead: "Our engineers test every installation before power goes on. For HT supply, the utility also checks the connection and the Electrical Inspector (CEIG) inspects the work. On site, crews work under a permit with a supervisor present.",
  photo: { src: "/photos/men-on-transformer.jpg", alt: "Marriotz crew in helmets on a distribution transformer set on its plinth" },
};

export type Kit = { name: string; photo: string; alt: string; tests: string[]; record: string };
export const TESTS: Kit[] = [
  {
    name: "Transformer",
    photo: "/projects/Khed-3.jpg",
    alt: "Power transformer in the Khed SEZ substation yard",
    tests: [
      "Insulation resistance (megger) test and polarisation index",
      "Turns ratio test and vector group test",
      "Winding resistance test",
      "Oil breakdown voltage (BDV) test",
      "Magnetising current and magnetic balance test",
      "Buchholz relay, oil and winding temperature trips",
    ],
    record: "Transformer test report",
  },
  {
    name: "HT cable",
    photo: "/photos/cable-trench.jpg",
    alt: "Two HT cables laid along a trench in red soil",
    tests: [
      "Insulation resistance (megger) test before and after the high-voltage test",
      "High-voltage (hipot) test of the insulation, as specified",
      "Conductor continuity and phasing",
      "Joints and terminations checked before backfilling",
    ],
    record: "Cable test report",
  },
  {
    name: "HT panels & VCB",
    photo: "/projects/EVIO-4.jpg",
    alt: "Row of HT panels in a switch room",
    tests: [
      "Insulation resistance of breakers and busbars",
      "Breaker contact resistance test",
      "Breaker timing test: closing and opening",
      "Relay testing by injection, and trip checks",
      "CT and PT testing: ratio and polarity",
      "Interlocks and control wiring",
    ],
    record: "Panel and relay test report",
  },
  {
    name: "Earthing",
    photo: "/projects/orbittal-Alfa-3.jpg",
    alt: "Earth mat conductors laid in a grid in the soil before backfilling",
    tests: [
      "Earth resistance test of each earth pit and the earth mat",
      "Continuity of every equipment earth connection",
      "Lightning protection down conductors and joints",
    ],
    record: "Earth resistance record",
  },
  {
    name: "LT panels & bus duct",
    photo: "/photos/bus-duct.jpg",
    alt: "LT panels in a plant room with bus duct running overhead",
    tests: [
      "Insulation resistance of busbars and outgoing feeders",
      "Tightness of bolted busbar joints",
      "Breaker trip settings",
      "Phase sequence and earth continuity",
    ],
    record: "LT panel and bus duct test report",
  },
];

export const CHECKS = [
  { who: "Marriotz", what: "Our tests", text: "Our engineers test each piece of equipment and the complete installation, and sign the test reports." },
  { who: "Electrical Inspector (CEIG)", what: "Electrical inspection", text: "For HT supply, the Inspector approves the drawings, inspects the finished installation and issues the charging permission." },
  { who: "MSEDCL or MSETCL", what: "Utility checks", text: "The utility tests the metering and checks the connection on its side before it supplies power." },
];

export const SAFETY = {
  // Stock photo, until the client sends one of a crew in full PPE
  photo: { src: "/img/about/electrician-panel.jpg", alt: "An electrician in a helmet, safety glasses and gloves working on a meter" },
  points: [
    { title: "Permit to work and lockout (LOTO)", text: "No circuit is touched until it is isolated, locked, tested dead and earthed, under a written permit." },
    { title: "Toolbox talk", text: "A short briefing on the day's tasks and hazards before work starts." },
    { title: "Work at height and lifting", text: "Harnesses tied off on towers and poles; a lifting plan for every transformer and panel." },
    { title: "Protective equipment (PPE)", text: "Helmets, safety shoes, insulated gloves and harnesses, checked before use." },
  ],
  supervisor: { name: "Mahesh Warkade", role: "Supervision Head, HT/LT & Substation", years: "14 years" },
};

export const HANDOVER = [
  { doc: "Electrical test reports", note: "Signed, for every piece of equipment" },
  { doc: "As-built drawings", note: "Single-line diagram and layouts as installed" },
  { doc: "Charging permission", note: "For HT supply, issued by the Electrical Inspector (CEIG)" },
  { doc: "Makers' test certificates", note: "For transformers, panels and cables" },
  { doc: "Operation and maintenance manuals", note: "From each equipment maker" },
];
