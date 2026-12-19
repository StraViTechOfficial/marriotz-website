import { BuildMotion } from "./BuildMotion";
import { Elevation } from "./Elevation";
import { HOME_STAGES } from "@/content/m/process";
import s from "./Build.module.css";

/*
  Home 5, the page's main motion section. Left: six stage cards (founder-approved mock-up, 19 Dec): a large amber
  number beside the name, four points with amber ticks, then "You receive". Right: a side elevation of a substation
  (Elevation.tsx) that builds forward only.
  Desktop with motion: the frame holds the screen; scroll picks the stage, the card slides up over the earlier ones
  (two show behind), the six bars are clickable. Phones: one card at a time with bars and Previous / Next, the
  finished drawing on top. No JS: all six cards as a list, every point visible. Reduced motion: the list, no movement.
*/
const Tick = () => <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.6l3.4 3.4 7.6-8" /></svg>;

export function Build() {
  return (
    <section className={s.build} aria-labelledby="build-title" data-build>
      <div className={s.pin}>
        <div className={`wrap ${s.layout}`}>
          <div className={s.side}>
            <h2 id="build-title" className={s.title}>How a project runs</h2>
            <div className={s.rail}>
              {HOME_STAGES.map((st, i) => (
                <button key={st.name} type="button" data-bar={i} aria-label={`Stage ${i + 1}: ${st.name}`} aria-controls={`stage-${i}`} />
              ))}
            </div>
            <ol className={s.deck}>
              {HOME_STAGES.map((st, i) => (
                <li key={st.name} id={`stage-${i}`} className={s.card} data-card={i} style={{ zIndex: i }}>
                  <div className={s.hd}><span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span><h3>{st.name}</h3></div>
                  <ul className={s.points}>
                    {st.points.map((p, k) => <li key={p} style={{ ["--d" as string]: k } as React.CSSProperties}><Tick />{p}</li>)}
                  </ul>
                  <p className={s.receives} style={{ ["--d" as string]: 4 } as React.CSSProperties}><span>You receive</span><strong>{st.receives}</strong></p>
                </li>
              ))}
            </ol>
            <div className={s.step}>
              <button type="button" data-prev>← Previous</button>
              <button type="button" data-next>Next stage →</button>
            </div>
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
