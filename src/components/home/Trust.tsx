import { clients, figures } from "@/content/clients";
import { Figure } from "./Figure";
import s from "./Trust.module.css";

const row = (copy?: true) => (
  <ul className={s.row} aria-hidden={copy}>
    {clients.map((c) => (
      <li key={c.file}><img src={`/clients/${c.file}.webp`} alt={copy ? "" : c.name} width={c.width} height={c.height} loading="lazy" decoding="async" /></li>
    ))}
  </ul>
);

// Section 3, after Kontrek: logos move through divided cells, the four figures stand still below.
export function Trust() {
  return (
    <section className={s.trust} aria-labelledby="trusted">
      <div className={s.logos}>
        <h2 id="trusted">Trusted by</h2>
        <div className={s.window}><div className={s.track}>{row()}{row(true)}</div></div>
      </div>
      <ul className={s.figures}>
        {figures.map((f) => <li key={f.label}><Figure number={f.number} /><span>{f.label}</span></li>)}
      </ul>
    </section>
  );
}
