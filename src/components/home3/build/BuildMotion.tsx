"use client";
import { useEffect } from "react";
import gsap from "gsap";

const LAST = 5; // six stages, 0 to 5
const DWELL = 4; // seconds a stage stays before the next comes by itself
const READY = 420; // ms after a step before the next one may start: the card is most of the way up by then
const QUIET = 160; // ms without wheel events: whatever comes next is a new gesture
const NS = "http://www.w3.org/2000/svg";
// How far the drawing has been built. Kept for the life of the page (also across client-side navigation), so the
// drawing never takes itself apart: it is built once, forward only, until the page is reloaded.
let built = -1;

/*
  The step engine and the build of the elevation (founder, 19 Dec: "one swipe, one stage; or wait and it moves on";
  rebuilt 23 Dec after his report that swipes were lost, the page ran past, and it was not smooth).

  How it holds. On a desktop with motion the section is two screens tall and its frame is sticky, so across one
  screen of scroll (the "stretch") nothing on screen moves. Whenever the page is inside the stretch the section is
  HELD: wheel and arrow keys step the stages instead of scrolling. It holds from above (starts at stage 1) and from
  below (starts at the last stage). At the first or last stage the next gesture puts the page at that edge of the
  stretch and lets it scroll on. Scrollbar drags, touch and Home / End are never blocked: they pass through.

  How a gesture is read (the old version judged single events, which lost gentle and quick swipes):
  wheel events are grouped into gestures. A new gesture starts after QUIET ms of silence, on a change of direction,
  on a separate mouse-wheel notch, or when the fading momentum of the last swipe clearly rises again. A gesture
  moves one stage, once, as soon as it has travelled 3 px; everything after that in the same gesture is absorbed.
  A swipe made while the last card is still arriving is kept and plays when that card is up (READY ms).
  Times come from the events themselves, so a busy frame cannot make one swipe look like two.

  The page stays smooth because the wheel listener that can block scrolling exists only while the section is near
  the screen; everywhere else the browser scrolls without waiting for script.

  Each stage also moves on by itself after DWELL seconds, while held: the bar's fill is the clock (one Web Animation,
  so what you see and what fires cannot drift). Any swipe, key or click restarts it; it waits while the pointer is
  on the cards.
  The cards follow the stage both ways. The drawing only goes forward, one GSAP timeline with a segment per stage;
  if the reader runs ahead it catches up at two or three times the speed, in order.
  Phones and touch screens: one card at a time with bars, Previous / Next and the same count. Reduced motion:
  nothing moves by itself (desktop shows the list). The markup is the finished drawing and all six cards for no JS.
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
    const showStage = (k: number, quiet = false) => { // quiet: no slide at all (set while the section is off screen)
      cards.forEach((c, i) => {
        // On a jump back, a card that was behind now waits below: it goes at once instead of sliding down across the
        // deck (that flashed every card). Only the card that was on top slides away, and only on a one-stage step.
        c.toggleAttribute("data-skip", quiet || (i > k && c.dataset.back !== undefined) || (i > k + 1 && c.hasAttribute("data-on")));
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

    // ---- the count: the current bar fills over DWELL; when it is full, onDone runs. One clock for eye and code ----
    if (!reduce) sec.dataset.count = ""; // CSS: the current bar starts empty and is filled by the count
    const counter = (onDone: () => void) => {
      let a: Animation | null = null;
      const why = new Set<string>();
      const apply = () => { if (!a || a.playState === "finished") return; if (why.size) a.pause(); else a.play(); };
      const vis = () => { if (document.hidden) why.add("hidden"); else why.delete("hidden"); apply(); };
      document.addEventListener("visibilitychange", vis);
      return {
        start: (k: number) => { // from zero, for stage k; the last stage has nothing to wait for
          a?.cancel(); a = null;
          if (reduce || k >= LAST || !bars[k]) return;
          a = bars[k].animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { duration: DWELL * 1000, easing: "linear", fill: "forwards", pseudoElement: "::after" });
          const mine = a;
          a.onfinish = () => { if (a === mine) onDone(); };
          apply();
        },
        pause: (r: string, on: boolean) => { if (on) why.add(r); else why.delete(r); apply(); },
        clear: () => { a?.cancel(); a = null; },
        stop: () => { a?.cancel(); a = null; document.removeEventListener("visibilitychange", vis); },
      };
    };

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
        const speed = gap <= own + 0.4 ? 1.25 : gap > 2 * own + 2 ? 3 : 2; // behind the reader: catch up, still in order
        run = tl.tweenTo(goal, { duration: gap / speed, ease: "none" });
      };
      const build = (k: number) => { if (k > built) built = k; sec.dataset.built = String(built); advance(built); };

      // ---- the stage: cards and bars follow it both ways; the drawing is built up to it ----
      let atStage = 0, held = false;
      const count = counter(() => { if (held && atStage < LAST) go(atStage + 1); });
      const go = (k: number, quiet = false) => {
        k = Math.max(0, Math.min(LAST, k));
        if (k !== atStage) { atStage = k; sec.dataset.at = String(k); showStage(k, quiet); }
        if (quiet) { count.clear(); return; }
        build(k);
        count.start(k);
      };
      if (built >= 0) { tl.seek(ends[built]); sec.dataset.built = String(built); if (built === LAST) flowing(); }
      sec.dataset.at = "0"; showStage(0, true); // the first card waits; the drawing starts as the section arrives
      const arrive = new IntersectionObserver(([e]) => { if (e.isIntersecting) { arrive.disconnect(); if (built < 0) build(0); } }, { rootMargin: "0px 0px -35% 0px" });
      arrive.observe(sec);

      // ---- where the page is against the stretch ----
      const pin = sec.firstElementChild as HTMLElement;
      const geo = () => {
        const r = sec.getBoundingClientRect(), y = window.scrollY, n = parseFloat(getComputedStyle(pin).top) || 0;
        return { y, inside: r.top <= n + 1 && r.bottom >= innerHeight - 1, start: r.top + y - n, end: r.bottom + y - innerHeight };
      };

      // ---- gestures: wheel events grouped; each gesture can move one stage, once ----
      type Gesture = { dir: 1 | -1; sum: number; used: boolean; peak: number; floor: number }; // peak, floor: speed at its height, and the lowest since
      let ges: Gesture = { dir: 1, sum: 0, used: true, peak: 0, floor: 0 };
      let lastT = -1e9, lastAbs = 0, wheelSeen = -1e9, readyAt = 0, later = 0;
      const hold = (on: boolean) => {
        if (on === held) return;
        held = on;
        if (on) sec.dataset.held = ""; else delete sec.dataset.held;
        count.pause("free", !on);
        window.clearTimeout(later);
        if (on) { ges.used = true; readyAt = performance.now() + 250; build(atStage); count.start(atStage); } // the swipe that brought the reader in is spent
      };
      // At an end: put the page on that edge of the stretch (nothing moves on screen) and let it scroll on from there
      const leave = (dir: 1 | -1) => {
        const g = geo();
        hold(false); wasInside = false;
        window.scrollTo({ top: dir > 0 ? g.end + 2 : g.start - 2, behavior: "instant" });
        lastY = window.scrollY;
      };
      const atEnd = (dir: 1 | -1) => (dir > 0 ? atStage >= LAST : atStage <= 0);
      // Returns true when the page should scroll (the reader is leaving)
      const take = (g: Gesture): boolean => {
        g.used = true;
        if (atEnd(g.dir)) { leave(g.dir); return true; }
        readyAt = performance.now() + READY;
        go(atStage + g.dir);
        return false;
      };
      // Reading is passive and always on (it never delays the page); acting on it is the blocking listener below.
      let isNotch = false, tracked: Event | null = null;
      const track = (e: WheelEvent) => {
        tracked = null;
        if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; // zoom, or a sideways swipe
        const d = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaMode === 2 ? e.deltaY * innerHeight : e.deltaY;
        const abs = Math.abs(d);
        if (abs < 0.01) return;
        const t = e.timeStamp, gap = t - lastT, dir = d > 0 ? 1 : -1;
        lastT = t; wheelSeen = performance.now(); tracked = e;
        // Speed, not size: when a frame is late the browser merges its wheel events into one bigger one, and judged by
        // size that looked like a new push. Travel over time is the same either way.
        const v = abs / (gap > QUIET ? 16 : Math.max(8, Math.min(48, gap))); // px per ms; the first event of a stream counts as one frame
        // A mouse wheel sends separate notches of one fixed size (100, or a whole multiple when spun); a trackpad sends
        // a stream that rises and fades, never the same big value twice. So a big event that is a whole multiple of
        // the one before it, or line / page units, is a notch: each notch is its own gesture.
        const ratio = lastAbs > 0 ? Math.max(abs, lastAbs) / Math.min(abs, lastAbs) : 0;
        const notch = gap >= 40 && (e.deltaMode !== 0 || (abs >= 50 && Math.abs(ratio - Math.round(ratio)) < 0.01));
        // A new push inside the last swipe's momentum: it had faded to under half its height and now clearly rises.
        // (Without "had faded", the quick rise at the start of a hard swipe read as a second swipe: two stages for one.)
        const again = ges.floor < ges.peak * 0.5 && v > ges.floor * 3 + 0.75;
        lastAbs = abs;
        if (gap > QUIET || (dir !== ges.dir && abs >= 2) || notch || again) ges = { dir, sum: 0, used: false, peak: v, floor: v };
        else if (v >= ges.peak) { ges.peak = v; ges.floor = v; }
        else ges.floor = Math.min(ges.floor, v);
        ges.sum += abs;
        isNotch = notch;
      };
      const onWheel = (e: WheelEvent) => {
        if (tracked !== e || !held) return; // not ours to read, or free: the page scrolls
        const now = performance.now();
        if (!ges.used && ges.sum >= 3) {
          if (now >= readyAt) { if (take(ges)) return; }
          else if (isNotch) ges.used = true; // a wheel notch while the card is arriving is dropped, not saved up
          else { // a swipe while the card is arriving: it plays when the card is up
            const mine = ges;
            window.clearTimeout(later);
            later = window.setTimeout(() => { if (held && ges === mine && !mine.used) take(mine); }, readyAt - now);
          }
        }
        e.preventDefault(); // held: the page stays; the rest of this gesture is absorbed
      };
      const onKey = (e: KeyboardEvent) => {
        if (!held || e.altKey || e.ctrlKey || e.metaKey || (e.target as HTMLElement).closest("input, textarea, select, [contenteditable]")) return;
        const dir = ["ArrowDown", "PageDown", " "].includes(e.key) && !e.shiftKey ? 1 : ["ArrowUp", "PageUp"].includes(e.key) || (e.key === " " && e.shiftKey) ? -1 : 0;
        if (!dir) return;
        if (atEnd(dir)) { leave(dir); return; } // not prevented: the key scrolls the page on
        e.preventDefault();
        readyAt = performance.now() + READY;
        go(atStage + dir);
      };

      // ---- hold: on while the page is inside the stretch ----
      let wasInside = false, lastY = window.scrollY;
      const onScroll = () => {
        const g = geo(), wheeled = performance.now() - wheelSeen < 500, down = g.y > lastY;
        if (!held) {
          // A hard flick can jump the whole stretch between two frames: that counts as arriving too
          const jumped = wheeled && !g.inside && !wasInside && ((lastY < g.start && g.y > g.end) || (lastY > g.end && g.y < g.start));
          if ((g.inside && !wasInside) || jumped) {
            // Set the page just inside the stretch: nothing moves on screen, and it ends the browser's own glide
            if (wheeled) window.scrollTo({ top: down ? g.start + 1 : g.end - 1, behavior: "instant" });
            hold(true);
            wasInside = true; lastY = window.scrollY;
            return;
          }
          // Outside the stretch the stage follows the side the reader is on, with no slide: above it the first card
          // waits, below it the last one. So it always starts at the right end, whichever way they come in.
          // (After the arrival check: a flick that jumped the stretch is an arrival, not "below".)
          if (!g.inside) { const below = g.y > g.end; go(below ? LAST : 0, true); if (below && built >= 0) build(LAST); }
        } else if (!g.inside) {
          // Carried out by the tail of a glide while held: bring it back. Anything else (scrollbar, touch, Home / End) is the reader leaving.
          if (wheeled) { window.scrollTo({ top: g.y < g.start ? g.start + 1 : g.end - 1, behavior: "instant" }); lastY = window.scrollY; return; }
          hold(false);
        }
        wasInside = g.inside; lastY = g.y;
      };
      // The blocking wheel listener lives only while the section is near the screen: the rest of the page scrolls freely
      let near = false;
      const watch = new IntersectionObserver(([e]) => {
        if (e.isIntersecting === near) return;
        near = e.isIntersecting;
        if (near) { window.addEventListener("wheel", onWheel, { passive: false }); window.addEventListener("keydown", onKey); }
        else { window.removeEventListener("wheel", onWheel); window.removeEventListener("keydown", onKey); }
      }, { rootMargin: "150% 0px" });
      watch.observe(sec);
      window.addEventListener("wheel", track, { passive: true, capture: true });
      window.addEventListener("scroll", onScroll, { passive: true });
      bars.forEach((b, i) => { b.onclick = () => { readyAt = performance.now() + READY; go(i); }; });
      count.pause("free", true);
      // Pointer on the cards: the count waits, so a card being read is not taken away (founder, 24 Dec). It goes on
      // from where it stopped when the pointer leaves. Swipes, keys and bar clicks still step at once.
      const deck = sec.querySelector<HTMLElement>("ol")!;
      const over = () => count.pause("hover", true), out = () => count.pause("hover", false);
      deck.addEventListener("pointerenter", over); deck.addEventListener("pointerleave", out);
      { const g = geo(); if (g.inside) { wasInside = true; hold(true); } else if (g.y > g.end) go(LAST, true); } // loaded, or came back, part-way down

      return () => {
        arrive.disconnect(); watch.disconnect(); run?.kill(); count.stop(); window.clearTimeout(later);
        deck.removeEventListener("pointerenter", over); deck.removeEventListener("pointerleave", out);
        window.removeEventListener("scroll", onScroll); window.removeEventListener("wheel", track, { capture: true }); window.removeEventListener("wheel", onWheel); window.removeEventListener("keydown", onKey);
        made.forEach((m) => m.remove());
        ghost.removeAttribute("clip-path");
        pieces.forEach((p) => p.removeAttribute("clip-path"));
        delete sec.dataset.live; delete sec.dataset.at; delete sec.dataset.built; delete sec.dataset.held;
        unstack();
      };
    });

    // Not live (phones, short of the desktop build): the drawing is finished; the current flows once it is in view.
    mm.add("(prefers-reduced-motion: no-preference) and (max-width: 899px), (prefers-reduced-motion: no-preference) and (hover: none), (prefers-reduced-motion: no-preference) and (pointer: coarse)", () => {
      const seen = new IntersectionObserver(([e]) => { if (e.isIntersecting) { flowing(); seen.disconnect(); } }, { threshold: 0.2 });
      seen.observe(svg);
      return () => seen.disconnect();
    });
    // Phones and touch screens (with or without motion): one card at a time; bars and Previous / Next pick the stage
    mm.add(STEPS, () => {
      sec.dataset.stack = "";
      sec.dataset.steps = "";
      let k = 0;
      const count = counter(() => pick(k + 1));
      const pick = (i: number) => { k = Math.max(0, Math.min(LAST, i)); showStage(k); count.start(k); };
      bars.forEach((b, i) => { b.onclick = () => pick(i); });
      prevB.onclick = () => pick(k - 1);
      nextB.onclick = () => pick(k + 1);
      count.pause("view", true); // the count runs only while the cards are on screen
      const seen = new IntersectionObserver(([e]) => count.pause("view", !e.isIntersecting), { threshold: 0.6 });
      seen.observe(sec.querySelector("ol")!);
      showStage(0); count.start(0);
      return () => { seen.disconnect(); count.stop(); unstack(); delete sec.dataset.steps; };
    });
    return () => mm.revert();
  }, []);
  return null;
}
