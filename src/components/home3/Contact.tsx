import { CONTACT } from "@/content/m/company";
import { QuickForm } from "./QuickForm";
import s from "./Contact.module.css";

// Home 10. The closing band, BaseGrid's CTA in Marriotz terms: one large line, then the ways to reach us
// beside a three-field form set straight on the black.
export function Contact() {
  return (
    <section className={s.band} aria-labelledby="contact-title" id="contact">
      <div className="wrap">
        <div className={s.head}>
          <h2 id="contact-title" className={s.title}>Plan your next electrical project with us</h2>
        </div>
        <div className={s.grid}>
          <dl className={s.ways}>
            <div><dt>Call</dt><dd>{CONTACT.phones.map((p) => <a key={p.href} href={p.href}>{p.text}</a>)}</dd></div>
            <div><dt>Email</dt><dd><a href={CONTACT.emails[0].href}>{CONTACT.emails[0].text}</a></dd></div>
            <div><dt>WhatsApp</dt><dd><a href={CONTACT.whatsapp} target="_blank" rel="noopener">Message us</a></dd></div>
            <div><dt>Office</dt><dd>{CONTACT.address.join(", ")}</dd></div>
          </dl>
          <QuickForm />
        </div>
      </div>
    </section>
  );
}
