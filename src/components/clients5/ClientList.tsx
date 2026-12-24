"use client";
import Image from "next/image";
import { photoAlt } from "@/lib/seo/alt";
import Link from "@/components/ui/Link";
import { useEffect, useRef, useState } from "react";
import type { Row } from "./list";
import s from "./ClientsPage.module.css";

// Every client by sector. Laptops: the row at the middle of the window lights up as the list goes by and its site photo
// opens beside the list; pointing at a row, or tabbing to it, picks that row until the next scroll. The page scrolls as
// normal. Phones: each row carries its own small photo, and a long
// sector shows four clients until asked for the rest. Without JavaScript: the list and the first photo.
// "tata-communications" -> "Tata Communications": a row can carry two companies' logos, so each is named from its own file
const logoName = (file: string) => file.replace(/(^|-)([a-z])/g, (_, gap: string, c: string) => (gap ? " " : "") + c.toUpperCase());

export function ClientList({ groups, children }: { groups: { sector: string; rows: Row[] }[]; children: React.ReactNode }) {
  const rows = groups.flatMap((g) => g.rows);
  const [on, setOn] = useState(0);
  const [shot, setShot] = useState({ now: 0, was: 0 });
  const [full, setFull] = useState<string[]>([]); // phones: sectors opened to their whole list
  const [ready, setReady] = useState(false);
  const list = useRef<HTMLDivElement>(null);

  // the photo follows once the choice has rested a moment, so a quick scroll does not flicker through every photo
  useEffect(() => {
    const t = setTimeout(() => setShot((o) => (o.now === on ? o : { now: on, was: o.now })), 90);
    return () => clearTimeout(t);
  }, [on]);

  useEffect(() => {
    const el = list.current; // kept: on leaving the page the ref is emptied before the last frame is cancelled
    if (!el) return;
    setReady(true);
    const mq = matchMedia("(min-width: 900px)");
    const links = [...el.querySelectorAll<HTMLElement>("[data-row]")];
    let raf = 0;
    const read = () => {
      raf = 0;
      if (!mq.matches || !el.isConnected) return;
      const box = el.getBoundingClientRect(), y = innerHeight * 0.52;
      if (box.bottom < 0 || box.top > innerHeight) return;
      let best = 0, gap = Infinity;
      links.forEach((el, i) => { const r = el.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - y); if (d < gap) { gap = d; best = i; } });
      setOn(best);
    };
    const ask = () => { raf ||= requestAnimationFrame(read); };
    addEventListener("scroll", ask, { passive: true });
    return () => { removeEventListener("scroll", ask); cancelAnimationFrame(raf); };
  }, []);

  let n = -1;
  return (
    <div className={s.split}>
      <div className={s.side}>
        {children}
        <div className={s.view} aria-hidden="true">
          <Image src={rows[shot.was].photo} alt="" fill sizes="400px" loading="eager" />
          <Image key={shot.now} className={s.fresh} src={rows[shot.now].photo} alt="" fill sizes="400px" loading="eager" onLoad={(e) => { e.currentTarget.dataset.in = ""; }} />
        </div>
      </div>
      <div ref={list} data-ready={ready ? "" : undefined}>
        {groups.map((g) => (
          <section key={g.sector} className={s.sector} aria-label={g.sector} data-full={full.includes(g.sector) ? "" : undefined}>
            <h3>{g.sector}</h3>
            <ul>
              {g.rows.map((r, k) => {
                const i = ++n;
                return (
                  <li key={r.name} data-more={k > 3 ? "" : undefined}>
                    <Link href={r.href} prefetch={false} data-row="" data-on={i === on ? "" : undefined} onFocus={() => setOn(i)}
                      onPointerMove={(e) => { if (e.pointerType === "mouse" && (e.movementX || e.movementY)) setOn(i); }}>
                      <span className={s.thumb}><Image src={r.photo} alt={photoAlt(r.name, r.photo)} width={72} height={72} /></span>
                      {r.logos.length ? <span className={s.brand}>{r.logos.map((l) => <span key={l}><Image src={`/clients/${l}.webp`} alt={`${logoName(l)} logo`} fill sizes="120px" /></span>)}</span> : null}
                      <b>{r.name}</b>
                      <span className={s.job}>{r.work}</span>
                      <span className={s.rate}>{r.rating}</span>
                      <span className={s.where}>{r.place}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
            {g.rows.length > 4 ? <button type="button" className={s.rest} onClick={() => setFull((o) => [...o, g.sector])}>Show all {g.rows.length}</button> : null}
          </section>
        ))}
      </div>
    </div>
  );
}
