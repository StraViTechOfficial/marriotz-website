import Link from "next/link";
import { Button, SectionHead } from "@/components/ui/ui";
import { Icon } from "@/components/ui/Icon";
import { FEATURED } from "@/content/m/projects";
import { ProjectPhotos } from "./ProjectPhotos";
import s from "./Projects.module.css";

// Adler home, section 7: left-aligned head, 3 x 2 project cards. Adler's rupee value becomes the voltage
// (Marriotz publishes no contract values); capacity sits where Adler shows MVA/kVA.
export function Projects() {
  const list = [...FEATURED].sort((a, b) => (a.status === b.status ? 0 : a.status === "Completed" ? -1 : 1)).slice(0, 6);
  return (
    <section className="section" data-wire="projects">
      <div className="wrap">
        <SectionHead
          left
          tag="Project portfolio"
          title={<>Completed &amp; Ongoing <span className="accent">Projects</span></>}
          lead="46+ projects over 15+ years across Maharashtra, from 132 kV substations and tower lines to HT/LT panels and building wiring. Finished work shown first."
        />
        <ul className={s.grid}>
          {list.map((p) => (
            <li key={p.slug} className={s.card}>
              <ProjectPhotos photos={p.photos} title={p.title} status={p.status} chip={p.voltage} />
              <div className={s.body}>
                <p className={s.cat}>{p.category}</p>
                <h3 className={s.title}>{p.title}</h3>
                <p className={s.text}>{p.summary}</p>
                <div className={s.meta}>
                  <p className={s.row}>
                    <span className={s.who}><Icon name="building" size={13} />{p.client}</span>
                    <span className={s.where}><Icon name="pin" size={13} />{p.place}</span>
                  </p>
                  <p className={s.row}>
                    <span className={s.volt}><Icon name="bolt" size={13} />{p.voltage ?? "HT & LT"}</span>
                    {p.capacity && <span className={s.cap}><Icon name="sun" size={13} />{p.capacity}</span>}
                  </p>
                  <Link href={`/projects#${p.slug}`} className={s.view}>
                    <span><Icon name="eye" size={14} />View Details<span className="visually-hidden">: {p.title}</span></span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <div className={s.cta}>
          <Button href="/projects">Explore Complete Portfolio (46+ Projects) →</Button>
        </div>
      </div>
    </section>
  );
}
