import Image from "next/image";
import { Tag, Button } from "@/components/ui/ui";
import { Icon } from "@/components/ui/Icon";
import {
  Q_STATS, Q_QUOTE, QUALITY_POINTS, SAFETY_POINTS, CURRICULUM, DOCUMENTS, EVIDENCE, Q_CTA,
} from "@/content/m/quality";
import s from "./Quality.module.css";

// The Quality & Safety page, section by section after adlercontracts.in/quality-safety.

function Head({ tag, title, accent, lead }: { tag: string; title: string; accent: string; lead: string }) {
  return (
    <div className={s.head}>
      <Tag>{tag}</Tag>
      <h2>{title} <span className="accent">{accent}</span></h2>
      <p>{lead}</p>
    </div>
  );
}

export function QStats() {
  return (
    <section className={s.stats} aria-label="Quality and safety in figures">
      <div className="wrap">
        <ul className={s.statGrid}>
          {Q_STATS.map((q) => (
            <li key={q.label} className={s.stat}>
              <span className={s.statValue}>{q.value}</span>
              <span className={s.statLabel}>{q.label}</span>
              <span className={s.statSub}>{q.sub}</span>
            </li>
          ))}
        </ul>
        <p className={s.quote}>“{Q_QUOTE}”</p>
      </div>
    </section>
  );
}

function PointList({ points }: { points: { title: string; text: string }[] }) {
  return (
    <ul className={s.points}>
      {points.map((p) => (
        <li key={p.title}>
          <span className={s.tick}><Icon name="check" size={14} /></span>
          <div><h4>{p.title}</h4><p>{p.text}</p></div>
        </li>
      ))}
    </ul>
  );
}

export function Frameworks() {
  return (
    <section className={`section ${s.tint}`}>
      <div className="wrap">
        <Head tag="Two working pillars" title="Built for Precision &" accent="Life Safety"
          lead="Industrial clients judge a contractor on quality control and safety record. Here is how Marriotz works on both, on every site." />
        <div className={s.fwGrid}>
          <article className={s.fw}>
            <header className={s.fwHead}>
              <span className={s.fwIcon}><Icon name="clipboard" size={20} /></span>
              <div><h3>Quality Framework</h3><p>Planned, inspected and tested before charging</p></div>
            </header>
            <PointList points={QUALITY_POINTS} />
          </article>
          <article className={s.fw}>
            <header className={s.fwHead}>
              <span className={`${s.fwIcon} ${s.fwIconSafety}`}><Icon name="shield" size={20} /></span>
              <div><h3>Safety Framework</h3><p>Method statements, permits, lockout &amp; PPE</p></div>
            </header>
            <PointList points={SAFETY_POINTS} />
          </article>
        </div>
      </div>
    </section>
  );
}

export function Curriculum() {
  return (
    <section className={`section ${s.white}`}>
      <div className="wrap">
        <Head tag="Worker competence" title="Skill & Safety" accent="Training Curriculum"
          lead="Regular skill and safety training so every crew works safely near high voltage, lifts and rigs correctly, and knows what to do in an emergency." />
        <ol className={s.curGrid}>
          {CURRICULUM.map((c, i) => (
            <li key={c.title} className={s.cur}>
              <h3><span className={s.curNo}>{i + 1}</span>{c.title}</h3>
              <p>{c.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Documents() {
  return (
    <section className={`section ${s.tint}`}>
      <div className="wrap">
        <div className={s.docs}>
          <div className={s.docsTop}>
            <div>
              <Tag both={false}>Ready for audit</Tag>
              <h3>Documents We Submit With Every Project</h3>
              <p>Statutory and engineering documents, delivered before, during and at the end of the work.</p>
            </div>
            <span className={s.docsChip}><Icon name="file" size={14} />Handed over with every project</span>
          </div>
          <ul className={s.docGrid}>
            {DOCUMENTS.map((d) => (
              <li key={d}><span className={s.tickFill}><Icon name="check" size={14} /></span>{d}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Evidence() {
  return (
    <section className={`section ${s.white}`}>
      <div className="wrap">
        <Head tag="On-site evidence" title="Safety & Quality" accent="in Action"
          lead="Field standards we hold every crew to: harnesses at height, dressed cable runs, morning briefings and tested equipment." />
        <ul className={s.evGrid}>
          {EVIDENCE.map((e) => (
            <li key={e.tag} className={s.ev}>
              <Image src={e.image} alt="" fill sizes="(max-width: 700px) 100vw, 380px" />
              <span className={s.evTag}>{e.tag}</span>
              <p>{e.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function QCta() {
  return (
    <section className={s.cta}>
      <div className="wrap">
        <h2>{Q_CTA.title}</h2>
        <p>{Q_CTA.text}</p>
        <div className={s.ctaBtns}>
          <Button href="/contact" small arrow>Request pre-qualification pack</Button>
          <Button href="/projects" variant="outline" small>View our projects</Button>
        </div>
      </div>
    </section>
  );
}
