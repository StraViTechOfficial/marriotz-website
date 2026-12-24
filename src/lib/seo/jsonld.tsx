import { COMPANY, CONTACT } from "@/content/m/company";
import { ALSO_KNOWN_AS, GOOGLE_LISTING, PAGES, PROJECT_UPDATED, PROJECTS_UPDATED, SAME_AS, SERVICE_SEO, SITE_NAME, type PagePath } from "@/content/m/seo";
import { PROJECTS, type Project } from "@/content/m/projects";
import { SERVICE_PAGES, type ServicePageData } from "@/content/m/service-pages";
import { SHOTS } from "@/content/m/gallery";
import { abs, ownPhotos } from "./site";

// Structured data (schema.org) for search engines, in the page's HTML. It repeats only what the visitor can read on the site.
// Left out on purpose until the client confirms them: founding year, opening hours, GSTIN, licence number. Never: ratings.
type Node = Record<string, unknown>;

export function JsonLd({ graph }: { graph: Node[] }) {
  const text = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: text }} />;
}

const ORG = abs("/#organization");
const SITE = abs("/#website");
const ref = (id: string) => ({ "@id": id });
const INDIA = { "@type": "Country", name: "India" };

/** On every page: who the company is and what the site is called. */
export const siteGraph = (): Node[] => [
  {
    // Electrician is schema.org's only type for electrical contracting, and a kind of LocalBusiness and Organization.
    "@type": "Electrician",
    "@id": ORG,
    name: SITE_NAME,
    legalName: COMPANY.name,
    alternateName: ALSO_KNOWN_AS,
    url: abs("/"),
    description: COMPANY.summary,
    logo: { "@type": "ImageObject", url: abs("/logo.png"), width: 434, height: 149 },
    image: abs("/og/home.jpg"),
    telephone: CONTACT.phones[0].href.slice(4),
    email: CONTACT.emails[0].text,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${CONTACT.address[0]}, ${CONTACT.address[1]}, Rahatani`,
      addressLocality: COMPANY.city,
      addressRegion: COMPANY.state,
      postalCode: "411017",
      addressCountry: "IN",
    },
    hasMap: GOOGLE_LISTING,
    contactPoint: CONTACT.phones.map((p) => ({ "@type": "ContactPoint", contactType: "sales", telephone: p.href.slice(4), email: CONTACT.emails[0].text, areaServed: "IN" })),
    areaServed: INDIA,
    knowsAbout: SERVICE_PAGES.flatMap((s) => s.items.map((i) => i.title)),
    makesOffer: SERVICE_PAGES.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", "@id": abs(`/services/${s.slug}#service`), name: s.name, url: abs(`/services/${s.slug}`) } })),
    ...(SAME_AS.length ? { sameAs: SAME_AS } : {}),
  },
  { "@type": "WebSite", "@id": SITE, url: abs("/"), name: SITE_NAME, alternateName: ALSO_KNOWN_AS, inLanguage: "en-IN", publisher: ref(ORG) },
];

const crumbs = (path: string, trail: [name: string, path: string][]): Node => ({
  "@type": "BreadcrumbList",
  "@id": abs(`${path}#breadcrumb`),
  itemListElement: [["Home", "/"] as const, ...trail].map(([name, p], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(p) })),
});

const page = (type: string, path: string, name: string, description: string, updated: string, more: Node = {}): Node => ({
  "@type": type,
  "@id": abs(path === "/" ? "/#webpage" : `${path}#webpage`),
  url: abs(path),
  name,
  description,
  dateModified: updated,
  inLanguage: "en-IN",
  isPartOf: ref(SITE),
  ...(path === "/" ? {} : { breadcrumb: ref(abs(`${path}#breadcrumb`)) }),
  ...more,
});

const list = (items: { name: string; path: string }[]): Node => ({
  "@type": "ItemList",
  numberOfItems: items.length,
  itemListElement: items.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.name, url: abs(x.path) })),
});

/** Only for questions and answers that are on the page. */
const faq = (path: string, items: { q: string; a: string }[]): Node => ({
  "@type": "FAQPage",
  "@id": abs(path === "/" ? "/#faq" : `${path}#faq`),
  mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

const TYPE: Partial<Record<PagePath, string>> = { "/about": "AboutPage", "/contact": "ContactPage", "/services": "CollectionPage", "/projects": "CollectionPage", "/gallery": "ImageGallery" };
const more = (path: PagePath): Node => {
  if (path === "/services") return { mainEntity: list(SERVICE_PAGES.map((s) => ({ name: s.name, path: `/services/${s.slug}` }))) };
  if (path === "/projects") return { mainEntity: list(PROJECTS.map((p) => ({ name: p.title, path: `/projects/${p.slug}` }))) };
  if (path === "/gallery") return { image: SHOTS.filter((s) => ownPhotos([s.src]).length).map((s) => ({ "@type": "ImageObject", contentUrl: abs(s.src), caption: [s.title, s.client, s.place].filter(Boolean).join(", ") })) };
  return { about: ref(ORG) };
};

export function pageGraph(path: PagePath, questions?: { q: string; a: string }[]): Node[] {
  const p = PAGES[path];
  return [
    page(TYPE[path] ?? "WebPage", path, p.title, p.description, p.updated, more(path)),
    ...(path === "/" ? [] : [crumbs(path, [[p.crumb, path]])]),
    ...(questions ? [faq(path, questions)] : []),
  ];
}

export function serviceGraph(s: ServicePageData): Node[] {
  const path = `/services/${s.slug}`;
  const id = abs(`${path}#service`);
  return [
    page("WebPage", path, s.seoTitle ?? s.name, s.seoDescription ?? s.sub, SERVICE_SEO[s.slug].updated, { mainEntity: ref(id) }),
    crumbs(path, [["Services", "/services"], [s.name, path]]),
    {
      "@type": "Service",
      "@id": id,
      name: s.name,
      serviceType: s.h1 ?? s.name,
      description: s.overview,
      url: abs(path),
      image: abs(s.photo.src),
      provider: ref(ORG),
      areaServed: INDIA,
      hasOfferCatalog: { "@type": "OfferCatalog", name: s.itemsHeading, itemListElement: s.items.map((i) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: i.title, description: i.text } })) },
    },
    faq(path, s.faq),
  ];
}

/** A project is work done at a place for a client, so: a page about a service, not a product, an article or a review. */
export function projectGraph(p: Project): Node[] {
  const path = `/projects/${p.slug}`;
  const own = ownPhotos(p.photos);
  const placed = p.place !== "Maharashtra"; // "Maharashtra" stands for "town not stated"
  return [
    page("WebPage", path, p.title, p.meta ?? p.summary, PROJECT_UPDATED[p.slug] ?? PROJECTS_UPDATED, {
      ...(own.length ? { primaryImageOfPage: { "@type": "ImageObject", contentUrl: abs(own[0]) }, image: own.map(abs) } : {}),
      about: {
        "@type": "Service",
        name: p.title,
        description: p.summary,
        provider: ref(ORG),
        areaServed: { "@type": "Place", name: placed ? `${p.place}, Maharashtra` : p.place },
      },
    }),
    crumbs(path, [["Projects", "/projects"], [p.title, path]]),
  ];
}
