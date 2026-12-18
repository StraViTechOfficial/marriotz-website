"use client";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import s from "./ProposalForm.module.css";

// Adler's "Technical proposal request" form. No backend yet: it opens the visitor's email app with the
// fields filled in, addressed to projects@marriotz.com. Without JS the plain mailto form still posts.
const TO = "projects@marriotz.com";

export const PROJECT_TYPES = ["New Installation", "Expansion", "Retrofit", "Maintenance", "Consultancy"];
export const REQUIREMENTS = [
  "EHV Substation / Transmission Line",
  "HT (High Tension) Installation",
  "LT Distribution & Panels",
  "Transformer Supply & Erection",
  "Bus Duct, Cabling & Trays",
  "Liaisoning & Statutory Approvals",
  "Rooftop Solar",
  "Testing & Commissioning",
  "Other Turnkey Requirement",
];

const FIELDS: [string, string][] = [
  ["name", "Full name"],
  ["company", "Company name"],
  ["email", "Email address"],
  ["phone", "Phone number"],
  ["type", "Project type"],
  ["requirement", "Electrical requirement"],
  ["value", "Estimated project value"],
  ["date", "Required completion date"],
  ["location", "Project location"],
  ["details", "Project details & technical scope"],
];

export function ProposalForm({ className = "" }: { className?: string }) {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = FIELDS.map(([k, label]) => `${label}: ${String(data.get(k) ?? "").trim() || "-"}`).join("\n");
    const subject = `Proposal request: ${String(data.get("company") ?? "").trim() || String(data.get("name") ?? "").trim()}`;
    window.location.href = `mailto:${TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body + "\n\n(Attach BOQ / drawings to this email.)")}`;
    setSent(true);
  }

  return (
    <form className={`${s.form} ${className}`} action={`mailto:${TO}`} method="post" encType="text/plain" onSubmit={onSubmit}>
      <div className={s.grid}>
        <Field label="Full name" required><input name="name" required autoComplete="name" placeholder="e.g. Anand Kulkarni" /></Field>
        <Field label="Phone number" required><input name="phone" type="tel" required autoComplete="tel" placeholder="+91 98765 43210" /></Field>
        <Field label="What do you need?" required wide>
          <textarea name="details" required rows={4} placeholder="e.g. 1,000 kVA HT connection for a new factory in Chakan, with the MSEDCL approvals" />
        </Field>
      </div>
      {/* Optional details stay folded so the form is three fields long; works without JavaScript. */}
      <details className={s.more}>
        <summary>Add project details <span>(optional)</span></summary>
        <div className={s.grid}>
          <Field label="Company name"><input name="company" autoComplete="organization" placeholder="e.g. Chakan Auto Components Pvt Ltd" /></Field>
          <Field label="Email address"><input name="email" type="email" autoComplete="email" placeholder="anand@company.com" /></Field>
          <Field label="Project type">
            <select name="type" defaultValue={PROJECT_TYPES[0]}>{PROJECT_TYPES.map((o) => <option key={o}>{o}</option>)}</select>
          </Field>
          <Field label="Electrical requirement">
            <select name="requirement" defaultValue={REQUIREMENTS[1]}>{REQUIREMENTS.map((o) => <option key={o}>{o}</option>)}</select>
          </Field>
          <Field label="Estimated project value"><input name="value" placeholder="e.g. ₹50 Lakhs - ₹2 Cr" /></Field>
          <Field label="Required completion date"><input name="date" type="date" /></Field>
          <Field label="Project location" wide><input name="location" placeholder="City, District (e.g. Chakan, Pune)" /></Field>
          <div className={`${s.field} ${s.wide}`}>
            <span className={s.label}>BOQ / drawings (PDF, DWG, ZIP, DOCX)</span>
            <a className={s.drop} href={`mailto:${TO}?subject=${encodeURIComponent("BOQ / drawings for proposal")}`}>
              <Icon name="upload" size={20} />
              <strong>Send BOQ / Drawing Files</strong>
              <small>Attach them to the email that opens when you submit, or send them to {TO}</small>
            </a>
          </div>
        </div>
      </details>
      <button type="submit" className={s.submit} data-wire-feed="submit">Send enquiry <Icon name="arrow" size={18} /></button>
      <p className={s.note} role="status">
        {sent ? `Your email app should now open with the details filled in. If it does not, write to ${TO}.` : ""}
      </p>
    </form>
  );
}

function Field({ label, required, wide, children }: { label: string; required?: boolean; wide?: boolean; children: React.ReactNode }) {
  return (
    <label className={`${s.field} ${wide ? s.wide : ""}`}>
      <span className={s.label}>{label}{required && " *"}</span>
      {children}
    </label>
  );
}
