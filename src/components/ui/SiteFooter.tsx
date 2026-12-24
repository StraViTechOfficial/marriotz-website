import Link from "@/components/ui/Link";
import { COMPANY, CONTACT, NAV } from "@/content/m/company";
import { SERVICES } from "@/content/m/services";
import { Cta } from "@/components/home3/kit";
import { Bricolage_Grotesque } from "next/font/google";
import s from "./SiteFooter.module.css";

// The two lines beside the wordmark (founder's pick, 19 Dec 2026: option 4 of the font lab). Self-hosted by next/font.
const bric = Bricolage_Grotesque({ subsets: ["latin"], weight: "500", display: "swap" });

// BaseGrid's footer: white, a line about the firm with one action, three columns, and the name set huge.
export function SiteFooter() {
  return (
    <footer className={s.footer}>
      <div className={`wrap ${s.top}`}>
        <div className={s.about}>
          <p>Government licensed turnkey electrical contractors and suppliers. All electrification from EHV to ELV, from liaisoning to handover, across India.</p>
          <Cta href="/contact" tone="dark">Work with us</Cta>
        </div>
        <nav className={`${s.col} ${s.explore}`} aria-label="Footer">
          <h3>Explore</h3>
          <ul>{NAV.map((l) => <li key={l.label}><Link href={l.href}>{l.label}</Link></li>)}<li><Link href="/contact">Get in touch</Link></li></ul>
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
            <li className={s.phoneOnly}><a href={CONTACT.whatsapp} target="_blank" rel="noopener">WhatsApp us</a></li>
            <li className={s.addr}>{CONTACT.address.join(", ")}</li>
          </ul>
        </div>
      </div>
      <div className={`wrap ${s.end}`}>
        <p className={s.word} aria-hidden="true">
          <span className={s.big}>Marriotz</span>
          <span className={`${s.side} ${bric.className}`}><span className={s.l1}>Electromech</span><span className={s.l2}>&amp; Engineering Projects</span></span>
        </p>
        <div className={s.bottom}>
          <span>© {new Date().getFullYear()} {COMPANY.name}</span>
          <span>Pune, Maharashtra</span>
          <Link href="/privacy-policy">Privacy policy</Link>
          {/* Who built the site. A plain followed link to our own address; it opens beside the client's site, not in its place. */}
          <span className={s.by}>Website by <a href="https://www.stravitech.com" target="_blank" rel="noopener">StraViTech</a></span>
        </div>
      </div>
    </footer>
  );
}
