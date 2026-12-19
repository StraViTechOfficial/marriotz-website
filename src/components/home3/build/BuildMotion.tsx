"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const LAST = 5; // six stages, 0 to 5
const DWELL = 5; // seconds a stage stays before the next comes: about the time to read a card (~25 words)
const NS = "http://www.w3.org/2000/svg";
// How far the drawing has been built. Kept for the life of the page (also across client-side navigation), so the
// drawing never takes itself apart: it is built once, forward only, until the page is reloaded.
let built = -1;

/*
  The step engine and the build of the elevation (founder, 19 Dec: "one swipe, one stage; or wait and it moves on").
  Desktop with motion: the section is one screen tall. When its top reaches the bar it holds there, and while it
  holds, one scroll gesture of any size moves one stage (down: next, up: back). A gesture counts once: trackpad
  momentum after a step is absorbed, so one swipe never skips cards. Down at the last stage or up at the first lets
  the page scroll on. The page never moves by itself.
  Each stage also moves on by itself: its bar fills in DWELL seconds, then the next card comes (stops at the last).
  Any swipe, key or click restarts the count; it pauses while the pointer is on the cards, or the section is out of view.
  The cards follow the stage both ways. The drawing only goes forward, one GSAP timeline with a segment per stage,
  each on its own clock; if the reader runs ahead it catches up at two or three times the speed, in order.
  Phones: one card at a time with bars, Previous / Next and the same auto-advance. Reduced motion: nothing moves by
  itself (desktop shows the list). The markup is the finished drawing and all six cards for no JavaScript.
*/
export function BuildMotion() {
  useEffect(() => {
    const sec = document.querySelector<HTMLElement>("[data-build]");
    const svg = sec?.querySelector<SVGSVGElement>("[data-elev]");
    if (!sec || !svg) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const flowing = () => { if (!reduce) sec.dataset.flowing = ""; };

    // ---- stage cards and bars: the current card up, the earlier ones behind it (two show), the next below ----
    const cards = [...sec.querySelectorAll<HTMLElement>("[data-card]")];
    const bars = [...sec.querySelectorAll<HTMLButtonElement>("[data-bar]")];
    const prevB = sec.querySelector<HTMLButtonElement>("[data-prev]")!, nextB = sec.querySelector<HTMLButtonElement>("[data-next]")!;
    const showStage = (k: number) => {
      cards.forEach((c, i) => {
        // On a jump back, a card that was behind now waits below: it goes at once instead of sliding down across the
        // deck (that flashed every card). Only the card that was on top slides away, and only on a one-stage step.
        c.toggleAttribute("data-skip", (i > k && c.dataset.back !== undefined) || (i > k + 1 && c.hasAttribute("data-on")));
        c.toggleAttribute("data-on", i === k);
        if (i < k) c.dataset.back = String(Math.min(3, k - i)); else delete c.dataset.back;
      });
      bars.forEach((b, i) => {
        b.toggleAttribute("data-on", i === k);
        b.toggleAttribute("data-done", i < k);
        if (i === k) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current");
      });
      prevB.disabled = k === 0;
      nextB.disabled = k === LAST;
    };
    const unstack = () => {
      delete sec.dataset.stack;
      cards.forEach((c) => { c.removeAttribute("data-on"); c.removeAttribute("data-skip"); delete c.dataset.back; });
      bars.forEach((b) => { b.removeAttribute("data-on"); b.removeAttribute("data-done"); b.removeAttribute("aria-current"); b.onclick = null; });
      prevB.onclick = nextB.onclick = null;
    };

    // ---- auto-advance: the current bar fills over DWELL (CSS); when it is full, the next stage comes ----
    const deck = sec.querySelector<HTMLElement>("ol")!, rail = bars[0]?.parentElement as HTMLElement;
    type Auto = { stop: () => void; pause: (reason: string, on: boolean) => void };
    const autoplay = (at: () => number, step: (k: number) => void, startPaused: string[] = []): Auto => {
      if (reduce) return { stop: () => {}, pause: () => {} };
      sec.style.setProperty("--dwell", `${DWELL}s`);
      sec.dataset.auto = "";
      const why = new Set<string>(["view", ...startPaused]);
      const sync = () => { if (why.size) sec.dataset.paused = ""; else delete sec.dataset.paused; };
      const pause = (r: string, on: boolean) => { if (on) why.add(r); else why.delete(r); sync(); };
      sync();
      const io = new IntersectionObserver(([e]) => pause("view", !e.isIntersecting), { threshold: 0.6 });
      io.observe(deck);
      const enterD = () => pause("hover", true), leaveD = () => pause("hover", false);
      deck.addEventListener("pointerenter", enterD); deck.addEventListener("pointerleave", leaveD);
      const vis = () => pause("hidden", document.hidden);
      document.addEventListener("visibilitychange", vis);
      const done = (e: AnimationEvent) => {
        const b = e.target as HTMLElement;
        if (b.hasAttribute("data-on") && at() < LAST) step(at() + 1);
      };
      rail.addEventListener("animationend", done);
      return {
        pause,
        stop: () => {
          io.disconnect(); deck.removeEventListener("pointerenter", enterD); deck.removeEventListener("pointerleave", leaveD);
          document.removeEventListener("visibilitychange", vis); rail.removeEventListener("animationend", done);
          delete sec.dataset.auto; delete sec.dataset.paused;
        },
      };
    };
    // Restart the current bar's count (after a swipe, key or click on the same stage)
    const recount = (k: number) => { const b = bars[k]; if (!b) return; b.removeAttribute("data-on"); void b.offsetWidth; b.setAttribute("data-on", ""); };

    // Hold-and-step needs a wheel or trackpad: only a wide screen with a mouse-like pointer. Touch screens (tablets
    // too) get the one-card-at-a-time steps with Previous / Next.
    const LIVE = "(prefers-reduced-motion: no-preference) and (min-width: 900px) and (hover: hover) and (pointer: fine)";
    const STEPS = "(max-width: 899px), (hover: none), (pointer: coarse)";
    const mm = gsap.matchMedia();
    mm.add(LIVE, () => {
      sec.dataset.live = "";
      sec.dataset.stack = "";
      delete sec.dataset.flowing;
      const all = <T extends Element = SVGElement>(sel: string) => [...svg.querySelectorAll<T>(sel)];
      const one = (sel: string) => svg.querySelector<SVGGraphicsElement>(sel)!;

      // ---- clips: the design wipes in from the left; each piece is uncovered from the ground up ----
      const made: Element[] = [];
      const defs = svg.querySelector("defs")!;
      const clip = (id: string, x: number, y: number, w: number, h: number) => {
        const cp = document.createElementNS(NS, "clipPath"), r = document.createElementNS(NS, "rect");
        cp.id = id; cp.setAttribute("clipPathUnits", "userSpaceOnUse");
        r.setAttribute("x", String(x)); r.setAttribute("y", String(y)); r.setAttribute("width", String(w)); r.setAttribute("height", String(h));
        cp.append(r); defs.append(cp); made.push(cp);
        return r;
      };
      const ghost = one("[data-ghost]");
      const ghostClip = clip("elev-c-ghost", -10, 80, 1140, 470);
      ghost.setAttribute("clip-path", "url(#elev-c-ghost)");
      const G = 470;
      const pieces = all<SVGGElement>("[data-piece]");
      const rises = pieces.filter((p) => p.dataset.piece !== "tr").map((p) => {
        const b = p.getBBox(), top = b.y - 6, h = G + 3 - top;
        const r = clip(`elev-c-${p.dataset.piece}`, b.x - 8, top, b.width + 16, h);
        p.setAttribute("clip-path", `url(#elev-c-${p.dataset.piece})`);
        return { p, r, h, tall: h > 200 };
      });
      const tr = one('[data-piece="tr"]'), hoist = one("[data-hoist]"), knife = one('[data-piece="iso"] [data-knife]');
      const pegs = all("[data-peg]"), footings = all("[data-footing]"), draws = all("[data-draw]");
      const routes = (i: number) => all(`[data-route="${i}"]`);
      const lamps = all("[data-lamp]"), wins = all("[data-win]");
      const lineDraw = { strokeDasharray: "1 1", strokeDashoffset: 1.001 }; // pathLength 1: drawn along by the offset

      // ---- the unbuilt state ----
      gsap.set(one("[data-pegs]"), { opacity: 1 });
      gsap.set(pegs, { opacity: 0, y: -10 });
      gsap.set(ghostClip, { scaleX: 0, transformOrigin: "0% 50%" });
      gsap.set(ghost, { opacity: 0.9 });
      gsap.set(footings, { opacity: 0, y: 10 });
      gsap.set([one("[data-mat]"), one("[data-trench]")], { opacity: 0 });
      rises.forEach(({ r, h }) => gsap.set(r, { y: h }));
      gsap.set(tr, { y: -175, opacity: 0 });
      gsap.set(hoist, { y: -175, opacity: 0 });
      gsap.set(knife, { rotation: -58, svgOrigin: "365 369" });
      gsap.set(draws, lineDraw);
      for (let i = 0; i < 5; i++) gsap.set(routes(i), lineDraw);
      gsap.set([...lamps, ...wins], { opacity: 0 });

      // ---- the build, one segment per stage ----
      const tl = gsap.timeline({ paused: true, defaults: { ease: "power2.out" } });
      const ends: number[] = [];
      const mark = () => ends.push(tl.duration());

      // 1 Load study: survey pegs go in along the route, left to right
      tl.to(pegs, { opacity: 1, y: 0, duration: 0.45, stagger: 0.07, ease: "back.out(2)" });
      mark();
      // 2 Design: the dashed general arrangement is plotted across the sheet
      tl.to(ghostClip, { scaleX: 1, duration: 1.7, ease: "power1.inOut" });
      mark();
      // 3 Approvals cleared, civil works: pegs come out, footings, earth mat and cable trench go in
      tl.to(pegs, { opacity: 0, duration: 0.3, stagger: 0.03 })
        .to(footings, { opacity: 1, y: 0, duration: 0.5, stagger: 0.045 }, "<0.1")
        .to(one("[data-mat]"), { opacity: 1, duration: 0.7 }, "<0.2")
        .to(one("[data-trench]"), { opacity: 1, duration: 0.6 }, "<");
      mark();
      // 4 Equipment on site and erected: each piece rises from its footing, the transformer comes down on the hoist
      let at = tl.duration();
      rises.forEach(({ p, r, tall }) => {
        if (p.dataset.piece === "room") { // after the transformer is set down
          tl.to(hoist, { y: -200, opacity: 0, duration: 0.6, ease: "power2.in" }, at)
            .to(r, { y: 0, duration: 0.8, ease: "power2.out" }, at + 0.1);
          at += 0.22; return;
        }
        tl.to(r, { y: 0, duration: tall ? 1.4 : 0.75, ease: tall ? "power1.inOut" : "power2.out" }, at);
        at += tall ? 0.45 : 0.2;
        if (p.dataset.piece === "la2") {
          tl.to(hoist, { opacity: 1, duration: 0.3 }, at)
            .to(tr, { opacity: 1, duration: 0.3 }, at)
            .to([tr, hoist], { y: 0, duration: 1.3, ease: "power3.out" }, at);
          at += 1.35;
        }
      });
      tl.to(ghost, { opacity: 0, duration: 0.7 });
      mark();
      // 5 Stringing and cabling: earth wire, each phase from the line to the gantry, the yard, the droppers, the cable
      const [earth, ...rest] = draws;
      const phases = rest.slice(0, 6), yard = rest.slice(6, 11), taps = rest.slice(11, 13), cable = rest[13];
      tl.to(earth, { strokeDashoffset: 0, duration: 0.9, ease: "power1.inOut" });
      [0, 1, 2].forEach((i) => tl.to(phases[i * 2], { strokeDashoffset: 0, duration: 0.45, ease: "none" }, `<${i ? 0.15 : 0.2}`)
        .to(phases[i * 2 + 1], { strokeDashoffset: 0, duration: 0.55, ease: "power1.out" }, ">"));
      yard.forEach((y) => tl.to(y, { strokeDashoffset: 0, duration: 0.32, ease: "none" }, ">-0.04"));
      tl.to(taps, { strokeDashoffset: 0, duration: 0.3 }, ">-0.1")
        .to(cable, { strokeDashoffset: 0, duration: 1.1, ease: "power1.inOut" }, "<");
      mark();
      // 6 Energisation: the isolator closes, the current runs from the grid to the plant, the lights come on
      tl.to(knife, { rotation: 0, duration: 0.55, ease: "power2.inOut" })
        .to([0, 1, 2].map((i) => routes(i)), { strokeDashoffset: 0, duration: 1.1, ease: "power1.in", stagger: 0.12 }, ">0.15")
        .to(routes(3), { strokeDashoffset: 0, duration: 1.1, ease: "none" }, ">-0.05")
        .to(routes(4), { strokeDashoffset: 0, duration: 1.2, ease: "power1.out" }, ">")
        .to(lamps, { opacity: 1, duration: 0.25, stagger: 0.12 }, "<0.55")
        .to(wins, { opacity: 1, duration: 0.35, stagger: { each: 0.05, from: "random" } }, "<0.5")
        .call(flowing);
      mark();

      // ---- play forward to a stage, on the timeline's own clock ----
      let run: gsap.core.Tween | null = null;
      const advance = (k: number) => {
        const goal = ends[k], gap = goal - tl.time();
        if (gap <= 0) return;
        const own = goal - (ends[k - 1] ?? 0);
        run?.kill();
        const speed = gap <= own + 0.4 ? 1 : gap > 2 * own + 2 ? 3 : 2; // behind the reader: catch up, still in order
        run = tl.tweenTo(goal, { duration: gap / speed, ease: "none" });
      };

      let atStage = -1;
      const go = (k: number) => {
        if (k === atStage) return;
        atStage = k;
        sec.dataset.at = String(k);
        showStage(k);
        if (k > built) built = k;
        sec.dataset.built = String(built);
        advance(built);
      };
      if (built >= 0) { tl.seek(ends[built]); if (built === LAST) flowing(); }
      atStage = 0; sec.dataset.at = "0"; showStage(0); // the first card waits; the drawing starts as the section arrives
      const enter = ScrollTrigger.create({ trigger: sec, start: "top 65%", once: true, onEnter: () => { if (built < 0) { built = 0; sec.dataset.built = "0"; advance(0); } } });

      // ---- hold and step: one gesture, one stage ----
      // The section is a little taller than the screen, so its frame stays put (sticky) over a short stretch. The
      // reader is "held" anywhere in that stretch: real browsers glide each scroll, so an exact stop point would be
      // overshot. Held only when they came in from above; at the ends the page jumps past the stretch and scrolls on.
      const pin = sec.firstElementChild as HTMLElement;
      const navTop = () => parseFloat(getComputedStyle(pin).top) || 0;
      const geo = () => {
        const r = sec.getBoundingClientRect(), y = window.scrollY, n = navTop();
        return { inside: r.top <= n + 2 && r.bottom >= innerHeight - 2, start: r.top + y - n, end: r.bottom + y - innerHeight };
      };
      let locked = false, released = false, wasInside = geo().inside, lastY = window.scrollY;
      let lastStep = 0, lastWheel = 0, lastAbs = 0, wheelAt = 0;
      let auto: Auto = { stop: () => {}, pause: () => {} };
      const hold = (on: boolean) => {
        if (on === locked) return;
        locked = on;
        auto.pause("free", !on); // the count runs only while the section holds the screen
        if (on) { recount(atStage); lastStep = performance.now() + 300; } // arriving: a little longer before the first step
      };
      const GAP = 900; // ms between steps: the card's slide (0.8 s) finishes first
      const leave = (dir: 1 | -1) => {
        hold(false); released = true;
        const g = geo();
        window.scrollTo({ top: dir > 0 ? g.end + 2 : g.start - 2, behavior: "instant" }); // past the stretch, no dead scroll
      };
      const onScroll = () => {
        const g = geo(), y = window.scrollY;
        // Came in from above by wheel or trackpad: hold. A fast spin can jump the whole stretch in one frame, so a
        // crossing of its start counts too. The page is set at the start of the stretch, which also stops the
        // browser's smooth-scroll glide from carrying on through it. Scrollbar drags and the End key pass.
        const wheeled = performance.now() - wheelAt < 400;
        const crossed = wheeled && lastY < g.start - 1 && y > g.start + 1;
        if (!released && !locked && y > lastY && ((g.inside && !wasInside) || crossed)) {
          window.scrollTo({ top: g.start + 1, behavior: "instant" });
          hold(true);
          wasInside = true; lastY = window.scrollY;
          return;
        }
        if (!g.inside) { hold(false); released = false; }
        wasInside = g.inside; lastY = y;
      };
      if (wasInside) hold(true); // loaded (or came back) with the section on screen
      const stepBy = (dir: 1 | -1) => { go(atStage + dir); recount(atStage); };
      const onWheel = (e: WheelEvent) => {
        wheelAt = performance.now();
        if (!locked || e.ctrlKey) return; // ctrl + wheel is zoom
        const d = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaMode === 2 ? e.deltaY * innerHeight : e.deltaY;
        const now = performance.now(), abs = Math.abs(d), gap = now - lastWheel;
        if (abs < 0.5) return;
        // A new gesture, not the tail of the last one: after a pause with a real push, a sudden rise, or a mouse
        // wheel notch (one big separate tick: a trackpad's stream comes every frame and fades). Before, notches
        // 120 ms apart all read as one endless gesture: a mouse wheel was stuck in the section.
        const notch = e.deltaMode !== 0 || (abs >= 40 && gap >= 45);
        const fresh = (gap > 220 && abs >= 3) || abs > lastAbs * 1.8 + 8 || notch;
        lastWheel = now; lastAbs = abs;
        const dir = d > 0 ? 1 : -1;
        if (fresh && now - lastStep > GAP) {
          e.preventDefault();
          if ((dir > 0 && atStage >= LAST) || (dir < 0 && atStage <= 0)) { leave(dir); return; } // the page scrolls on
          lastStep = now; stepBy(dir); return;
        }
        e.preventDefault(); // momentum of the last gesture: absorbed
      };
      const onKey = (e: KeyboardEvent) => {
        if (!locked || e.altKey || e.ctrlKey || e.metaKey || (e.target as HTMLElement).closest("input, textarea, select")) return;
        const dir = ["ArrowDown", "PageDown", " "].includes(e.key) ? 1 : ["ArrowUp", "PageUp"].includes(e.key) ? -1 : 0;
        if (!dir) return;
        e.preventDefault();
        if ((dir > 0 && atStage >= LAST) || (dir < 0 && atStage <= 0)) { leave(dir as 1 | -1); return; }
        lastStep = performance.now(); stepBy(dir as 1 | -1);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("wheel", onWheel, { passive: false });
      window.addEventListener("keydown", onKey);
      bars.forEach((b, i) => { b.onclick = () => { go(i); recount(i); }; });
      auto = autoplay(() => atStage, (k) => go(k), ["free"]);
      if (locked) auto.pause("free", false);

      return () => {
        enter.kill(); run?.kill(); auto.stop();
        window.removeEventListener("scroll", onScroll); window.removeEventListener("wheel", onWheel); window.removeEventListener("keydown", onKey);
        made.forEach((m) => m.remove());
        ghost.removeAttribute("clip-path");
        pieces.forEach((p) => p.removeAttribute("clip-path"));
        delete sec.dataset.live; delete sec.dataset.at; delete sec.dataset.built;
        unstack();
      };
    });

    // Not live (phones, short of the desktop build): the drawing is finished; the current flows once it is in view.
    mm.add("(prefers-reduced-motion: no-preference) and (max-width: 899px), (prefers-reduced-motion: no-preference) and (hover: none), (prefers-reduced-motion: no-preference) and (pointer: coarse)", () => {
      const seen = new IntersectionObserver(([e]) => { if (e.isIntersecting) { flowing(); seen.disconnect(); } }, { threshold: 0.2 });
      seen.observe(svg);
      return () => seen.disconnect();
    });
    // Phones (with or without motion): one card at a time; bars and Previous / Next pick the stage
    mm.add(STEPS, () => {
      sec.dataset.stack = "";
      sec.dataset.steps = "";
      let k = 0;
      const set = (i: number) => { k = Math.max(0, Math.min(LAST, i)); showStage(k); };
      const pick = (i: number) => { set(i); recount(k); };
      bars.forEach((b, i) => { b.onclick = () => pick(i); });
      prevB.onclick = () => pick(k - 1);
      nextB.onclick = () => pick(k + 1);
      set(0);
      const auto = autoplay(() => k, set);
      return () => { auto.stop(); unstack(); delete sec.dataset.steps; };
    });
    return () => mm.revert();
  }, []);
  return null;
}
