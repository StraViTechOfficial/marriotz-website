import Image from "next/image";
import { photos } from "@/content/photos";
import s from "./Enquiry.module.css";

// Draft: the form has no destination yet, and says so. Set one before launch.
export function Enquiry() {
  return (
    <section className={s.enquiry} id="enquiry">
      <Image src={photos.yardFromAbove.src} alt={photos.yardFromAbove.alt} fill sizes="100vw" />
      <div className={s.panel}>
        <h2>Send us the drawing, or just the load</h2>
        <form>
          <label>Name<input name="name" autoComplete="name" required /></label>
          <label>Phone<input name="phone" type="tel" autoComplete="tel" required /></label>
          <label>Place<input name="place" autoComplete="address-level2" /></label>
          <label>Load, in kVA or MVA<input name="load" /></label>
          <label className={s.full}>What do you need?<textarea name="need" rows={3} /></label>
          <label className={s.full}>Drawing or load list<input name="file" type="file" /></label>
          <p className={s.full} id="draft-note">Draft site: this form does not send yet. Please call or email.</p>
          <button type="button" aria-describedby="draft-note">Send your drawing</button>
        </form>
        <dl>
          <div><dt>Call</dt><dd><a href="tel:+918928771438">+91 89287 71438</a><a href="tel:+919673566028">+91 96735 66028</a></dd></div>
          <div><dt>Email</dt><dd><a href="mailto:projects@marriotz.com">projects@marriotz.com</a></dd></div>
          <div><dt>Office</dt><dd>14, Metro 9 Business Centre, opposite Park Street, Rahatni, Pune 411017</dd></div>
        </dl>
      </div>
    </section>
  );
}
