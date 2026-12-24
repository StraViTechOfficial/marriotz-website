import { ContactPage } from "@/components/contact3/ContactPage";
import { JsonLd, pageGraph } from "@/lib/seo/jsonld";
import { metaFor } from "@/lib/seo/meta";

export const metadata = metaFor("/contact");

export default function Page() {
  return (
    <>
      <JsonLd graph={pageGraph("/contact")} />
      <ContactPage />
    </>
  );
}
