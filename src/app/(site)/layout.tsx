import { SiteHeader } from "@/components/ui/SiteHeader";
import { SiteFooter } from "@/components/ui/SiteFooter";
import { WhatsAppFloat } from "@/components/ui/WhatsAppFloat";
import { JsonLd, siteGraph } from "@/lib/seo/jsonld";
import "@/styles/site.css";

// The v2 site, laid out after adlercontracts.in in Marriotz colours.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="site">
      <JsonLd graph={siteGraph()} />
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
      <WhatsAppFloat />
    </div>
  );
}
