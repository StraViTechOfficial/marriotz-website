import Image from "next/image";
import { SHIMMER } from "@/lib/shimmer";
import { isStock, photoAlt } from "@/lib/seo/alt";
import Link from "@/components/ui/Link";
import { DISTRICTS, SIZE } from "@/content/m/maharashtra";
import { CONTACT } from "@/content/m/company";
import { PROJECTS, districtOf, relatedTo, servicesOf, type Project } from "@/content/m/projects";
import { SERVICE_PAGES } from "@/content/m/service-pages";
import { Arrow, Cta } from "@/components/home3/kit";
import { PhotoRail } from "./PhotoRail";
import s from "./ProjectPage.module.css";

// A project's own page: what was done, for whom and where, short text from the facts on marriotz.com.
// Facts first, then the photos, the scope with its key items, the district on a small map, two related projects
// and the enquiry. Still; no script.
// Phones (899 px and less) set the same parts in their own order: name, photos as a swipe rail, summary, facts, scope,
// related projects as rows, then the next project.
export function ProjectPage({ p }: { p: Project }) {
  const district = districtOf(p);
  const facts = [
    { k: "Client", v: p.client },
    p.contractor ? { k: "Main contractor", v: p.contractor } : null,
    { k: "Location", v: p.place },
    p.voltage ? { k: "Voltage", v: p.voltage } : null,
    p.capacity ? { k: "Capacity", v: p.capacity } : null,
    p.work ? { k: "Work awarded", v: p.work } : null,
    { k: "Sector", v: p.category },
    { k: "Status", v: p.status },
  ].filter(Boolean) as { k: string; v: string }[];
  const [first, ...rest] = p.photos;
  // A stock photo is tagged on the picture itself; the client's own photos need no tag
  const stock = isStock;
  const alt = (src: string, n: number) => photoAlt(p.title, src, n);
  const tag = (src: string) => (stock(src) ? <figcaption className={s.rep}>Representative photo</figcaption> : null);
  const related = relatedTo(p);
  const here = PROJECTS.indexOf(p), n = PROJECTS.length;
  const next = PROJECTS[(here + 1) % n], prev = PROJECTS[(here - 1 + n) % n];
  const used = SERVICE_PAGES.filter((sv) => servicesOf(p).includes(sv.slug));
  const box = district ? DISTRICTS.find((d) => d.name === district) : undefined;

  return (
    <article className={s.page}>
      <header className={`wrap ${s.head}`}>
        <nav className={s.crumbs} aria-label="Breadcrumb">
          <Link href="/projects">Projects</Link><span aria-hidden="true">/</span>
          <Link href={district ? `/projects?district=${district}&view=map#project-map` : "/projects"}>{district ?? "Maharashtra"}</Link>
        </nav>
        <nav className={s.step} aria-label="Previous and next project">
          <Link href={`/projects/${prev.slug}`} aria-label={`Previous project: ${prev.title}`}><Arrow back /></Link>
          <Link href={`/projects/${next.slug}`} aria-label={`Next project: ${next.title}`}><Arrow /></Link>
        </nav>
        <p className={s.kickerPhone}><span className={`${s.status} ${p.status === "Ongoing" ? s.ongoing : ""}`}>{p.status}</span>{p.category}</p>
        <p className={s.kicker}><span className={`${s.status} ${p.status === "Ongoing" ? s.ongoing : ""}`}>{p.status}</span>{p.category}{p.voltage ? ` · ${p.voltage}` : ""}</p>
        <h1 className={s.title}>{p.title}</h1>
        <p className={s.summary}>{p.summary}</p>
      </header>

      <div className={`wrap ${s.top}`}>
        <PhotoRail className={`${s.photos} ${rest.length ? "" : s.single}`} count={p.photos.length} label={`${p.title}: photographs`}>
          <figure className={s.main}><Image src={first} alt={alt(first, 0)} fill placeholder={SHIMMER} priority fetchPriority="high" sizes="(max-width: 899px) min(86vw, 24rem), 60vw" />{tag(first)}</figure>
          {rest.map((src, i) => (
            <figure key={src} className={i < 4 ? s.small : s.extra}><Image src={src} alt={alt(src, i + 1)} fill placeholder={SHIMMER} sizes="(max-width: 899px) min(86vw, 24rem), 36vw" />{tag(src)}</figure>
          ))}
        </PhotoRail>
        <aside className={s.facts} aria-label="Project facts">
          <dl>{facts.map((f) => <div key={f.k} data-wide={["Client", "Main contractor", "Work awarded"].includes(f.k) || undefined} data-said={["Sector", "Status"].includes(f.k) || undefined}><dt>{f.k}</dt><dd>{f.v}</dd></div>)}</dl>
          <div className={s.ask}>
            <Cta href="/contact">Discuss a similar project</Cta>
            <a href={CONTACT.phones[0].href}>{CONTACT.phones[0].text}</a>
          </div>
        </aside>
      </div>

      <div className={`wrap ${s.detail}`}>
        <section aria-labelledby="scope-title">
          <h2 id="scope-title" className={s.h2}>Scope of work</h2>
          <p className={s.scope}>{p.scope ?? p.summary}</p>
          {used.length ? (
            <p className={s.used}><b>Services used:</b> {used.map((sv, i) => <span key={sv.slug}>{i ? ", " : ""}<Link href={`/services/${sv.slug}`}>{sv.name}</Link></span>)}</p>
          ) : null}
        </section>
        <div className={s.side}>
          {p.deliverables?.length ? (
            <section aria-labelledby="items-title">
              <h2 id="items-title" className={s.h3}>Key items</h2>
              <ul className={s.items}>{p.deliverables.map((d) => <li key={d}>{d}</li>)}</ul>
            </section>
          ) : null}
          {district ? <figure className={s.map}>
            <svg viewBox={`0 0 ${SIZE[0]} ${SIZE[1]}`} role="img" aria-label={district ? `Map of Maharashtra with ${district} district marked` : "Map of Maharashtra; the town is not stated"}>
              {DISTRICTS.map((d) => <path key={d.name} d={d.d} className={d.name === district ? s.here : undefined} />)}
              {box ? <circle cx={box.x} cy={box.y} r={7} className={s.dot} /> : null}
            </svg>
            <figcaption>{district ? `${district} district` : "Location not stated on marriotz.com"}<small>District outlines: geoBoundaries, ODbL</small></figcaption>
          </figure> : null}
        </div>
      </div>

      <section className={s.relatedBand} aria-labelledby="related-title">
        <div className="wrap">
          <div className={s.relatedHead}>
            <h2 id="related-title" className={s.h2}>Related projects</h2>
            <Link href="/projects" className={s.all}>See all projects</Link>
          </div>
          <ul className={s.related}>
            {related.map((r) => (
              <li key={r.slug} data-next={r === next || undefined}>
                <Link href={`/projects/${r.slug}`} className={s.card}>
                  <span className={s.cardPhoto}><Image src={r.photos[0]} alt={photoAlt(r.title, r.photos[0])} fill placeholder={SHIMMER} sizes="(max-width: 899px) 112px, 40vw" /></span>
                  <span className={s.cardText}>
                    <small>{r.category} · {r.place}</small>
                    <b>{r.title}</b>
                    <span>{r.client}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <nav className={s.onward} aria-label="More projects">
        <Link href={`/projects/${next.slug}`} className={s.next}>
          <Image src={next.photos[0]} alt={photoAlt(next.title, next.photos[0])} fill sizes="(max-width: 899px) 100vw, 1px" />
          <span><small>Next project</small><b>{next.title}</b></span>
          <Arrow />
        </Link>
        <Link href={`/projects/${prev.slug}`} className={s.prev}><Arrow back /><span><small>Previous project</small><b>{prev.title}</b></span></Link>
      </nav>
    </article>
  );
}
