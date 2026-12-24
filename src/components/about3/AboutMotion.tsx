"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { aboutPhone } from "./aboutPhone";

gsap.registerPlugin(ScrollTrigger);

// About behaviour. Everything is in the HTML first; this only adds:
// - head: heading lines rise, the two photos open upward and settle, then drift at two speeds as the head scrolls away
// - tabs (Range of work, Team): click or arrow keys, panels crossfade, the photo wipes up, rows rise in
// - once per element on scroll: [data-rise] fade up, [data-reveal] photo opens, [data-settle] turned photo settles
// Below 900 px none of this runs: phones have their own behaviour in aboutPhone.ts.
// Reduced motion: no movement, tabs and slider still work (no auto-advance).
export function AboutMotion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>("[data-about]");
    if (!root) return;
    const phone = matchMedia("(max-width: 899px)");
    const start = () => (phone.matches ? aboutPhone(root) : laptop(root));
    let stop = start();
    const swap = () => { stop(); stop = start(); }; // a tablet turned on its side
    phone.addEventListener("change", swap);
    return () => { phone.removeEventListener("change", swap); stop(); };
  }, []);
  return null;
}

function laptop(root: HTMLElement) {
  root.dataset.ready = "";
  const smooth = matchMedia("(prefers-reduced-motion: no-preference)").matches;
  const offs: (() => void)[] = [];

  // ---- head photo deck: every 4.5 s the small photo grows into the big slot, the next opens in the small one ----
  const deck = root.querySelector<HTMLElement>("[data-deck]");
  if (deck && smooth) {
    const cards = [...deck.querySelectorAll<HTMLElement>("[data-card]")];
    const cap = deck.querySelector<HTMLElement>("[data-deck-cap]")!, no = deck.querySelector<HTMLElement>("[data-deck-no]")!;
    const total = String(cards.length).padStart(2, "0");
    let big = 0, timer = 0, busy = 0;
    const hold = new Set<string>();
    const step = () => {
      const out = cards[big], grow = cards[(big + 1) % cards.length], next = cards[(big + 2) % cards.length];
      out.dataset.slot = "out";
      grow.dataset.slot = "big";
      grow.removeAttribute("aria-hidden"); out.setAttribute("aria-hidden", "true");
      big = (big + 1) % cards.length;
      cap.textContent = grow.querySelector("img")?.alt ?? "";
      no.textContent = `${String(big + 1).padStart(2, "0")} / ${total}`;
      busy = window.setTimeout(() => {
        next.dataset.slot = "small";
        busy = window.setTimeout(() => { if (out.dataset.slot === "out") out.dataset.slot = "off"; }, 900);
      }, 350);
    };
    const stop = () => { clearInterval(timer); timer = 0; };
    const sync = () => { stop(); if (!hold.size) timer = window.setInterval(step, 4500); };
    const set = (why: string, on: boolean) => { if (on) hold.add(why); else hold.delete(why); sync(); };
    const io = new IntersectionObserver(([e]) => set("view", !e.isIntersecting));
    io.observe(deck);
    const vis = () => set("hidden", document.hidden);
    document.addEventListener("visibilitychange", vis);
    const enter = () => set("hover", true), leave = () => set("hover", false);
    deck.addEventListener("pointerenter", enter); deck.addEventListener("pointerleave", leave);
    offs.push(() => { stop(); clearTimeout(busy); io.disconnect(); document.removeEventListener("visibilitychange", vis); deck.removeEventListener("pointerenter", enter); deck.removeEventListener("pointerleave", leave); });
  }

  // ---- tabs ----
  root.querySelectorAll<HTMLElement>("[data-tabs]").forEach((box) => {
    const tabs = [...box.querySelectorAll<HTMLButtonElement>("[data-tab]")];
    const panels = [...box.querySelectorAll<HTMLElement>("[data-panel]")];
    let k = 0;
    const pick = (n: number, focus = false) => {
      if (n === k) return;
      k = (n + tabs.length) % tabs.length;
      tabs.forEach((t, i) => { const on = i === k; t.removeAttribute("data-on"); if (on) { void t.offsetWidth; t.setAttribute("data-on", ""); } t.setAttribute("aria-selected", String(on)); t.tabIndex = on ? 0 : -1; });
      panels.forEach((p, i) => p.toggleAttribute("data-on", i === k));
      if (focus) tabs[k].focus();
      if (!smooth) return;
      const p = panels[k];
      gsap.fromTo(p.querySelector("[data-wipe]"), { clipPath: "inset(100% 0% 0% 0%)", scale: 1.08 }, { clipPath: "inset(0% 0% 0% 0%)", scale: 1, duration: 0.7, ease: "power3.out" });
      gsap.fromTo(p.querySelectorAll("[data-row]"), { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, stagger: 0.05, ease: "power2.out", delay: 0.1 });
    };
    // Auto-advance (Range of work): the selected tab's amber line fills over 6 s (CSS), then the next one opens.
    // Paused while the pointer is on the active tab, the section is off screen, or the browser tab is hidden; a click restarts the count.
    if (smooth && box.hasAttribute("data-autoplay")) {
      box.dataset.auto = "";
      const hold = new Set<string>();
      const set = (why: string, on: boolean) => { if (on) hold.add(why); else hold.delete(why); box.toggleAttribute("data-paused", hold.size > 0); };
      const ended = (e: AnimationEvent) => { if (e.animationName.includes("fill") && (e.target as HTMLElement).hasAttribute("data-on")) pick(k + 1); };
      box.addEventListener("animationend", ended);
      // hovering the active tab holds its count; any other spot does not
      const overActive = (e: PointerEvent) => set("hover", !!(e.target as Element).closest?.("[data-tab][data-on]"));
      const out = () => set("hover", false);
      box.addEventListener("pointerover", overActive);
      box.addEventListener("pointerleave", out);
      offs.push(() => { box.removeEventListener("pointerover", overActive); box.removeEventListener("pointerleave", out); });
      const io = new IntersectionObserver(([e]) => set("view", !e.isIntersecting), { rootMargin: "-20% 0px -20% 0px" });
      io.observe(box);
      const vis = () => set("hidden", document.hidden);
      document.addEventListener("visibilitychange", vis);
      set("view", true);
      offs.push(() => { io.disconnect(); box.removeEventListener("animationend", ended); document.removeEventListener("visibilitychange", vis); });
    }
    tabs.forEach((t, i) => {
      t.onclick = () => pick(i);
      t.onkeydown = (e) => {
        if (e.key === "ArrowRight") { e.preventDefault(); pick(k + 1, true); }
        if (e.key === "ArrowLeft") { e.preventDefault(); pick(k - 1, true); }
      };
    });
  });

  // ---- arrival on scroll (once each) ----
  const mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    // head, on load: heading lines rise out of their masks, the big photo opens upward and settles,
    // the small one follows, then the line, figures and button
    const head = root.querySelector<HTMLElement>("[data-head]");
    if (head) {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(head.querySelectorAll("[data-line]"), { yPercent: 110 }, { yPercent: 0, duration: 0.9, stagger: 0.1 }, 0);
      const opens = [...head.querySelectorAll<HTMLElement>("[data-open]")];
      opens.forEach((f, i) => {
        const pic = f.querySelector("[data-open-in]");
        tl.fromTo(pic, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: i ? 0.9 : 1.2, ease: "expo.out", clearProps: "clipPath" }, i ? 0.65 : 0.2);
        if (!i) tl.fromTo(pic!.querySelector("img"), { scale: 1.12 }, { scale: 1, duration: 1.8, ease: "power2.out", clearProps: "transform" }, 0.2); // the deck's CSS owns img transforms after this
      });
      tl.fromTo(head.querySelectorAll("[data-head-rise]"), { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.08 }, 0.55);
      delete document.documentElement.dataset.aboutJs;
      // as the head scrolls away, the two photos drift at different speeds
      head.querySelectorAll<HTMLElement>("[data-par]").forEach((el) => {
        gsap.to(el, { y: Number(el.dataset.par), ease: "none", scrollTrigger: { trigger: head, start: "top top", end: "bottom top", scrub: 0.5 } });
      });
    }

    const below = (el: Element) => el.getBoundingClientRect().top > innerHeight * 0.9;
    const once = (el: Element, vars: gsap.TweenVars, from: gsap.TweenVars) => {
      if (!below(el)) return;
      gsap.fromTo(el, from, { ...vars, scrollTrigger: { trigger: el, start: "top 88%", once: true } });
    };

    // groups rise together, a little apart
    const grouped = new Set<Element>();
    root.querySelectorAll("[data-rise-group]").forEach((g) => {
      const items = [...g.querySelectorAll("[data-rise]")];
      items.forEach((i) => grouped.add(i));
      if (!below(g)) return;
      gsap.fromTo(items, { y: 32, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: g, start: "top 88%", once: true } });
    });
    root.querySelectorAll("[data-rise]").forEach((el) => {
      if (!grouped.has(el)) once(el, { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" }, { y: 28, opacity: 0 });
    });

    // photos open upward, the picture settles from a slight zoom
    root.querySelectorAll<HTMLElement>("[data-reveal]").forEach((f) => {
      const pic = f.querySelector("[data-reveal-in]");
      if (!pic || !below(f)) return;
      const tl = gsap.timeline({ scrollTrigger: { trigger: f, start: "top 85%", once: true } });
      tl.fromTo(pic, { clipPath: "inset(100% 0% 0% 0%)", scale: 1.15 }, { clipPath: "inset(0% 0% 0% 0%)", scale: 1, duration: 1.1, ease: "power3.out" });
    });

    // the founder photo comes in turned and small, and settles as the band scrolls into place
    root.querySelectorAll<HTMLElement>("[data-settle]").forEach((el) => {
      gsap.fromTo(el, { rotation: -5, scale: 0.9 }, { rotation: 0, scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "center 55%", scrub: 0.6 } });
    });
  });

  return () => { offs.forEach((f) => f()); mm.revert(); delete root.dataset.ready; };
}
