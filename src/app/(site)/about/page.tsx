import type { Metadata } from "next";
import { AboutPage } from "@/components/about3/AboutPage";

export const metadata: Metadata = {
  title: "Electrical Company in Pune: HT/LT & Substations",
  description: "Marriotz is a government licensed electrical company in Pune: HT/LT systems, substations up to 220 kV, panels and MSEDCL liaisoning. Meet the team of 60+.",
};

export default function Page() {
  return <AboutPage />;
}
