import Link from "next/link";
import Image from "next/image";
import { Icon } from "./Icon";
import s from "./ui.module.css";

/** Small uppercase pill with a dash, as Adler's section eyebrows ("— WHO WE ARE —"). */
export function Tag({ children, both = true }: { children: React.ReactNode; both?: boolean }) {
  return <span className={`${s.tag} ${both ? s.tagBoth : ""}`}>{children}</span>;
}

type BtnProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "outline" | "dark" | "light";
  pill?: boolean;
  small?: boolean;
  arrow?: boolean;
  icon?: string;
  className?: string;
};
/** Link styled as a button. */
export function Button({ href, children, variant = "primary", pill, small, arrow, icon, className = "" }: BtnProps) {
  const cls = `${s.btn} ${s[variant]} ${pill ? s.pill : ""} ${small ? s.small : ""} ${className}`;
  const inner = (
    <>
      {icon && <Icon name={icon} size={16} />}
      {children}
      {arrow && <Icon name="arrow" size={16} />}
    </>
  );
  return /^(https?:|mailto:|tel:)/.test(href) ? (
    <a className={cls} href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}>{inner}</a>
  ) : (
    <Link className={cls} href={href}>{inner}</Link>
  );
}

/** Centered section head: tag pill, title (pass <span className="accent"> for the amber words), lead. */
export function SectionHead({ tag, title, lead, left, as: H = "h2" }: {
  tag?: string; title: React.ReactNode; lead?: React.ReactNode; left?: boolean; as?: "h1" | "h2";
}) {
  return (
    <div className={`${s.head} ${left ? s.headLeft : ""}`}>
      {tag && <Tag both={!left}>{tag}</Tag>}
      <H className={s.title}>{title}</H>
      {lead && <p className={s.lead}>{lead}</p>}
    </div>
  );
}

/** Inner-page banner: photo, dark wash, big light title with an amber full stop, small caps subline. */
export function PageBanner({ title, sub, image }: { title: string; sub?: string; image: string }) {
  return (
    <section className={s.banner}>
      <Image src={image} alt="" fill priority sizes="100vw" />
      <div className={`wrap ${s.bannerInner}`}>
        <div className={s.bannerText}>
          <h1 className={s.bannerTitle}>{title}<span>.</span></h1>
          {sub && <p className={s.bannerSub}>{sub}</p>}
        </div>
      </div>
    </section>
  );
}
