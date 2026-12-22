import type { Metadata } from "next";
import { ClientsPage } from "@/components/clients3/ClientsPage";

export const metadata: Metadata = {
  title: "Clients | Marriotz Electromech & Engineering Projects",
  description: "MSEDCL, Tata Communications, Capgemini, Nipro, Iljin and the other utilities, factories, IT campuses and builders Marriotz has done electrical work for.",
};

export default function Page() {
  return <ClientsPage />;
}
