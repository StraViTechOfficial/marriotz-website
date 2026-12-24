import Image from "next/image";
import { SHIMMER } from "@/lib/shimmer";
import Link from "@/components/ui/Link";
import { Q_HEAD, TESTS, CHECKS, SAFETY, HANDOVER } from "@/content/m/quality-page";
import { Cta } from "@/components/home3/kit";
import { Contact } from "@/components/home3/Contact";
import { QualityMotion } from "./QualityMotion";
import sh from "@/components/home3/shared.module.css";
import s from "./QualityPage.module.css";

// /quality-safety: what is checked before power goes on. Head; tests by equipment (tabs, the page's one movement);
// the three checks before charging; safety on site; what the client receives at handover; contact band.
// Phones have their own composition (the max-width: 899px part of the CSS, phoneSetup in QualityMotion).
// Whole page in the HTML: without JS every equipment panel is listed.
const Tick = () => <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.6l3.4 3.4 7.6-8" /></svg>;

// Phones only: one switch of the line that runs down the three checks (a make contact hinged at its lower end), the
// wire to the next one, and the lamp at the end. Drawn closed and live; QualityMotion opens it before it is reached.
const Switch = ({ lamp }: { lamp: boolean }) => (
  <span className={s.sw} aria-hidden="true">
    <svg viewBox="0 0 32 44"><path className={s.feed} d="M22 0v8" /><path className={s.arm} d="M22 36V9" /><path className={s.feed} d="M22 36v8" /><circle cx="22" cy="9" r="2.6" /><circle cx="22" cy="36" r="2.6" /></svg>
    <i className={s.wire} /><i className={s.live} />
    {lamp ? <svg className={s.lamp} viewBox="0 0 28 28"><circle cx="14" cy="14" r="12" /><path d="M5.5 5.5l17 17M22.5 5.5l-17 17" /></svg> : null}
  </span>
);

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
            <Image src={Q_HEAD.photo.src} alt={Q_HEAD.photo.alt} fill placeholder={SHIMMER} priority fetchPriority="high" sizes="(max-width: 900px) 100vw, 45vw" />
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
          <div className={s.tabs} data-tabs role="tablist" aria-label="Equipment">
            {TESTS.map((k, i) => (
              <button key={k.name} type="button" role="tab" id={`qt-${i}`} aria-controls={`qp-${i}`} aria-selected={i === 0} tabIndex={i === 0 ? 0 : -1}
                className={s.tab} data-tab {...(i === 0 ? { "data-on": "" } : {})}>
                <span>{String(i + 1).padStart(2, "0")}</span>{k.name}
              </button>
            ))}
            <i className={s.mark} data-mark aria-hidden="true" />
          </div>
          <div className={s.panels} data-rail>
            {TESTS.map((k, i) => (
              <div key={k.name} role="tabpanel" id={`qp-${i}`} aria-labelledby={`qt-${i}`} className={s.panel} data-panel {...(i === 0 ? { "data-on": "" } : {})}>
                <figure className={s.panelPhoto}><Image src={k.photo} alt={k.alt} fill sizes="(max-width: 599px) 88vw, (max-width: 900px) 45vw, 40vw" /></figure>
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
          <ol className={s.steps} data-line>
            {CHECKS.map((c, i) => (
              <li key={c.what} className={s.step}>
                <Switch lamp={i === CHECKS.length - 1} />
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
            <dl className={s.rules} data-rules>
              {SAFETY.points.map((p, i) => (
                <div key={p.title}>
                  <dt id={`rule-${i}`}>{p.title}<button type="button" className={s.hit} aria-labelledby={`rule-${i}`} aria-controls={`rule-text-${i}`} aria-expanded="true" /></dt>
                  <dd id={`rule-text-${i}`}>{p.text}</dd>
                </div>
              ))}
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
          <ul className={s.docs} data-docs>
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
