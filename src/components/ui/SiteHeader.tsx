import { NAV } from "@/content/m/company";
import { SERVICE_PAGES } from "@/content/m/service-pages";
import { HeaderBar } from "./HeaderBar";
import { visible } from "./Link";

/** Site header. This server part hands the bar only what it shows, and no address of a hidden page. */
export function SiteHeader({ ground }: { ground?: "dark" | "paper" | "white" } = {}) {
  return <HeaderBar ground={ground} nav={NAV.map(({ label, href }) => ({ label, href: visible(href) }))} quote={visible("/contact")} services={SERVICE_PAGES.map(({ slug, name, short, photo }) => ({ slug, name, short, src: photo.src, pos: photo.pos, alt: photo.alt }))} />;
}
