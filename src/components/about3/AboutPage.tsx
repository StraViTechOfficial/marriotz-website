import Image from "next/image";
import { SHIMMER } from "@/lib/shimmer";
import Link from "@/components/ui/Link";
import { HEAD, COMPANY, LEADERSHIP, PURPOSE, VALUES, TEAM_GROUPS } from "@/content/m/about-page";
import { TEAM } from "@/content/m/team";
import { Contact } from "@/components/home3/Contact";
import { AboutMotion } from "./AboutMotion";
import { Cta } from "@/components/home3/kit";
import { Icon } from "@/components/ui/Icon";
import s from "./AboutPage.module.css";

// About: the company, in its own voice (19 Dec). Plain cards and screens, one simple movement each (AboutMotion).
// The full page is in the HTML: without JS every slide, tab panel and team group is shown.
const byName = new Map(TEAM.map((m) => [m.name, m]));
const bare = (n: string) => n.replace(/^(Mr|Mrs)\.\s*/, "");

function Photo({ src, alt, sizes, cls = "", priority }: { src: string; alt: string; sizes: string; cls?: string; priority?: boolean }) {
  return (
    <div className={`${s.frame} ${cls}`} data-reveal>
      <div className={s.frameIn} data-reveal-in>
        <Image src={src} alt={alt} fill placeholder={SHIMMER} sizes={sizes} priority={priority} fetchPriority={priority ? "high" : undefined} />
      </div>
    </div>
  );
}

export function AboutPage() {
  return (
    <div data-about>
      {/* 1. Head: heading, one line, figures and a button left; two photos right, the small one over the big one's corner */}
      {/* Before first paint: mark that motion will run, so the head starts in its opening state (no flash of the end
          state). If the page script never arrives, the mark is dropped after 4 s and everything shows. */}
      <script dangerouslySetInnerHTML={{ __html: `(function(d){if(!matchMedia("(prefers-reduced-motion: no-preference)").matches)return;d.dataset.aboutJs="";setTimeout(function(){if(!document.querySelector("[data-about][data-ready]"))delete d.dataset.aboutJs},4000)})(document.documentElement)` }} />
      <section className={s.head} aria-labelledby="about-title" data-head>
        <div className={`wrap ${s.headGrid}`}>
          <div className={s.headText}>
            <h1 id="about-title" className={s.h1}>
              {HEAD.lines.map((l) => <span key={l} className={s.line}><span data-line>{l}</span></span>)}
            </h1>
            <p className={s.lead} data-head-rise>{HEAD.lead}</p>
            <dl className={s.headFigures}>
              {HEAD.figures.map((f) => <div key={f.k} data-head-rise><dd>{f.v}</dd><dt>{f.k}</dt></div>)}
            </dl>
            <div className={s.headCta} data-head-rise><Cta href="#contact">Discuss your project</Cta></div>
          </div>
          <div className={s.headPhotos} data-deck data-par="-40" role="group" aria-roledescription="slideshow" aria-label="Photos of electrical work">
            {HEAD.deck.map((p, i) => (
              <figure key={p.src} className={s.deckCard} data-card data-slot={i === 0 ? "big" : i === 1 ? "small" : "off"} aria-hidden={i > 1 ? true : undefined}>
                <div className={s.deckIn} {...(i < 2 ? { "data-open": "" } : {})}>
                  <div className={s.frameIn} {...(i < 2 ? { "data-open-in": "" } : {})}>
                    <Image src={p.src} alt={p.alt} fill placeholder={SHIMMER} priority={i < 2} fetchPriority={i === 0 ? "high" : i > 1 ? "low" : undefined /* the three cards waiting their turn must not slow the two in view */} loading={i < 2 ? undefined : "eager"} sizes="(max-width: 900px) 90vw, 42vw" />
                  </div>
                </div>
              </figure>
            ))}
            <p className={s.deckCap}><span data-deck-cap>{HEAD.deck[0].alt}</span><span className={s.deckNo} data-deck-no>01 / {String(HEAD.deck.length).padStart(2, "0")}</span></p>
            {/* phones only: the photos are a pile to swipe (aboutPhone.ts); these do the same by tap */}
            <div className={s.deckNav}>
              <button type="button" data-deck-go="-1" aria-label="Previous photo"><Icon name="arrowLeft" /></button>
              <button type="button" data-deck-go="1" aria-label="Next photo"><Icon name="arrow" /></button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Our company: profile and the company at a glance */}
      <section className={s.who} aria-labelledby="company-title">
        <div className={`wrap ${s.whoGrid}`}>
          <Photo src="/photos/stock/about-company-crew-2.jpg" alt="A crew in helmets and safety vests on a building site" sizes="(max-width: 900px) 100vw, 40vw" cls={s.whoPhoto} />
          <div className={s.whoText}>
            <h2 id="company-title" className={s.h2} data-rise>{COMPANY.title}</h2>
            {COMPANY.paras.map((t) => <p key={t.slice(0, 20)} className={s.body} data-rise>{t}</p>)}
            <dl className={s.glance} data-rise-group>
              {COMPANY.glance.map(([k, v]) => <div key={k} data-rise><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
            <button type="button" className={s.moreBtn} data-more aria-expanded="false"><span data-more-text>Show more</span><Icon name="plus" /></button>
          </div>
        </div>
      </section>

      {/* 3. Leadership message: the company's voice, signed by its directors */}
      <section className={s.founder} aria-labelledby="founder-title">
        <div className={`wrap ${s.founderGrid}`}>
          <figure className={s.quoteBlock}>
            <h2 id="founder-title" className={s.founderLabel} data-rise>{LEADERSHIP.title}</h2>
            <blockquote className={s.quote} data-rise>{LEADERSHIP.message.map((m) => <p key={m.slice(0, 20)}>{m}</p>)}</blockquote>
            <figcaption className={s.signers} data-rise>
              {LEADERSHIP.signers.map((p) => <div key={p.name} className={s.who2}><b>{p.name}</b><span>{p.role}</span></div>)}
            </figcaption>
          </figure>
          <div className={s.founderPhoto} data-settle>
            <Photo src="/photos/stock/about-pune-towers.jpg" alt="Looking up at tall buildings in Pune" sizes="(max-width: 900px) 100vw, 36vw" />
          </div>
        </div>
      </section>

      {/* 4. Mission, vision and commitment: tabs with the timed amber bar */}
      <section className={s.range} aria-labelledby="purpose-title" data-tabs data-autoplay>
        <div className="wrap">
          <div className={s.sectionHead}>
            <h2 id="purpose-title" className={s.h2} data-rise>Mission, vision and commitment</h2>
          </div>
          <div className={`${s.levels} ${s.levels3}`} role="tablist" aria-label="Mission, vision and commitment" data-rise-group>
            <span className={s.levelInk} data-ink aria-hidden="true" />
            {PURPOSE.map((p, i) => (
              <button key={p.tab} type="button" role="tab" id={`pv-${i}`} aria-controls={`pp-${i}`} aria-selected={i === 0} tabIndex={i === 0 ? 0 : -1}
                className={s.level} data-tab data-rise {...(i === 0 ? { "data-on": "" } : {})}>
                <b>{p.tab}</b><span>{p.sub}</span>
              </button>
            ))}
          </div>
          <div className={s.panels}>
            {PURPOSE.map((p, i) => (
              <div key={p.tab} role="tabpanel" id={`pp-${i}`} aria-labelledby={`pv-${i}`} className={s.panel} data-panel {...(i === 0 ? { "data-on": "" } : {})}>
                <div className={s.panelPhoto}>
                  <div className={s.frame}><div className={s.frameIn} data-wipe><Image src={p.photo} alt={p.alt} fill placeholder={SHIMMER} sizes="(max-width: 900px) 100vw, 45vw" loading="eager" /></div></div>
                </div>
                <div className={`${s.panelText} ${s.statement}`}>
                  <b className={s.noJsLabel}>{p.tab}</b>
                  <p className={s.statementText} data-row>{p.text}</p>
                  <p className={s.statementMore} data-row>{p.more}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Our values: four cards */}
      <section className={s.why} aria-labelledby="values-title">
        <div className="wrap">
          <div className={s.sectionHead}>
            <h2 id="values-title" className={s.h2} data-rise>Our values</h2>
            <p className={s.sub} data-rise>What the company is built on.</p>
          </div>
          <ol className={s.cards} data-rise-group>
            {VALUES.map((r, i) => (
              <li key={r.title} className={s.card} data-rise data-fold {...(i === 0 ? { "data-fold-on": "" } : {})}>
                <div className={s.cardPhoto}><Image src={r.photo} alt={r.alt} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 25vw" /></div>
                <div className={s.cardText}>
                  <span className={s.cardNo}>{String(i + 1).padStart(2, "0")}</span>
                  <h3>{r.title}</h3>
                  <p>{r.text}</p>
                </div>
                <button type="button" className={s.cardBtn} data-fold-btn aria-expanded={i === 0} aria-label={r.title}><Icon name="plus" /></button>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 6. Team: tabs by what people do */}
      <section className={s.team} aria-labelledby="team-title" data-tabs data-team>
        <div className="wrap">
          <div className={s.sectionHead}>
            <h2 id="team-title" className={s.h2} data-rise>Our electrical engineers, supervisors and electricians</h2>
            <p className={s.sub} data-rise>Meet {TEAM_GROUPS.reduce((n, g) => n + g.people.length, 0)} of the people behind the work. More than 40 field engineers, fitters and electricians work with them on site.</p>
          </div>
          <div className={s.teamTabs} role="tablist" aria-label="Team" data-rise>
            {TEAM_GROUPS.map((g, i) => (
              <button key={g.name} type="button" role="tab" id={`tt-${i}`} aria-controls={`tp-${i}`} aria-selected={i === 0} tabIndex={i === 0 ? 0 : -1}
                className={s.teamTab} data-tab {...(i === 0 ? { "data-on": "" } : {})}>
                {g.name}<span>{g.people.length}</span>
              </button>
            ))}
          </div>
          <div className={s.panels}>
            {TEAM_GROUPS.map((g, i) => (
              <div key={g.name} role="tabpanel" id={`tp-${i}`} aria-labelledby={`tt-${i}`} className={`${s.panel} ${s.teamPanel}`} data-panel {...(i === 0 ? { "data-on": "" } : {})}>
                <div className={s.panelPhoto}>
                  <div className={s.frame}><div className={s.frameIn} data-wipe><Image src={g.photo} alt={g.alt} fill sizes="(max-width: 900px) 100vw, 40vw" /></div></div>
                </div>
                <div className={s.panelText}>
                  <p className={s.panelLine}><b className={s.noJsLabel}>{g.name}: </b>{g.note}</p>
                  <ul className={`${s.people} ${g.people.length > 4 ? s.peopleTwo : ""}`}>
                    {g.people.map((n) => byName.get(n)).filter(Boolean).map((m) => (
                      <li key={m!.name} data-row><b>{bare(m!.name)}</b><span>{m!.role}</span>{m!.experience ? <small>{m!.experience}</small> : null}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Next */}
      <nav className={s.next} aria-label="More about Marriotz">
        <div className={`wrap ${s.nextGrid}`} data-rise-group>
          <Link href="/quality-safety" className={s.tile} data-rise>
            <span className={s.tilePhoto}><Image src="/photos/stock/about-tile-helmet.jpg" alt="Electrician in a helmet and gloves working on a wall-mounted switch" fill sizes="160px" /></span>
            <span className={s.tileText}><b>Quality and safety</b><span>How work is checked, tested and done safely on site</span></span>
            <span className={s.tileGo} aria-hidden="true">→</span>
          </Link>
          <Link href="/projects?view=map#project-map" className={s.tile} data-rise>
            <span className={s.tilePhoto}><Image src="/projects/dc-4.jpg" alt="Overhead line pole with insulators against the sky" fill sizes="160px" /></span>
            <span className={s.tileText}><b>Our electrical projects</b><span>See them on the map, by district and kind of work</span></span>
            <span className={s.tileGo} aria-hidden="true">→</span>
          </Link>
        </div>
      </nav>
      <Contact />
      <AboutMotion />
    </div>
  );
}
