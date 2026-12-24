// The site's address and the launch switch. next.config.ts reads this file too, so keep it free of imports.
// NEXT_PUBLIC_SITE_URL  the public address, without a slash at the end. Default https://marriotz.com
// SITE_LIVE=1           lets search engines in. Anything else keeps the whole site out of them.
// Both are read when the site is built: after changing one, deploy again. How to go live: docs/seo.md.
type Env = Record<string, string | undefined>;

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://marriotz.com").replace(/\/+$/, "");
export const SITE_HOST = new URL(SITE_URL).hostname;

/** Full address of a page or file. Home has no slash at the end, the way Next writes its canonical. */
export const abs = (path: string) => (path === "/" ? SITE_URL : SITE_URL + path);

/** Live only when switched on, and never on a Vercel preview. */
export const isLive = (env: Env = process.env) => env.SITE_LIVE === "1" && (!env.VERCEL_ENV || env.VERCEL_ENV === "production");

/** The robots meta tag on every page. */
export const robotsMeta = (env: Env = process.env) =>
  isLive(env)
    ? ({ index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } as const)
    : ({ index: false, follow: false } as const);

/** robots.txt. Before launch it blocks nothing: a crawler that may not open a page never sees the page's noindex. */
export const robotsTxt = (env: Env = process.env) => ({
  rules: { userAgent: "*", allow: "/" },
  ...(isLive(env) ? { sitemap: abs("/sitemap.xml") } : {}),
});

/**
 * The same answer as a response header, which also covers photos and the film. Before launch: every address.
 * After launch: every address that is not the real one, so the vercel.app copy never enters Google.
 */
export const robotsHeaders = (env: Env = process.env) => [
  {
    source: "/(.*)",
    ...(isLive(env) ? { missing: [{ type: "host" as const, value: SITE_HOST.replace(/\./g, "\\.") }] } : {}),
    headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
  },
];

const to = (name: string, pattern: string, destination: string) => ({ source: `/:${name}(${pattern})`, destination, permanent: true });
const GAP = "(?:%20|\\+|_|-| )?";
const HTML = "(?:\\.html)?";
/**
 * Old marriotz.com addresses. Next compares these without regard to capitals, so /Projects, /Services and /Contact
 * cannot be here (they would send the new pages to themselves): src/proxy.ts has those three.
 */
export const OLD_ADDRESSES = [
  to("home", `(?:index|home)${HTML}`, "/"),
  to("about", `about${GAP}us${HTML}`, "/about"),
  to("team", `our${GAP}team${HTML}`, "/about#team-title"),
  to("words", `testimonials?${HTML}`, "/clients#said-title"),
  to("same", "projects\\.html", "/projects"),
  to("same", "services\\.html", "/services"),
  to("same", "contact\\.html", "/contact"),
  to("same", "privacy-policy\\.html", "/privacy-policy"),
];

/** Photos we may tell Google belong to this page. Stock photos (/photos/stock/) are left out: they do not show Marriotz jobs. */
export const ownPhotos = (list: string[]) => list.filter((src) => !src.startsWith("/photos/stock/"));
