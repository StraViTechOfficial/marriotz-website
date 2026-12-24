import Image from "next/image";
import Link from "@/components/ui/Link";
import { TESTIMONIALS } from "@/content/m/testimonials";
import { projectBySlug } from "@/content/m/projects";
import { photos } from "@/content/photos";
import { Cta } from "./kit";
import { RailIndex } from "./RailIndex";
import sh from "./shared.module.css";
import s from "./Testimonials.module.css";

/*
  Home 8. Client references in BaseGrid's manner: the heading holds the centre of the screen (CSS sticky) while two
  columns of reference cards scroll past it at page speed, the right column starting higher than the left.
  Nothing is held: the page scrolls as normal. Each card is a business reference, not a portrait card: the
  project's site photo (notched) with its title, the facts (status, voltage, place), the client's words in full,
  who said them and the project page. Centre: the heading and a way to start a project.
  Phones: the words first, on a sideways strip with an index that follows; the site photo closes each card.
  Sai Electricals and YM Motors have no matching project: a photo of the same kind of work, captioned as such.
*/
const SIMILAR: Record<string, { photo: string; caption: string }> = {
  "Sai Electricals": { photo: photos.khedYard.src, caption: "33 kV yard, Khed" },
  "YM Motors Pvt. Ltd.": { photo: photos.cableTrench.src, caption: "HT cables in trench, Iljin" },
};
// The project photo that shows what the quote talks about (not a catalogue cutout)
const PHOTO: Record<string, number> = { "nipro-shirwal": 1, "ajutech-rajgurunagar": 2, "stani-enterprises": 1, "bramha-multicon": 2 };

type Card = { client: string; place: string; work: string; quote: string; photo: string; caption: string; facts: string[]; href?: string };
const CARDS: Card[] = TESTIMONIALS.map(({ project, ...t }) => {
  const p = project ? projectBySlug(project) : undefined;
  if (p) return { ...t, photo: p.photos[PHOTO[p.slug] ?? 0] ?? p.photos[0], caption: p.title,
    facts: [p.status, p.voltage, p.place].filter((f): f is string => !!f), href: `/projects/${p.slug}` };
  const sim = SIMILAR[t.client];
  return { ...t, photo: sim.photo, caption: `Similar work by Marriotz: ${sim.caption}`, facts: [t.work, t.place.replace(", India", "")] };
});
// Right column (reads first, starts higher): 1st, 3rd, 5th. Left column: 2nd, 4th, 6th.
const COLS = [CARDS.filter((_, i) => i % 2 === 0), CARDS.filter((_, i) => i % 2 === 1)];

function Reference({ c, order }: { c: Card; order: number }) {
  return (
    <figure className={s.card} style={{ ["--o" as string]: order } as React.CSSProperties}>
      <div className={`${s.photo} ${sh.notch}`}>
        <Image src={c.photo} alt="" fill sizes="(max-width: 899px) 84vw, 26rem" />
        <p className={s.caption}>{c.caption}</p>
      </div>
      <ul className={s.facts}>{c.facts.map((f) => <li key={f}>{f}</li>)}</ul>
      <blockquote className={s.quote}>“{c.quote}”</blockquote>
      <figcaption className={s.foot}>
        <span className={s.who}><b>{c.client}</b><small>{c.work}</small></span>
        {c.href ? <Link href={c.href} className={s.go}>See the project <i aria-hidden="true">→</i></Link> : null}
      </figcaption>
    </figure>
  );
}

export function Testimonials() {
  return (
    <section className={`${sh.black} ${sh.onBlack} ${s.section}`} aria-labelledby="t-title">
      <div className={`wrap ${s.track}`}>
        <div className={s.centre}>
          <div className={s.centreIn}>
            <h2 id="t-title" className={sh.h2}>What clients say about the work</h2>
            <Cta href="/contact">Discuss your project</Cta>
          </div>
        </div>
        <div className={s.cols}>
          {COLS.map((col, k) => (
            <div key={k} className={s.col}>
              {col.map((c) => <Reference key={c.client} c={c} order={CARDS.indexOf(c)} />)}
            </div>
          ))}
        </div>
        <RailIndex className={s.index} n={CARDS.length} />
      </div>
    </section>
  );
}
