// Contact details as marriotz.com gives them. WhatsApp on the main mobile number is assumed: client to confirm.
export const PHONE = { href: "tel:+918928771438", text: "+91 89287 71438" };
export const EMAIL = { href: "mailto:projects@marriotz.com", text: "projects@marriotz.com" };
export const WHATSAPP = "https://wa.me/918928771438";
// Until the enquiry form is built (section 11), "Get a quote" opens an email.
export const QUOTE = "mailto:projects@marriotz.com?subject=Quote%20request";
export const LINKS = [
  ["Services", "/#services"],
  ["Projects", "/#projects"],
  ["Industries", "/#industries"],
  ["About", "/#about"],
  ["Contact", "/#contact"],
] as const;
// The four groups in docs/brief.md. Section 5 gives each card the matching id.
export const SERVICES = [
  { name: "Approvals", href: "/#approvals", text: "Load sanction, plan approval, electrical inspection and charging permission" },
  { name: "Bringing power in", href: "/#power-in", text: "EHV substations, lines, LILO, bay extension, HT cable and ring main units" },
  { name: "Power inside the site", href: "/#power-inside", text: "Transformers, HT and LT panels, bus duct, cable trays, lighting and earthing" },
  { name: "Solar and automation", href: "/#solar-automation", text: "Rooftop solar, PLC and SCADA, control panels" },
] as const;
