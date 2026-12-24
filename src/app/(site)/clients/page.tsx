import { ClientsPage } from "@/components/clients5/ClientsPage";
import { JsonLd, pageGraph } from "@/lib/seo/jsonld";
import { metaFor } from "@/lib/seo/meta";

export const metadata = metaFor("/clients");

export default function Page() {
  return (
    <>
      <JsonLd graph={pageGraph("/clients")} />
      <ClientsPage />
    </>
  );
}
