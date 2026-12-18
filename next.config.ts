import type { NextConfig } from "next";

const config: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  // The film and logo change rarely: a returning visitor should not fetch them again.
  headers: async () => ["/video/:file*", "/clients/:file*", "/logo-light.webp"].map((source) => ({ source, headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }] })),
};
export default config;
