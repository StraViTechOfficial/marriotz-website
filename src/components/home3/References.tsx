"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import s from "./Testimonials.module.css";

gsap.registerPlugin(SplitText);

export type Ref = {
  client: string; place: string; work: string; quote: string; photo: string;
  project?: { slug: string; title: string; place: string }; similar?: string;
};

// Motion plays only when the reader picks a client: the old quote fades, the new quote's lines rise through masks,
// the photo crossfades and settles, the amber bar slides to the chosen client. Nothing moves on its own.
// Reduced motion: a plain swap. No JS: every quote listed (CSS, before `data-ready`).
const useIsoLayout = typeof window === "undefined" ? useEffect : useLayoutEffect;

export function References({ refs, children }: { refs: Ref[]; children: React.ReactNode }) {
  const [at, setAt] = useState(0);
  const [out, setOut] = useState<number | null>(null);
  const [ready, setReady] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const panels = useRef<(HTMLElement | null)[]>([]);
  const bar = useRef<HTMLSpanElement>(null);
  const shown = useRef(0);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const n = refs.length;

  useEffect(() => setReady(true), []);

  const pick = (i: number, focus = false) => {
    const k = (i + n) % n;
    if (k === at) return;
    setOut(at);
    setAt(k);
    if (focus) tabs.current[k]?.focus();
  };

  // The bar follows the chosen client (rows differ in height when a name wraps)
  useIsoLayout(() => {
    const place = () => {
      const t = tabs.current[at], b = bar.current;
      if (t && b) b.style.transform = `translateY(${t.offsetTop}px) scaleY(${t.offsetHeight})`;
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [at, ready]);

  useIsoLayout(() => {
    if (shown.current === at) return; // first paint (and React's dev double run): nothing to play
    shown.current = at;
    const inP = panels.current[at], outP = out === null ? null : panels.current[out];
    if (!inP) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setOut(null); return; }
    const q = inP.querySelector<HTMLElement>("[data-q]")!;
    const split = SplitText.create(q, { type: "lines", mask: "lines" });
    const tl = gsap.timeline({
      onComplete: () => {
        split.revert();
        if (outP) gsap.set(outP.querySelectorAll("[data-fade]"), { clearProps: "all" });
        setOut(null);
      },
    });
    if (outP) tl.to(outP.querySelectorAll("[data-fade]"), { opacity: 0, y: -8, duration: 0.2, ease: "power1.in" }, 0);
    tl.fromTo(inP.querySelector("[data-photo]"), { opacity: 0, scale: 1.06 }, { opacity: 1, scale: 1, duration: 0.9, ease: "power2.out" }, 0)
      .fromTo(split.lines, { yPercent: 105 }, { yPercent: 0, duration: 0.6, stagger: 0.05, ease: "power3.out" }, 0.15)
      .fromTo(inP.querySelectorAll("[data-after]"), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.45, stagger: 0.06, ease: "power2.out" }, 0.4);
    return () => { tl.progress(1).kill(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [at]);

  const onKey = (e: React.KeyboardEvent) => {
    const go: Record<string, number> = { ArrowDown: at + 1, ArrowRight: at + 1, ArrowUp: at - 1, ArrowLeft: at - 1, Home: 0, End: n - 1 };
    if (e.key in go) { e.preventDefault(); pick(go[e.key], true); }
  };
  // Phone: a sideways swipe on the panel moves to the next or previous client
  const onTouchStart = (e: React.TouchEvent) => { touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; };
  const onTouchEnd = (e: React.TouchEvent) => {
    const t = touch.current; touch.current = null;
    if (!t) return;
    const dx = e.changedTouches[0].clientX - t.x, dy = e.changedTouches[0].clientY - t.y;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) pick(at + (dx < 0 ? 1 : -1));
  };
  const n2 = (v: number) => String(v).padStart(2, "0");
  const town = (p: string) => p.replace(", India", "");

  return (
    <div className={s.refs} data-ready={ready || undefined}>
      <div className={s.head}>{children}</div>
      <div className={s.clients} role="tablist" aria-label="Clients" aria-orientation="vertical" onKeyDown={onKey}>
        <span ref={bar} className={s.bar} aria-hidden="true" />
        {refs.map((r, i) => (
          <button key={r.client} ref={(el) => { tabs.current[i] = el; }} type="button" role="tab" id={`ref-tab-${i}`} aria-controls={`ref-${i}`}
            aria-selected={at === i} tabIndex={at === i ? 0 : -1} className={s.client} onClick={() => pick(i)}>
            <b>{r.client}</b><small>{r.work} · {town(r.place)}</small>
          </button>
        ))}
      </div>

      <div className={s.stage}>
        <div className={s.panels} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
          {refs.map((r, i) => (
            <figure key={r.client} id={`ref-${i}`} ref={(el) => { panels.current[i] = el; }} role="tabpanel" aria-labelledby={`ref-tab-${i}`}
              className={s.panel} data-on={at === i || undefined} data-out={out === i || undefined}>
              <div className={s.photo}>
                <span data-photo><Image src={r.photo} alt="" fill sizes="(max-width: 860px) 92vw, 30vw" /></span>
              </div>
              <div className={s.body}>
                <figcaption className={s.who} data-fade><b>{r.client}</b><span>{r.work} · {town(r.place)}</span></figcaption>
                <blockquote className={s.quote} data-q data-fade>{r.quote}</blockquote>
                {r.project ? (
                  <Link href={`/projects/${r.project.slug}`} className={s.ref} data-after data-fade>
                    <span><small>The project</small><b>{r.project.title}</b><em>{r.project.place}</em></span>
                    <span className={s.go}>See the project <i aria-hidden="true">→</i></span>
                  </Link>
                ) : (
                  <p className={s.ref} data-after data-fade>
                    <span><small>Photo: similar work by Marriotz</small><b>{r.similar}</b></span>
                  </p>
                )}
              </div>
            </figure>
          ))}
        </div>
        <div className={s.pager}>
          <p aria-live="polite"><b>{n2(at + 1)}</b> / {n2(n)}</p>
          <button type="button" onClick={() => pick(at - 1)} aria-label="Previous client"><span aria-hidden="true">←</span></button>
          <button type="button" onClick={() => pick(at + 1)} aria-label="Next client"><span aria-hidden="true">→</span></button>
        </div>
      </div>
    </div>
  );
}
