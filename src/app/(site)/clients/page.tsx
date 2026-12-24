import type { Metadata } from "next";
import { ClientsPage } from "@/components/clients3/ClientsPage";

export const metadata: Metadata = {
  title: "Industrial Electrical Contractor: Our Clients",
  description: "Factories, IT offices, builders and MSEDCL: the clients Marriotz has worked for across Maharashtra, including Nipro, Capgemini and Tata Communications.",
};

export default function Page() {
  return <ClientsPage />;
}
