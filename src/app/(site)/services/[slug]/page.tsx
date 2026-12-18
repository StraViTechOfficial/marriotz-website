import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICES } from "@/content/m/services";
import { PageBanner } from "@/components/ui/ui";
import { ServiceDetail } from "@/components/services/ServiceDetail";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const sv = SERVICES.find((s) => s.slug === slug);
  if (!sv) return {};
  return { title: `${sv.title} | Marriotz Electromech & Engineering Projects`, description: sv.short };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const sv = SERVICES.find((s) => s.slug === slug);
  if (!sv) notFound();
  return (
    <>
      <PageBanner title={sv.title} sub="Detailed breakdown of our engineering capabilities." image={sv.banner} />
      <ServiceDetail service={sv} />
    </>
  );
}
