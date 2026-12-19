import type { Metadata } from "next";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { SiteFooter } from "@/components/ui/SiteFooter";
import { WhatsAppFloat } from "@/components/ui/WhatsAppFloat";
import { NotFoundPage } from "@/components/notfound/NotFoundPage";
import "@/styles/site.css";

export const metadata: Metadata = { title: { absolute: "Page not found | Marriotz" } };

// Served with status 404 for every address that has no page
export default function NotFound() {
  return (
    <div className="site">
      <SiteHeader ground="dark" />
      <main><NotFoundPage /></main>
      <SiteFooter />
      <WhatsAppFloat />
    </div>
  );
}
