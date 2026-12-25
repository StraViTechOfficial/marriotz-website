import Image from "next/image";
import { clients } from "@/content/clients";
import s from "./Logos.module.css";

// Home 2. Client logos in a continuous marquee (F18), CSS only. The list is placed twice in one track and the
// track moves by exactly half its width, so the loop never jumps. The second copy is hidden from screen readers.
// Loaded with the page: left lazy, a logo starts loading only as it slides in and passes as a blank.
// Reduced motion: one still, wrapped row. The unnamed logo stays out until the client names it.
export function Logos() {
  const list = clients.filter((c) => c.name);
  const items = (copy: boolean) =>
    list.map((c) => (
      <li key={c.file + (copy ? "-b" : "")}>
        <Image src={`/clients/${c.file}.webp`} alt={copy ? "" : c.name} width={c.width} height={c.height} loading="eager" fetchPriority="low"
          style={{ width: `${Math.round(c.width * 0.86)}px` }} />
      </li>
    ));
  return (
    <section className={s.band} aria-labelledby="clients-label">
      <p id="clients-label" className={s.label}>Trusted by</p>
      <div className={s.viewport}>
        <div className={s.track}>
          <ul className={s.group}>{items(false)}</ul>
          <ul className={s.group} aria-hidden="true">{items(true)}</ul>
        </div>
      </div>
    </section>
  );
}
