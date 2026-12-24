import gsap from "gsap";
import { drawing } from "./drawing";

/*
  "How a project runs" on phones. The six stage cards sit on a native sideways rail (swipe, with snap); the bars
  between drawing and cards fill as the finger moves, and the arrows and bars go to a stage. The drawing above
  builds stage by stage, forward only like the laptop one, and because a whole substation is small on a phone it is
  filmed: a camera (transform on the svg) walks along the line with the work and rests where the stage happened.
  Going back a card moves the camera back to that part; nothing is taken apart.
  Nothing moves by itself except the build of the stage the reader chose. Reduced motion: the finished drawing,
  whole and still, over the same rail. No JS: the same, without bars and arrows.
*/
const W = 1120, H = 458, LAST = 5; // the drawing's own size (Elevation viewBox)
const NEAR = 2.2; // the svg is laid out this many times the "whole drawing" size, so close views stay sharp

// Camera per stage: [share of the stage's time, x in the drawing, zoom]. Zoom 1 shows the whole drawing. The last
// entry is where it rests.
type Key = [number, number, number];
const CAM: Key[][] = [
  [[0, 150, 2], [1, 760, 2]],                                               // pegs go in along the route
  [[0, 200, 1.9], [0.75, 860, 1.9], [1, 560, 1]],                            // the arrangement is plotted, then seen whole
  [[0, 200, 2], [0.9, 760, 2], [1, 720, 2]],                                 // footings, earth mat, trench
  [[0, 130, 1.45], [0.3, 440, 1.9], [0.45, 700, 1.9], [0.72, 730, 1.9], [0.9, 960, 1.9], [1, 600, 1.55]], // erection
  [[0, 130, 1.35], [0.45, 230, 1.35], [0.75, 560, 1.9], [1, 760, 1.55]],     // stringing, then the cable
  [[0, 395, 2.2], [0.12, 395, 2.2], [0.25, 150, 1.4], [0.5, 520, 1.8], [0.75, 900, 1.8], [0.88, 960, 1.8], [1, 560, 1]], // power on
];

type Args = {
  sec: HTMLElement; svg: SVGSVGElement; bars: HTMLButtonElement[]; prevB: HTMLButtonElement; nextB: HTMLButtonElement;
  reduce: boolean; getBuilt: () => number; setBuilt: (k: number) => void;
};

export function phoneBuild({ sec, svg, bars, prevB, nextB, reduce, getBuilt, setBuilt }: Args) {
  const rail = sec.querySelector<HTMLElement>("ol")!, sheet = svg.parentElement as HTMLElement;
  const cards = [...rail.querySelectorAll<HTMLElement>("[data-card]")];
  sec.dataset.phone = "";

  // ---- the drawing and its camera (not with reduced motion) ----
  let lit = getBuilt() >= LAST, inView = false;
  const flow = () => { if (lit && inView && !reduce) sec.dataset.flowing = ""; else delete sec.dataset.flowing; };
  const d = reduce ? null : drawing(svg, () => { lit = true; flow(); });
  // Stage 1 ends with a preliminary scheme: on the phone it shows faintly behind the survey pegs, so the first view is
  // never an empty field. It goes once the equipment stands.
  let sketch: Element | null = null;
  if (d) {
    const ghost = svg.querySelector("[data-ghost]")!;
    sketch = ghost.cloneNode(true) as Element;
    sketch.removeAttribute("data-ghost"); sketch.removeAttribute("clip-path"); sketch.removeAttribute("style");
    ghost.before(sketch);
    gsap.set(sketch, { opacity: getBuilt() >= 3 ? 0 : 0.42 });
  }
  let at = 0, run: gsap.core.Tween | null = null, ticking = false, fit = 1, base = 1, vw = 0, vh = 0, last = 0;
  const cam = { x: 560, z: 1 };

  const measure = () => {
    vw = sheet.clientWidth; vh = sheet.clientHeight;
    fit = Math.min(vw / W, vh / H);
    base = Math.min(NEAR, 1 / fit); // never past 1:1, or the lines that are still to be drawn would show (dashes on non-scaling strokes)
    svg.style.width = `${W * fit * base}px`; svg.style.height = `${H * fit * base}px`;
    place();
  };
  const place = () => {
    const k = fit * cam.z, w = W * k, h = H * k; // size on screen
    const x = w <= vw ? (vw - w) / 2 : Math.min(0, Math.max(vw - w, vw / 2 - cam.x * k));
    const y = h <= vh ? (vh - h) / 2 : vh - h; // close up, the ground stays at the foot of the window
    svg.style.transform = `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) scale(${(cam.z / base).toFixed(4)})`;
  };
  const path = (t: number): [number, number] => {
    const ends = d!.ends, s = Math.max(0, ends.findIndex((e) => t <= e + 0.001)), from = ends[s - 1] ?? 0;
    const f = Math.min(1, (t - from) / (ends[s] - from)), keys = CAM[s];
    let i = 1; while (i < keys.length - 1 && f > keys[i][0]) i++;
    const a = keys[i - 1], b = keys[i], u = Math.min(1, Math.max(0, (f - a[0]) / (b[0] - a[0])));
    return [a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
  };
  const target = (): [number, number] => {
    const built = getBuilt();
    if (at >= built && d!.tl.time() < d!.ends[built] - 0.01) return path(d!.tl.time()); // working: follow the work
    const rest = CAM[at].at(-1)!;
    return [rest[1], rest[2]];
  };
  // The camera trails its target a little, so every change of place is one smooth move
  const tick = () => {
    const now = performance.now(), dt = Math.min(0.05, (now - last) / 1000), [x, z] = target(), e = 1 - Math.exp(-dt * 5);
    last = now;
    cam.x += (x - cam.x) * e; cam.z += (z - cam.z) * e;
    place();
    if (!run?.isActive() && Math.abs(x - cam.x) < 0.3 && Math.abs(z - cam.z) < 0.002) { gsap.ticker.remove(tick); ticking = false; }
  };
  const roll = () => { if (d && !ticking) { ticking = true; last = performance.now(); gsap.ticker.add(tick); } };
  const build = (k: number) => {
    if (!d) return;
    if (k > getBuilt()) {
      if (k >= 3) gsap.to(sketch, { opacity: 0, duration: 1.2 });
      setBuilt(k);
      const { tl, ends } = d, gap = ends[k] - tl.time(), own = ends[k] - (ends[k - 1] ?? 0);
      run?.kill();
      if (gap > 0) run = tl.tweenTo(ends[k], { duration: gap / (gap <= own + 0.4 ? 1.35 : gap > 2 * own + 2 ? 3 : 2), ease: "none" });
    }
    roll();
  };

  // ---- the rail: which card leads, and the bars that follow the finger ----
  const step = () => cards[1].offsetLeft - cards[0].offsetLeft;
  let goal = -1; // the card a button is taking the reader to
  const show = (k: number) => {
    at = k; sec.dataset.at = String(k);
    bars.forEach((b, i) => { if (i === k) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current"); });
    prevB.disabled = k === 0; nextB.disabled = k === LAST;
  };
  const read = () => {
    const pos = Math.min(LAST, Math.max(0, rail.scrollLeft / step()));
    bars.forEach((b, i) => b.style.setProperty("--f", Math.min(1, Math.max(0, pos - i + 1)).toFixed(3)));
    if (goal >= 0) { if (Math.abs(pos - goal) < 0.02) goal = -1; return; }
    const k = Math.round(pos);
    if (k !== at) { show(k); if (started) build(k); }
  };
  let raf = 0;
  const onScroll = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; read(); }); };
  const go = (k: number) => {
    k = Math.min(LAST, Math.max(0, k));
    if (k === at) return;
    goal = k; show(k); build(k);
    rail.scrollTo({ left: k * step(), behavior: reduce ? "auto" : "smooth" });
  };
  const free = () => { goal = -1; };
  rail.addEventListener("scroll", onScroll, { passive: true });
  rail.addEventListener("pointerdown", free, { passive: true });
  bars.forEach((b, i) => { b.onclick = () => go(i); });
  prevB.onclick = () => go(at - 1);
  nextB.onclick = () => go(at + 1);

  // A sideways swipe on the drawing turns the stage too (CSS leaves up and down to the page)
  let sx = 0, sy = 0;
  const down = (e: TouchEvent) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; };
  const up = (e: TouchEvent) => {
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 36 && Math.abs(dx) > 1.5 * Math.abs(dy)) go(at + (dx < 0 ? 1 : -1));
  };
  sheet.addEventListener("touchstart", down, { passive: true });
  sheet.addEventListener("touchend", up, { passive: true });

  // ---- start when the drawing comes into view; the current flows only while it is seen ----
  let started = false;
  const seen = new IntersectionObserver(([e]) => {
    inView = e.isIntersecting; flow();
    if (e.intersectionRatio >= 0.35 && !started) { started = true; build(at); }
  }, { threshold: [0, 0.35] });
  seen.observe(sheet);
  const size = new ResizeObserver(() => { if (d) measure(); if (goal < 0) read(); });
  size.observe(sheet);

  show(0);
  if (d) {
    const built = getBuilt();
    if (built >= 0) d.tl.seek(d.ends[built]);
    [cam.x, cam.z] = target();
    measure();
  }
  read();

  return () => {
    seen.disconnect(); size.disconnect(); run?.kill(); gsap.ticker.remove(tick); cancelAnimationFrame(raf);
    rail.removeEventListener("scroll", onScroll); rail.removeEventListener("pointerdown", free);
    sheet.removeEventListener("touchstart", down); sheet.removeEventListener("touchend", up);
    bars.forEach((b) => { b.onclick = null; b.style.removeProperty("--f"); b.removeAttribute("aria-current"); });
    prevB.onclick = nextB.onclick = null; prevB.disabled = nextB.disabled = false;
    sketch?.remove(); d?.restore();
    svg.style.width = svg.style.height = svg.style.transform = "";
    delete sec.dataset.phone; delete sec.dataset.at; delete sec.dataset.flowing;
  };
}
