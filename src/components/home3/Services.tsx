import Image from "next/image";
import { SHIMMER } from "@/lib/shimmer";
import Link from "@/components/ui/Link";
import { SERVICES } from "@/content/m/services";
import { projectsFor } from "@/content/m/projects";
import sh from "./shared.module.css";
import { Unfold } from "./Unfold";
import s from "./Services.module.css";

// Photo per card, with a caption that says only what is known about it (src/content/photos.ts).
const PHOTO: Record<string, { src: string; caption: string }> = {
  "turnkey-electrical-projects": { src: "/photos/stock/home-service-turnkey.jpg", caption: "A complete substation: line entry, switchyard and transformer" },
  "ehv-substations-and-lines": { src: "/photos/stock/home-service-tower.jpg", caption: "Transmission tower: glass insulators hold the high-voltage wires" },
  "panels-bus-duct-automation": { src: "/photos/stock/home-service-panels.jpg", caption: "A finished panel room, one row of switchgear" },
  "approvals-and-liaisoning": { src: "/photos/stock/home-service-testing.jpg", caption: "Checking a protection relay on a breaker panel" },
};
const total = String(SERVICES.length).padStart(2, "0");

// Home 4. The four service groups as cards that stack as you scroll (CSS sticky). Each fact is said once: a header
// row with the index and link; the title, the six things the service includes, who it is for (and, for approvals,
// the authorities); a captioned photo and the count of related projects, which opens the map filtered to that work.
// Phones: four photo tiles in one view, the title on the photo; a tap unfolds the tile (Unfold). The first starts open.
export function Services() {
  return (
    <section className={`${sh.paper} ${sh.pad}`} aria-labelledby="services-title">
      <div className="wrap">
        <div className={s.head}>
          <h2 id="services-title" className={sh.h2}>Electrical services for industry, utilities and buildings</h2>
          <div className={s.side2}>
            <p className={sh.lead}>Four groups of work under one contract: design, liaisoning and approvals, supply, erection, testing and handover.</p>
            <Link href="/services" className={s.ruleLink}>All services <span aria-hidden="true">→</span></Link>
          </div>
        </div>
        <ol className={s.stack}>
          {SERVICES.map((sv, i) => {
            const ph = PHOTO[sv.slug] ?? { src: sv.photo, caption: "" };
            const related = projectsFor(sv.slug).length;
            return (
              <li key={sv.slug} id={`service-${sv.slug}`} className={s.card} data-tile data-open={i === 0 ? "" : undefined} style={{ ["--i" as string]: i } as React.CSSProperties}>
                <div className={s.bar}>
                  <span className={s.n}>{sv.n} / {total}</span>
                  <Link href={`/services/${sv.slug}`} className={s.more}>See the service<span aria-hidden="true">→</span></Link>
                </div>
                <Unfold className={s.unfold} name={sv.title} first={i === 0} />
                <div className={s.text}>
                  <h3><Link href={`/services/${sv.slug}`}>{sv.title}</Link></h3>
                  <ul className={s.points}>{sv.capabilities.map((c) => <li key={c}>{c}</li>)}</ul>
                  <dl className={s.meta}>
                    <div><dt>For</dt><dd>{sv.sectors.join(" · ")}</dd></div>
                    {sv.facts.filter((f) => f.k === "Authorities").map((f) => <div key={f.k}><dt>With</dt><dd>{f.v}</dd></div>)}
                  </dl>
                </div>
                <figure className={s.side}>
                  <div className={s.photo}>
                    <Image src={ph.src} alt={ph.caption} fill placeholder={SHIMMER} sizes="(max-width: 860px) 100vw, 40vw" />
                    {ph.caption ? <figcaption>{ph.caption}</figcaption> : null}
                  </div>
                  <Link href={`/projects?work=${sv.slug}#project-map`} className={s.related}>
                    <span>Related projects</span><b>{related}</b><span aria-hidden="true">→</span>
                  </Link>
                </figure>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
