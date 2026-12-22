"use client";
import { useEffect } from "react";

// Quality & Safety, the page's one movement: the equipment tabs. Click or arrow keys pick a tab; the panel
// crossfades and its tests rise in (CSS). With motion allowed, the selected tab's amber line fills over 7 s and
// the next opens; the count holds while the pointer is on the active tab or the panel, or the section is off
// screen. Reduced motion: tabs work, nothing advances. No JS: every panel is listed.
const DWELL = 7;

export function QualityMotion() {
  useEffect(() => {
    const box = document.querySelector<HTMLElement>("[data-qtabs]");
    if (!box) return;
    const tabs = [...box.querySelectorAll<HTMLButtonElement>("[data-tab]")];
    const panels = [...box.querySelectorAll<HTMLElement>("[data-panel]")];
    box.dataset.ready = "";
    let k = 0;
    const pick = (n: number, focus = false) => {
      k = (n + tabs.length) % tabs.length;
      tabs.forEach((t, i) => {
        const on = i === k;
        t.removeAttribute("data-on");
        if (on) { void t.offsetWidth; t.setAttribute("data-on", ""); } // restarts the fill
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
      });
      panels.forEach((p, i) => p.toggleAttribute("data-on", i === k));
      if (focus) tabs[k].focus();
    };
    tabs.forEach((t, i) => {
      t.onclick = () => pick(i);
      t.onkeydown = (e) => {
        if (e.key === "ArrowRight") { e.preventDefault(); pick(k + 1, true); }
        if (e.key === "ArrowLeft") { e.preventDefault(); pick(k - 1, true); }
      };
    });

    const offs: (() => void)[] = [];
    if (matchMedia("(prefers-reduced-motion: no-preference)").matches) {
      box.style.setProperty("--dwell", `${DWELL}s`);
      box.dataset.auto = "";
      const hold = new Set<string>();
      const set = (why: string, on: boolean) => { if (on) hold.add(why); else hold.delete(why); box.toggleAttribute("data-paused", hold.size > 0); };
      const ended = (e: AnimationEvent) => { if (e.animationName.includes("fill") && (e.target as HTMLElement).hasAttribute("data-on")) pick(k + 1); };
      box.addEventListener("animationend", ended);
      const over = (e: PointerEvent) => set("hover", !!(e.target as Element).closest?.("[data-tab][data-on], [data-panel]"));
      const out = () => set("hover", false);
      box.addEventListener("pointerover", over);
      box.addEventListener("pointerleave", out);
      const io = new IntersectionObserver(([e]) => set("view", !e.isIntersecting), { rootMargin: "-25% 0px -25% 0px" });
      io.observe(box);
      const vis = () => set("hidden", document.hidden);
      document.addEventListener("visibilitychange", vis);
      set("view", true);
      offs.push(() => {
        io.disconnect(); box.removeEventListener("animationend", ended); box.removeEventListener("pointerover", over);
        box.removeEventListener("pointerleave", out); document.removeEventListener("visibilitychange", vis);
        delete box.dataset.auto; delete box.dataset.paused;
      });
    }
    return () => { offs.forEach((f) => f()); tabs.forEach((t) => { t.onclick = null; t.onkeydown = null; }); delete box.dataset.ready; };
  }, []);
  return null;
}
