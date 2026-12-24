import gsap from "gsap";

const NS = "http://www.w3.org/2000/svg";

/*
  The build of the elevation: puts the finished drawing (Elevation.tsx) back to its unbuilt state and returns one
  paused timeline with a segment per stage. `ends[k]` is the time at which stage k is complete. Used by the laptop
  hold-and-step (BuildMotion) and by the phone section (phone.ts). `restore` takes the clips out again; GSAP's own
  matchMedia context undoes the rest.
*/
export function drawing(svg: SVGSVGElement, flowing: () => void) {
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

  const restore = () => {
    made.forEach((m) => m.remove());
    ghost.removeAttribute("clip-path");
    pieces.forEach((p) => p.removeAttribute("clip-path"));
  };
  return { tl, ends, restore };
}
