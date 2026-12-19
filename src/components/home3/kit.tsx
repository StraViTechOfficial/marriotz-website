import Link from "@/components/ui/Link";
import s from "./kit.module.css";

/** Section rule: a hairline across the top of a section, a small plain label under its left end and,
 *  optionally, a count or link at the right end. Used only where the heading does not already say it. */
export function Rule({ children, aside, dark }: { children: React.ReactNode; aside?: React.ReactNode; dark?: boolean }) {
  return (
    <div className={`${s.rule} ${dark ? s.ruleDark : ""}`}>
      <p>{children}</p>
      {aside ? <div className={s.ruleAside}>{aside}</div> : null}
    </div>
  );
}

/** Amber block button with a small dark arrow box; the arrow slides through on hover. */
export function Cta({ href, children, tone = "amber" }: { href: string; children: React.ReactNode; tone?: "amber" | "dark" | "light" }) {
  const cls = `${s.cta} ${s[tone]}`;
  const inner = (
    <>
      <span className={s.ctaText}>{children}</span>
      <span className={s.ctaBox} aria-hidden="true">
        <svg viewBox="0 0 18 12" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M0 6h16M11 1l5 5-5 5" /></svg>
        <svg viewBox="0 0 18 12" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M0 6h16M11 1l5 5-5 5" /></svg>
      </span>
    </>
  );
  return /^(https?:|mailto:|tel:)/.test(href) ? <a className={cls} href={href}>{inner}</a> : <Link className={cls} href={href}>{inner}</Link>;
}

// The rail arrow (projects and client references)
export const Arrow = ({ back }: { back?: boolean }) => (
  <svg viewBox="0 0 18 12" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" style={back ? { transform: "scaleX(-1)" } : undefined}>
    <path d="M0 6h16M11 1l5 5-5 5" />
  </svg>
);
