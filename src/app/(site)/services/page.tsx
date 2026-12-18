import type { Metadata } from "next";
import { PageBanner } from "@/components/ui/ui";
import { ServiceCards } from "@/components/services/ServiceCards";
import { Process } from "@/components/services/Process";

export const metadata: Metadata = {
  title: "Engineering Services | Marriotz Electromech & Engineering Projects",
  description:
    "Turnkey electrification, EHV substations and lines up to 220 kV, HT/LT panels, bus duct and automation, and statutory approvals with MSEDCL, MSETCL, MIDC and PWD.",
};

export default function ServicesPage() {
  return (
    <>
      <PageBanner
        title="ENGINEERING SERVICES"
        sub="Electrical contracting from design and approvals to installation, testing and commissioning."
        image="/img/services/switchgear-testing-v2.jpg"
      />
      <ServiceCards />
      <Process />
    </>
  );
}
