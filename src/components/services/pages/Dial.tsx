"use client";
import { useEffect, useRef, useState } from "react";
import { getImageProps } from "next/image";
import { flushSync } from "react-dom";
import type { ServicePageData } from "@/content/m/service-pages";
import { Cta } from "@/components/home3/kit";
import s from "./Dial.module.css";

type Entry = Pick<ServicePageData, "slug" | "name" | "short" | "photo"> & { items: { id: string; title: string }[] };
// Phones get a small copy of each photo; the disc on laptops keeps the originals
const small = (src: string) => getImageProps({ src, alt: "", width: 1200, height: 800, sizes: "(max-width: 899px) 320px, 900px" }).props;
// The disc's photo: the 1200 px copy (the disc is 670 to 900 px across), not the original file, which is up to 650 KB
const disc = (src: string) => small(src).srcSet?.split(", ").find((u) => u.endsWith(" 1200w"))?.split(" ")[0] ?? src;
const WAIT = 5000, TURN = 900, RING = 119.4;

/*
  /services: the rotating photo disc (founder-approved mock-up, site-factory/builds/marriotz-home/services-directory/dial.html).
  The HTML is four stacked blocks; on a window of 900 x 520 or more this arms the held version. Scroll picks the service,
  the half turn plays on its own clock. Turns by itself every 5 s (pause button); rests on the fourth.
  The items only say what the service includes (founder, 19 Dec): the button is the one way in, and the page opens at its top.
  A true circle through both left corners of the stage: R = (A*A + h*h) / (2*A). The photo is never scaled.
*/
export function Dial({ entries }: { entries: Entry[] }) {
  const root = useRef<HTMLElement>(null);
  // Phones only: rows that open. CSS closes them, and only where scripts run; without JavaScript all four stand open.
  const [open, setOpen] = useState<string[]>([]);
  const toggle = (e: React.MouseEvent<HTMLButtonElement>, slug: string) => {
    const row = e.currentTarget.closest<HTMLElement>("[data-entry]")!, from = row.offsetHeight;
    flushSync(() => setOpen((o) => (o.includes(slug) ? o.filter((x) => x !== slug) : [...o, slug])));
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    row.getAnimations().forEach((a) => a.cancel());
    row.animate([{ height: `${from}px` }, { height: `${row.offsetHeight}px` }], { duration: 420, easing: "cubic-bezier(.3,0,.1,1)" });
  };
  useEffect(() => {
    const sec = root.current!;
    const $ = <T extends Element>(q: string) => sec.querySelector<T>(q)!;
    const pin = $<HTMLElement>("[data-pin]"), cue = $<HTMLElement>("[data-cue]"), timer = $<SVGElement>("[data-timer]");
    const next = $<HTMLButtonElement>("[data-next]"), stop = $<HTMLButtonElement>("[data-stop]");
    const sides = [...sec.querySelectorAll<HTMLElement>("[data-side]")], cards = [...sec.querySelectorAll<HTMLElement>("[data-entry]")];
    const big = matchMedia("(min-width: 900px) and (min-height: 520px)"), calm = matchMedia("(prefers-reduced-motion: reduce)");
    const lastOne = entries.length - 1;
    let at = -1, want = 0, up = 0, left = WAIT, last = 0, raf = 0, off = false, seen = true, over = false;
    let busy: Animation[] | null = null;

    const held = () => "hold" in sec.dataset;
    const nav = () => parseFloat(getComputedStyle(pin).top) || 72;
    const top0 = () => sec.getBoundingClientRect().top + scrollY - nav();
    const span = () => sec.offsetHeight - (innerHeight - nav());
    const face = (k: number, i: number) => { const m = sides[k].firstElementChild as HTMLImageElement; m.src = disc(entries[i].photo.src); m.style.objectPosition = entries[i].photo.pos; };
    const words = (i: number) => { cards.forEach((c, k) => c.toggleAttribute("data-on", k === i)); cue.toggleAttribute("data-end", i === lastOne); left = WAIT; };
    const mask = (el: HTMLElement, v: string) => { el.style.maskImage = v; el.style.setProperty("-webkit-mask-image", v); };
    const size = () => {
      const W = document.documentElement.clientWidth, h = pin.clientHeight / 2, A = Math.min(W * 0.4, h * 2.5), R = (A * A + h * h) / (2 * A);
      pin.style.setProperty("--r", `${R.toFixed(1)}px`); pin.style.setProperty("--cx", `${(A - R).toFixed(1)}px`);
    };
    const turn = () => {
      if (busy || want === at) return;
      if (at < 0) { at = want; up = 0; face(0, at); sides[0].style.zIndex = "1"; sides[1].style.zIndex = "0"; words(at); return; }
      const dir = want > at ? 1 : -1, old = sides[up], fresh = sides[1 - up];
      at = want; face(1 - up, at); words(at); old.style.zIndex = "0"; fresh.style.zIndex = "1";
      // The seam is fixed to the new photo, which is itself turning, so the photo opens like a fan
      mask(fresh, dir > 0 ? "conic-gradient(from 270deg, #000 var(--sw), #0000 calc(var(--sw) + .3deg))"
        : "conic-gradient(from 270deg, #0000 calc(360deg - var(--sw)), #000 calc(360deg - var(--sw) + .3deg))");
      const o: KeyframeAnimationOptions = { duration: TURN, easing: "cubic-bezier(.6,0,.2,1)", fill: "forwards" };
      const run = [old.animate([{ transform: "none" }, { transform: `rotate(${180 * dir}deg)` }], o),
        fresh.animate([{ transform: `rotate(${-180 * dir}deg)`, "--sw": "0deg" } as Keyframe, { transform: "none", "--sw": "360deg" } as Keyframe], o)];
      busy = run;
      run[1].onfinish = () => { mask(fresh, ""); run.forEach((a) => a.cancel()); up = 1 - up; busy = null; turn(); };
    };
    const read = () => { if (!held()) return; left = WAIT; want = Math.max(0, Math.min(lastOne, Math.floor(((scrollY - top0()) / span()) * entries.length))); turn(); };
    const go = (i: number) => scrollTo({ top: top0() + (span() * (i + 0.5)) / entries.length, behavior: "instant" }); // the stage is held: only the disc is seen to move
    const clock = (t: number) => {
      const dt = Math.min(100, t - last); last = t;
      if (!held() || !seen || document.hidden) { raf = 0; return; }
      const y = scrollY - top0(), f = document.activeElement;
      if (y >= -2 && y <= span() + 2 && !off && !over && !busy && at < lastOne && !(f && sec.contains(f) && f.matches(":focus-visible"))) {
        left -= dt; if (left <= 0) { left = WAIT; go(at + 1); }
      }
      timer.style.strokeDashoffset = String(RING * (off ? 1 : left / WAIT));
      raf = requestAnimationFrame(clock);
    };
    const wake = () => { if (!raf && held() && seen && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(clock); } };
    const clear = () => { if (busy) { busy.forEach((a) => { a.onfinish = null; a.cancel(); }); busy = null; sides.forEach((x) => mask(x, "")); } };
    const setup = () => {
      clear();
      if (big.matches && !calm.matches) { sec.dataset.hold = ""; size(); at = -1; read(); wake(); } else delete sec.dataset.hold;
    };
    const resize = () => { if (held()) size(); };
    const pause = () => { off = !off; cue.toggleAttribute("data-off", off); stop.setAttribute("aria-label", off ? "Start automatic change" : "Pause automatic change"); left = WAIT; };
    const step = () => { if (at < lastOne) go(at + 1); };
    const enter = () => { over = true; }, leave = () => { over = false; };
    if (big.matches) entries.forEach((x) => { const m = new Image(); m.src = disc(x.photo.src); });
    const texts = cards.map((c) => c.querySelector<HTMLElement>("[data-text]")!);
    texts.forEach((x) => { x.addEventListener("pointerenter", enter); x.addEventListener("pointerleave", leave); });
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; sec.toggleAttribute("data-away", !seen); wake(); });
    io.observe(sec);
    next.addEventListener("click", step); stop.addEventListener("click", pause);
    addEventListener("scroll", read, { passive: true }); addEventListener("resize", resize);
    document.addEventListener("visibilitychange", wake);
    big.addEventListener("change", setup); calm.addEventListener("change", setup);
    setup();
    return () => {
      clear(); cancelAnimationFrame(raf); raf = 0; io.disconnect(); delete sec.dataset.hold;
      texts.forEach((x) => { x.removeEventListener("pointerenter", enter); x.removeEventListener("pointerleave", leave); });
      next.removeEventListener("click", step); stop.removeEventListener("click", pause);
      removeEventListener("scroll", read); removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", wake);
      big.removeEventListener("change", setup); calm.removeEventListener("change", setup);
    };
  }, [entries]);

  /* eslint-disable @next/next/no-img-element -- the disc swaps these two photos itself, from files made for it */
  return (
    <section className={s.dial} ref={root} aria-label="Our services">
      <div className={s.pin} data-pin>
        <div className={s.disc} aria-hidden="true">
          <div data-side><img src={disc(entries[0].photo.src)} alt="" loading="lazy" /* hidden on phones: not fetched there */ style={{ objectPosition: entries[0].photo.pos }} /></div>
          <div data-side><img src={disc(entries[1].photo.src)} alt="" loading="lazy" style={{ objectPosition: entries[1].photo.pos }} /></div>
        </div>
        {entries.map((x, n) => (
          <article key={x.slug} className={s.entry} data-entry data-open={open.includes(x.slug) || undefined} style={{ "--n": n } as React.CSSProperties}>
            <div className={s.photo}><span><img srcSet={small(x.photo.src).srcSet} sizes={small(x.photo.src).sizes} src={x.photo.src} alt={x.photo.alt} loading={n ? "lazy" : undefined} style={{ objectPosition: x.photo.pos }} /></span></div>
            <div className={s.text} data-text>
              <h2>{x.name}</h2>
              <p>{x.short}</p>
              <ul id={`in-${x.slug}`}>{x.items.map((it, k) => <li key={it.id} style={{ "--k": k } as React.CSSProperties}>{it.title}</li>)}</ul>
              <div className={s.open}><Cta href={`/services/${x.slug}`}>See the service</Cta></div>
            </div>
            <button type="button" className={s.toggle} aria-expanded={open.includes(x.slug)} aria-controls={`in-${x.slug}`} aria-label={x.name} onClick={(e) => toggle(e, x.slug)}><i aria-hidden="true" /></button>
          </article>
        ))}
        <div className={s.cue} data-cue>
          <button type="button" data-next aria-label="Next service">
            <svg viewBox="0 0 44 44" aria-hidden="true"><circle className={s.ringBg} cx="22" cy="22" r="19" /><circle className={s.ring} data-timer cx="22" cy="22" r="19" /><rect x="17" y="13.5" width="10" height="17" rx="5" /><path className={s.dot} d="M22 17.5v2.5" /></svg>
          </button>
          <button type="button" data-stop aria-label="Pause automatic change">
            <svg viewBox="0 0 44 44" aria-hidden="true"><path className={s.pauseIcon} d="M19 17.5v9M25 17.5v9" /><path className={s.playIcon} d="M19 17l8 5-8 5z" /></svg>
          </button>
        </div>
      </div>
    </section>
  );
}
