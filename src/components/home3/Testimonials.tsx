import Image from "next/image";
import { SHIMMER } from "@/lib/shimmer";
import Link from "@/components/ui/Link";
import { TESTIMONIALS } from "@/content/m/testimonials";
import { projectBySlug } from "@/content/m/projects";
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
  Photos are free stock showing the kind of work in the quote; the caption says so and never claims the project.
*/
const PHOTO: Record<string, { photo: string; caption: string }> = {
  "Zurich Infra Structures Pvt. Ltd.": { photo: "/photos/stock/home-quote-pune-towers.jpg", caption: "Transmission towers at sunset" },
  "Sai Electricals": { photo: "/photos/stock/home-quote-substation-valley.jpg", caption: "Substation with its power lines" },
  "Ajutech Pvt. Ltd.": { photo: "/photos/stock/home-quote-panel-wiring.jpg", caption: "Checking the wiring inside a panel" },
  "Stani Enterprises": { photo: "/photos/stock/home-quote-breaker-check.jpg", caption: "Checking breaker connections" },
  "Bramha Multicon Pvt. Ltd.": { photo: "/photos/stock/home-quote-lit-mill.jpg", caption: "Lighting in a textile mill" },
  "YM Motors Pvt. Ltd.": { photo: "/photos/stock/home-quote-cable-connection.jpg", caption: "Connecting power cables" },
};

type Card = { client: string; place: string; work: string; quote: string; photo: string; caption: string; facts: string[]; href?: string };
const CARDS: Card[] = TESTIMONIALS.map(({ project, ...t }) => {
  const p = project ? projectBySlug(project) : undefined;
  const ph = { photo: PHOTO[t.client].photo, caption: `${PHOTO[t.client].caption} (representative photo)` };
  if (p) return { ...t, ...ph, facts: [p.status, p.voltage, p.place].filter((f): f is string => !!f), href: `/projects/${p.slug}` };
  return { ...t, ...ph, facts: [t.work, t.place.replace(", India", "")] };
});
// Right column (reads first, starts higher): 1st, 3rd, 5th. Left column: 2nd, 4th, 6th.
const COLS = [CARDS.filter((_, i) => i % 2 === 0), CARDS.filter((_, i) => i % 2 === 1)];

function Reference({ c, order }: { c: Card; order: number }) {
  return (
    <figure className={s.card} style={{ ["--o" as string]: order } as React.CSSProperties}>
      <div className={`${s.photo} ${sh.notch}`}>
        <Image src={c.photo} alt={c.caption} fill placeholder={SHIMMER} sizes="(max-width: 899px) 84vw, 26rem" />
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
