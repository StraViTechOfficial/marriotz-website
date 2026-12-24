import { GALLERY } from "@/content/m/gallery";
import { Contact } from "@/components/home3/Contact";
import { Cta } from "@/components/home3/kit";
import { Gallery } from "./Gallery";
import { Sky } from "./Sky";
import s from "./Gallery.module.css";

// /gallery, after graphic-designing.pronttera.com (founder, 24 Dec): photos fly past as you scroll, a short statement,
// then every photo as a card. One black page; the night line and its lightning (Sky) are the one thing behind it all.
// Without JS, or with reduced motion, the opening is a still arrangement and every card is on the page.
export function GalleryPage() {
  return (
    <>
      <div className={s.page}>
        <Sky />
        <Gallery>
          <section className={`wrap ${s.say}`} aria-label="About these photos">
            <p>{GALLERY.statement}</p>
            <div>
              <Cta href="/projects">See projects</Cta>
              <Cta href="/contact" tone="light">Get a quote</Cta>
            </div>
          </section>
        </Gallery>
      </div>
      <Contact />
    </>
  );
}
