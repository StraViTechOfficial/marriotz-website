import Image from "next/image";
import { CONTACT } from "@/content/m/company";
import { Cta } from "@/components/home3/kit";
import { Icon, WhatsAppGlyph } from "@/components/ui/Icon";
import { EnquiryForm } from "./EnquiryForm";
import sh from "@/components/home3/shared.module.css";
import s from "./ContactPage.module.css";

// /contact: where "Get a quote" lands. Top: the ways to reach us beside the enquiry form; what happens after you
// send; the office with a Google map (embed without an API key, like krishamechatronics.com) and its own "Open in Maps"
// card. No closing contact band here: this page is the contact. Still; complete without JS (the map is an iframe).
// Words from marriotz.com (source/text/contact.txt) except the three steps (SEED, docs/seeded/services-projects-contact.md).
// Marriotz's own Google Maps listing, by its Google number (cid), not a search for the building.
const MAP_CID = "11839823102170653776";
const MAP_EMBED = `https://www.google.com/maps?cid=${MAP_CID}&z=15&output=embed`;
const MAP_OPEN = `https://www.google.com/maps?cid=${MAP_CID}`;
const STEPS = [
  { title: "An engineer calls you back", photo: "con-formal-call", alt: "A man in a suit on a phone call at a desk, writing notes", text: "About the site, the load you need and the supply you have now." },
  { title: "Site visit and load study", photo: "con-site-notes", alt: "A man in a helmet and safety vest writing notes on a clipboard inside an industrial building", text: "Where the job needs it, before anything is priced." },
  { title: "Scope and quotation", photo: "con-quotation", alt: "A man working out figures on a calculator, over technical drawings", text: "What we will supply and do, the approvals it needs, and the price." },
];

export function ContactPage() {
  return (
    <>
      <section className={s.top} aria-labelledby="contact-page-title">
        <div className={`wrap ${s.topGrid}`}>
          <div className={s.intro}>
            <h1 id="contact-page-title" className={s.title}>Get in touch for an electrical quotation</h1>
            <p className={s.lead}>
              Tell us about the site, the load and the work you need: HT/LT supply, a substation, panels, MSEDCL approvals or testing. An engineer will take it from there. We take on work across India.
            </p>
            <dl className={s.ways}>
              <div><dt>Call</dt><dd>{CONTACT.phones.map((p) => <a key={p.href} href={p.href}><Icon name="phone" className={s.wayIcon} />{p.text}</a>)}</dd></div>
              <div><dt>Email</dt><dd>{CONTACT.emails.map((e) => <a key={e.href} href={e.href}><Icon name="mail" className={s.wayIcon} />{e.text}</a>)}</dd></div>
              <div><dt>WhatsApp</dt><dd><a href={CONTACT.whatsapp} target="_blank" rel="noopener"><span className={s.wayWa}><WhatsAppGlyph size={22} /></span>Message us</a></dd></div>
            </dl>
          </div>
          <div className={s.card}><EnquiryForm /></div>
        </div>
      </section>

      <section className={s.next} aria-labelledby="next-title">
        <div className="wrap">
          <h2 id="next-title" className={s.h3}>What happens after you send</h2>
          <ol className={s.steps}>
            {STEPS.map((st, i) => (
              <li key={st.title}><Image className={s.stepPhoto} src={`/photos/stock/${st.photo}.jpg`} alt={st.alt} width={1400} height={1050} sizes="(max-width: 899px) 90vw, 32vw" /><span>{String(i + 1).padStart(2, "0")}</span><b>{st.title}</b><p>{st.text}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`${sh.black} ${sh.onBlack} ${s.office}`} aria-labelledby="office-title">
        <div className={`wrap ${s.officeGrid}`}>
          <div>
            <h2 id="office-title" className={sh.h2}>Our office</h2>
            <p className={sh.lead}>Based in Pune, serving sites across India.</p>
            <address className={s.address}>
              {CONTACT.address.map((l) => <span key={l}>{l}</span>)}
            </address>
            <div className={s.dir}><Cta href={MAP_OPEN}>Get directions</Cta></div>
          </div>
          <figure className={s.map}>
            <iframe src={MAP_EMBED} title="Map: Marriotz office, Metro 9 Business Centre, Rahatani, Pune" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            {/* phones: the map never takes a swipe; a tap opens the Maps app (same place as Get directions) */}
            <a className={s.mapTap} href={MAP_OPEN} tabIndex={-1} aria-hidden="true" />
          </figure>
        </div>
      </section>
    </>
  );
}
