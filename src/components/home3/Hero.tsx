import Image from "next/image";
import Link from "@/components/ui/Link";
import { HeroVideo } from "@/components/home2/HeroVideo";
import { Cta } from "./kit";
import s from "./Hero.module.css";

const PICKS = [
  { n: "01", href: "/projects/iljin-kesurdi", src: "/photos/iljin-gate.jpg", name: "Iljin, 132 kV" },
  { n: "02", href: "/projects/nipro-shirwal", src: "/photos/nipro-yard.jpg", name: "Nipro, 132 kV" },
  { n: "03", href: "/projects/khed-sez", src: "/photos/khed-yard.jpg", name: "Khed SEZ, 33/11 kV" },
];

// Home 1. Site film; label, headline and one action on the left; three real projects as small frames on the right.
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
      <div className={`wrap ${s.inner}`}>
        <div className={s.copy}>
          <h1 id="hero-title" className={s.title}>Government licensed turnkey electrical contractors &amp; suppliers for industry</h1>
          <p className={s.lead}>From liaisoning to handover: HT/LT systems, substations and lines up to 220 kV, and panels. Based in Pune, serving sites across India.</p>
          <div className={s.actions}><Cta href="/contact">Get a quote</Cta></div>
        </div>
        <ul className={s.picks} aria-label="Recent projects">
          {PICKS.map((p) => (
            <li key={p.n}>
              <Link href={p.href} className={s.pick}>
                <Image src={p.src} alt="" width={240} height={160} sizes="120px" />
                <span className={s.pickN}>{p.n}</span>
                <span className={s.pickName}>{p.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
