import Image from "next/image";
import Link from "next/link";
import { photos } from "@/content/photos";
import s from "./Opening.module.css";

export function Opening() {
  return (
    <section className={s.opening}>
      <div className={s.words}>
        <h1>From the 132&nbsp;kV line to the last socket</h1>
        <div>
          <p>
            Marriotz is a turnkey electrical contractor in Pune. We build the tower line, the substation, the cabling and
            the wiring indoors, and see the job through approval to switch-on.
          </p>
          <div className={s.actions}>
            <Link className={s.main} href="#enquiry">Send your drawing</Link>
            <a href="#projects">See the projects</a>
          </div>
        </div>
      </div>
      <div className={s.photo}>
        <Image src={photos.switchyard.src} alt={photos.switchyard.alt} fill priority sizes="100vw" />
      </div>
    </section>
  );
}
