import Image from "next/image";
import Link from "next/link";
import { projects } from "@/content/projects";
import s from "./Projects.module.css";

export function Projects() {
  const [iljin, ...rest] = projects;
  return (
    <section className={s.projects} id="projects">
      <div className={s.lead}>
        <Image src={iljin.photo.src} alt={iljin.photo.alt} width={500} height={500} sizes="(max-width: 900px) 100vw, 45vw" />
        <div>
          <h2>Iljin went from 22&nbsp;kV to 132&nbsp;kV for a 16&nbsp;MVA load</h2>
          <p>
            We took the new supply at Kesurdi MIDC, Satara through feasibility, load sanction, plan approval and charging
            permission, and built part of the tower line and the 132&nbsp;kV substation. The old 22&nbsp;kV cables, panels,
            kiosks and transformers were taken out and installed again.
          </p>
          <p>In the photo, marigolds on the substation gate.</p>
          <Link href="/projects/iljin" prefetch={false}>Read about Iljin</Link>
        </div>
      </div>
      <h3>Five more</h3>
      <ul className={s.rows}>
        {rest.map((p) => (
          <li key={p.slug}>
            <Image src={p.photo.src} alt={p.photo.alt} width={p.photo.width} height={p.photo.height} sizes="(max-width: 700px) 35vw, 13rem" />
            <div className={s.name}>
              <Link href={`/projects/${p.slug}`} prefetch={false}>{p.client}</Link>
              <span>{p.place}</span>
            </div>
            <p>{p.work}</p>
            <p className={s.rating}>
              {p.voltage}
              {p.capacity && <span>{p.capacity}</span>}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
