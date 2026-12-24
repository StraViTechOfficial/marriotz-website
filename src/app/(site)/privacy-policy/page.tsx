import { PrivacyPage } from "@/components/privacy/PrivacyPage";
import { JsonLd, pageGraph } from "@/lib/seo/jsonld";
import { metaFor } from "@/lib/seo/meta";

export const metadata = metaFor("/privacy-policy");

export default function Page() {
  return (
    <>
      <JsonLd graph={pageGraph("/privacy-policy")} />
      <PrivacyPage />
    </>
  );
}
