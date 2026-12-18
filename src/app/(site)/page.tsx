import type { Metadata } from "next";
import { Hero } from "@/components/home3/Hero";
import { Logos } from "@/components/home3/Logos";
import { About } from "@/components/home3/About";
import { Services } from "@/components/home3/Services";
import { Build } from "@/components/home3/build/Build";
import { Projects } from "@/components/home3/Projects";
import { Reach } from "@/components/home3/Reach";
import { Testimonials } from "@/components/home3/Testimonials";
import { Faq } from "@/components/home3/Faq";
import { Contact } from "@/components/home3/Contact";

export const metadata: Metadata = {
  title: { absolute: "Marriotz Electromech & Engineering Projects | Turnkey Electrical Contractor, Pune" },
  description:
    "Turnkey electrical contractor in Pune: EHV substations and lines, HT/LT panels, bus duct, MSEDCL/MSETCL approvals, testing and commissioning. 46+ projects over 15+ years.",
};

/*
  Home v3 (founder, 18 Dec 2026): BaseGrid's manner with Marriotz content. Every section is still except one:
  "How we work" (Build), where a substation drawing builds itself as you scroll. No wire, no 3D, no site-wide motion.
*/
export default function Home() {
  return (
    <>
      <Hero />
      <Logos />
      <About />
      <Services />
      <Build />
      <Projects />
      <Reach />
      <Testimonials />
      <Faq />
      <Contact />
    </>
  );
}
