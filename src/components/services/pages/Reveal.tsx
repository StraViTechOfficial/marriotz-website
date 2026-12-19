"use client";
import { useEffect, useRef } from "react";

/** Plays its children's one entrance when scrolled to. The HTML is complete without it: the hidden start state is
 *  only armed here, and only for blocks still below the window. */
export function Reveal({ as: Tag, className, children }: { as: "div" | "ol"; className: string; children: React.ReactNode }) {
  const ref = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches || el.getBoundingClientRect().top < innerHeight * 0.82) return;
    el.dataset.armed = "";
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting || e.boundingClientRect.top < 0) { el.dataset.seen = ""; io.disconnect(); }
    }, { rootMargin: "0px 0px -18% 0px" });
    io.observe(el);
    return () => { io.disconnect(); delete el.dataset.armed; delete el.dataset.seen; };
  }, []);
  return <Tag ref={(n: HTMLElement | null) => { ref.current = n; }} className={className}>{children}</Tag>;
}
