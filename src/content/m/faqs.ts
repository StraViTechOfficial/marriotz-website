// FAQ answers, written from marriotz.com facts (services, projects, figures, contact). Listed in docs/seeded/home.md.
import type { FaqItem } from "@/components/forms/Faq";

export const FAQS: FaqItem[] = [
  {
    q: "What industries do you work in?",
    a: "Factories and industrial parks, power utilities such as MSEDCL, IT offices and telecom, data centres, housing and mixed-use projects, hotels and showrooms, and wind power. Clients include Nipro India, Iljin Global, Tata Communications, Capgemini and Lenzing Modi.",
  },
  {
    q: "What voltage levels do you support?",
    a: "From EHV to ELV: EHV lines up to 220 kV, 132/22 kV and 33/11 kV substations, HT VCB panels up to 33 kV, and LT and ELV systems.",
  },
  {
    q: "Do you handle complete turnkey projects?",
    a: "Yes. We take the full electrical scope: planning, design and consultation, supply, installation, testing and commissioning, with in-house capability for every operation.",
  },
  {
    q: "Do you provide testing and commissioning?",
    a: "Yes. Every installation is tested before handover, with pre-commissioning tests on transformers, panels, cables and earthing, followed by commissioning and statutory documentation.",
  },
  {
    q: "Can you get a new MSEDCL connection, the approvals and charging permission?",
    a: "Yes. We handle the liaisoning (also written as liasoning) with MSEDCL, MSETCL, MIDC, PWD and the Electrical Inspector (CEIG): new connections, load sanction, plan approval, CEIG inspection and charging permission, and name, tariff and load changes. We did this for Nipro India's 132 kV substation at Shirwal.",
  },
  {
    q: "Can you work from BOQs and drawings provided by consultants?",
    a: "Yes. Send us the BOQ, single-line diagram or drawings. Our design and estimation team reviews them, prepares the estimate and executes to the approved design.",
  },
  {
    q: "Where do you work?",
    a: "We are based in Rahatani, Pune, and take on work anywhere in India. Our completed projects are across Maharashtra: in and around Pune (Hinjewadi, Chinchwad, Bhosari, Chakan, Rajgurunagar, Hadapsar, Rastapeth and Viman Nagar), and in Satara, Raigad, Palghar, Thane, Ratnagiri, Akola and Mumbai, and outside the state in Chennai.",
  },
];

// Home FAQ (home3/Faq.tsx): the same facts, ordered by what buyers ask first (research, 19 Dec), "industries" folded
// into voltage, and "How do we start?" added. Each answer points to the page that shows it. Nothing here goes beyond
// what marriotz.com states (no prices, timelines or licence numbers).
export type HomeFaq = { q: string; a: string; link?: { href: string; text: string } };
export const HOME_FAQ: HomeFaq[] = [
  {
    q: "Do you take complete turnkey projects?",
    a: "Yes. We take the full electrical scope: planning, design and consultation, supply, installation, testing and commissioning, with in-house capability for every operation.",
    link: { href: "/services/turnkey-electrical-projects", text: "Turnkey electrical projects" },
  },
  {
    q: "Can you get a new MSEDCL connection, the approvals and charging permission?",
    a: "Yes. We handle the liaisoning (also written as liasoning) with MSEDCL, MSETCL, MIDC, PWD and the Electrical Inspector (CEIG): new connections, load sanction, plan approval, CEIG inspection and charging permission, and name, tariff and load changes. We did this for Nipro India's 132 kV substation at Shirwal.",
    link: { href: "/services/approvals-and-liaisoning", text: "Approvals and liaisoning" },
  },
  {
    q: "What voltage levels and sites do you work on?",
    a: "From EHV to ELV: EHV lines up to 220 kV, 132/22 kV and 33/11 kV substations, HT VCB panels up to 33 kV, and LT and ELV systems. For factories and industrial parks, utilities such as MSEDCL, IT offices and data centres, housing, hotels and wind power.",
    link: { href: "/services/ehv-substations-and-lines", text: "Substations and lines" },
  },
  {
    q: "Can you work from BOQs and drawings provided by consultants?",
    a: "Yes. Send us the BOQ, single-line diagram or drawings. Our design and estimation team reviews them, prepares the estimate and executes to the approved design.",
    link: { href: "/contact", text: "Send your drawings" },
  },
  {
    q: "What testing is done before handover?",
    a: "Every installation is tested before handover, with pre-commissioning tests on transformers, panels, cables and earthing, followed by commissioning and statutory documentation.",
    link: { href: "/quality-safety", text: "Quality and safety" },
  },
  {
    q: "Where do you work?",
    a: "We are based in Rahatani, Pune, and take on work anywhere in India. Our completed projects are across Maharashtra: in and around Pune (Hinjewadi, Chinchwad, Bhosari, Chakan, Rajgurunagar, Hadapsar, Rastapeth and Viman Nagar), and in Satara, Raigad, Palghar, Thane, Ratnagiri, Akola and Mumbai, and outside the state in Chennai.",
    link: { href: "/projects", text: "All projects" },
  },
  {
    q: "How do we start?",
    a: "Call or email us with the single-line diagram or BOQ, the load you need and the site location. Our design and estimation team reviews them and comes back with the estimate.",
  },
  {
    q: "Do you maintain transformers and HT panels after handover?",
    a: "Yes. We do transformer maintenance and oil filtration, thermography testing with reports, and servicing of HT VCB panels, RMUs and breakers, for sites we built and for existing installations.",
    link: { href: "/services/approvals-and-liaisoning", text: "Liaisoning, approvals and testing" },
  },
];
