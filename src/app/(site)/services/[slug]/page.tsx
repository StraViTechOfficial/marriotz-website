import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICE_PAGES } from "@/content/m/service-pages";
import { ServicePage } from "@/components/services/pages/ServicePage";
import { JsonLd, serviceGraph } from "@/lib/seo/jsonld";
import { pageMeta } from "@/lib/seo/meta";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_PAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = SERVICE_PAGES.find((p) => p.slug === slug);
  return page ? pageMeta({ path: `/services/${slug}`, title: page.seoTitle ?? page.name, description: page.seoDescription ?? page.sub }) : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const page = SERVICE_PAGES.find((p) => p.slug === slug);
  if (!page) notFound();
  return (
    <>
      <JsonLd graph={serviceGraph(page)} />
      <ServicePage page={page} />
    </>
  );
}
