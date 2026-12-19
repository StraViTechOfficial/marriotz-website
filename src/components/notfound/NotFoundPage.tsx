import { Cta } from "@/components/home3/kit";
import s from "./NotFoundPage.module.css";

/*
  Any address that does not exist. A supply line runs in from the left and stops at an open isolator: live side amber,
  far side dead. The blade swings open once, then the drawing rests. The words are in the HTML and never wait for it.
*/
export function NotFoundPage() {
  return (
    <section className={s.page} aria-labelledby="not-found-title">
      <div className={`wrap ${s.inner}`}>
        <div className={s.text}>
          <h1 id="not-found-title" className={s.title}>Page not found</h1>
          <p className={s.lead}>There is no page at this address. Check the link, or carry on from one of these.</p>
          <div className={s.ways}>
            <Cta href="/">Go to Home</Cta>
            <Cta href="/services" tone="light">See our services</Cta>
          </div>
        </div>
        <p className={s.code} aria-hidden="true">404</p>
      </div>
      <div className={s.line} aria-hidden="true">
        <svg viewBox="0 0 220 120" fill="none">
          <path className={s.dead} d="M150 90H4000" />
          <path className={s.dead} d="M150 78V102" />
          <path className={s.on} d="M-4000 90H56" />
          <path className={`${s.on} ${s.blade}`} d="M62 90H150" />
          <circle className={s.hinge} cx="62" cy="90" r="6" />
        </svg>
      </div>
    </section>
  );
}
