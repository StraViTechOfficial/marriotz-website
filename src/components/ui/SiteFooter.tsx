import Link from "next/link";
import { COMPANY, CONTACT, NAV } from "@/content/m/company";
import { SERVICES } from "@/content/m/services";
import { Cta } from "@/components/home3/kit";
import s from "./SiteFooter.module.css";

// BaseGrid's footer: white, a line about the firm with one action, three columns, and the name set huge.
export function SiteFooter() {
  return (
    <footer className={s.footer}>
      <div className={`wrap ${s.top}`}>
        <div className={s.about}>
          <p>Turnkey electrical work from ELV to EHV, for industry, utilities and buildings across Maharashtra.</p>
          <Cta href="/contact" tone="dark">Work with us</Cta>
        </div>
        <nav className={s.col} aria-label="Footer">
          <h3>Explore</h3>
          <ul>{NAV.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}<li><Link href="/contact">Contact</Link></li></ul>
        </nav>
        <div className={s.col}>
          <h3>Services</h3>
          <ul>{SERVICES.map((sv) => <li key={sv.slug}><Link href={`/services/${sv.slug}`}>{sv.title}</Link></li>)}</ul>
        </div>
        <div className={s.col}>
          <h3>Contact</h3>
          <ul>
            {CONTACT.phones.map((p) => <li key={p.href}><a href={p.href}>{p.text}</a></li>)}
            <li><a href={CONTACT.emails[0].href}>{CONTACT.emails[0].text}</a></li>
            <li className={s.addr}>{CONTACT.address.join(", ")}</li>
          </ul>
        </div>
      </div>
      <div className="wrap">
        <p className={s.word} aria-hidden="true">Marriotz</p>
        <div className={s.bottom}>
          <span>© {new Date().getFullYear()} {COMPANY.name}</span>
          <span>Pune, Maharashtra</span>
        </div>
      </div>
    </footer>
  );
}
