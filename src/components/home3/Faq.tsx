import Link from "@/components/ui/Link";
import { HOME_FAQ } from "@/content/m/faqs";
import { Cta } from "./kit";
import sh from "./shared.module.css";
import s from "./Faq.module.css";

/*
  Home 9. BaseGrid's FAQ, a little better: the heading and a short nudge to the contact band below on the left (held in view while the list
  is read), all seven questions numbered on the right. One answer open at a time (native <details name>), opening
  smoothly where the browser can animate to auto height, and each answer ends with the page that shows it.
  Works without JS; reduced motion opens without movement.
*/
export function Faq() {
  return (
    <section className={`${sh.paper} ${sh.pad}`} aria-labelledby="faq-title">
      <div className={`wrap ${s.grid}`}>
        <div className={s.side}>
          <h2 id="faq-title" className={sh.h2}>What clients <span className={sh.muted}>often ask</span></h2>
          <div className={s.nudge}>
            <p>A question about your own site or load? Call us or send it through the form below.</p>
            <Cta href="#contact" tone="dark">Ask us</Cta>
          </div>
        </div>
        <div className={s.list}>
          {HOME_FAQ.map((f, i) => (
            <details key={f.q} name="home-faq" open={i === 0}>
              <summary>
                <span className={s.n} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <span className={s.q}>{f.q}</span>
                <span className={s.icon} aria-hidden="true" />
              </summary>
              <div className={s.a}>
                <p>{f.a}</p>
                {f.link ? <Link href={f.link.href} className={s.more}>{f.link.text} <i aria-hidden="true">→</i></Link> : null}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
