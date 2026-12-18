import type { Metadata } from "next";
import { PageBanner } from "@/components/ui/ui";
import { ContactInfo } from "@/components/contact/ContactInfo";
import { ProposalSection } from "@/components/contact/ProposalSection";

export const metadata: Metadata = {
  title: "Contact | Marriotz Electromech & Engineering Projects",
  description:
    "Contact Marriotz in Rahatni, Pune, for turnkey electrification, substations, HT/LT works and statutory approvals. +91 89287 71438, projects@marriotz.com.",
};

export default function ContactPage() {
  return (
    <>
      <PageBanner
        title="CONTACT US"
        sub="Get in touch with our engineers for quotes, technical support and project enquiries."
        image="/projects/Sliderbanner-2.jpg"
      />
      <ContactInfo />
      <ProposalSection />
    </>
  );
}
