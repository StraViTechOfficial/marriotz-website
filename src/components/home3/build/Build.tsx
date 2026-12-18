import { BuildMotion } from "./BuildMotion";
import { Elevation } from "./Elevation";
import { PROCESS_INTRO, STAGES } from "@/content/m/process";
import s from "./Build.module.css";

// Home 5, the page's one motion section. Six stages of how a job runs, as cards that stack one step at a time;
// beside them, a side elevation of a substation (Elevation.tsx) builds forward only.
// Without JavaScript, with reduced motion and on phones: all six cards as a list and the finished drawing.
export function Build() {
  return (
    <section className={s.build} aria-labelledby="build-title" data-build>
      <div className={s.pin}>
        <div className={`wrap ${s.layout}`}>
          <div className={s.side}>
            <h2 id="build-title" className={s.title}>How a project runs</h2>
            <p className={s.intro}>{PROCESS_INTRO}</p>
            <ol className={s.rail} aria-hidden="true">
              {STAGES.map((st, i) => <li key={st.n} data-rail={i}><span>{st.n}</span></li>)}
            </ol>
            <ol className={s.deck}>
              {STAGES.map((st, i) => (
                <li key={st.n} className={s.card} data-card={i} style={{ ["--i" as string]: i } as React.CSSProperties}>
                  <div className={s.cardBar}><span>Stage {st.n} / 06</span></div>
                  <h3>{st.name}</h3>
                  <p className={s.summary}>{st.summary}</p>
                  <ul className={s.work}>{st.work.map((w) => <li key={w}>{w}</li>)}</ul>
                  <p className={s.receives}><span>Client receives</span>{st.receives}</p>
                </li>
              ))}
            </ol>
          </div>
          <figure className={s.sheet}>
            <Elevation />
            <figcaption className={s.swipe}>Swipe along the line →</figcaption>
          </figure>
        </div>
      </div>
      <BuildMotion />
    </section>
  );
}
