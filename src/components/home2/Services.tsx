import Link from "next/link";
import { Button, SectionHead } from "@/components/ui/ui";
import { Icon } from "@/components/ui/Icon";
import { SERVICES } from "@/content/m/services";
import s from "./Services.module.css";

// Adler home, section 5: four service cards with icon wells, numbers and "Learn details", button below.
export function Services() {
  return (
    <section className="section" data-wire="services">
      <div className="wrap">
        <SectionHead
          tag="Electrical engineering capabilities"
          title={<>End-to-End <span className="accent">Electrical Services</span></>}
          lead="Turnkey electrification, EHV substations and lines, HT/LT panels and bus duct, and statutory approvals for demanding industrial and infrastructure sites."
        />
        <ul className={s.grid}>
          {SERVICES.map((sv) => (
            <li key={sv.slug} className={s.card} data-wire-feed={sv.n === "01" ? "services" : undefined}>
              <span className={s.icon}><Icon name={sv.icon} size={22} /></span>
              <p className={s.n}>{sv.n}</p>
              <h3 className={s.title}>{sv.title}</h3>
              <p className={s.text}>{sv.short}</p>
              <Link href={`/services/${sv.slug}`} className={s.more}>
                Learn Details <span aria-hidden="true">→</span>
                <span className="visually-hidden">: {sv.title}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className={s.cta}>
          <Button href="/services">Explore Full Engineering Scope →</Button>
        </div>
      </div>
    </section>
  );
}
