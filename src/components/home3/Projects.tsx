import Image from "next/image";
import { SHIMMER } from "@/lib/shimmer";
import { photoAlt } from "@/lib/seo/alt";
import Link from "@/components/ui/Link";
import { FEATURED, PROJECTS } from "@/content/m/projects";
import { Arrow, Cta } from "./kit";
import { ProjectsMotion } from "./ProjectsMotion";
import sh from "./shared.module.css";
import s from "./Projects.module.css";

// Home 6. Selected projects as a rail of project cards (after Adler's portfolio cards): each card has its own
// photo set, status, voltage, sector, a short scope and a spec block. The rail swipes sideways; buttons step it.
// The cards rise in and their photos are uncovered as the section arrives (ProjectsMotion).
// Without JS: the rail still scrolls sideways and every card shows its first photo.

// Home shows each project's own photos, taken on the job (the cards are small enough for the client's 500 px files).
// Vasai is the exception: its own three photos are blurred, so its card shows a stock line pole until the client sends one.
const RAIL: Record<string, string[]> = {
  "nipro-shirwal": ["/projects/Nipro-2.jpg"],
  "khed-sez": ["/projects/about-18-1.jpg"],
  "sms-vasai": ["/photos/stock/proj-sms-vasai.jpg"],
  "lenzing-patalganga": ["/projects/Lenzing-1.jpg", "/projects/Lenzing-3.jpg"],
  "iljin-kesurdi": ["/projects/Iljin-3.jpg", "/projects/Iljin-Shirwal-1.jpg"],
  "msedcl-rastapeth": ["/projects/MSEDCL-Rastapeth-1.jpg", "/projects/MSEDCL-Rastapeth-3.jpg"],
  "dct-global": ["/projects/dc-2.jpg", "/projects/dc-5.jpg"],
};
const CARDS = FEATURED.map((p) => ({ ...p, photos: RAIL[p.slug] ?? p.photos }));

export function Projects() {
  const n = FEATURED.length;
  return (
    <section className={`${sh.black} ${sh.pad} ${sh.onBlack} ${s.section} ${s.tail}`} aria-labelledby="projects-title" data-projects>
      <div className="wrap">
        <div className={s.head}>
          <div>
            <h2 id="projects-title" className={sh.h2}>Executed across Maharashtra</h2>
            <p className={s.lead}>From 132 kV and 33/11 kV substations and tower lines to MSEDCL network works, transformer centres and building wiring. 46+ projects over 7+ years.</p>
          </div>
          <div className={s.controls}>
            <div className={s.progress} aria-hidden="true">
              <span className={s.count}><b data-rail-at>01</b> / {String(n).padStart(2, "0")}</span>
              <span className={s.track}><i data-rail-bar /></span>
            </div>
            <div className={s.steps}>
              <button type="button" className={s.step} data-rail-prev aria-label="Previous projects" disabled><Arrow back /></button>
              <button type="button" className={s.step} data-rail-next aria-label="Next projects"><Arrow /></button>
            </div>
            <Cta href="/projects">See all projects</Cta>
          </div>
        </div>
      </div>

      <ul className={s.rail} data-rail>
        {CARDS.map((p, i) => (
          <li key={p.slug} className={s.item} style={{ ["--i" as string]: i } as React.CSSProperties} data-rail-item>
            <article className={s.card}>
              <div className={`${s.photo} ${sh.notch}`} data-flip>
                {p.photos.map((src, k) => (
                  <Image key={src} src={src} alt={photoAlt(p.title, src, k)} fill placeholder={SHIMMER} sizes="(max-width: 700px) 84vw, (max-width: 1100px) 46vw, 30vw"
                    className={s.shot} data-shot={k} aria-hidden={k > 0 || undefined} />
                ))}
                <span className={s.shade} aria-hidden="true" />
                <div className={s.badges}>
                  <span className={`${s.status} ${p.status === "Ongoing" ? s.ongoing : ""}`}>{p.status}</span>
                  {p.voltage ? <span className={s.volt}>{p.voltage}</span> : null}
                </div>
                {p.photos.length > 1 ? (
                  <div className={s.flip}>
                    <button type="button" className={s.flipBtn} data-flip-prev aria-label={`Previous photo of ${p.title}`}><Arrow back /></button>
                    <span className={s.dots} aria-hidden="true">{p.photos.map((_, k) => <i key={k} data-dot={k} className={k === 0 ? s.dotOn : undefined} />)}</span>
                    <span className={s.photoCount} aria-hidden="true"><b data-flip-at>1</b>/{p.photos.length}</span>
                    <button type="button" className={s.flipBtn} data-flip-next aria-label={`Next photo of ${p.title}`}><Arrow /></button>
                  </div>
                ) : null}
                <span className={s.cover} aria-hidden="true" />
              </div>
              <div className={s.body}>
                <p className={s.sector}><span>{p.category}</span>{p.place}</p>
                <h3 className={s.title}><Link href={`/projects/${p.slug}`} className={s.link}>{p.title}</Link></h3>
                <p className={s.summary}>{p.summary}</p>
                <dl className={s.spec}>
                  <div><dt>Client</dt><dd title={p.client}>{p.client}</dd></div>
                  <div><dt>{p.capacity ? "Capacity" : "Work"}</dt><dd>{p.capacity ?? p.work ?? p.voltage}</dd></div>
                </dl>
                <span className={s.more} aria-hidden="true">View project <Arrow /></span>
              </div>
            </article>
          </li>
        ))}
      </ul>
      <ProjectsMotion />
    </section>
  );
}
