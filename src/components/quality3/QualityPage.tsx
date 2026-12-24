import Image from "next/image";
import Link from "@/components/ui/Link";
import { Q_HEAD, TESTS, CHECKS, SAFETY, HANDOVER } from "@/content/m/quality-page";
import { Cta } from "@/components/home3/kit";
import { Contact } from "@/components/home3/Contact";
import { QualityMotion } from "./QualityMotion";
import sh from "@/components/home3/shared.module.css";
import s from "./QualityPage.module.css";

// /quality-safety: what is checked before power goes on. Head; tests by equipment (tabs, the page's one movement);
// the three checks before charging; safety on site; what the client receives at handover; contact band.
// Whole page in the HTML: without JS every equipment panel is listed.
const Tick = () => <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.6l3.4 3.4 7.6-8" /></svg>;

export function QualityPage() {
  return (
    <div data-quality>
      <header className={s.head}>
        <div className={`wrap ${s.headGrid}`}>
          <div>
            <h1 className={s.title}>{Q_HEAD.title}</h1>
            <p className={s.lead}>{Q_HEAD.lead}</p>
          </div>
          <figure className={s.headPhoto}>
            <Image src={Q_HEAD.photo.src} alt={Q_HEAD.photo.alt} fill priority sizes="(max-width: 900px) 100vw, 45vw" />
          </figure>
        </div>
      </header>

      {/* 1. Tests by equipment */}
      <section className={s.tests} aria-labelledby="tests-title" data-qtabs>
        <div className="wrap">
          <div className={s.secHead}>
            <h2 id="tests-title" className={sh.h2}>Electrical tests before switch-on</h2>
            <p className={sh.lead}>Pick the equipment to see the tests it goes through and the record you receive.</p>
          </div>
          <div className={s.tabs} role="tablist" aria-label="Equipment">
            {TESTS.map((k, i) => (
              <button key={k.name} type="button" role="tab" id={`qt-${i}`} aria-controls={`qp-${i}`} aria-selected={i === 0} tabIndex={i === 0 ? 0 : -1}
                className={s.tab} data-tab {...(i === 0 ? { "data-on": "" } : {})}>
                <span>{String(i + 1).padStart(2, "0")}</span>{k.name}
              </button>
            ))}
          </div>
          <div className={s.panels}>
            {TESTS.map((k, i) => (
              <div key={k.name} role="tabpanel" id={`qp-${i}`} aria-labelledby={`qt-${i}`} className={s.panel} data-panel {...(i === 0 ? { "data-on": "" } : {})}>
                <figure className={s.panelPhoto}><Image src={k.photo} alt={k.alt} fill sizes="(max-width: 900px) 100vw, 40vw" /></figure>
                <div className={s.panelText}>
                  <h3 className={s.panelName}>{k.name}</h3>
                  <ul className={s.list}>
                    {k.tests.map((t, n) => <li key={t} style={{ ["--d" as string]: n } as React.CSSProperties}><Tick />{t}</li>)}
                  </ul>
                  <p className={s.record}><span>Recorded in</span><strong>{k.record}</strong></p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Three checks before charging */}
      <section className={`${sh.black} ${sh.onBlack} ${s.checks}`} aria-labelledby="checks-title">
        <div className="wrap">
          <div className={s.secHead}>
            <h2 id="checks-title" className={sh.h2}>Three checks before power goes on</h2>
            <p className={sh.lead}>
              We also handle the approvals that lead up to them. <Link href="/#build-title">How a project runs</Link>
            </p>
          </div>
          <ol className={s.steps}>
            {CHECKS.map((c, i) => (
              <li key={c.what} className={s.step}>
                <span className={s.stepNo}>{String(i + 1).padStart(2, "0")}</span>
                <small>{c.who}</small>
                <h3>{c.what}</h3>
                <p>{c.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 3. Safety on site */}
      <section className={s.safety} aria-labelledby="safety-title">
        <div className={`wrap ${s.safetyGrid}`}>
          <figure className={s.safetyPhoto}><Image src={SAFETY.photo.src} alt={SAFETY.photo.alt} fill sizes="(max-width: 900px) 100vw, 42vw" /></figure>
          <div>
            <h2 id="safety-title" className={sh.h2}>Electrical safety on site</h2>
            <dl className={s.rules}>
              {SAFETY.points.map((p) => <div key={p.title}><dt>{p.title}</dt><dd>{p.text}</dd></div>)}
            </dl>
            <p className={s.lead2}>
              <span>Site supervision</span>
              <strong>{SAFETY.supervisor.name}</strong>
              {SAFETY.supervisor.role}, {SAFETY.supervisor.years}
            </p>
          </div>
        </div>
      </section>

      {/* 4. Handover */}
      <section className={s.handover} aria-labelledby="handover-title">
        <div className={`wrap ${s.handoverGrid}`}>
          <div>
            <h2 id="handover-title" className={sh.h2}>What you receive at handover</h2>
            <p className={sh.lead}>For a tender or a pre-qualification, we can send a sample test report and our company documents first.</p>
            <div className={s.ask}><Cta href="/contact">Ask for a sample test report</Cta></div>
          </div>
          <ul className={s.docs}>
            {HANDOVER.map((d, i) => (
              <li key={d.doc}><span>{String(i + 1).padStart(2, "0")}</span><b>{d.doc}</b><small>{d.note}</small></li>
            ))}
          </ul>
        </div>
      </section>

      <Contact />
      <QualityMotion />
    </div>
  );
}
