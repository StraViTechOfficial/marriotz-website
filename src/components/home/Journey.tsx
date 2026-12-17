import s from "./Journey.module.css";
import { JourneyMotion } from "./JourneyMotion";
import { Landscape } from "./Landscape";

// "Follow the power", first stop. The picture is held while the view moves along the line and the line goes live.
export function Journey() {
  return (
    <section className={s.journey} id="power">
      <div className={s.stage}><Landscape /></div>
      <div className={s.words}>
        <div className={s.text}>
          <p className={s.reading}>132&nbsp;kV</p>
          <h2>We put up the towers and string the line</h2>
          <p>
            For Nipro India at Shirwal: a 132&nbsp;kV tower line and a bay extension, with the load sanction, plan approval
            and charging permission.
          </p>
        </div>
      </div>
      <JourneyMotion />
    </section>
  );
}
