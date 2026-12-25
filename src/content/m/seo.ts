// What search engines and link previews read, apart from the words on the pages themselves. Rules: docs/seo.md.
// Titles and descriptions were agreed with Irfan (docs/seeded/seo-content.md); " | Marriotz" is added to every title but Home's.
import { SERVICE_PAGES } from "./service-pages";
import type { Project } from "./projects";

/** One name everywhere: site, Google listing, directories. */
export const SITE_NAME = "Marriotz";
export const ALSO_KNOWN_AS = ["Marriotz Electromech & Engineering Projects", "MEEP"];

/** The company's own profiles (LinkedIn, Facebook, Instagram, YouTube): full addresses, once the client gives them. */
export const SAME_AS: string[] = [];

/** Marriotz's listing on Google Maps, the one the contact page shows. */
export const GOOGLE_LISTING = "https://www.google.com/maps?cid=11839823102170653776";

export type PageSeo = {
  title: string;
  description: string;
  crumb: string; // its name in the breadcrumb
  photo: string; // on the share image
  updated: string; // the day its words or photos last changed; goes into the sitemap. Change it when they change
};

export const PAGES = {
  "/": {
    title: "Marriotz | HT/LT Electrical Contractor in Pune, All India",
    description: "Government licensed turnkey electrical contractor and supplier in Pune: HT/LT work, substations up to 220 kV, panels and MSEDCL liaisoning. Sites across India.",
    crumb: "Home", photo: "/photos/switchyard.jpg", updated: "2026-12-24",
  },
  "/about": {
    title: "Electrical Company in Pune: HT/LT & Substations",
    description: "Marriotz is a government licensed electrical company in Pune: HT/LT systems, substations up to 220 kV, panels and MSEDCL liaisoning. Meet the team of 60+.",
    crumb: "About", photo: "/photos/stock/about-yard.jpg", updated: "2026-12-24",
  },
  "/services": {
    title: "Electrical Services: Substations, Panels, MSEDCL",
    description: "Electrical services across India: HT/LT systems, substations and lines up to 220 kV, LT, PCC, MCC and APFC panels, MSEDCL liaisoning, approvals and testing.",
    crumb: "Services", photo: "/photos/stock/svc-turnkey-transformer.jpg", updated: "2026-12-24",
  },
  "/projects": {
    title: "Electrical Projects: Substations, Lines & Panels",
    description: "Electrical projects by Marriotz across Maharashtra: 132 kV and 33/11 kV substations, transmission and 33 kV lines, transformers, panels and MSEDCL works.",
    crumb: "Projects", photo: "/photos/stock/proj-head-substation.jpg", updated: "2026-12-25",
  },
  "/gallery": {
    title: "Electrical Work Photos: Substations & Panels",
    description: "Photos of the kinds of electrical work Marriotz does: switchyards, transformers, HT and LT panels, cable trays and overhead lines.",
    crumb: "Gallery", photo: "/photos/stock/gal-transformer-pole.jpg", updated: "2026-12-24",
  },
  "/quality-safety": {
    title: "Electrical Testing, Quality & Safety",
    description: "How Marriotz tests transformers, HT cables, panels and earthing before power goes on: megger, BDV, relay and earth resistance tests, plus safety on site.",
    crumb: "Quality & Safety", photo: "/photos/stock/qual-transformer-bushings.jpg", updated: "2026-12-24",
  },
  "/clients": {
    title: "Industrial Electrical Contractor: Our Clients",
    description: "Factories, IT offices, builders and MSEDCL: the clients Marriotz has worked for across Maharashtra, including Nipro, Capgemini and Tata Communications.",
    crumb: "Clients", photo: "/photos/stock/cli-line-poles-mohali.jpg", updated: "2026-12-25",
  },
  "/contact": {
    title: "Contact Us: Get an Electrical Work Quotation",
    description: "Call +91 89287 71438 or send your site details for a quotation: substations, HT/LT work, panels, MSEDCL approvals or testing. Office in Rahatani, Pune.",
    crumb: "Contact", photo: "/photos/stock/con-quotation.jpg", updated: "2026-12-24",
  },
  "/privacy-policy": {
    title: "Privacy Policy",
    description: "What Marriotz does with the details you send through this website, by phone, email or WhatsApp: what we keep, why, who sees it and how to have it deleted.",
    crumb: "Privacy policy", photo: "/photos/switchyard.jpg", updated: "2026-12-24",
  },
} satisfies Record<string, PageSeo>;
export type PagePath = keyof typeof PAGES;

/** The four service pages: share photo and last change. Their words are in service-pages.ts. */
export const SERVICE_SEO: Record<string, { photo: string; updated: string }> = {
  "turnkey-electrical-projects": { photo: "/photos/stock/home-service-turnkey.jpg", updated: "2026-12-24" },
  "ehv-substations-and-lines": { photo: "/photos/stock/svc-card-blue-sky.jpg", updated: "2026-12-24" },
  "panels-bus-duct-automation": { photo: "/photos/stock/svc-panel-hall.jpg", updated: "2026-12-24" },
  "approvals-and-liaisoning": { photo: "/photos/stock/svc-load-papers.jpg", updated: "2026-12-24" },
};
export const serviceTitle = (slug: string) => { const p = SERVICE_PAGES.find((x) => x.slug === slug)!; return p.seoTitle ?? p.name; };

/** Projects changed together (wording of 23 Dec). When one changes later, give it its own day here. */
export const PROJECTS_UPDATED = "2026-12-24";
export const PROJECT_UPDATED: Record<string, string> = { "md-india-mundhwa": "2026-12-25", "efc-limited": "2026-12-25" };

/** A project's share photo: the first photo on its page (stock ones are representative, not from the job). None: the page shares the Projects image. */
const JOB_PHOTO: Record<string, string> = {
  "khed-sez": "/projects/about-18-1.jpg",
  "md-india-mundhwa": "/photos/efc/office-floor.jpg",
  "tata-communications": "/photos/stock/proj-ht-insulators.jpg",
  "evio-cummins-nipro": "/photos/stock/proj-orange-insulators.jpg",
  "walchandnagar": "/photos/stock/proj-power-yard.jpg",
  "iljin-kesurdi": "/photos/stock/proj-yard-equipment.jpg",
  "white-hills": "/photos/stock/proj-ht-isolators.jpg",
  "linear-mulshi": "/photos/stock/proj-linear-mulshi.jpg",
  "dct-global": "/projects/dc-2.jpg",
  "merlin-bhingarwala": "/photos/stock/proj-bengaluru-flats.jpg",
  "accurate-ambernath": "/photos/stock/proj-line-pole-sky.jpg",
  "aryan-enterprises": "/photos/stock/proj-breaker-row.jpg",
  "jyoti-nagar-road": "/photos/stock/proj-substation-sky.jpg",
  "orbittal-electromech": "/photos/stock/proj-transformer.jpg",
  "sms-vasai": "/photos/stock/proj-sms-vasai.jpg",
  "india-bulls": "/photos/stock/proj-mumbai-tower.jpg",
  "shri-mahavir-akola": "/photos/stock/proj-transformer-close.jpg",
  "bramha-multicon": "/photos/stock/proj-pune-flats.jpg",
  "msedcl-rastapeth": "/photos/stock/proj-cables-down-pole.jpg",
  "hyatt-pune": "/photos/stock/proj-hotel-lights.jpg",
  "tech-mahindra": "/photos/stock/proj-hyderabad-tech-park.jpg",
  "stani-enterprises": "/photos/stock/proj-outdoor-boxes.jpg",
  "msedcl-infra": "/photos/stock/proj-msedcl-infra.jpg",
  "sm-power-chinchwad": "/photos/stock/proj-distribution-board.jpg",
  "sharayu-toyota": "/photos/stock/proj-ceiling-lights.jpg",
  "nipro-shirwal": "/photos/stock/proj-tower-below.jpg",
  "ahura-punawale": "/photos/stock/proj-hazaribagh-flats.jpg",
  "ts-wind-satara": "/photos/stock/proj-gujarat-windmill.jpg",
  "marvel-viman-nagar": "/photos/stock/proj-mumbai-highrise.jpg",
  "dy-power-chakan": "/photos/stock/proj-double-line.jpg",
  "capgemini-hinjewadi": "/photos/stock/proj-office-lights.jpg",
  "prakash-ratnagiri": "/photos/stock/proj-prakash-ratnagiri.jpg",
  "flip-spaces": "/photos/stock/proj-control-box.jpg",
  "shanti-construction": "/projects/SHANTI-2.jpg",
};
export const projectShot = (p: Project): string | undefined => JOB_PHOTO[p.slug];

/** File of a page's share image in public/og, made by tools/og.mjs. */
export const ogName = (path: string) => (path === "/" ? "home" : path.slice(1).replace(/\//g, "-"));
