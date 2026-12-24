import Image from "next/image";
import { Cta } from "./kit";
import { ReadMore } from "./ReadMore";
import sh from "./shared.module.css";
import s from "./About.module.css";

// Home 3. BaseGrid's about band: a tall site photo, then the claim, one numbered paragraph, a small second photo.
export function About() {
  return (
    <section className={`${sh.black} ${sh.pad} ${sh.onBlack}`} aria-labelledby="about-title">
      <div className={`wrap ${s.grid}`}>
        <div className={`${s.big} ${sh.notch}`}>
          <Image src="/photos/stock/home-about-lineman.jpg" alt="Lineman in helmet, face shield and harness fixing a line clamp at height" fill style={{ objectPosition: "50% 25%" }} sizes="(max-width: 860px) 100vw, 45vw" />
        </div>
        <div className={s.copy}>
          <h2 id="about-title" className={sh.h2}>All electrification, from liaisoning to handover</h2>
          <div className={s.row}>
            <div>
              <span className={s.n}>01</span>
              <p id="about-text">Marriotz Electromech &amp; Engineering Projects is a government licensed electrical contractor based in Pune. We offer design, supply, installation, testing and commissioning of HT and LT electrical systems from EHV to ELV, and handle the liaisoning and approvals with MSEDCL, MSETCL, MIDC, PWD and the Electrical Inspector (CEIG). After handover we look after them too: transformer maintenance, oil filtration and thermography testing. Over 7+ years, 46+ projects across Maharashtra, with in-house capability for every operation.</p>
              <ReadMore className={s.moreBtn} controls="about-text" />
              <div className={s.act}><Cta href="/about">About us</Cta></div>
            </div>
            <div className={`${s.small} ${sh.notch}`}>
              <Image src="/photos/stock/home-about-drawings.jpg" alt="Project drawings with a helmet, tape measure and level" fill sizes="(max-width: 860px) 45vw, 220px" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
