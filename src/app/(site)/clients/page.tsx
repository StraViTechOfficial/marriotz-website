import type { Metadata } from "next";
import { LeadBanner } from "@/components/about/LeadBanner";
import { ClientGrid } from "@/components/clients/ClientGrid";
import { Testimonials } from "@/components/home2/Testimonials";
import { CLIENTS_BANNER } from "@/content/m/clients-page";

export const metadata: Metadata = {
  title: "Our Clients | Marriotz Electromech & Engineering Projects",
  description: "Utilities, factories, IT parks, builders and hotels that have trusted Marriotz with their electrical work.",
};

// Clients: banner, logo grid, then the six testimonials.
export default function ClientsPage() {
  return (
    <>
      <LeadBanner title={CLIENTS_BANNER.title} sub={CLIENTS_BANNER.sub} image="/img/clients/banner-towers.jpg" />
      <ClientGrid />
      {/* The six client testimonials moved here from Home (pace review, 18 Dec 2026). */}
      <Testimonials />
    </>
  );
}
