import Image from "next/image";
import { SHIMMER } from "@/lib/shimmer";
import { photoAlt } from "@/lib/seo/alt";
import Link from "@/components/ui/Link";
import { SERVICE_PAGES, type ServicePageData } from "@/content/m/service-pages";
import { CONTACT } from "@/content/m/company";
import { Contact } from "@/components/home3/Contact";
import { Cta, Arrow } from "@/components/home3/kit";
import faq from "@/components/home3/Faq.module.css";
import { Reveal } from "./Reveal";
import { ItemTabs } from "./ItemTabs";
import s from "./ServicePage.module.css";

/*
  One service (founder's rulings, 19 Dec): head, overview with the enquiry card, then every item in a full-width black
  section. Photo and text swap sides; each item stays and the next slides up over it (CSS sticky, as Home's service
  cards). Photos are whole and sharp: no fades, no tint. No scroll lock. Phones (to 860 px): the items are a sideways rail under a held row of their names.
*/
// A title without its bracket or voltage tail, for the phone's row of names
const brief = (t: string) => t.replace(/ \([^)]*\)/, "").replace(/, \d.*$/, "");

export function ServicePage({ page: p }: { page: ServicePageData }) {
  const n = p.items.length;
  return (
    <>
      <section className={s.head}>
        <div className={`wrap ${s.headGrid}`}>
          <div>
            <h1 className={s.h1}>{p.h1 ?? p.name}</h1>
            <p className={s.sub}>{p.sub}</p>
            <Cta href="#contact">Get a quote</Cta>
          </div>
          <div className={`${s.headPhoto} ${s.notch}`}>
            <Image src={p.photo.src} alt={p.photo.alt} fill placeholder={SHIMMER} preload fetchPriority="high" sizes="(max-width: 599px) 100vw, (max-width: 860px) 50vw, 55vw" style={{ objectPosition: p.photo.pos }} />
          </div>
        </div>
      </section>

      <section className={s.intro}>
        <div className={`wrap ${s.introGrid}`}>
          <div>
            <h2 className={s.h2}>{p.heading}</h2>
            <p className={s.overview}>{p.overview}</p>
            <h3 className={s.covers}>{p.coversHeading}</h3>
            {p.stops ? (
              <Reveal as="ol" className={s.stops}>
                {p.stops.map((x, i) => <li key={x.name} style={{ "--i": i } as React.CSSProperties}><b>{x.name}</b><span>{x.text}</span></li>)}
              </Reveal>
            ) : (
              <dl className={s.deals}>{p.deals?.map((x) => <div key={x.name}><dt>{x.name}</dt><dd>{x.text}</dd></div>)}</dl>
            )}
          </div>
          <aside className={`${s.ask} ${s.notch}`}>
            <h2 className={s.askTitle}>Have a project in mind?</h2>
            <p>Send your BOQ, single-line diagram or load details. Our engineers will review them and prepare a quotation.</p>
            <Cta href="#contact">Request a quote</Cta>
            <dl>
              <div><dt>Call</dt><dd><a href={CONTACT.phones[0].href}>{CONTACT.phones[0].text}</a></dd></div>
              <div><dt>WhatsApp</dt><dd><a href={CONTACT.whatsapp} target="_blank" rel="noopener">Message us</a></dd></div>
            </dl>
          </aside>
        </div>
      </section>

      <section className={s.items} aria-labelledby="items-title">
        <div className="wrap"><h2 id="items-title" className={s.itemsTitle}>{p.itemsHeading}</h2></div>
        <ItemTabs label={p.itemsHeading} items={p.items.map((x) => ({ id: x.id, name: brief(x.title) }))} />
        <div data-rail style={{ timelineScope: p.items.map((_, i) => `--item${i}`).join(", ") } as React.CSSProperties}>
          {p.items.map((x, i) => (
            <article key={x.id} id={x.id} className={s.item} style={{ viewTimelineName: `--item${i}`, "--next": `--item${i + 1}` } as React.CSSProperties}>
              <div className={s.photo}>
                <Image src={x.photo} alt={x.alt} fill sizes="(max-width: 599px) 95vw, (max-width: 860px) 45vw, 50vw" style={{ objectPosition: x.pos }} />
              </div>
              <div className={s.text}>
                <p className={s.count}><b>{i + 1}</b> / {n}</p>
                <h3 className={s.itemTitle}>{x.title}</h3>
                <p className={s.line}>{x.text}</p>
                <ul className={s.points}>{x.points.map((t) => <li key={t}>{t}</li>)}</ul>
                <dl className={s.meta}>
                  <dt>For</dt><dd>{x.for}</dd>
                  {x.project ? <><dt>Project</dt><dd><Link href={`/projects/${x.project.slug}`}>{x.project.text}</Link></dd></> : null}
                </dl>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={s.projects}>
        <div className="wrap">
          <div className={s.projectsHead}><h2 className={s.h2}>{p.projectsHeading}</h2><Cta href={`/projects?work=${p.slug}`} tone="dark">All projects</Cta></div>
          <Reveal as="div" className={s.cards}>
            {p.projects.map((x, i) => (
              <Link key={x.slug} href={`/projects/${x.slug}`} className={s.card} style={{ "--i": i } as React.CSSProperties}>
                <span className={s.cardPhoto}><Image src={x.photo} alt={photoAlt(x.title, x.photo)} fill placeholder={SHIMMER} sizes={i ? "(max-width: 860px) 45vw, 33vw" : "(max-width: 860px) 100vw, 33vw"} /></span>
                <span className={s.badges}><b>{x.status}</b><b>{x.volt}</b></span>
                <span className={s.cardText}><strong>{x.title}</strong><span>{x.text}</span><em>View project <Arrow /></em></span>
              </Link>
            ))}
          </Reveal>
        </div>
      </section>

      <section className={s.faq} aria-labelledby="faq-title">
        <div className={`wrap ${faq.grid}`}>
          <div className={faq.side}><h2 id="faq-title" className={s.h2}>{p.faqHeading}</h2></div>
          <div className={faq.list}>
            {p.faq.map((f, i) => (
              <details key={f.q} name="service-faq" open={i === 0}>
                <summary>
                  <span className={faq.n} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <span className={faq.q}>{f.q}</span>
                  <span className={faq.icon} aria-hidden="true" />
                </summary>
                <div className={faq.a}>
                  <p>{f.a}</p>
                  {f.link ? <Link href={f.link.href} className={faq.more}>{f.link.text} <i aria-hidden="true">→</i></Link> : null}
                </div>
              </details>
            ))}
          </div>
        </div>
        <div className={`wrap ${s.others}`}>
          <h2 className={s.othersTitle}>Other services</h2>
          <div className={s.tiles}>
            {SERVICE_PAGES.filter((x) => x.slug !== p.slug).map((x) => (
              <Link key={x.slug} href={`/services/${x.slug}`} className={s.tile}>
                <span className={s.tilePhoto}><Image src={x.photo.src} alt={x.photo.alt} fill sizes="112px" style={{ objectPosition: x.photo.pos }} /></span>
                <b>{x.name}</b><Arrow />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Contact />
    </>
  );
}
