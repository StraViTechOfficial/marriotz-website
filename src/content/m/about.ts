// About page content. Laid out after adlercontracts.in/about, with Marriotz facts.
// Source: source/text/about-us.txt, home.txt, docs/brief.md. Lines marked SEED are written for
// the draft and listed in docs/seeded/about-quality-clients.md for the client to confirm.

export const ABOUT_INTRO = {
  title: "Powering Possibilities.", // SEED: heading kept from the reference layout; client to approve or replace
  text:
    "A turnkey electrical contractor with in-house capability for every operation, Marriotz delivers complete electrical and MEP solutions from ELV to EHV: design, consultancy, supply, installation, testing and commissioning of substations, transmission lines and power systems.",
};

export const MISSION =
  "To deliver superior solutions that enhance performance, ensure efficiency, and maximize operational capacity."; // marriotz.com
export const VISION =
  "To be the electrical contractor industry, utilities and builders call first: for safe work, clean approvals and power switched on when promised."; // SEED

// "Why choose Marriotz" on marriotz.com: four reasons, used as the four pillars.
export const PILLARS = [
  { icon: "bolt", title: "Reliability", text: "End-to-end electrification services for homes, businesses and industries, from load sanction to handover." },
  { icon: "award", title: "Quality", text: "Our skilled engineers ensure seamless installation, timely delivery and long-term reliability on every system we build." },
  { icon: "sun", title: "Solar", text: "Advanced rooftop solar solutions that reduce energy bills and put clean power on factories, offices and homes." },
  { icon: "wind", title: "Sustainability", text: "A commitment to building greener communities with clean and renewable energy alongside conventional supply." },
] as const;

export const APART = [
  "In-house capability for every operation, design to commissioning",
  "Approvals handled with MSEDCL, MSETCL, MIDC and PWD",
  "ELV to EHV scope, with transmission lines up to 220 kV",
  "Turnkey work for industry, utilities, offices and housing",
  "Sincerity, technical expertise and dedication on every site",
];

export const DIFFERENTIATORS = [
  { icon: "bolt", title: "Turnkey Electrification", text: "One contractor for planning, design, supply, installation, testing and commissioning of HT and LT systems." },
  { icon: "file", title: "Approvals & Liaisoning", text: "Load sanction, plan approval, electrical inspection and charging permission with the utility and authorities." },
  { icon: "tower", title: "EHV Substations & Lines", text: "Substations, EHV tower lines up to 220 kV, LILO and bay extensions, from survey to charging." },
  { icon: "users", title: "Experienced Team", text: "60+ engineers, supervisors and electricians, with 18 named specialists leading design and site work." },
  { icon: "sun", title: "Solar & Automation", text: "Rooftop commercial solar, PLC and SCADA control panels, built and commissioned by the same team." },
] as const;

export const GUARANTEE = {
  eyebrow: "Our commitment",
  title: "Tested Before Handover", // SEED
  text: "Every installation is tested for insulation, earthing and protection before it is charged and handed to the client.",
  foot: "Inspection support included", // SEED
};

export const FRAMEWORKS = [
  {
    chip: "Tested before handover", // SEED
    title: "Quality Framework",
    image: "/photos/bus-duct.jpg",
    points: ["Project-specific quality plans", "Approved makes and drawings", "Stage inspection on site", "Testing before charging"],
  },
  {
    chip: "Permit-to-work", // SEED
    title: "Safety Framework",
    image: "/img/about/worker-ppe.jpg",
    points: ["Site-specific safety plans", "Permit-to-work & lockout", "PPE for every crew member", "Daily toolbox talks"],
  },
];

export const TRAINING = {
  eyebrow: "Skilled crews", // SEED
  title: "Skill & Safety Training",
  chip: "Toolbox talk before work", // SEED
  photos: [
    { src: "/img/about/height-work.jpg", label: "Work at height & harnessing" },
    { src: "/photos/unloading-transformer.jpg", label: "Transformer rigging & lifting" },
    { src: "/img/about/electrician-panel.jpg", label: "PPE & electrical isolation" },
  ],
  items: [
    "Electrical safety & HT rules",
    "PPE for construction",
    "Harnessing for work at height",
    "First aid & electric shock response",
    "Crane & rigging coordination",
    "Testing & commissioning practice",
  ],
};
