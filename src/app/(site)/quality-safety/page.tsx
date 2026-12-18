import type { Metadata } from "next";
import { LeadBanner } from "@/components/about/LeadBanner";
import { QStats, Frameworks, Curriculum, Documents, Evidence, QCta } from "@/components/quality/Quality";
import { Q_BANNER } from "@/content/m/quality";

export const metadata: Metadata = {
  title: "Quality & Safety | Marriotz Electromech & Engineering Projects",
  description: "How Marriotz plans, supervises and tests every electrical installation, and keeps every crew safe on site.",
};

// After adlercontracts.in/quality-safety, section for section.
export default function QualitySafetyPage() {
  return (
    <>
      <LeadBanner title={Q_BANNER.title} sub={Q_BANNER.sub} image="/img/quality/banner-site-crew.jpg" tall />
      <QStats />
      <Frameworks />
      <Curriculum />
      <Documents />
      <Evidence />
      <QCta />
    </>
  );
}
