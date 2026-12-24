import type { NextConfig } from "next";
import { OLD_ADDRESSES, robotsHeaders } from "./src/lib/seo/site.ts";

const DAY = 86400;
const keep = (sources: string[]) => sources.map((source) => ({ source, headers: [{ key: "Cache-Control", value: `public, max-age=${30 * DAY}, stale-while-revalidate=${DAY}` }] }));
const live = process.env.NODE_ENV === "production"; // a built site, not the dev server

const config: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  // Resized photos are kept 31 days. A photo that is replaced needs a new file name, or returning visitors see the old one.
  images: { formats: ["image/avif", "image/webp"], minimumCacheTTL: 31 * DAY },
  // Old marriotz.com addresses go to their new pages for good (308)
  redirects: async () => OLD_ADDRESSES,
  headers: async () => [
    {
      source: "/(.*)",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        // No other site may show ours in a frame. Our own Google map is a frame inside our page and is not affected
        ...(live ? [{ key: "X-Frame-Options", value: "SAMEORIGIN" }, { key: "Content-Security-Policy", value: "frame-ancestors 'self'" }] : []),
      ],
    },
    // Who may list the site: docs/seo.md
    ...robotsHeaders(),
    // The film and logos change rarely: a returning visitor should not fetch them again. Fonts are kept for a year by Next itself.
    ...keep(["/video/:file*", "/clients/:file*", "/logo-light.webp"]),
    // Photos too, but only on the built site, so a photo swapped during work shows at once
    ...(live ? keep(["/photos/:file*", "/services/:file(.+\\.webp)", "/projects/:file(.+\\.(?:jpg|JPG|png|webp|mp4))", "/og/:file*", "/:file(logo[^/]*\\.(?:webp|png))"]) : []),
  ],
};
export default config;
