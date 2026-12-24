// What search engines and link previews read, apart from the words on the pages themselves. Rules: docs/seo.md.
// Titles and descriptions were agreed with Irfan (docs/seeded/seo-content.md); " | Marriotz" is added to every title but Home's.
import { SHOTS } from "./gallery";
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
    crumb: "About", photo: "/photos/unloading-transformer.jpg", updated: "2026-12-24",
  },
  "/services": {
    title: "Electrical Services: Substations, Panels, MSEDCL",
    description: "Electrical services across India: HT/LT systems, substations and lines up to 220 kV, LT, PCC, MCC and APFC panels, MSEDCL liaisoning, approvals and testing.",
    crumb: "Services", photo: "/photos/yard-control-room.jpg", updated: "2026-12-24",
  },
  "/projects": {
    title: "Electrical Projects: Substations, Lines & Panels",
    description: "Electrical projects by Marriotz across Maharashtra: 132 kV and 33/11 kV substations, transmission and 33 kV lines, transformers, panels and MSEDCL works.",
    crumb: "Projects", photo: "/projects/about-18-1.jpg", updated: "2026-12-24",
  },
  "/gallery": {
    title: "Electrical Project Photos: Substations & Panels",
    description: "Photos of Marriotz electrical work: switchyards, transformers, HT and LT panels, cable trays, earthing and overhead lines, with the client and place.",
    crumb: "Gallery", photo: "/projects/EVIO-3.jpg", updated: "2026-12-24",
  },
  "/quality-safety": {
    title: "Electrical Testing, Quality & Safety",
    description: "How Marriotz tests transformers, HT cables, panels and earthing before power goes on: megger, BDV, relay and earth resistance tests, plus safety on site.",
    crumb: "Quality & Safety", photo: "/photos/men-on-transformer.jpg", updated: "2026-12-24",
  },
  "/clients": {
    title: "Industrial Electrical Contractor: Our Clients",
    description: "Factories, IT offices, builders and MSEDCL: the clients Marriotz has worked for across Maharashtra, including Nipro, Capgemini and Tata Communications.",
    crumb: "Clients", photo: "/projects/EVIO-6.jpg", updated: "2026-12-24",
  },
  "/contact": {
    title: "Contact Us: Get an Electrical Work Quotation",
    description: "Call +91 89287 71438 or send your site details for a quotation: substations, HT/LT work, panels, MSEDCL approvals or testing. Office in Rahatani, Pune.",
    crumb: "Contact", photo: "/photos/iljin-gate.jpg", updated: "2026-12-24",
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
  "turnkey-electrical-projects": { photo: "/photos/whitehills-transformer.jpg", updated: "2026-12-24" },
  "ehv-substations-and-lines": { photo: "/projects/services-5-15.jpg", updated: "2026-12-24" },
  "panels-bus-duct-automation": { photo: "/photos/bus-duct.jpg", updated: "2026-12-24" },
  "approvals-and-liaisoning": { photo: "/projects/Khed-1.jpg", updated: "2026-12-24" },
};
export const serviceTitle = (slug: string) => { const p = SERVICE_PAGES.find((x) => x.slug === slug)!; return p.seoTitle ?? p.name; };

/** Projects changed together (wording of 23 Dec). When one changes later, give it its own day here. */
export const PROJECTS_UPDATED = "2026-12-24";
export const PROJECT_UPDATED: Record<string, string> = {};

/** A project's share photo: the first gallery photo known to be from that job. None: the page shares the Projects image. */
export const projectShot = (p: Project) => SHOTS.find((s) => s.href === `/projects/${p.slug}`)?.src;

/** File of a page's share image in public/og, made by tools/og.mjs. */
export const ogName = (path: string) => (path === "/" ? "home" : path.slice(1).replace(/\//g, "-"));
