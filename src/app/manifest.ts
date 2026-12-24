import type { MetadataRoute } from "next";
import { COMPANY } from "@/content/m/company";
import { PAGES, SITE_NAME } from "@/content/m/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: COMPANY.name,
    short_name: SITE_NAME,
    description: PAGES["/"].description,
    start_url: "/",
    display: "browser",
    lang: "en-IN",
    background_color: "#ffffff",
    theme_color: "#171a1c",
    icons: [
      { src: "/icon.png", sizes: "256x256", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
