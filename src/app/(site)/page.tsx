import { HeadScript } from "@/components/ui/HeadScript";
import { OPENING } from "@/components/home3/opening";
import { Hero } from "@/components/home3/Hero";
import { Logos } from "@/components/home3/Logos";
import { About } from "@/components/home3/About";
import { Services } from "@/components/home3/Services";
import { Build } from "@/components/home3/build/Build";
import { Projects } from "@/components/home3/Projects";
import { Testimonials } from "@/components/home3/Testimonials";
import { Faq } from "@/components/home3/Faq";
import { Contact } from "@/components/home3/Contact";
import { HOME_FAQ } from "@/content/m/faqs";
import { JsonLd, pageGraph } from "@/lib/seo/jsonld";
import { metaFor } from "@/lib/seo/meta";

export const metadata = metaFor("/");

/*
  Home v3 (founder, 18 Dec 2026): BaseGrid's manner with Marriotz content. Every section is still except one:
  "How we work" (Build), where a substation drawing builds itself as you scroll. No wire, no 3D, no site-wide motion.
*/
export default function Home() {
  return (
    <>
      <JsonLd graph={pageGraph("/", HOME_FAQ)} />
      <HeadScript html={OPENING} />
      <Hero />
      <Logos />
      <About />
      <Services />
      <Build />
      <Projects />
      <Testimonials />
      <Faq />
      <Contact />
    </>
  );
}
