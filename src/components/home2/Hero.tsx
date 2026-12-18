import { Button } from "@/components/ui/ui";
import { FIGURES } from "@/content/m/company";
import { HeroVideo } from "./HeroVideo";
import s from "./Hero.module.css";

// Adler home, section 1: full-bleed dark film; left: pill badge, two-tone headline, paragraph, two buttons,
// one line of facts; right: four stacked figure cards; a vertical label on the left edge.
export function Hero() {
  return (
    <section className={s.hero} aria-labelledby="hero-title">
      <div className={s.film} aria-hidden="true">
        <picture>
          <source media="(max-width: 720px) and (orientation: portrait)" type="image/avif" srcSet="/video/still-tall.avif" />
          <source type="image/avif" srcSet="/video/still-1280.avif 1280w, /video/still-1920.avif 1920w" sizes="100vw" />
          <img src="/video/still.jpg" alt="" width={1600} height={900} fetchPriority="high" />
        </picture>
        <HeroVideo />
      </div>

      <div className={s.side} aria-hidden="true">
        <i />
        <span>Turnkey Contractor</span>
        <i />
      </div>

      <div className={`wrap ${s.inner}`}>
        <div className={s.copy}>
          <p className={s.badge}><span className={s.dot} />Turnkey Electrical Contractor · ELV to EHV, up to 220 kV</p>
          <h1 id="hero-title" className={s.title}>
            From Approval to Switch-On. <span>End-to-End Electrical Solutions up to 220&nbsp;kV.</span>
          </h1>
          <p className={s.lead}>
            Turnkey HT/LT and EHV electrical works for factories, utilities, IT parks, housing and wind power. Marriotz takes every
            job from design and approvals through supply, installation, testing and commissioning.
          </p>
          <div className={s.actions}>
            <Button href="/projects">View Projects</Button>
            <Button href="#proposal" variant="outline">Request a Proposal</Button>
          </div>
          <p className={s.facts}><span className={s.dot} />46+ projects · 45+ happy customers · 15+ years · Pune, Maharashtra</p>
        </div>

        <ul className={s.stats} aria-label="Marriotz in figures">
          {FIGURES.map((f, i) => (
            <li key={f.label} className={`${s.stat} ${i === FIGURES.length - 1 ? s.statOn : ""}`}>
              <div>
                <p className={s.value}>{f.value}<small>{f.unit === "kV" ? " kV" : f.unit}</small></p>
                <p className={s.label}>{f.label}</p>
              </div>
              <span className={s.spark} aria-hidden="true">✦</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
