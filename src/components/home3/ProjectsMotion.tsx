"use client";
import { useEffect } from "react";

// Home 6 behaviour: rail buttons and progress, each card's photo stepper, and the arrival (cards rise in, photos
// uncovered) once, when the section comes into view. The rail itself is native sideways scroll with snap points.
export function ProjectsMotion() {
  useEffect(() => {
    const sec = document.querySelector<HTMLElement>("[data-projects]");
    const rail = sec?.querySelector<HTMLElement>("[data-rail]");
    if (!sec || !rail) return;
    const items = [...rail.querySelectorAll<HTMLElement>("[data-rail-item]")];
    const prev = sec.querySelector<HTMLButtonElement>("[data-rail-prev]")!, next = sec.querySelector<HTMLButtonElement>("[data-rail-next]")!;
    const at = sec.querySelector<HTMLElement>("[data-rail-at]")!, bar = sec.querySelector<HTMLElement>("[data-rail-bar]")!;
    sec.dataset.ready = "";
    const smooth = matchMedia("(prefers-reduced-motion: no-preference)").matches;

    // ---- rail position: which card leads, how far along ----
    const step = () => (items[1]?.offsetLeft ?? 0) - (items[0]?.offsetLeft ?? 0) || rail.clientWidth;
    const update = () => {
      const max = rail.scrollWidth - rail.clientWidth, x = rail.scrollLeft;
      const visible = Math.max(1, Math.round(rail.clientWidth / step()));
      const lead = Math.min(items.length - 1, Math.round(x / step()));
      const last = max <= 2 ? items.length : Math.min(items.length, lead + visible);
      at.textContent = String(x >= max - 2 ? items.length : last).padStart(2, "0");
      bar.style.setProperty("--p", String(max > 0 ? Math.min(1, (x / max) * (1 - visible / items.length) + visible / items.length) : 1));
      prev.disabled = x <= 2;
      next.disabled = x >= max - 2;
    };
    let raf = 0;
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; update(); }); };
    rail.addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    const move = (dir: number) => rail.scrollBy({ left: dir * step(), behavior: smooth ? "smooth" : "auto" });
    prev.onclick = () => move(-1);
    next.onclick = () => move(1);
    update();

    // ---- photo stepper in each card ----
    const flips = [...rail.querySelectorAll<HTMLElement>("[data-flip]")].map((ph) => {
      const shots = [...ph.querySelectorAll<HTMLElement>("[data-shot]")], dots = [...ph.querySelectorAll<HTMLElement>("[data-dot]")];
      const num = ph.querySelector<HTMLElement>("[data-flip-at]");
      let k = 0;
      const show = (n: number) => {
        k = (n + shots.length) % shots.length;
        ph.dataset.flipped = "";
        shots.forEach((s, i) => s.toggleAttribute("data-on", i === k));
        dots.forEach((d, i) => d.toggleAttribute("data-on", i === k));
        if (num) num.textContent = String(k + 1);
      };
      const p = ph.querySelector<HTMLButtonElement>("[data-flip-prev]"), n = ph.querySelector<HTMLButtonElement>("[data-flip-next]");
      if (p) p.onclick = (e) => { e.preventDefault(); show(k - 1); };
      if (n) n.onclick = (e) => { e.preventDefault(); show(k + 1); };
      return () => { if (p) p.onclick = null; if (n) n.onclick = null; };
    });

    // ---- arrival ----
    let seen: IntersectionObserver | null = null, done = 0;
    if (smooth && sec.getBoundingClientRect().top > innerHeight * 0.8) {
      sec.dataset.armed = "";
      seen = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) return;
        sec.dataset.in = "";
        seen?.disconnect();
        done = window.setTimeout(() => { sec.dataset.done = ""; }, 2400);
      }, { rootMargin: "0px 0px -25% 0px" });
      seen.observe(rail);
    }

    return () => {
      rail.removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); cancelAnimationFrame(raf);
      prev.onclick = next.onclick = null; flips.forEach((f) => f());
      seen?.disconnect(); clearTimeout(done);
      delete sec.dataset.ready; delete sec.dataset.armed; delete sec.dataset.in; delete sec.dataset.done;
    };
  }, []);
  return null;
}
