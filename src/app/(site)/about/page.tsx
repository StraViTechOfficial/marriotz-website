import { AboutPage } from "@/components/about3/AboutPage";
import { JsonLd, pageGraph } from "@/lib/seo/jsonld";
import { metaFor } from "@/lib/seo/meta";

export const metadata = metaFor("/about");

export default function Page() {
  return (
    <>
      <JsonLd graph={pageGraph("/about")} />
      <AboutPage />
    </>
  );
}
