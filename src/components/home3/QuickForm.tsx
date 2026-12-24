"use client";
import { Answer, Trap, useEnquiry } from "@/components/forms/useEnquiry";
import s from "./Contact.module.css";

// Three fields on black. Sends by email from the server (app/actions/enquiry.ts), with or without JavaScript.
export function QuickForm() {
  const { state, action, busy, form, field, error } = useEnquiry();
  return (
    <form ref={form} className={s.form} action={action} aria-label="Send an enquiry" noValidate={state.at > 0}>
      <label><span>Your name</span><input {...field("name")} required autoComplete="name" />{error("name")}</label>
      <label><span>Phone</span><input {...field("phone")} type="tel" required autoComplete="tel" />{error("phone")}</label>
      <label className={s.wide}><span>What do you need powered?</span><textarea {...field("need")} required rows={3} />{error("need")}</label>
      <Trap />
      <button type="submit" disabled={busy}>{busy ? "Sending" : "Send enquiry"} <svg viewBox="0 0 18 12" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M0 6h16M11 1l5 5-5 5" /></svg></button>
      <Answer state={state} className={s.note} />
    </form>
  );
}
