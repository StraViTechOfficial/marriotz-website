"use client";
import { Answer, Trap, useEnquiry } from "@/components/forms/useEnquiry";
import { Select } from "@/components/forms/Select";
import { CONTACT } from "@/content/m/company";
import s from "./ContactPage.module.css";

const TO = CONTACT.emails[0];
// The services, in plain short names
const WORK = ["Turnkey electrification", "Substations & lines", "HT/LT panels & bus duct", "MSEDCL approvals & liaisoning", "Testing & commissioning", "Not sure yet"];

// The full enquiry. Sends by email from the server (app/actions/enquiry.ts), with or without JavaScript.
export function EnquiryForm() {
  const { state, action, busy, form, field, error } = useEnquiry();
  return (
    <form ref={form} className={s.form} action={action} aria-labelledby="enquiry-title" noValidate={state.at > 0}>
      <h2 id="enquiry-title" className={s.formTitle}>Send an enquiry</h2>
      <label><span>Your name</span><input {...field("name")} required autoComplete="name" />{error("name")}</label>
      <label><span>Company</span><input {...field("company")} autoComplete="organization" /></label>
      <label><span>Phone</span><input {...field("phone")} type="tel" required autoComplete="tel" />{error("phone")}</label>
      <label><span>Email</span><input {...field("email")} type="email" autoComplete="email" />{error("email")}</label>
      <label><span>Kind of work</span>
        <Select key={state.at} name="work" label="Kind of work" defaultValue={state.values?.work ?? WORK[0]} options={WORK.map((w) => ({ value: w, label: w }))} />
      </label>
      <label><span>Site location</span><input {...field("site")} placeholder="Town and state, or MIDC area" /></label>
      <label className={s.wide}><span>Load or voltage, if known</span><input {...field("load")} placeholder="e.g. 1,500 kVA at 22 kV" /></label>
      <label className={s.wide}><span>Tell us about the job</span><textarea {...field("need")} required rows={3} />{error("need")}</label>
      <Trap />
      <div className={s.send}>
        <button type="submit" disabled={busy}>{busy ? "Sending" : "Send enquiry"} <svg viewBox="0 0 18 12" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M0 6h16M11 1l5 5-5 5" /></svg></button>
        <p>Drawings or a BOQ? Email them to <a href={TO.href}>{TO.text}</a>.</p>
      </div>
      <Answer state={state} className={s.note} />
    </form>
  );
}
