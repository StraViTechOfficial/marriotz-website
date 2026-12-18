import { Quote, WhatsApp } from "@/components/site/Actions";
import s from "./Hero.module.css";
import { HeroVideo } from "./HeroVideo";

// The still picture is the video's first frame. It is in the page from the start; the video is fetched only after the page has loaded.
export function Hero() {
  return (
    <section className={s.hero}>
      <div className={s.film} aria-hidden="true">
        <picture>
          <source media="(max-width: 720px) and (orientation: portrait)" type="image/avif" srcSet="/video/still-tall.avif" />
          <source type="image/avif" srcSet="/video/still-1280.avif 1280w, /video/still-1920.avif 1920w" sizes="max(100vw, 178vh)" />
          <img src="/video/still.jpg" alt="" width={1600} height={900} fetchPriority="high" />
        </picture>
        <HeroVideo />
      </div>
      <div className={s.text}>
        <h1>Turnkey electrical projects, from 132&nbsp;kV to the last switch</h1>
        <p>Based in Pune, Marriotz gets the approvals, builds the substations, lines, panels and wiring, and gets your supply switched on.</p>
        <div className={s.actions}>
          <Quote />
          <WhatsApp />
        </div>
      </div>
    </section>
  );
}
