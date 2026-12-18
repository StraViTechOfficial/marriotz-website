import { clients } from "@/content/clients";
import { SECTOR, NAMED_CLIENTS } from "@/content/m/clients-page";
import s from "./ClientGrid.module.css";

// After adlercontracts.in/clients: square logo cells, name and line of business shown on hover.
// Logo sizes in clients.ts are equal-area, so every mark reads the same size; scaled up here for the larger cell.
const SCALE = 1.4;

export function ClientGrid() {
  return (
    <section className={s.section} aria-label="Client list">
      <div className="wrap">
        <ul className={s.grid}>
          {clients.map((c) => {
            const name = c.name || "Client name to be confirmed";
            return (
              <li key={c.file} className={s.cell} tabIndex={0}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/clients/${c.file}.webp`} alt={name} width={Math.round(c.width * SCALE)} height={Math.round(c.height * SCALE)}
                  loading="lazy" decoding="async" />
                <div className={s.over} aria-hidden="true">
                  <span className={s.name}>{name}</span>
                  <span className={s.sector}>{SECTOR[c.file]}</span>
                </div>
              </li>
            );
          })}
          {NAMED_CLIENTS.map((c) => (
            <li key={c.name} className={`${s.cell} ${s.named}`}>
              <span className={s.name}>{c.name}</span>
              <span className={s.sector}>{c.sector}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
