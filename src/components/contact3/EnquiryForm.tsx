"use client";
import { useState } from "react";
import s from "./ContactPage.module.css";

const TO = "projects@marriotz.com";
// The four services, in plain short names (Home's service cards use the same wording)
const WORK = ["Turnkey electrification", "Substations & lines", "HT/LT panels & bus duct", "Approvals & liaisoning", "Not sure yet"];

// The enquiry. No mail server yet (docs/plan.md): without JS it posts to the mail app; with it, it opens a filled-in email.
export function EnquiryForm() {
  const [sent, setSent] = useState(false);
  return (
    <form className={s.form} action={`mailto:${TO}`} method="post" encType="text/plain" aria-labelledby="enquiry-title"
      onSubmit={(e) => {
        e.preventDefault();
        const d = new FormData(e.currentTarget);
        const line = (k: string, label: string) => (d.get(k) ? `${label}: ${d.get(k)}\n` : "");
        const body = line("name", "Name") + line("company", "Company") + line("phone", "Phone") + line("email", "Email") + line("work", "Kind of work")
          + line("site", "Site location") + line("load", "Load or voltage") + `\n${d.get("need") ?? ""}`;
        window.location.href = `mailto:${TO}?subject=${encodeURIComponent(`Enquiry: ${d.get("work")} - ${d.get("name")}`)}&body=${encodeURIComponent(body)}`;
        setSent(true);
      }}>
      <h2 id="enquiry-title" className={s.formTitle}>Send an enquiry</h2>
      <label><span>Your name</span><input name="name" required autoComplete="name" /></label>
      <label><span>Company</span><input name="company" autoComplete="organization" /></label>
      <label><span>Phone</span><input name="phone" type="tel" required autoComplete="tel" /></label>
      <label><span>Email</span><input name="email" type="email" autoComplete="email" /></label>
      <label><span>Kind of work</span>
        <select name="work" defaultValue={WORK[0]}>{WORK.map((w) => <option key={w}>{w}</option>)}</select>
      </label>
      <label><span>Site location</span><input name="site" placeholder="Town or MIDC area" /></label>
      <label className={s.wide}><span>Load or voltage, if known</span><input name="load" placeholder="e.g. 1,500 kVA at 22 kV" /></label>
      <label className={s.wide}><span>What do you need powered?</span><textarea name="need" required rows={3} /></label>
      <div className={s.send}>
        <button type="submit">Send enquiry <svg viewBox="0 0 18 12" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M0 6h16M11 1l5 5-5 5" /></svg></button>
        <p>Drawings or a BOQ? Email them to <a href={`mailto:${TO}`}>{TO}</a>.</p>
      </div>
      <p role="status" className={s.note}>{sent ? `Your email app should open with this filled in. If not, write to ${TO}.` : ""}</p>
    </form>
  );
}
