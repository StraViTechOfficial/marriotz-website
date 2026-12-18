import Image from "next/image";
import { SectionHead } from "@/components/ui/ui";
import { INDUSTRIES } from "@/content/m/industries";
import s from "./Industries.module.css";

// Adler home, section 6: tint band, 3 + 2 dark photo cards with number chip, title, two lines and a PROOF line.
export function Industries() {
  return (
    <section className="section section-tint" data-wire="industries">
      <div className="wrap">
        <SectionHead
          tag="Industries we serve"
          title={<>Built for <span className="accent">Industry, Utilities &amp; Infrastructure</span></>}
          lead="Turnkey electrical contracting for high-reliability sectors, with named, referenceable projects behind each one."
        />
        <ul className={s.grid}>
          {INDUSTRIES.map((it) => (
            <li key={it.n} className={s.card}>
              <Image src={it.image} alt={it.alt} fill sizes="(max-width: 640px) 92vw, (max-width: 1100px) 46vw, 364px" />
              <span className={s.n}>{it.n}</span>
              <div className={s.body}>
                <h3 className={s.title}>{it.title}</h3>
                <p className={s.text}>{it.text}</p>
                <p className={s.proof}><b>Proof:</b><span>{it.proof}</span></p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
