"use client";
import { useEffect, useRef } from "react";

/** Phones: the line of work runs down with the finger and lights each stop it reaches. --p counts in stops. */
function follow(el: HTMLElement) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const stops = [...el.children] as HTMLElement[];
  let raf = 0;
  const draw = () => {
    raf = 0;
    const line = innerHeight * 0.66, y = stops.map((x) => x.getBoundingClientRect().top);
    if (y[0] > innerHeight * 1.5 || y[y.length - 1] < -innerHeight) return;
    let p = -1;
    y.forEach((top, i) => { if (line >= top) p = i + (i < y.length - 1 ? Math.min(1, (line - top) / (y[i + 1] - top)) : 0); });
    el.style.setProperty("--p", p.toFixed(3));
    stops.forEach((x, i) => x.toggleAttribute("data-lit", p >= i));
    el.dataset.live = "";
  };
  const ask = () => { raf ||= requestAnimationFrame(draw); };
  draw();
  addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask);
  return () => {
    cancelAnimationFrame(raf); removeEventListener("scroll", ask); removeEventListener("resize", ask);
    el.style.removeProperty("--p"); delete el.dataset.live; stops.forEach((x) => x.removeAttribute("data-lit"));
  };
}

/** Plays its children's one entrance when scrolled to. The HTML is complete without it: the hidden start state is
 *  only armed here, and only for blocks still below the window. */
export function Reveal({ as: Tag, className, children }: { as: "div" | "ol"; className: string; children: React.ReactNode }) {
  const ref = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (el && Tag === "ol" && matchMedia("(max-width: 720px)").matches) return follow(el);
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches || el.getBoundingClientRect().top < innerHeight * 0.82) return;
    el.dataset.armed = "";
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting || e.boundingClientRect.top < 0) { el.dataset.seen = ""; io.disconnect(); }
    }, { rootMargin: "0px 0px -18% 0px" });
    io.observe(el);
    return () => { io.disconnect(); delete el.dataset.armed; delete el.dataset.seen; };
  }, [Tag]);
  return <Tag ref={(n: HTMLElement | null) => { ref.current = n; }} className={className}>{children}</Tag>;
}
