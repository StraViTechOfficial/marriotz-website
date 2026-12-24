"use server";
import { headers } from "next/headers";
import { mailReady, sendMail } from "@/lib/mail";

// One action for both forms: the short one on the contact band and the full one on /contact.
const FIELDS = [
  ["name", "Name", 100], ["company", "Company", 150], ["phone", "Phone", 30], ["email", "Email", 200],
  ["work", "Kind of work", 80], ["site", "Site location", 200], ["load", "Load or voltage", 150], ["need", "About the job", 4000],
] as const;
type Key = (typeof FIELDS)[number][0];
export type EnquiryState = { status: "idle" | "sent" | "wrong" | "failed"; at: number; errors?: Partial<Record<Key, string>>; values?: Partial<Record<Key, string>> };

// At most 5 enquiries from one address in ten minutes. Kept in memory: a brake on simple bots, not a wall.
const recent = new Map<string, number[]>();
function tooMany(ip: string) {
  const now = Date.now(), hits = (recent.get(ip) ?? []).filter((t) => now - t < 600_000);
  if (recent.size > 5000) recent.clear();
  recent.set(ip, [...hits, now]);
  return hits.length >= 5;
}
const esc = (x: string) => x.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export async function sendEnquiry(_: EnquiryState, form: FormData): Promise<EnquiryState> {
  const at = Date.now();
  const values: Partial<Record<Key, string>> = {};
  for (const [key, , max] of FIELDS) {
    const raw = form.get(key);
    if (typeof raw !== "string") continue;
    const clean = (key === "need" ? raw : raw.replace(/\s+/g, " ")).trim().slice(0, max);
    if (clean) values[key] = clean;
  }
  if (form.get("website")) return { status: "sent", at }; // a hidden field only bots fill in

  const errors: EnquiryState["errors"] = {};
  if (!values.name) errors.name = "Please give your name.";
  const digits = values.phone?.replace(/\D/g, "").length ?? 0;
  if (digits < 8 || digits > 15) errors.phone = "Please give a phone number we can call.";
  if (values.email && !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]{2,}$/.test(values.email)) errors.email = "Please check the email address.";
  if (!values.need) errors.need = "Please tell us a little about the job.";
  if (Object.keys(errors).length) return { status: "wrong", at, errors, values };

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  if (!mailReady() || tooMany(ip)) {
    if (!mailReady()) console.error("Enquiry not sent: SMTP_USER and SMTP_PASS are not set");
    return { status: "failed", at, values };
  }
  try {
    const rows = FIELDS.flatMap(([key, label]) => (values[key] ? [[label, values[key]!] as const] : []));
    await sendMail({
      subject: `Website enquiry: ${values.name}${values.company ? `, ${values.company}` : ""}${values.work ? ` (${values.work})` : ""}`,
      text: rows.map(([l, v]) => `${l}: ${v}`).join("\n"),
      html: `<table cellpadding="8" style="font:15px/1.5 Arial,sans-serif;border-collapse:collapse">${rows.map(([l, v]) =>
        `<tr><td style="color:#5d656c;vertical-align:top;border-bottom:1px solid #e6e8ea">${l}</td><td style="border-bottom:1px solid #e6e8ea;white-space:pre-wrap">${esc(v)}</td></tr>`).join("")}</table>`,
      ...(values.email ? { replyTo: { name: values.name!, address: values.email } } : {}),
    });
    return { status: "sent", at };
  } catch (e) {
    console.error("Enquiry not sent:", e instanceof Error ? e.message : "unknown error"); // never the visitor's details
    return { status: "failed", at, values };
  }
}
