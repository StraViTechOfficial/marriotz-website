"use client";
import { useEffect } from "react";

// Quality & Safety, the page's one movement: the equipment tabs. Click or arrow keys pick a tab; the panel
// crossfades and its tests rise in (CSS). With motion allowed, the selected tab's amber line fills over 7 s and
// the next opens; the count holds while the pointer is on the active tab or the panel, or the section is off
// screen. Reduced motion: tabs work, nothing advances. No JS: every panel is listed.
// Below 900 px the page has its own movement (phoneSetup, further down): nothing advances by itself there.
const DWELL = 7;
const PHONE = "(max-width: 899px)";

function deskSetup() {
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
}

// Phones. 1: the panels are a sideways rail; the line under the names, and each photo, follow the finger.
// 2: the three checks are three switches in one line: scrolling closes them one after the other and the line goes
// live down to the lamp. 3: the safety rules open on tap, one at a time. 4: the handover documents are dealt out once.
function phoneSetup() {
  const page = document.querySelector<HTMLElement>("[data-quality]");
  const box = page?.querySelector<HTMLElement>("[data-qtabs]");
  if (!page || !box) return;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const stop = new AbortController(), on = { signal: stop.signal }, quiet = { signal: stop.signal, passive: true };
  const clean: (() => void)[] = [];

  // 1. Tests rail
  const row = box.querySelector<HTMLElement>("[data-tabs]")!, rail = box.querySelector<HTMLElement>("[data-rail]")!, mark = box.querySelector<HTMLElement>("[data-mark]")!;
  const tabs = [...box.querySelectorAll<HTMLButtonElement>("[data-tab]")], panels = [...box.querySelectorAll<HTMLElement>("[data-panel]")];
  let stops: number[] = [], marks: { x: number; w: number }[] = [], now = -1, raf = 0;
  const follow = () => {
    raf = 0;
    const x = rail.scrollLeft, last = stops.length - 1;
    let i = 0;
    while (i < last - 1 && x > stops[i + 1]) i++;
    const f = Math.min(1, Math.max(0, (x - stops[i]) / Math.max(1, stops[i + 1] - stops[i]))), a = marks[i], b = marks[i + 1];
    const left = a.x + (b.x - a.x) * f, width = a.w + (b.w - a.w) * f, pos = i + f, near = Math.round(pos);
    mark.style.transform = `translateX(${left}px) scaleX(${width / 100})`;
    row.scrollLeft = left + width / 2 - row.clientWidth / 2;
    if (!calm) panels.forEach((p, n) => p.style.setProperty("--shift", String(Math.max(-1, Math.min(1, n - pos)))));
    if (near !== now) {
      now = near;
      tabs.forEach((t, n) => { t.toggleAttribute("data-on", n === near); t.setAttribute("aria-selected", String(n === near)); t.tabIndex = n === near ? 0 : -1; });
    }
  };
  const ask = () => { raf ||= requestAnimationFrame(follow); };
  const measure = () => {
    const max = rail.scrollWidth - rail.clientWidth, first = panels[0].offsetLeft;
    stops = panels.map((p) => Math.min(max, p.offsetLeft - first));
    marks = tabs.map((t) => ({ x: t.offsetLeft, w: t.offsetWidth }));
    ask();
  };
  const go = (n: number, focus = false) => {
    const k = Math.max(0, Math.min(tabs.length - 1, n));
    rail.scrollTo({ left: stops[k], behavior: calm ? "auto" : "smooth" });
    if (focus) tabs[k].focus({ preventScroll: true });
  };
  tabs.forEach((t, n) => {
    t.addEventListener("click", () => go(n), on);
    t.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); go(n + (e.key === "ArrowRight" ? 1 : -1), true); }
    }, on);
  });
  box.dataset.ready = "";
  rail.addEventListener("scroll", ask, quiet);
  const size = new ResizeObserver(measure);
  size.observe(rail); tabs.forEach((t) => size.observe(t));
  measure();
  clean.push(() => {
    size.disconnect(); cancelAnimationFrame(raf); delete box.dataset.ready;
    panels.forEach((p, n) => { p.style.removeProperty("--shift"); p.toggleAttribute("data-on", n === 0); });
    tabs.forEach((t, n) => { t.toggleAttribute("data-on", n === 0); t.setAttribute("aria-selected", String(n === 0)); t.tabIndex = n === 0 ? 0 : -1; });
  });

  // 3. Safety rules
  const rules = page.querySelector<HTMLElement>("[data-rules]");
  if (rules) {
    const items = [...rules.children] as HTMLElement[], hits = items.map((r) => r.querySelector("button")!);
    const show = (k: number) => items.forEach((r, n) => { r.toggleAttribute("data-open", n === k); hits[n].setAttribute("aria-expanded", String(n === k)); });
    hits.forEach((h, n) => h.addEventListener("click", () => show(items[n].hasAttribute("data-open") ? -1 : n), on));
    show(0);
    rules.dataset.ready = "";
    clean.push(() => { delete rules.dataset.ready; });
  }

  if (!calm) {
    // 2. Three checks: what has gone live stays live
    const line = page.querySelector<HTMLElement>("[data-line]");
    if (line) {
      const steps = [...line.children] as HTMLElement[], live = steps.map(() => 0), SWITCH = 44;
      let r2 = 0;
      const run = () => {
        r2 = 0;
        const at = innerHeight * 0.64;
        steps.forEach((el, n) => {
          const r = el.getBoundingClientRect(), gone = at - r.top - SWITCH;
          if (gone > 0) el.dataset.on = "";
          live[n] = Math.max(live[n], Math.min(1, Math.max(0, gone / (r.height - SWITCH))));
          el.style.setProperty("--live", live[n].toFixed(3));
          if (live[n] === 1) el.dataset.full = "";
        });
      };
      const look = () => { r2 ||= requestAnimationFrame(run); };
      line.dataset.run = "";
      addEventListener("scroll", look, quiet); addEventListener("resize", look, quiet);
      run();
      clean.push(() => {
        cancelAnimationFrame(r2); delete line.dataset.run;
        steps.forEach((el) => { delete el.dataset.on; delete el.dataset.full; el.style.removeProperty("--live"); });
      });
    }
    // 4. Handover documents
    const docs = page.querySelector<HTMLElement>("[data-docs]");
    if (docs && docs.getBoundingClientRect().top > innerHeight) {
      docs.dataset.stack = "";
      const seen = new IntersectionObserver(([e]) => { if (e.isIntersecting) { docs.dataset.stack = "out"; seen.disconnect(); } }, { rootMargin: "0px 0px -12% 0px" });
      seen.observe(docs);
      clean.push(() => { seen.disconnect(); delete docs.dataset.stack; });
    }
  }
  return () => { stop.abort(); clean.forEach((f) => f()); };
}

export function QualityMotion() {
  useEffect(() => {
    const mq = matchMedia(PHONE);
    let off = mq.matches ? phoneSetup() : deskSetup();
    const swap = () => { off?.(); off = mq.matches ? phoneSetup() : deskSetup(); };
    mq.addEventListener("change", swap);
    return () => { mq.removeEventListener("change", swap); off?.(); };
  }, []);
  return null;
}
