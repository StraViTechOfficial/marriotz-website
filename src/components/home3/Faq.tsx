import { FAQS } from "@/content/m/faqs";
import { Cta } from "./kit";
import sh from "./shared.module.css";
import s from "./Faq.module.css";

// Home 9. BaseGrid's FAQ: title and a contact nudge on the left, plain rows with a plus on the right.
export function Faq() {
  return (
    <section className={`${sh.paper} ${sh.pad}`} aria-labelledby="faq-title">
      <div className={`wrap ${s.grid}`}>
        <div className={s.side}>
          <h2 id="faq-title" className={sh.h2}>What clients <span className={sh.muted}>often ask</span></h2>
          <div className={s.nudge}>
            <p>Still have a question?</p>
            <Cta href="/contact" tone="dark">Contact us</Cta>
          </div>
        </div>
        <div className={s.list}>
          {FAQS.slice(0, 5).map((f, i) => (
            <details key={f.q} name="home-faq" open={i === 0}>
              <summary>{f.q}<span aria-hidden="true" /></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
