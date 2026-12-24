"use client";
import { useEffect, useRef, type RefObject } from "react";
import s from "./PhoneFilter.module.css";

export type Choice = { key: string; label: string; n: number };
export type Group = { name: string; title: string; value: string; choices: Choice[] };

// Phones and small tablets only (899 px and less): the slim bar that stays under the header while the list scrolls,
// and the sheet it opens. The sheet is a modal <dialog>, so the browser keeps focus inside, handles Escape and
// returns focus to the Filter button; it can also be closed by Back, by a tap outside or by pulling it down.
export function PhoneBar({ count, picked, view, views, onOpen, onView, open }: {
  count: number; picked: number; view: string; views: string[]; open: boolean; onOpen: () => void; onView: (v: string) => void;
}) {
  return (
    <div className={s.bar}>
      <button type="button" className={s.filter} aria-haspopup="dialog" aria-expanded={open} onClick={onOpen}>
        <svg viewBox="0 0 18 14" aria-hidden="true"><path d="M0 3.5h18M0 10.5h18" /><circle cx="12" cy="3.5" r="2.4" /><circle cx="6" cy="10.5" r="2.4" /></svg>
        Filter{picked ? <b aria-label={`${picked} chosen`}>{picked}</b> : null}
      </button>
      <p aria-live="polite"><b>{count}</b> {count === 1 ? "project" : "projects"}</p>
      <div className={s.views} role="group" aria-label="View" data-at={views.indexOf(view)}>
        {views.map((v) => <button key={v} type="button" aria-pressed={view === v} onClick={() => onView(v)}>{v === "grid" ? "List" : "Map"}</button>)}
      </div>
    </div>
  );
}

export function PhoneSheet({ open, count, picked, groups, onPick, onClear, onClose }: {
  open: boolean; count: number; picked: number; groups: Group[]; onPick: (group: string, key: string) => void; onClear: () => void; onClose: () => void;
}) {
  const box = useRef<HTMLDialogElement>(null), title = useRef<HTMLHeadingElement>(null);
  useSheet(open, box, title);
  const pull = useRef<{ y: number; t: number; id: number } | null>(null);
  const move = (e: React.PointerEvent) => {
    if (!pull.current || e.pointerId !== pull.current.id || !box.current) return;
    box.current.style.transition = "none";
    box.current.style.transform = `translateY(${Math.max(0, e.clientY - pull.current.y)}px)`;
  };
  const drop = (e: React.PointerEvent) => {
    const p = pull.current, d = box.current;
    if (!p || !d) return;
    pull.current = null;
    const far = e.clientY - p.y, quick = far / Math.max(1, e.timeStamp - p.t) > 0.5;
    d.style.transition = ""; d.style.transform = "";
    if (e.type === "pointerup" && (far > 90 || (quick && far > 24))) onClose();
  };
  return (
    <dialog ref={box} className={s.sheet} aria-labelledby="filter-title"
      onCancel={(e) => { e.preventDefault(); onClose(); }} onClose={() => open && onClose()} onClick={(e) => e.target === box.current && onClose()}>
      <div className={s.inner}>
        <div className={s.top} onPointerMove={move} onPointerUp={drop} onPointerCancel={drop}
          onPointerDown={(e) => { if ((e.target as Element).closest("button")) return; pull.current = { y: e.clientY, t: e.timeStamp, id: e.pointerId }; e.currentTarget.setPointerCapture(e.pointerId); }}>
          <h2 id="filter-title" ref={title} tabIndex={-1}>Filter projects</h2>
          <button type="button" className={s.close} aria-label="Close" onClick={onClose}><svg viewBox="0 0 14 14" aria-hidden="true"><path d="M1 1l12 12M13 1L1 13" /></svg></button>
        </div>
        <div className={s.groups}>
          {groups.map((g) => (
            <div key={g.name} className={s.group} role="group" aria-labelledby={`filter-${g.name}`}>
              <h3 id={`filter-${g.name}`}>{g.title}</h3>
              <div className={s.choices}>
                {g.choices.map((c) => (
                  <button key={c.key} type="button" aria-pressed={g.value === c.key} disabled={!c.n && g.value !== c.key} onClick={() => onPick(g.name, c.key)}>{c.label} <span>{c.n}</span></button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className={s.foot}>
          <button type="button" className={s.clear} disabled={!picked} onClick={onClear}>Clear all</button>
          <button type="button" className={s.show} onClick={onClose}><span aria-live="polite">Show {count} {count === 1 ? "project" : "projects"}</span></button>
        </div>
      </div>
    </dialog>
  );
}

// Opens and closes the dialog with its slide, and holds the page still meanwhile
function useSheet(open: boolean, box: RefObject<HTMLDialogElement | null>, title: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const d = box.current;
    if (!d || !open) return;
    if (!d.open) d.showModal();
    title.current?.focus({ preventScroll: true });
    document.documentElement.style.overflow = "hidden";
    void d.offsetHeight; // the slide starts from below the screen
    d.dataset.open = "";
    return () => {
      delete d.dataset.open;
      document.documentElement.style.overflow = "";
      const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
      setTimeout(() => { if (d.open && d.dataset.open === undefined) d.close(); }, still ? 0 : 280);
    };
  }, [open, box, title]);
}
