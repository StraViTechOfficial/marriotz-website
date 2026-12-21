// How a Marriotz job runs: six stages in the trade's own terms (docs/plan-home-v3.1.md, 4a). Stage names and
// activities follow how EPC and electrical contractors describe delivery, and the Maharashtra approval path
// (research/03). Items the client must confirm are listed in docs/plan.md: in-house protection studies,
// inspection at makers' works, MSETCL connectivity handled by Marriotz, own test instruments, as-built file.
export type Stage = { n: string; name: string; summary: string; work: string[]; receives: string };

export const PROCESS_INTRO =
  "Every job runs through the same six stages, from load assessment to energisation, with approvals handled alongside the engineering.";

export const STAGES: Stage[] = [
  {
    n: "01",
    name: "Load study and feasibility",
    summary: "We fix the load, the supply voltage and the point of supply before any design starts.",
    work: ["Site survey and audit of the existing installation", "Maximum demand and contract demand", "Choice of supply voltage", "Route and right-of-way survey"],
    receives: "Load schedule and preliminary SLD",
  },
  {
    n: "02",
    name: "Design and engineering",
    summary: "Detailed electrical design, prepared for the utility and the Electrical Inspector.",
    work: ["SLD, GA and layout drawings", "Cable and equipment sizing, fault level and voltage drop", "Earthing and lightning protection design", "Protection coordination and BOQ"],
    receives: "Approved SLD, drawings and BOQ",
  },
  {
    n: "03",
    name: "Approvals and liaisoning",
    summary: "Applications, sanctions and drawing approvals with MSEDCL, MSETCL, MIDC and PWD.",
    work: ["New connection, load sanction or load enhancement", "MSETCL connectivity and bay approval for EHV work", "CEIG / Electrical Inspector drawing approval", "MIDC, PWD and road-crossing permissions"],
    receives: "Load sanction and approved drawings",
  },
  {
    n: "04",
    name: "Procurement and inspection",
    summary: "Equipment bought to the approved specifications and checked before it leaves the works.",
    work: ["Vendor drawing approval", "Approved makes only", "Inspection with routine test certificates", "Expediting and delivery to site"],
    receives: "Inspected equipment with test certificates",
  },
  {
    n: "05",
    name: "Installation and erection",
    summary: "Site work to the approved drawings, with the utility supervising its part.",
    work: ["Foundations, earth mat and earth pits", "Tower erection and stringing, or HT cable laying and jointing", "Transformer, HT/LT panel, RMU and bus duct erection", "Cabling and terminations"],
    receives: "Installation complete to approved drawings",
  },
  {
    n: "06",
    name: "Testing, commissioning and charging",
    summary: "Pre-commissioning tests, the Inspector's inspection, then charging and handover.",
    work: ["IR, ratio, BDV, relay secondary injection and earth resistance tests", "Electrical Inspector's inspection and charging permission", "Utility metering and charging", "Handover of test reports and as-built drawings"],
    receives: "Charging permission, test reports and as-built drawings",
  },
];

// Home "How a project runs" cards (founder-approved mock-up by STITCH-DESIGNER, 19 Dec 2026: site-factory/builds/
// marriotz-home/stage-panel/final.html). Shortened from STAGES above; the dropped detail (fault level and voltage
// drop, relay secondary injection, earth resistance, jointing) belongs on the service pages. "Handover to your team"
// is STITCH's wording. The client-confirmation items above still apply.
export type HomeStage = { name: string; points: string[]; receives: string };
export const HOME_STAGES: HomeStage[] = [
  { name: "Load study and feasibility", points: ["Site survey and audit of the existing installation", "Maximum demand and contract demand", "Choice of supply voltage", "Route and right-of-way survey"], receives: "Load schedule and preliminary SLD" },
  { name: "Design and engineering", points: ["SLD, GA and layout drawings", "Cable and equipment sizing", "Earthing and lightning protection", "Protection coordination and BOQ"], receives: "Approved SLD, drawings and BOQ" },
  { name: "Approvals and liaisoning", points: ["New connection, load sanction or enhancement", "MSETCL connectivity and bay approval", "CEIG / Electrical Inspector drawing approval", "MIDC, PWD and road-crossing permissions"], receives: "Load sanction and approved drawings" },
  { name: "Procurement and inspection", points: ["Vendor drawing approval", "Approved makes only", "Inspection with test certificates", "Delivery to site"], receives: "Inspected equipment with test certificates" },
  { name: "Installation and erection", points: ["Foundations, earth mat and earth pits", "Tower stringing or HT cable laying", "Transformer, panels, RMU and bus duct", "Cabling and terminations"], receives: "Installation complete to approved drawings" },
  { name: "Testing, commissioning and charging", points: ["IR, ratio, BDV, relay and earth tests", "Electrical Inspector’s inspection", "Utility metering and charging", "Handover to your team"], receives: "Charging permission, test reports and as-built drawings" },
];
