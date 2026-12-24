import type { Metadata } from "next";
import { ContactPage } from "@/components/contact3/ContactPage";

export const metadata: Metadata = {
  title: "Contact Us: Get an Electrical Work Quotation",
  description:
    "Call +91 89287 71438 or send your site details for a quotation: substations, HT/LT work, panels, MSEDCL approvals or testing. Office in Rahatni, Pune.",
};

export default function Page() {
  return <ContactPage />;
}
