"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import s from "./ProjectPage.module.css";

// The project's photos. A grid on laptops; on phones a finger-swipe rail (native scroll) with a count and a
// marker that moves with the finger. The script only drives that index.
export function PhotoRail({ className, count, label, children }: { className: string; count: number; label: string; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null), mark = useRef<HTMLElement>(null);
  const [at, setAt] = useState(0), [phone, setPhone] = useState(false);
  useEffect(() => {
    const el = box.current, mq = matchMedia("(max-width: 899px)");
    if (!el) return;
    let raf = 0;
    const read = () => {
      raf = 0;
      const room = el.scrollWidth - el.clientWidth;
      if (!mq.matches || room <= 0) return;
      const p = Math.min(1, Math.max(0, el.scrollLeft / room));
      if (mark.current) mark.current.style.transform = `translateX(${p * (count - 1) * 100}%)`;
      setAt(Math.round(p * (count - 1)));
    };
    const ask = () => { raf ||= requestAnimationFrame(read); };
    const size = () => { setPhone(mq.matches); ask(); };
    size();
    el.addEventListener("scroll", ask, { passive: true }); mq.addEventListener("change", size);
    return () => { cancelAnimationFrame(raf); el.removeEventListener("scroll", ask); mq.removeEventListener("change", size); };
  }, [count]);
  return (
    <>
      <div className={className} ref={box} {...(phone ? { tabIndex: 0, role: "region", "aria-label": label } : {})}>{children}</div>
      <div className={s.index} style={{ ["--n" as string]: count } as React.CSSProperties}>
        <span className={s.track} aria-hidden="true"><i ref={mark} /></span>
        <p><span className="visually-hidden">Photo </span><b>{at + 1}</b> of {count}</p>
      </div>
    </>
  );
}
