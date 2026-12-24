import { GalleryPage } from "@/components/gallery3/GalleryPage";
import { JsonLd, pageGraph } from "@/lib/seo/jsonld";
import { metaFor } from "@/lib/seo/meta";

export const metadata = metaFor("/gallery");

export default function Page() {
  return (
    <>
      <JsonLd graph={pageGraph("/gallery")} />
      <GalleryPage />
    </>
  );
}
