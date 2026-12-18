import { SiteHeader } from "@/components/ui/SiteHeader";
import { SiteFooter } from "@/components/ui/SiteFooter";
import { WhatsAppFloat } from "@/components/ui/WhatsAppFloat";
import "@/styles/site.css";

// The v2 site, laid out after adlercontracts.in in Marriotz colours. The first Home lives at /oldhome.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="site">
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
      <WhatsAppFloat />
    </div>
  );
}
