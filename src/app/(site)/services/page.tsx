import type { Metadata } from "next";
import { SERVICE_PAGES } from "@/content/m/service-pages";
import { Contact } from "@/components/home3/Contact";
import { Dial } from "@/components/services/pages/Dial";

export const metadata: Metadata = {
  title: "Electrical Contracting Services",
  description:
    "Turnkey electrification, substations and lines up to 132 kV, HT/LT panels, bus duct and automation, and approvals with MSEDCL, MSETCL, MIDC and the Electrical Inspector.",
};

const ENTRIES = SERVICE_PAGES.map(({ slug, name, short, photo, items }) => ({ slug, name, short, photo, items: items.map(({ id, title }) => ({ id, title })) }));

export default function ServicesPage() {
  return (
    <>
      <h1 className="visually-hidden">Our services</h1>
      <Dial entries={ENTRIES} />
      <Contact />
    </>
  );
}
