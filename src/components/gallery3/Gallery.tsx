"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { SHIMMER } from "@/lib/shimmer";
import Image from "next/image";
import { CARDS, FLIGHT, KINDS, SHOTS, type Kind } from "@/content/m/gallery";
import { Flight } from "./Flight";
import { Viewer } from "./Viewer";
import s from "./Gallery.module.css";

const OPENING = FLIGHT.map((f) => f.shot);
const FIRST = 24; // shown before "Show all"; without JS every card shows
const STEPS = [FIRST, 45, CARDS.length]; // phones: how many show after each "Show more"; steps of 21 and 42 end the mosaic level
const count = (k: Kind) => CARDS.filter((i) => SHOTS[i].kind === k).length;

/** Phones: how many quarter-rows each photo takes in the two-column mosaic (Gallery.module.css). 0 is a full-width photo.
    Seven photos fill both columns to 16 rows, four to 9, two to 4: any list is built from these and ends level. */
const SEVEN = [4, 5, 4, 5, 4, 6, 4], FOUR = [5, 4, 5, 4], TWO = [4, 4];
function mosaic(n: number): number[] {
  const out: number[] = [];
  if (n < 7 && n % 2) { out.push(0); n--; }
  let seven = Math.floor(n / 7); if ((n - seven * 7) % 2) seven--;
  for (; seven > 0; seven--, n -= 7) out.push(...SEVEN);
  for (; n >= 4; n -= 4) out.push(...FOUR);
  return n ? [...out, ...TWO] : out;
}
const WHOLE = [0, 8, 16].flatMap(() => [0, ...SEVEN]).concat(mosaic(CARDS.length - FIRST)); // the full-width ones are the large files

export function Gallery({ children }: { children: React.ReactNode }) {
  const [kind, setKind] = useState<Kind>();
  const [view, setView] = useState<{ list: number[]; at: number }>();
  const [shown, setShown] = useState(FIRST);
  const all = shown >= CARDS.length;
  const grid = useRef<HTMLUListElement>(null);
  const top = useRef<HTMLElement>(null);
  const from = useRef<HTMLElement | null>(null);

  const list = CARDS.filter((i) => !kind || SHOTS[i].kind === kind);
  const whole = !kind, rows = whole ? WHOLE : SHOTS[list[0]].big ? [0, ...mosaic(list.length - 1)] : mosaic(list.length);

  const units = rows.slice(0, whole ? shown : undefined).reduce((t, r) => t + (r || 10), 0) / 2; // the mosaic's height in quarter-rows

  // The open photo is one step in the browser's history, so Back (and a phone's back gesture) closes it
  const open = useCallback((shot: number, ids: number[], by?: HTMLElement) => {
    from.current = by ?? (document.activeElement as HTMLElement); // Safari does not focus a tapped button
    history.pushState({ photo: true }, "");
    setView({ list: ids, at: ids.indexOf(shot) });
  }, []);
  const viewing = !!view;
  useEffect(() => {
    if (!viewing) return;
    const shut = () => setView(undefined);
    addEventListener("popstate", shut);
    return () => { removeEventListener("popstate", shut); from.current?.focus({ preventScroll: true }); };
  }, [viewing]);

  const pick = (k: Kind | undefined, tab: HTMLElement) => {
    setKind(k);
    if (innerWidth < 900) { // bring the picked kind to the middle of its row
      const row = tab.parentElement!;
      row.scrollTo({ left: tab.offsetLeft - row.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    }
    const y = top.current!.getBoundingClientRect().top;
    if (y < 0) scrollTo({ top: scrollY + y, behavior: "instant" }); // a shorter list must not leave the reader below it
  };

  const more = (to: number) => {
    setShown(to);
    requestAnimationFrame(() => (grid.current?.children[shown]?.querySelector("button"))?.focus({ preventScroll: true }));
  };

  return (
    <>
      <Flight open={(i) => open(i, OPENING)} />
      {children}
      <section ref={top} id="photos" className={s.all} aria-labelledby="photos-title">
        <div className={s.tools}>
          <div className={`wrap ${s.toolsIn}`}>
            <h2 id="photos-title">More photos</h2>
            <div className={s.kinds} role="group" aria-label="Show photos of">
              <button type="button" aria-pressed={!kind} onClick={(e) => pick(undefined, e.currentTarget)}>Everything <small>{CARDS.length}</small></button>
              {KINDS.map((k) => <button key={k} type="button" aria-pressed={kind === k} onClick={(e) => pick(k, e.currentTarget)}>{k} <small>{count(k)}</small></button>)}
            </div>
          </div>
        </div>
        <div className="wrap">
          <ul ref={grid} className={s.grid} data-whole={whole || undefined} style={{ "--units": units } as React.CSSProperties}>
            {list.map((i, n) => {
              const x = SHOTS[i], wide = whole && x.big, full = !rows[n];
              return (
                <li key={x.src} data-big={wide || undefined} data-full={full || undefined} data-late={(whole && n >= shown) || undefined} style={{ "--rows": rows[n] || 5 } as React.CSSProperties}>
                  <button type="button" className={s.card} aria-labelledby={x.client ? `shot-${i} shot-${i}-who` : `shot-${i}` /* the photo's alt says the same words: read them once */} onClick={(e) => open(i, [...list, ...OPENING.filter((o) => !kind || SHOTS[o].kind === kind)], e.currentTarget)}>
                    <span className={s.frame}>
                      <Image src={x.src} alt={x.title} fill placeholder={SHIMMER} sizes={`${full ? "(max-width: 720px) 80vw" : "(max-width: 720px) and (min-resolution: 2.5dppx) 32vw, (max-width: 720px) 45vw"}, ${wide ? "50vw" : "(max-width: 1360px) 33vw, 420px"}`} />
                    </span>
                    <b id={`shot-${i}`}>{x.title}</b>
                    {x.client ? <span id={`shot-${i}-who`} className={s.who}>{x.client}, {x.place}</span> : null}
                  </button>
                </li>
              );
            })}
          </ul>
          {whole && !all ? <button type="button" className={s.more} onClick={() => more(CARDS.length)}>Show all {CARDS.length} photos</button> : null}
          {whole && !all ? <button type="button" className={`${s.more} ${s.moreUp}`} onClick={() => more(STEPS.find((n) => n > shown)!)}>Show {STEPS.find((n) => n > shown)! - shown} more</button> : null}
        </div>
      </section>
      {view ? <Viewer list={view.list} at={view.at} go={(at) => setView({ ...view, at })} close={() => { setView(undefined); history.back(); }} /> : null}
    </>
  );
}
