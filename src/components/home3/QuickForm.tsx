"use client";
import { useState } from "react";
import s from "./Contact.module.css";

const TO = "projects@marriotz.com";

// Three fields on black. Without JavaScript it posts to the mail app; with it, it opens a filled-in email.
export function QuickForm() {
  const [sent, setSent] = useState(false);
  return (
    <form className={s.form} action={`mailto:${TO}`} method="post" encType="text/plain"
      onSubmit={(e) => {
        e.preventDefault();
        const d = new FormData(e.currentTarget);
        const body = `Name: ${d.get("name")}\nPhone: ${d.get("phone")}\n\n${d.get("need")}`;
        window.location.href = `mailto:${TO}?subject=${encodeURIComponent(`Enquiry from ${d.get("name")}`)}&body=${encodeURIComponent(body)}`;
        setSent(true);
      }}>
      <label><span>Your name</span><input name="name" required autoComplete="name" /></label>
      <label><span>Phone</span><input name="phone" type="tel" required autoComplete="tel" /></label>
      <label className={s.wide}><span>What do you need powered?</span><textarea name="need" required rows={3} /></label>
      <button type="submit">Send enquiry <svg viewBox="0 0 18 12" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M0 6h16M11 1l5 5-5 5" /></svg></button>
      <p role="status" className={s.note}>{sent ? `Your email app should open with this filled in. If not, write to ${TO}.` : ""}</p>
    </form>
  );
}
