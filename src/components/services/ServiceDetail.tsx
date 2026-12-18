import Link from "next/link";
import type { Service } from "@/content/m/services";
import { Icon } from "@/components/ui/Icon";
import s from "./ServiceDetail.module.css";

/** Adler's service page body: overview, capabilities grid, sector chips, and the dark sticky enquiry card. */
export function ServiceDetail({ service }: { service: Service }) {
  return (
    <section className={s.section}>
      <div className={`wrap ${s.grid}`}>
        <div className={s.main}>
          <span className={s.well}><Icon name={service.icon} size={34} /></span>
          <h2 className={s.h2}>Engineering Scope &amp; Overview</h2>
          <p className={s.overview}>{service.overview}</p>

          <h3 className={s.h3}>Key Technical Capabilities</h3>
          <ul className={s.caps}>
            {service.capabilities.map((c) => (
              <li key={c}><Icon name="check" size={18} className={s.tick} /><span>{c}</span></li>
            ))}
          </ul>

          <h3 className={s.h3}>Target Sectors</h3>
          <ul className={s.chips}>
            {service.sectors.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </div>

        <aside>
          <div className={s.cta}>
            <h3 className={s.ctaTitle}>Have a Project Requirement?</h3>
            <p className={s.ctaText}>
              Share your BOQ, single line diagram or load details with our engineering team for a technical review and quotation.
            </p>
            <Link className={s.ctaBtn} href="/contact">Request Technical Proposal →</Link>
          </div>
        </aside>
      </div>
    </section>
  );
}
