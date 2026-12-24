"use client";
import { useEffect, useRef } from "react";

// Phones: "2 / 6" and a thin bar under a sideways strip; both follow the finger. It reads the strip just before it.
export function RailIndex({ className, n }: { className: string; n: number }) {
  const me = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = me.current, rail = el?.previousElementSibling as HTMLElement | null;
    if (!el || !rail) return;
    const num = el.querySelector("b")!, bar = el.querySelector("i")!;
    let raf = 0;
    const read = () => {
      raf = 0;
      const max = rail.scrollWidth - rail.clientWidth, p = max > 0 ? Math.min(1, Math.max(0, rail.scrollLeft / max)) : 0;
      num.textContent = String(Math.round(p * (n - 1)) + 1).padStart(2, "0");
      bar.style.transform = `scaleX(${(1 + p * (n - 1)) / n})`;
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(read); };
    rail.addEventListener("scroll", on, { passive: true });
    return () => { rail.removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, [n]);
  return (
    <div ref={me} className={className} aria-hidden="true">
      <span><b>01</b> / {String(n).padStart(2, "0")}</span>
      <span><i style={{ transform: `scaleX(${1 / n})` }} /></span>
    </div>
  );
}
