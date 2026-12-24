import type { MetadataRoute } from "next";
import { PAGES, PROJECT_UPDATED, PROJECTS_UPDATED, SERVICE_SEO } from "@/content/m/seo";
import { PROJECTS } from "@/content/m/projects";
import { SERVICE_PAGES } from "@/content/m/service-pages";
import { SHOTS } from "@/content/m/gallery";
import { abs, ownPhotos } from "@/lib/seo/site";

// Every public page. lastModified is the day the page's content changed (content/m/seo.ts), never the build's.
// No priority or change frequency: Google ignores both.
export default function sitemap(): MetadataRoute.Sitemap {
  const photos = (list: string[]) => [...new Set(ownPhotos(list))].map(abs);
  return [
    ...Object.entries(PAGES).map(([path, p]) => ({ url: abs(path), lastModified: p.updated, ...(path === "/gallery" ? { images: photos(SHOTS.map((s) => s.src)) } : {}) })),
    ...SERVICE_PAGES.map((s) => ({ url: abs(`/services/${s.slug}`), lastModified: SERVICE_SEO[s.slug].updated, images: photos([s.photo.src, ...s.items.map((i) => i.photo)]) })),
    ...PROJECTS.map((p) => ({ url: abs(`/projects/${p.slug}`), lastModified: PROJECT_UPDATED[p.slug] ?? PROJECTS_UPDATED, images: photos(p.photos) })),
  ];
}
