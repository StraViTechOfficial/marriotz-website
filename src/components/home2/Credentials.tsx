import Link from "next/link";
import { SectionHead } from "@/components/ui/ui";
import { Icon } from "@/components/ui/Icon";
import { APPROVALS_STRIP, CREDENTIALS } from "@/content/m/credentials";
import s from "./Credentials.module.css";

// Adler home, section 4: tint band, 2x2 licence cards and a wide approvals strip. Numbers are placeholders
// until the client sends copies (docs/seeded/home.md).
export function Credentials() {
  return (
    <section className="section section-tint">
      <div className="wrap">
        <SectionHead
          tag="Licences & credentials"
          title={<>Licensed, Registered, <span className="accent">Approved</span></>}
          lead="Marriotz holds the licences and registrations an electrical contractor needs in Maharashtra, and takes projects through MSEDCL, MSETCL, MIDC and PWD approvals. Copies are shared with procurement teams on request."
        />
        <div className={s.box}>
          <ul className={s.grid}>
            {CREDENTIALS.map((c) => (
              <li key={c.title} className={s.card}>
                <div className={s.top}>
                  <span className={s.icon}><Icon name={c.icon} size={20} /></span>
                  <span className={s.issuer}>{c.issuer}</span>
                </div>
                <h3 className={s.title}>{c.title}</h3>
                <p className={s.number}>{c.number}</p>
                <p className={s.detail}>{c.detail}</p>
                <p className={s.verify}>
                  <span>Verify:</span>
                  <Link href="/contact">{c.verify}</Link>
                </p>
              </li>
            ))}
          </ul>
          <div className={s.strip}>
            <span className={s.tick}><Icon name="check" size={20} /></span>
            <div>
              <p className={s.stripTitle}>{APPROVALS_STRIP.title}</p>
              <p className={s.stripText}>
                {APPROVALS_STRIP.text.map((t, i) => (i % 2 ? <strong key={i}>{t}</strong> : t))}
              </p>
            </div>
            <span className={s.chip}>{APPROVALS_STRIP.chip}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
