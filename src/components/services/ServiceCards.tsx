import Link from "next/link";
import { SERVICES } from "@/content/m/services";
import { Icon } from "@/components/ui/Icon";
import { SectionHead } from "@/components/ui/ui";
import s from "./ServiceCards.module.css";

/** Adler's services index grid: four white cards with icon well, number, title, three lines and a link. */
export function ServiceCards() {
  return (
    <section className="section section-tint">
      <div className="wrap">
        <SectionHead
          tag="Electrical Engineering Capabilities"
          title={<>End-to-End <span className="accent">Electrical Services</span></>}
          lead="Turnkey electrification, EHV substations and lines, HT/LT panels and automation, and statutory approvals for industry, utilities and buildings."
        />
        <div className={s.grid}>
          {SERVICES.map((sv) => (
            <article key={sv.slug} className={s.card}>
              <span className={s.bar} aria-hidden="true" />
              <span className={s.well}><Icon name={sv.icon} size={22} /></span>
              <span className={s.n}>{sv.n}</span>
              <h3 className={s.title}>{sv.title}</h3>
              <p className={s.text}>{sv.short}</p>
              <Link className={s.link} href={`/services/${sv.slug}`}>
                Learn Details<span aria-hidden="true">→</span>
                <span className="visually-hidden">: {sv.title}</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
