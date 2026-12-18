import type { Metadata } from "next";
import { AboutPage } from "@/components/about3/AboutPage";

export const metadata: Metadata = {
  title: "About Us | Marriotz Electromech & Engineering Projects",
  description: "Marriotz Electromech & Engineering Projects, Pune: turnkey electrical contractor from ELV to EHV, with in-house capability for design, supply, installation, testing and commissioning.",
};

export default function Page() {
  return <AboutPage />;
}
