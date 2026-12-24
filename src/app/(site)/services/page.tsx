import { SERVICE_PAGES } from "@/content/m/service-pages";
import { Contact } from "@/components/home3/Contact";
import { Dial } from "@/components/services/pages/Dial";
import { JsonLd, pageGraph } from "@/lib/seo/jsonld";
import { metaFor } from "@/lib/seo/meta";

export const metadata = metaFor("/services");

const ENTRIES = SERVICE_PAGES.map(({ slug, name, short, photo, items }) => ({ slug, name, short, photo, items: items.map(({ id, title }) => ({ id, title })) }));

export default function ServicesPage() {
  return (
    <>
      <JsonLd graph={pageGraph("/services")} />
      <h1 className="visually-hidden">Electrical services: substations, HT/LT panels, MSEDCL liaisoning, approvals and testing</h1>
      <Dial entries={ENTRIES} />
      <Contact />
    </>
  );
}
