// Adler's four service pages, mapped to Marriotz's own service list (source/text/services.txt,
// docs/brief.md). Overview sentences are drawn from marriotz.com wording; capability lists are
// marriotz.com service names. Sectors follow docs/brief.md "Industries served".
export type Service = {
  slug: string;
  n: string;
  title: string;
  icon: "bolt" | "tower" | "panel" | "check";
  short: string; // card text
  overview: string;
  capabilities: string[];
  sectors: string[];
  banner: string; // photo for the page banner
  photo: string;
  facts: { k: string; v: string }[]; // the card's facts strip: only what marriotz.com states
};

export const SERVICES: Service[] = [
  {
    slug: "turnkey-electrical-projects",
    n: "01",
    title: "Turnkey Electrification Projects",
    icon: "bolt",
    short:
      "End-to-end turnkey electrification covering HT and LT systems: design, procurement, installation, testing and commissioning, managed by our own engineers.",
    overview:
      "One contractor for the complete electrical scope of your site. We handle planning, design and consultation, supply, installation, testing and commissioning for industrial units, commercial complexes and residential colonies, with in-house capability for every operation.",
    capabilities: [
      "Planning, design & consultation",
      "Lighting & load distribution systems",
      "Complete electrical infrastructure setup",
      "Rooftop commercial solar systems",
      "Earthing, earth pits & lightning arresters",
      "Testing, commissioning & handover",
    ],
    sectors: ["Factories & industrial parks", "Commercial complexes", "Residential colonies", "Hotels & showrooms"],
    banner: "/projects/Sliderbanner-2.jpg",
    photo: "/projects/services-5-15.jpg",
    facts: [{ k: "Systems", v: "HT and LT" }, { k: "Scope", v: "Design to handover" }, { k: "Sites", v: "Industry, commercial, residential" }],
  },
  {
    slug: "ehv-substations-and-lines",
    n: "02",
    title: "EHV Substations & Lines up to 220 kV",
    icon: "tower",
    short:
      "EHV substations, 132/22 kV LILO lines, bay extensions, tower lines and HT cable laying, built for reliable transmission and distribution.",
    overview:
      "Design, installation and commissioning of EHV substations and lines up to 220 kV: 132/22 kV LILO lines and substations, bay extensions, tower lines, 33/11 kV substations, ring main units, metering kiosks and HT cable excavation and laying.",
    capabilities: [
      "EHV and 33/11 kV substations with power transformers",
      "EHV lines up to 220 kV",
      "132/22 kV LILO line & substation",
      "Bay extension & feeder bays",
      "Ring main units & metering kiosks",
      "HT cable excavation & laying",
    ],
    sectors: ["Utility (MSEDCL)", "SEZ & industrial parks", "Wind power", "Large manufacturing plants"],
    banner: "/projects/Sliderbanner-4.jpg",
    photo: "/projects/services-5-1.jpg",
    facts: [{ k: "Voltage", v: "Up to 220 kV" }, { k: "Work", v: "LILO lines, bay extensions, 33/11 kV substations" }, { k: "For", v: "MSEDCL, SEZs, wind, industry" }],
  },
  {
    slug: "panels-bus-duct-automation",
    n: "03",
    title: "HT/LT Panels, Bus Duct & Automation",
    icon: "panel",
    short:
      "HT VCB panels up to 33 kV, PCC and MCC panels, bus duct up to 6300 A, relay and metering panels, capacitor banks, PLC and SCADA.",
    overview:
      "Design, supply and installation of HT and LT panels built to meet the highest safety and performance standards, with bus duct, cable trays and automation that give reliable power control for commercial, industrial and infrastructure sites.",
    capabilities: [
      "HT VCB panels up to 33 kV",
      "Power control centre (PCC), LT & HT",
      "Motor control centre (MCC)",
      "Bus duct up to 6300 A",
      "Relay, metering & PLC panels",
      "APFC panels, capacitor banks & PLC / SCADA",
    ],
    sectors: ["Factories & process plants", "Data centres", "IT, offices & telecom", "Infrastructure"],
    banner: "/projects/Sliderbanner-1.jpg",
    photo: "/projects/services-5-3.jpg",
    facts: [{ k: "HT panels", v: "VCB up to 33 kV" }, { k: "Bus duct", v: "Up to 6300 A" }, { k: "Control", v: "PLC and SCADA" }],
  },
  {
    slug: "approvals-and-liaisoning",
    n: "04",
    title: "Liaisoning, Approvals, Testing & Maintenance",
    icon: "check",
    short:
      "Load sanction, plan approval, electrical inspection and charging permission with MSEDCL, MSETCL, MIDC and PWD, then testing and commissioning.",
    overview:
      "We take your connection from application to switch-on: liaisoning with MSETCL, MSEDCL, MIDC and PWD for load sanction, plan approvals and charging permission, followed by pre-commissioning tests, electrical inspection and handover.",
    capabilities: [
      "New MSEDCL connection & load sanction",
      "Name, tariff & load changes",
      "Plan approval & CEIG inspection",
      "Charging permission",
      "Pre-commissioning testing",
      "Transformer maintenance & thermography",
    ],
    sectors: ["New industrial connections", "Load extensions", "Utility network works", "Housing & mixed-use"],
    banner: "/projects/Sliderbanner-3.jpg",
    photo: "/projects/project-services-7.JPG",
    facts: [{ k: "Authorities", v: "MSEDCL, MSETCL, MIDC, PWD" }, { k: "Covers", v: "Load sanction to charging permission" }, { k: "Then", v: "Testing and handover" }],
  },
];
