import type { MetadataRoute } from "next";
import { robotsTxt } from "@/lib/seo/site";

export default function robots(): MetadataRoute.Robots {
  return robotsTxt();
}
