"use client";
import { useEffect, useRef, type CSSProperties } from "react";
import s from "./Trust.module.css";

// The digits roll up once, like a meter, when they come into view. Without JavaScript, or with reduced motion, the number simply stands there.
export function Figure({ number }: { number: string }) {
  const box = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches || el.getBoundingClientRect().top < window.innerHeight) return;
    el.dataset.roll = "wait";
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      el.dataset.roll = "go";
      seen.disconnect();
    }, { threshold: 0.6 });
    seen.observe(el);
    return () => { seen.disconnect(); delete el.dataset.roll; };
  }, []);

  return (
    <strong ref={box} className={s.number}>
      {[...number].map((d, i) => {
        const run = Array.from({ length: +d + i * 10 }, (_, n) => n % 10); // digits that pass before the real one; later places turn further
        return <span key={i} className={s.digit} data-run={run.join("\n")} style={{ "--run": run.length } as CSSProperties}>{d}</span>;
      })}
      +
    </strong>
  );
}
