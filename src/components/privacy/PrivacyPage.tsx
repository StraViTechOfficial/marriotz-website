import { COMPANY, CONTACT } from "@/content/m/company";
import s from "./PrivacyPage.module.css";

// /privacy-policy. Says only what this site really does (app/actions/enquiry.ts, the Google map on /contact, no analytics).
// If a tracking tool, newsletter or database is ever added, change this page in the same step. Client to approve: docs/seeded/privacy.md.
export function PrivacyPage() {
  const mail = CONTACT.emails[0], phone = CONTACT.phones[0];
  return (
    <article>
      <header className={s.head}>
        <div className="wrap">
          <h1 className={s.title}>Privacy policy</h1>
          <p className={s.lead}>This page explains what {COMPANY.name} does with the details you give us through this website, or when you call, email or message us.</p>
          <p className={s.date}>Last changed: 24 December 2026</p>
        </div>
      </header>
      <div className={`wrap ${s.body}`}>
        <section>
          <h2>What we collect</h2>
          <p>When you send an enquiry, we receive what you type in the form: your name, phone number and message and, if you give them, your company, email address, the kind of work, the site location and the load or voltage.</p>
          <p>If you call, email or send a WhatsApp message, we receive your number or address and what you tell us.</p>
        </section>
        <section>
          <h2>What we use it for</h2>
          <p>We use your details to answer you, visit or assess the site, prepare a quotation and carry out the work if you appoint us. We do not sell them, and we do not add you to a mailing list.</p>
        </section>
        <section>
          <h2>Who can see it</h2>
          <p>Our own team sees your enquiry. It also passes through the companies that run our email and this website, which handle it only to provide that service. If a job needs it, we share the site details with the electricity utility or the Electrical Inspector as part of your application. We also share details when the law requires it.</p>
        </section>
        <section>
          <h2>Where it is kept, and for how long</h2>
          <p>The website sends your enquiry to our email and does not keep a copy of its own. We keep the email for as long as we need it for your enquiry, the work and our records.</p>
        </section>
        <section>
          <h2>Cookies and other services</h2>
          <p>This website does not use advertising or visitor-tracking cookies. To stop automated spam, it checks the internet address an enquiry comes from for a few minutes.</p>
          <p>The Contact page shows a Google map, and our WhatsApp links open WhatsApp. Google and WhatsApp then handle your information under their own privacy policies.</p>
        </section>
        <section>
          <h2>See, correct or delete your details</h2>
          <p>You can ask us what details of yours we hold, and ask us to correct or delete them. Write to <a href={mail.href}>{mail.text}</a> or call <a href={phone.href}>{phone.text}</a>. Some records of completed work may have to be kept by law.</p>
          <p>{COMPANY.name}, {CONTACT.address.join(", ")}</p>
        </section>
        <section>
          <h2>Photo credits</h2>
          <p>The substation seen from above on the Services pages: Saiphani02, Wikimedia Commons, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>.</p>
          <p>Three photos on the Quality &amp; Safety page are from Wikimedia Commons, used under <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>. We changed them as noted, and our versions are shared under the same licence: <a href="https://commons.wikimedia.org/wiki/File:20200907-TransfoAbbruch029.jpg" target="_blank" rel="noopener">HT cable</a> by MHM55 (cropped), <a href="https://commons.wikimedia.org/wiki/File:Umspannwerk_Wienerberg_09.JPG" target="_blank" rel="noopener">HT panels</a> by Braveheart (cropped and brightened), and <a href="https://commons.wikimedia.org/wiki/File:Fil_de_terre_et_piquet_de_terre.jpg" target="_blank" rel="noopener">earth rod</a> by Cjp24 (cropped).</p>
          <p>These photos do not show Marriotz projects.</p>
        </section>
      </div>
    </article>
  );
}
