import type { Metadata } from "next";
import { SERVICE_PAGES } from "@/content/m/service-pages";
import { Contact } from "@/components/home3/Contact";
import { Dial } from "@/components/services/pages/Dial";

export const metadata: Metadata = {
  title: "Electrical Services: Substations, Panels, MSEDCL",
  description:
    "Electrical services across India: HT/LT systems, substations and lines up to 220 kV, LT, PCC, MCC and APFC panels, MSEDCL liaisoning, testing and maintenance.",
};

const ENTRIES = SERVICE_PAGES.map(({ slug, name, short, photo, items }) => ({ slug, name, short, photo, items: items.map(({ id, title }) => ({ id, title })) }));

export default function ServicesPage() {
  return (
    <>
      <h1 className="visually-hidden">Electrical services: substations, HT/LT panels, MSEDCL approvals and maintenance</h1>
      <Dial entries={ENTRIES} />
      <Contact />
    </>
  );
}
