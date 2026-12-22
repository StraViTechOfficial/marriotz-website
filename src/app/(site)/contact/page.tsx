import type { Metadata } from "next";
import { ContactPage } from "@/components/contact3/ContactPage";

export const metadata: Metadata = {
  title: "Get in touch | Marriotz Electromech & Engineering Projects",
  description:
    "Contact Marriotz in Rahatni, Pune, for turnkey electrification, substations, HT/LT works and statutory approvals. +91 89287 71438, projects@marriotz.com.",
};

export default function Page() {
  return <ContactPage />;
}
