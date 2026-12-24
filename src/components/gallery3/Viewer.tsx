"use client";
import { useEffect, useRef } from "react";
import { flushSync } from "react-dom";
import Image from "next/image";
import Link from "@/components/ui/Link";
import { Arrow } from "@/components/home3/kit";
import { SHOTS } from "@/content/m/gallery";
import s from "./Gallery.module.css";

/** One photo, full view. Arrow keys, swipe or the buttons move through the list the reader came from; Escape, Back or a click outside closes. */
export function Viewer({ list, at, go, close }: { list: number[]; at: number; go: (at: number) => void; close: () => void }) {
  const box = useRef<HTMLDialogElement>(null);
  const down = useRef<{ x: number; y: number } | null>(null);
  const x = SHOTS[list[at]], step = (d: number) => go((at + d + list.length) % list.length);

  // Phones: the photo follows the finger. A step is taken at once and the photos then slide the rest of the way,
  // so the name and number are right immediately and a second quick swipe is never lost.
  const track = useRef<HTMLDivElement>(null);
  const act = useRef({ step, close });
  act.current = { step, close };
  const slide = (d: number, fromX = 0) => {
    const t = track.current!;
    flushSync(() => act.current.step(d));
    t.removeAttribute("data-ease"); t.style.transform = `translate3d(${fromX + d * (t.offsetWidth + 24)}px, 0, 0)`; // 24: the gap between photos, 1.5rem
    void t.offsetWidth; t.setAttribute("data-ease", ""); t.style.transform = "translate3d(0, 0, 0)";
  };
  const press = (d: number) => (innerWidth < 900 ? slide(d) : step(d));
  useEffect(() => {
    if (innerWidth >= 900) return;
    const d = box.current!, t = track.current!;
    let g: { x: number; y: number; base: number; axis?: "x" | "y"; past: [number, number, number][] } | null = null, timer = 0;
    const free = () => (visualViewport?.scale ?? 1) > 1.01; // zoomed in: one finger looks around the photo
    const put = (x: number, y = 0) => { t.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${1 - Math.min(0.25, y / 1600)})`; d.style.setProperty("--dim", String(Math.max(0, 1 - y / 420))); };
    const rest = () => { t.setAttribute("data-ease", ""); put(0); };
    const start = (e: TouchEvent) => {
      if (timer) return;
      if (e.touches.length > 1 || free()) { if (g?.axis) rest(); g = null; return; }
      const p = e.touches[0], base = new DOMMatrix(getComputedStyle(t).transform).m41; // caught while still sliding
      g = { x: p.clientX, y: p.clientY, base, past: [[e.timeStamp, p.clientX, p.clientY]] };
    };
    const move = (e: TouchEvent) => {
      if (e.touches.length > 1 || free()) return;
      if (e.cancelable) e.preventDefault(); // the page behind stays put
      if (!g) return;
      const p = e.touches[0], dx = p.clientX - g.x, dy = p.clientY - g.y;
      if (!g.axis) {
        if (Math.hypot(dx, dy) < 8) return;
        g.axis = Math.abs(dx) >= Math.abs(dy) ? "x" : "y"; t.removeAttribute("data-ease");
      }
      g.past = [...g.past.filter(([at]) => e.timeStamp - at < 100), [e.timeStamp, p.clientX, p.clientY]];
      if (g.axis === "x") put(g.base + dx); else put(0, Math.max(0, dy));
    };
    const end = (e: TouchEvent) => {
      const o = g; g = null;
      if (!o?.axis) { if (o && o.base) rest(); return; }
      const p = e.changedTouches[0], [t0, x0, y0] = o.past[0], ms = Math.max(1, e.timeStamp - t0), vx = (p.clientX - x0) / ms, vy = (p.clientY - y0) / ms, dx = o.base + p.clientX - o.x, dy = p.clientY - o.y;
      if (e.type === "touchcancel") return rest();
      if (o.axis === "x") {
        const go = Math.abs(vx) > 0.3 ? (Math.sign(vx) === Math.sign(dx) ? Math.sign(dx) : 0) : Math.abs(dx) > t.offsetWidth * 0.3 ? Math.sign(dx) : 0;
        if (go) slide(-go, dx); else rest();
      } else if (dy > 110 || (vy > 0.45 && dy > 30)) {
        t.setAttribute("data-ease", ""); put(0, innerHeight); timer = window.setTimeout(() => act.current.close(), 180);
      } else rest();
    };
    d.addEventListener("touchstart", start, { passive: true }); d.addEventListener("touchmove", move, { passive: false });
    d.addEventListener("touchend", end); d.addEventListener("touchcancel", end);
    dispatchEvent(new CustomEvent("sky-cover", { detail: true }));
    return () => {
      clearTimeout(timer); d.removeEventListener("touchstart", start); d.removeEventListener("touchmove", move); d.removeEventListener("touchend", end); d.removeEventListener("touchcancel", end);
      dispatchEvent(new CustomEvent("sky-cover", { detail: false }));
    };
  }, []);

  useEffect(() => {
    const d = box.current!, root = document.documentElement, bar = innerWidth - root.clientWidth;
    d.showModal();
    root.style.overflow = "hidden"; if (bar) document.body.style.paddingRight = `${bar}px`; // the page behind must not shift
    // A one-finger swipe is ours: left to the browser it counts as a scroll, and the next tap is eaten for 0.4 s to stop it
    const photo = d.firstElementChild as HTMLElement, ours = (e: TouchEvent) => { if (innerWidth >= 900 && e.touches.length === 1 && e.cancelable) e.preventDefault(); };
    photo.addEventListener("touchmove", ours, { passive: false });
    return () => { photo.removeEventListener("touchmove", ours); root.style.overflow = ""; document.body.style.paddingRight = ""; d.close(); };
  }, []);

  const near = [...new Set([at, (at + 1) % list.length, (at - 1 + list.length) % list.length])]; // neighbours load ahead
  return (
    <dialog ref={box} className={s.viewer} aria-label="Photo"
      onCancel={(e) => { e.preventDefault(); close(); }}
      onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); else if (e.key === "ArrowLeft") step(-1); }}
      onClick={(e) => { if (!(e.target as HTMLElement).closest("img, a, button, [data-text]")) close(); }}>
      <div ref={track} className={s.big} data-large={x.big || undefined}
        onPointerDown={(e) => { down.current = { x: e.clientX, y: e.clientY }; }}
        onPointerUp={(e) => { const o = down.current; down.current = null; if (!o || e.pointerType === "mouse" || innerWidth < 900) return; const dx = e.clientX - o.x; if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(e.clientY - o.y)) step(dx < 0 ? 1 : -1); }}>
        {near.map((n) => <Image key={SHOTS[list[n]].src} src={SHOTS[list[n]].src} alt={n === at ? x.title : ""} aria-hidden={n !== at} data-on={n === at || undefined} data-side={n === at ? 0 : n === (at + 1) % list.length ? 1 : -1} fill loading="eager" sizes={SHOTS[list[n]].big ? "(max-width: 1100px) 100vw, 1100px" : "(max-width: 640px) 100vw, 640px"} draggable={false} />)}
      </div>
      <div className={s.foot}>
        <div data-text aria-live="polite">
          <b>{x.title}</b>
          {x.client ? <span>{x.client}, {x.place}</span> : null}
          {x.href ? <Link href={x.href}>See the project</Link> : null}
        </div>
        <div className={s.steps} data-text>
          <span>{at + 1} of {list.length}</span>
          <button type="button" aria-label="Previous photo" onClick={() => press(-1)}><Arrow back /></button>
          <button type="button" aria-label="Next photo" onClick={() => press(1)}><Arrow /></button>
        </div>
      </div>
      <button type="button" className={s.shut} aria-label="Close photo" onClick={close}>
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M2 2l12 12M14 2L2 14" /></svg>
      </button>
    </dialog>
  );
}
