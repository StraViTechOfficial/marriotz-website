import Image from "next/image";
import { Button, Tag } from "@/components/ui/ui";
import { COMPANY } from "@/content/m/company";
import s from "./WhoWeAre.module.css";

// Adler home, section 3: text card with an amber bar, three numbered values, button; framed photo with a figure badge.
// Values are worded from marriotz.com ("Quality Service", "sincerity, technical expertise, and dedication").
const VALUES = [
  { n: "01", t: "Quality", d: "Skilled engineers, seamless installation and long-term reliability." },
  { n: "02", t: "Safety", d: "Work built to strict safety and operational standards on every site." },
  { n: "03", t: "Trust", d: "Sincerity, technical expertise and dedication on every job." },
];

export function WhoWeAre() {
  return (
    <section className="section" aria-labelledby="who-title">
      <div className="wrap">
        <div className={s.head}>
          <Tag>Who we are</Tag>
          <h2 id="who-title">Turnkey Electrical Contractor · <span className="accent">Headquartered in Pune</span></h2>
        </div>
        <div className={s.grid}>
          <div className={s.text}>
            <div className={s.card}>
              <p>
                {COMPANY.name} (MEEP) is a turnkey electrical contractor headquartered in Pune, Maharashtra. We handle design,
                consultancy, supply, installation, testing and commissioning of electrical systems from ELV to EHV, with in-house
                capability for every operation. Over 15+ years we have completed 46+ projects for 45+ customers, from 132 kV
                substations and tower lines to HT/LT panels, bus duct and building wiring.
              </p>
              <p className={s.led}>✦ Led by {COMPANY.founder}, {COMPANY.founderRole}, with a team of 60+ engineers, supervisors and field staff.</p>
            </div>
            <ol className={s.values}>
              {VALUES.map((v) => (
                <li key={v.n}>
                  <span className={s.n}>{v.n}</span>
                  <div>
                    <h3>{v.t}</h3>
                    <p>{v.d}</p>
                  </div>
                </li>
              ))}
            </ol>
            <Button href="/about" className={s.btn}>Read More About Us →</Button>
          </div>

          <div className={s.media}>
            <figure className={s.frame}>
              <Image src="/photos/yard-from-above.jpg" alt="A Marriotz-built substation yard seen from above" fill sizes="(max-width: 1024px) 90vw, 448px" />
              <figcaption>
                <span>Turnkey Electrical Contractor</span>
                From Approval to Switch-On
              </figcaption>
            </figure>
            <p className={s.badge}><strong>15<small>+</small></strong>Years of Experience</p>
          </div>
        </div>
      </div>
    </section>
  );
}
