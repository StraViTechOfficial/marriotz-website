import { ProjectsPage } from "@/components/projects3/ProjectsPage";
import { JsonLd, pageGraph } from "@/lib/seo/jsonld";
import { metaFor } from "@/lib/seo/meta";

export const metadata = metaFor("/projects");

export default function Page() {
  return (
    <>
      <JsonLd graph={pageGraph("/projects")} />
      <ProjectsPage />
    </>
  );
}
