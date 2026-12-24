import { QualityPage } from "@/components/quality3/QualityPage";
import { JsonLd, pageGraph } from "@/lib/seo/jsonld";
import { metaFor } from "@/lib/seo/meta";

export const metadata = metaFor("/quality-safety");

export default function Page() {
  return (
    <>
      <JsonLd graph={pageGraph("/quality-safety")} />
      <QualityPage />
    </>
  );
}
