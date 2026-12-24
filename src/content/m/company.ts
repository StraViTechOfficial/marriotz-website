// Company facts for the v2 site. Source: marriotz.com (source/text/*). Anything marked SEED is
// placeholder written for the draft and is listed in docs/seeded.md for the client to confirm.

export const COMPANY = {
  name: "Marriotz Electromech & Engineering Projects",
  short: "Marriotz",
  abbr: "MEEP",
  tagline: "Government Licensed Turnkey Electrical Contractors & Suppliers", // as marriotz.com: "leading Turnkey Electrical Contractors"
  scope: "EHV to ELV, up to 220 kV", // marriotz.com: "ELV to EHV systems", "EHV lines up to 220 KV"
  city: "Pune",
  state: "Maharashtra",
  founder: "Mr. Md. Mustafa", // Founder & Managing Director
  founderRole: "Founder & Managing Director",
  gstin: "GSTIN to be confirmed", // SEED
  summary:
    "Marriotz Electromech & Engineering Projects is engaged in design, consultancy, supply, installation, testing and commissioning of a wide range of electrical systems, from EHV to ELV, substations and transmission lines. The firm has in-house capability for all operations.",
};

export const CONTACT = {
  phones: [
    { text: "+91 89287 71438", href: "tel:+918928771438" },
    { text: "+91 96735 66028", href: "tel:+919673566028" },
  ],
  emails: [
    { text: "projects@marriotz.com", href: "mailto:projects@marriotz.com" },
    { text: "marriotzelectromech@gmail.com", href: "mailto:marriotzelectromech@gmail.com" },
  ],
  // Opens a chat with the first line already typed. Number on WhatsApp: confirmed by the founder, 24 Dec
  whatsapp: `https://wa.me/918928771438?text=${encodeURIComponent("Hello Marriotz, I would like to discuss an electrical project.")}`,
  address: [
    "Office No. 14, Metro 9 Business Centre",
    "Plot No. LC 1, Sector No. 38, Opp. Park Street",
    "Rahatani, Pune 411017, Maharashtra",
  ],
  mapQuery: "Metro 9 Business Centre, Rahatani, Pune 411017",
  hours: "Mon to Sat, 9:30 am to 6:30 pm", // SEED
};

// Figures as marriotz.com states them.
export const FIGURES = [
  { value: "15", unit: "+", label: "Years of experience" },
  { value: "46", unit: "+", label: "Projects completed" },
  { value: "45", unit: "+", label: "Happy customers" },
  { value: "220", unit: "kV", label: "EHV line scope" },
] as const;

export const NAV = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Gallery", href: "/gallery" },
  { label: "Quality & Safety", href: "/quality-safety" },
  { label: "Clients", href: "/clients" },
] as const;

export const PROFILE_PDF = "#"; // SEED: company profile PDF not supplied yet
