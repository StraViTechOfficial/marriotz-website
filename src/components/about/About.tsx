import Image from "next/image";
import { Tag } from "@/components/ui/ui";
import { Icon } from "@/components/ui/Icon";
import { FIGURES } from "@/content/m/company";
import {
  ABOUT_INTRO, MISSION, VISION, PILLARS, APART, DIFFERENTIATORS, GUARANTEE, FRAMEWORKS, TRAINING,
} from "@/content/m/about";
import { TEAM } from "@/content/m/team";
import s from "./About.module.css";

// The About page, section by section after adlercontracts.in/about.

export function Intro() {
  return (
    <section className={`section ${s.intro}`}>
      <div className="wrap">
        <h2 className={s.introTitle}>{ABOUT_INTRO.title}</h2>
        <p className={s.introText}>{ABOUT_INTRO.text}</p>
      </div>
    </section>
  );
}

export function Stats() {
  return (
    <section className={s.stats} aria-label="Marriotz in figures">
      <div className="wrap">
        <ul className={s.statGrid}>
          {FIGURES.map((f) => (
            <li key={f.label} className={s.stat}>
              <span className={s.statValue}>{f.value}{f.unit === "kV" ? " kV" : f.unit}</span>
              <span className={s.statLabel}>{f.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function MissionVision() {
  return (
    <section className={s.mv}>
      <div className={`wrap ${s.mvGrid}`}>
        <article className={s.mvCard}>
          <span className={s.mvIcon}><Icon name="target" size={26} /></span>
          <h3>Our Mission</h3>
          <p>{MISSION}</p>
        </article>
        <article className={`${s.mvCard} ${s.mvVision}`}>
          <span className={s.mvIcon}><Icon name="eye" size={26} /></span>
          <h3>Our Vision</h3>
          <p>{VISION}</p>
        </article>
      </div>
    </section>
  );
}

export function Pillars() {
  return (
    <section className={`section ${s.pillars}`}>
      <div className="wrap">
        <div className={s.pillarsHead}>
          <span className={s.eyebrow}>Why choose Marriotz</span>
          <h2>
            {PILLARS.map((p, i) => (
              <span key={p.title}>
                {i > 0 && <span className={s.bar}> | </span>}
                <span className={i === PILLARS.length - 1 ? "accent" : undefined}>{p.title}</span>
              </span>
            ))}
          </h2>
          <p>At Marriotz, these four values guide every drawing, panel, cable run, site installation and commissioning.</p>
        </div>
        <ul className={s.pillarGrid}>
          {PILLARS.map((p, i) => (
            <li key={p.title} className={s.pillar}>
              <span className={s.pillarIcon}><Icon name={p.icon} size={24} /></span>
              <span className={s.pillarNo}>{String(i + 1).padStart(2, "0")}</span>
              <h4>{p.title}</h4>
              <p>{p.text}</p>
            </li>
          ))}
        </ul>

        <div className={s.apart}>
          <div className={s.apartText}>
            <h2>What sets <span className={s.apartAccent}>Marriotz</span> apart?</h2>
            <p>What we do differently explains why factories, utilities and builders trust us with their power, from the first approval to the day the supply is switched on.</p>
          </div>
          <ul className={s.apartList}>
            {APART.map((a) => (
              <li key={a}><span className={s.apartIcon}><Icon name="bolt" size={14} /></span>{a}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Team() {
  return (
    <section className={`section ${s.team}`}>
      <div className="wrap">
        <div className={s.head}>
          <Tag>The people behind our work</Tag>
          <h2>Our Core Strengths &amp; <span className="accent">Engineering Team</span></h2>
          <p>What sets Marriotz apart is a hard-working, experienced team, led by engineers who have built substations, lines and plants across Maharashtra.</p>
        </div>

        <div className={s.crew}>
          <Image src="/img/about/site-crew.jpg" alt="Site crew in helmets and safety vests at a briefing" fill sizes="(max-width: 1280px) 100vw, 1200px" />
          <div className={s.crewText}>
            <span className={s.crewChip}>60+ team members</span>
            <h3>Engineers, Supervisors &amp; Electricians</h3>
            <p>An experienced crew executing industrial, utility and commercial power infrastructure.</p>
          </div>
          <span className={s.crewBadge}><i />Supervisor on every site</span>
        </div>

        <ul className={s.diffGrid}>
          {DIFFERENTIATORS.map((d) => (
            <li key={d.title} className={s.diff}>
              <span className={s.diffIcon}><Icon name={d.icon} size={18} /></span>
              <h4>{d.title}</h4>
              <p>{d.text}</p>
            </li>
          ))}
          <li className={s.guarantee}>
            <span className={s.gEyebrow}>{GUARANTEE.eyebrow}</span>
            <h4>{GUARANTEE.title}</h4>
            <p>{GUARANTEE.text}</p>
            <span className={s.gFoot}><span>{GUARANTEE.foot}</span><span aria-hidden="true">✦</span></span>
          </li>
        </ul>
      </div>
    </section>
  );
}

function BookIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 6.5C10.5 5 8 4.5 4 4.5v14c4 0 6.5.5 8 2 1.5-1.5 4-2 8-2v-14c-4 0-6.5.5-8 2Z" /><path d="M12 6.5v14" />
    </svg>
  );
}

export function QualityFirst() {
  return (
    <section className={`section ${s.qf}`}>
      <div className="wrap">
        <div className={s.qfHead}>
          <h2><span className={s.qfDark}>Quality &amp; Safety </span><span className="accent">First</span></h2>
          <p>We lead with quality and build with safety. Investing in our people is what keeps every system reliable for years.</p>
        </div>
        <div className={s.fwGrid}>
          {FRAMEWORKS.map((f) => (
            <article key={f.title} className={s.fw}>
              <div className={s.fwPhoto}>
                <Image src={f.image} alt="" fill sizes="(max-width: 900px) 100vw, 600px" />
                <span className={s.fwChip}><i />{f.chip}</span>
                <h3>{f.title}</h3>
              </div>
              <ul className={s.fwList}>
                {f.points.map((p) => <li key={p}><Icon name="check" size={16} />{p}</li>)}
              </ul>
              <div className={s.fwFoot}><span>Applied on every project</span><span>Marriotz standard</span></div>
            </article>
          ))}
        </div>

        <div className={s.train}>
          <div className={s.trainHead}>
            <span className={s.trainIcon}><BookIcon /></span>
            <div>
              <span className={s.trainEyebrow}>{TRAINING.eyebrow}</span>
              <h3>{TRAINING.title} Framework</h3>
            </div>
            <span className={s.trainChip}><i />{TRAINING.chip}</span>
          </div>
          <ul className={s.trainPhotos}>
            {TRAINING.photos.map((p) => (
              <li key={p.label}>
                <Image src={p.src} alt="" fill sizes="(max-width: 900px) 100vw, 380px" />
                <span>{p.label}</span>
              </li>
            ))}
          </ul>
          <ul className={s.trainItems}>
            {TRAINING.items.map((t) => <li key={t}><i />{t}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function People() {
  return (
    <section className={`section ${s.people}`}>
      <div className="wrap">
        <div className={s.head}>
          <Tag>Our people</Tag>
          <h2 className={s.peopleTitle}><span className={s.qfDark}>Meet Our </span><span className="accent">Team</span></h2>
          <p>The engineers, supervisors and electricians who design, build and commission every Marriotz project.</p>
        </div>
        <ul className={s.peopleGrid}>
          {TEAM.map((m) => (
            <li key={m.name} className={s.person}>
              <span className={s.personName}>{m.name}</span>
              <span className={s.personRole}>{m.role}</span>
              {m.experience && <span className={s.personExp}>{m.experience}</span>}
            </li>
          ))}
          <li className={`${s.person} ${s.personMore}`}>And 40+ field engineers, fitters &amp; electricians</li>
        </ul>
      </div>
    </section>
  );
}
