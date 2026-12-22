import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROJECTS, projectBySlug } from "@/content/m/projects";
import { ProjectPage } from "@/components/project/ProjectPage";

// One page per project, made at build time from content/m/projects.ts (40 pages).
export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = projectBySlug((await params).slug);
  if (!p) return {};
  return { title: `${p.title} | Marriotz Electromech & Engineering Projects`, description: p.summary };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const p = projectBySlug((await params).slug);
  if (!p) notFound();
  return <ProjectPage p={p} />;
}
