import Image from "next/image";
import { SHIMMER } from "@/lib/shimmer";
import { Explorer, PROJECT_FIGURES } from "@/components/home3/Reach";
import { Contact } from "@/components/home3/Contact";
import sh from "@/components/home3/shared.module.css";
import s from "./ProjectsPage.module.css";

// /projects: every project named on marriotz.com, to browse by sector, kind of work, district and status.
// Head (title, one line, three stock photos), then the browser: a photo grid first, the district
// map one click away (the same explorer as Home), then the contact band. The one movement: after each filter
// change the matching cards settle in. Without JS: all 40 cards.
const PHOTOS = [
  { src: "/photos/stock/proj-head-substation.jpg", alt: "Outdoor substation with steel structures, insulators and overhead wires", w: 1200 },
  { src: "/photos/stock/proj-head-crew.jpg", alt: "Three men in helmets working on a power line from lift buckets", w: 1200 },
  { src: "/photos/stock/proj-head-panel-open.jpg", alt: "Open electrical panel with neat rows of wiring", w: 1200 },
];

export function ProjectsPage() {
  const { total, ongoing, districts } = PROJECT_FIGURES;
  return (
    <>
      <header className={s.head}>
        <div className={`wrap ${s.headGrid}`}>
          <div className={s.text}>
            <h1 className={s.title}>Electrical projects</h1>
            {/* SEED: marriotz.com's Projects page has no intro text (docs/seeded/services-projects-contact.md) */}
            <p className={s.lead}>
              Substations, tower lines, transformers, panels, underground cabling and MSEDCL approvals for utilities,
              factories, offices and housing. 46+ projects over 7+ years: here are {total} of them, {ongoing} still under way,
              across {districts} districts of Maharashtra.
            </p>
          </div>
          <div className={s.photos}>
            {PHOTOS.map((p, i) => (
              <figure key={p.src} className={s[`p${i}`]}>
                <Image src={p.src} alt={p.alt} fill placeholder={SHIMMER} priority={i === 0} fetchPriority={i === 0 ? "high" : undefined} sizes={i === 0 ? "(max-width: 900px) 60vw, 26vw" : "(max-width: 900px) 40vw, 16vw"} />
              </figure>
            ))}
          </div>
        </div>
      </header>

      <section className={`${sh.white} ${s.browse}`} aria-label="All projects" id="project-map">
        <div className="wrap">
          <Explorer views={["grid", "map"]} />
        </div>
      </section>

      <Contact />
    </>
  );
}
