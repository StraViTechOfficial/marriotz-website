import Image from "next/image";
import Link from "@/components/ui/Link";
import { CLIENTS_HEAD, LOGOS, DIRECTORY } from "@/content/m/clients-list";
import { projectBySlug } from "@/content/m/projects";
import { TESTIMONIALS } from "@/content/m/testimonials";
import { Contact } from "@/components/home3/Contact";
import sh from "@/components/home3/shared.module.css";
import s from "./ClientsPage.module.css";

// /clients: who the work was done for, each name tied to the work. Head; logo wall (each tile opens to the work
// done for that firm, the page's one movement); every client by sector; the six testimonials as a reading list;
// contact band. Still apart from the tiles; complete without JS.
export function ClientsPage() {
  return (
    <>
      <header className={s.head}>
        <div className={`wrap ${s.headGrid}`}>
          <div>
            <h1 className={s.title}>{CLIENTS_HEAD.title}</h1>
            <p className={s.lead}>{CLIENTS_HEAD.lead}</p>
          </div>
          <figure className={s.headPhoto}>
            <Image src={CLIENTS_HEAD.photo.src} alt={CLIENTS_HEAD.photo.alt} fill priority sizes="(max-width: 900px) 100vw, 40vw" />
          </figure>
        </div>
      </header>

      {/* 1. Logo wall */}
      <section className={s.wallBand} aria-labelledby="wall-title">
        <div className="wrap">
          <h2 id="wall-title" className={sh.h2}>Trusted by</h2>
          <ul className={s.wall}>
            {LOGOS.map((c) => {
              const first = projectBySlug(c.projects[0])!;
              const more = c.projects.length - 1;
              return (
                <li key={c.file}>
                  <Link href={c.projects.length > 1 && c.file === "mahavitaran" ? "/projects?sector=Utility" : `/projects/${first.slug}`} className={s.tile}>
                    <span className={s.logo}>
                      <Image src={`/clients/${c.file}.webp`} alt={c.name} width={c.width} height={c.height} />
                    </span>
                    <span className={s.over}>
                      <small>{c.role}</small>
                      <b>{c.name}</b>
                      <span>{more > 0 ? `${c.projects.length} projects, including ${first.title}` : first.title}</span>
                      <em>{c.file === "mahavitaran" ? "See the utility projects" : "See the project"} →</em>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 2. Every client, by sector */}
      <section className={s.dirBand} aria-labelledby="dir-title">
        <div className="wrap">
          <div className={s.secHead}>
            <h2 id="dir-title" className={sh.h2}>Our clients by sector</h2>
            <p className={sh.lead}>From factories and offices to housing and wind power. Pick a name to see the work we did.</p>
          </div>
          <div className={s.dir}>
            {DIRECTORY.map((g) => (
              <section key={g.sector} className={s.group} aria-label={g.sector}>
                <h3><span>{g.sector}</span><small>{g.entries.length}</small></h3>
                <ul>
                  {g.entries.map((e) => (
                    <li key={e.name}>
                      <Link href={e.projects.length > 1 ? `/projects?sector=${g.sector}` : `/projects/${e.projects[0].slug}`}>
                        <b>{e.name}</b>
                        <span>{e.projects.length > 1 ? `${e.projects.length} projects` : e.projects[0].place}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </section>

      {/* 3. In their words */}
      <section className={`${sh.black} ${sh.onBlack} ${s.words}`} aria-labelledby="words-title">
        <div className="wrap">
          <h2 id="words-title" className={sh.h2}>What clients say about the work</h2>
          <ul className={s.quotes}>
            {TESTIMONIALS.map((t) => {
              const p = t.project ? projectBySlug(t.project) : undefined;
              return (
                <li key={t.client} className={s.quote}>
                  <div className={s.who}>
                    <b>{t.client}</b>
                    <span>{t.work}</span>
                    <span>{t.place}</span>
                    {p ? <Link href={`/projects/${p.slug}`}>See the project →</Link> : null}
                  </div>
                  <blockquote><p>&ldquo;{t.quote}&rdquo;</p></blockquote>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <Contact />
    </>
  );
}
