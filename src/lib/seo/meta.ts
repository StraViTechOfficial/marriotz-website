import type { Metadata } from "next";
import { ogName, PAGES, SITE_NAME, type PagePath } from "@/content/m/seo";

/** Everything in a page's <head>: title, description, canonical address, link preview. Every page goes through here. */
export function pageMeta({ path, title, description, image = path }: { path: string; title: Metadata["title"] & {}; description: string; image?: string }): Metadata {
  const alt = typeof title === "string" ? title : (title as { absolute: string }).absolute;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: SITE_NAME, locale: "en_IN", url: path, images: [{ url: `/og/${ogName(image)}.jpg`, width: 1200, height: 630, type: "image/jpeg", alt }] },
    twitter: { card: "summary_large_image" },
  };
}

/** The same for a page listed in content/m/seo.ts. */
export const metaFor = (path: PagePath): Metadata => {
  const { title, description } = PAGES[path];
  return pageMeta({ path, description, title: path === "/" ? { absolute: title } : title });
};
