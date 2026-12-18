// Adler's "Licences & credentials" cards. Marriotz's licence and registration numbers are NOT on
// marriotz.com: every number below is a placeholder for the client to supply (docs/seeded/home.md).
// Never replace them with made-up numbers.
export type Credential = { icon: string; issuer: string; title: string; number: string; detail: string; verify: string };

export const CREDENTIALS: Credential[] = [
  {
    icon: "award",
    issuer: "Government of Maharashtra",
    title: "Electrical Contractor Licence",
    number: "Licence No. to be confirmed",
    detail: "HT and LT electrical installation works · Validity to be confirmed",
    verify: "Copy on request",
  },
  {
    icon: "check",
    issuer: "Government of Maharashtra",
    title: "Electrical Supervisor Certificate",
    number: "Certificate No. to be confirmed",
    detail: "Licensed supervision on every site · Validity to be confirmed",
    verify: "Copy on request",
  },
  {
    icon: "file",
    issuer: "Ministry of MSME, Govt of India",
    title: "Udyam (MSME) Registration",
    number: "Udyam No. to be confirmed",
    detail: "Electrical installation and contracting services",
    verify: "Copy on request",
  },
  {
    icon: "shield",
    issuer: "Goods and Services Tax Portal",
    title: "GSTIN Registration",
    number: "GSTIN to be confirmed",
    detail: "Regular taxpayer · Maharashtra",
    verify: "Copy on request",
  },
];

// The wide strip under the cards: statutory approvals Marriotz has obtained (marriotz.com project texts).
// `text` alternates plain and bold (client name) parts.
export const APPROVALS_STRIP = {
  title: "MSEDCL / MSETCL / MIDC / PWD Approvals Secured",
  text: [
    "We have obtained load sanction, technical approvals and charging permission for major HV installations, including ",
    "Nipro India",
    "'s 132 kV substation at Shirwal and the 33 kV and 22 kV lines of ",
    "Lenzing Modi India",
    ", Patalganga.",
  ],
  chip: "Statutory Compliance",
};
