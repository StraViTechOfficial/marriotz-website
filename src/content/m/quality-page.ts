// Quality & Safety page (v3, 19 Dec 2026). marriotz.com says almost nothing about quality or safety, so this page
// is SEED except the team facts (Mr. Mahesh Warkade, Supervision Head HT/LT & Substation, 14 years; our-team.txt).
// The tests are standard pre-commissioning practice (research/04); the client confirms which they carry out.
// The three checks follow research/03 (Electrical Inspectorate under the Energy Department, never "under PWD").
// No certificate, licence class, incident figure or time limit is claimed. Logged in docs/seeded/about-quality-clients.md.

export const Q_HEAD = {
  title: "Electrical testing, quality and safety",
  lead: "Our engineers test every installation before power goes on. For HT supply, the utility also checks the connection and the Electrical Inspector (CEIG) inspects the work. On site, crews work under a permit with a supervisor present.",
  photo: { src: "/photos/stock/qual-panel-engineer.jpg", alt: "An engineer in a helmet, gloves and safety glasses checking an electrical cabinet" },
};

export type Kit = { name: string; photo: string; alt: string; tests: string[]; record: string };
export const TESTS: Kit[] = [
  {
    name: "Transformer",
    photo: "/photos/stock/qual-transformer-bushings.jpg",
    alt: "Bushings on top of a power transformer under a blue sky",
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
    photo: "/photos/stock/qual-ht-cable-prep.jpg",
    alt: "Gloved hands preparing the end of a high-voltage cable in a trench",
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
    photo: "/photos/stock/qual-ht-panels-breaker.jpg",
    alt: "A row of HT panels with a circuit breaker pulled out on its trolley",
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
    photo: "/photos/stock/qual-earth-rod.jpg",
    alt: "Green and yellow earth wire clamped to an earth rod in the ground",
    tests: [
      "Earth resistance test of each earth pit and the earth mat",
      "Continuity of every equipment earth connection",
      "Lightning protection down conductors and joints",
    ],
    record: "Earth resistance record",
  },
  {
    name: "LT panels & bus duct",
    photo: "/photos/stock/qual-busbar-meter.jpg",
    alt: "A gloved hand and a clamp meter at the busbars of an LT panel",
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
  photo: { src: "/photos/stock/qual-harness.jpg", alt: "A worker in a helmet and full-body harness on a ladder" },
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
