import { Button, SectionHead } from "@/components/ui/ui";
import { Icon } from "@/components/ui/Icon";
import s from "./Differentiators.module.css";

// Adler home, section 8: four differentiator cards with icon, number chip, title, tinted key-facts box and text.
const ITEMS = [
  {
    n: "01", icon: "tower", title: "EHV up to 220 kV",
    facts: "132/22 kV LILO · 33/11 kV Substations · HT VCB up to 33 kV",
    text: "EHV lines up to 220 kV and substations with power transformers, built, tested and commissioned by our own engineers and supervisors.",
  },
  {
    n: "02", icon: "layers", title: "End-to-End Scope",
    facts: "Substations • HT/LT Panels • Bus Duct • Cabling • Lighting",
    text: "Design, supply, installation, testing and commissioning under one turnkey contract, with in-house capability for every operation.",
  },
  {
    n: "03", icon: "file", title: "Approvals Handled",
    facts: "MSEDCL · MSETCL · MIDC · PWD",
    text: "Load sanction, plan approval, electrical inspection and charging permission, taken from application to switch-on.",
  },
  {
    n: "04", icon: "trend", title: "Proven at Scale",
    facts: "46+ Projects · 45+ Customers · 15+ Years",
    text: "46+ projects completed for 45+ customers, from 132 kV substations for Nipro and Iljin to MSEDCL network works across Maharashtra.",
  },
];

export function Differentiators() {
  return (
    <section className="section section-tint">
      <div className="wrap">
        <SectionHead
          tag="Core differentiators"
          title={<>What Sets <span className="accent">Marriotz Apart</span></>}
          lead="EHV capability up to 220 kV, one contract from design to charging, statutory approvals handled in-house, and 46+ projects delivered over 15+ years."
        />
        <ul className={s.grid}>
          {ITEMS.map((it) => (
            <li key={it.n} className={s.card}>
              <div className={s.top}>
                <span className={s.icon}><Icon name={it.icon} size={20} /></span>
                <span className={s.n}>{it.n}</span>
              </div>
              <h3 className={s.title}>{it.title}</h3>
              <p className={s.facts}>{it.facts}</p>
              <p className={s.text}>{it.text}</p>
            </li>
          ))}
        </ul>
        <div className={s.cta}>
          <Button href="/about">Learn More About Our Company →</Button>
        </div>
      </div>
    </section>
  );
}
