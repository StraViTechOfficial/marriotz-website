import { COMPANY, CONTACT } from "@/content/m/company";
import s from "./Contact.module.css";

const q = encodeURIComponent(CONTACT.mapQuery);

/** Adler's contact block: four left-ruled info cards beside a full-height Google map with a directions button. */
export function ContactInfo() {
  return (
    <section className={s.section}>
      <div className={`wrap ${s.grid}`}>
        <div className={s.cards}>
          <div className={s.card}>
            <h2 className={s.h}>Head Office – Pune</h2>
            <p className={s.p}>{CONTACT.address.map((l, i) => <span key={l}>{l}{i < CONTACT.address.length - 1 && <br />}</span>)}</p>
          </div>
          {/* Adler's second card is a branch office. Marriotz has one office, so this card shows where it works. */}
          <div className={`${s.card} ${s.alt}`}>
            <h2 className={s.h}>Project Sites – Maharashtra</h2>
            <p className={s.p}>Pune, Satara, Raigad, Palghar, Thane, Ratnagiri and Akola districts</p>
          </div>
          <div className={s.card}>
            <h2 className={s.h}>Phone &amp; Email</h2>
            {CONTACT.phones.map((p) => <p key={p.href} className={s.p}><a href={p.href}>{p.text}</a></p>)}
            {CONTACT.emails.map((e) => <p key={e.href} className={s.p}><a href={e.href}>{e.text}</a></p>)}
          </div>
          <div className={s.card}>
            <h2 className={s.h}>Business Hours</h2>
            <p className={s.p}>{CONTACT.hours} (IST)</p>
            <p className={s.p}>Contact: {COMPANY.founder}, {COMPANY.founderRole}</p>
          </div>
        </div>

        <div className={s.map}>
          <iframe
            src={`https://www.google.com/maps?q=${q}&output=embed`}
            title="Marriotz office location, Rahatni, Pune"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <a className={s.directions} href={`https://www.google.com/maps/dir/?api=1&destination=${q}`} target="_blank" rel="noopener noreferrer">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m3 11 19-9-9 19-2-8-8-2Z" />
            </svg>
            Get Directions
          </a>
        </div>
      </div>
    </section>
  );
}
