import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROJECTS, projectBySlug } from "@/content/m/projects";
import { ProjectPage } from "@/components/project/ProjectPage";
import { projectShot } from "@/content/m/seo";
import { JsonLd, projectGraph } from "@/lib/seo/jsonld";
import { pageMeta } from "@/lib/seo/meta";

// One page per project, made at build time from content/m/projects.ts (41 pages). Any other address is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = projectBySlug((await params).slug);
  if (!p) return {};
  const path = `/projects/${p.slug}`;
  return pageMeta({ path, title: p.title, description: p.meta ?? p.summary, image: projectShot(p) ? path : "/projects" });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const p = projectBySlug((await params).slug);
  if (!p) notFound();
  return (
    <>
      <JsonLd graph={projectGraph(p)} />
      <ProjectPage p={p} />
    </>
  );
}
