"use client";
import { useEffect, useRef } from "react";
import s from "./ServicePage.module.css";

/*
  Phones and small tablets only (display: none from 861 px): the names of the items, held under the bar. The items beside
  them (the next element) are a native sideways rail. The amber mark and the row follow the finger; each photo travels a
  little slower than its card. Plain links to the items without JavaScript.
*/
export function ItemTabs({ label, items }: { label: string; items: { id: string; name: string }[] }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const nav = ref.current!, rail = nav.nextElementSibling as HTMLElement, mark = nav.querySelector<HTMLElement>("[data-mark]")!;
    const phone = matchMedia("(max-width: 860px)"), calm = matchMedia("(prefers-reduced-motion: reduce)");
    const tabs = [...nav.querySelectorAll<HTMLAnchorElement>("a")], cards = [...rail.children] as HTMLElement[];
    const shots = cards.map((c) => c.querySelector<HTMLImageElement>("img")!);
    let raf = 0, at = -1, near = false;
    const clear = () => { at = -1; nav.removeAttribute("data-live"); shots.forEach((m) => { m.style.transform = ""; }); };
    const draw = () => {
      raf = 0;
      if (!phone.matches || !nav.isConnected) return; // the page may be gone by the time the frame runs
      const step = cards[1].offsetLeft - cards[0].offsetLeft, end = rail.scrollWidth - rail.clientWidth;
      if (step <= 0) return; // not laid out
      const x0 = Math.max(0, Math.min(end, rail.scrollLeft)), i = Math.min(Math.floor(x0 / step), cards.length - 2);
      const k = (x0 - i * step) / (Math.min(end, (i + 1) * step) - i * step), p = i + k, a = tabs[i], b = tabs[i + 1];
      const pad = parseFloat(getComputedStyle(a).paddingLeft); // the mark is as wide as the name itself
      const x = pad + a.offsetLeft + (b.offsetLeft - a.offsetLeft) * k, w = a.offsetWidth + (b.offsetWidth - a.offsetWidth) * k - 2 * pad;
      nav.dataset.live = "";
      mark.style.transform = `translateX(${x}px) scaleX(${w / 100})`;
      nav.scrollLeft = x + w / 2 - nav.clientWidth / 2;
      if (!calm.matches) shots.forEach((m, n) => { m.style.transform = `translateX(${Math.max(-1, Math.min(1, p - n)) * 7}%) scale(1.15)`; });
      const now = Math.round(p);
      if (near) for (let n = now; n < Math.min(now + 3, shots.length); n++) shots[n].loading = "eager"; // ready before the swipe reaches them
      if (now !== at) { at = now; tabs.forEach((t, n) => (n === now ? t.setAttribute("aria-current", "true") : t.removeAttribute("aria-current"))); }
    };
    const ask = () => { raf ||= requestAnimationFrame(draw); };
    const reset = () => { clear(); ask(); };
    const tap = (e: MouseEvent) => {
      const n = tabs.indexOf((e.target as HTMLElement).closest("a")!);
      if (n < 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      const behavior: ScrollBehavior = calm.matches ? "instant" : "smooth";
      rail.scrollTo({ left: cards[n].offsetLeft - cards[0].offsetLeft, behavior });
      const over = nav.getBoundingClientRect().bottom - rail.getBoundingClientRect().top; // read down already: back to the top of the card
      if (over > 40) scrollBy({ top: -over, behavior });
    };
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { near = true; io.disconnect(); ask(); } }, { rootMargin: "100% 0px" });
    io.observe(rail);
    rail.addEventListener("scroll", ask, { passive: true });
    nav.addEventListener("click", tap); addEventListener("resize", ask); phone.addEventListener("change", reset); calm.addEventListener("change", reset);
    document.fonts?.ready.then(ask);
    ask();
    return () => {
      cancelAnimationFrame(raf); io.disconnect(); clear();
      rail.removeEventListener("scroll", ask); nav.removeEventListener("click", tap); removeEventListener("resize", ask);
      phone.removeEventListener("change", reset); calm.removeEventListener("change", reset);
    };
  }, []);
  return (
    <nav ref={ref} className={s.tabs} aria-label={label}>
      {items.map((x) => <a key={x.id} href={`#${x.id}`}>{x.name}</a>)}
      <i data-mark aria-hidden="true" />
    </nav>
  );
}
