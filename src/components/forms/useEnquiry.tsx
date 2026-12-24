"use client";
import { useActionState, useEffect, useRef } from "react";
import { sendEnquiry, type EnquiryState } from "@/app/actions/enquiry";
import { CONTACT } from "@/content/m/company";

const START: EnquiryState = { status: "idle", at: 0 };

/** Shared by QuickForm and EnquiryForm: sending, field errors, and what the visitor sees afterwards. Works without JavaScript. */
export function useEnquiry() {
  const [state, action, busy] = useActionState(sendEnquiry, START);
  const form = useRef<HTMLFormElement>(null);
  // After an answer, go to the first wrong field, or to the message
  useEffect(() => {
    if (!state.at) return;
    const el = form.current?.querySelector<HTMLElement>("[aria-invalid=true]") ?? form.current?.querySelector<HTMLElement>("[role=status]");
    el?.focus({ preventScroll: true });
    el?.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [state]);
  type Key = keyof NonNullable<EnquiryState["values"]>;
  const field = (name: Key) => ({
    name, defaultValue: state.values?.[name], "aria-invalid": state.errors?.[name] ? true : undefined,
    "aria-describedby": state.errors?.[name] ? `err-${name}` : undefined,
  });
  const error = (name: Key) => (state.errors?.[name] ? <small id={`err-${name}`} data-error="">{state.errors[name]}</small> : null);
  return { state, action, busy, form, field, error };
}

/** A field people never see. Bots fill it in, and their message is dropped. */
export function Trap() {
  return <div className="visually-hidden" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>;
}

/** The answer under the button. If the mail did not go, the visitor keeps what they typed and gets two ways to send it. */
export function Answer({ state, className }: { state: EnquiryState; className: string }) {
  const v = state.values ?? {};
  const text = [v.need, v.work && `Work: ${v.work}`, v.site && `Site: ${v.site}`, v.load && `Load: ${v.load}`, `${v.name ?? ""}${v.company ? `, ${v.company}` : ""}`, v.phone].filter(Boolean).join("\n");
  const mail = CONTACT.emails[0];
  return (
    <p role="status" tabIndex={-1} className={className} data-status={state.status}>
      {state.status === "sent" ? "Thank you. Your enquiry has reached us, and we will contact you on the number you gave."
        : state.status === "wrong" ? "Please check the marked fields."
        : state.status === "failed" ? <>Sorry, your enquiry could not be sent just now. Send the same details{" "}
            <a href={`${CONTACT.whatsapp.split("?")[0]}?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener">on WhatsApp</a> or{" "}
            <a href={`${mail.href}?subject=${encodeURIComponent("Enquiry")}&body=${encodeURIComponent(text)}`}>by email</a>.</>
        : ""}
    </p>
  );
}
