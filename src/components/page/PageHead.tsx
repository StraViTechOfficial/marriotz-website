import Image from "next/image";
import Link from "next/link";
import s from "./PageHead.module.css";

// The head of every inner page: breadcrumb, a plain heading, the lead beside it, optional key figures, and a
// wide photo. Replaces Adler's dark banner with capital titles.
export function PageHead({ crumb, title, lead, figures, photo, photoAlt }: {
  crumb: string; title: string; lead: string; figures?: { v: string; k: string }[]; photo?: string; photoAlt?: string;
}) {
  return (
    <header className={s.head}>
      <div className="wrap">
        <nav className={s.crumbs} aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">{crumb}</span></nav>
        <div className={s.row}>
          <h1 className={s.title}>{title}</h1>
          <div className={s.side}>
            <p className={s.lead}>{lead}</p>
            {figures?.length ? (
              <dl className={s.figures}>{figures.map((f) => <div key={f.k}><dt>{f.k}</dt><dd>{f.v}</dd></div>)}</dl>
            ) : null}
          </div>
        </div>
        {photo ? <div className={s.photo}><Image src={photo} alt={photoAlt ?? ""} fill priority sizes="(max-width: 1340px) 100vw, 1280px" /></div> : null}
      </div>
    </header>
  );
}
