"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { CARDS, FLIGHT, GALLERY, SHOTS } from "@/content/m/gallery";
import s from "./Gallery.module.css";

/*
  The opening. Photos hang in a corridor; scrolling walks the reader down it, and each photo grows, passes and fades.
  Plain 2D: every photo is an element at its full size, moved and scaled down by its distance (transform and opacity only),
  so there is no WebGL and nothing is drawn larger than its file. The page scrolls as normal; no wheel is caught.
*/
const GAP = 0.42, NEAR = 1.12; // distance between photos, and of the first; 1 is full size
const depth = (i: number) => NEAR + i * GAP;
const END = depth(FLIGHT.length - 1) - 1.55; // the last photos are still in view when the statement comes up
const clamp = (n: number) => Math.min(1, Math.max(0, n));

function pose(i: number, cam: number) {
  const f = FLIGHT[i], z = depth(i) - cam;
  if (z < 0.66 || z > 5.6) return { visibility: "hidden" as const, transform: "none", opacity: 0, shade: 1 };
  const n = (v: number) => +v.toFixed(3);
  return {
    visibility: "visible" as const,
    transform: `translate(-50%, -50%) translate3d(${n(f.x / z)}vw, ${n(f.y / z)}svh, 0) scale(${n(1 / z)}) perspective(60rem) rotateY(${f.x > 0 ? -7 : 7}deg) rotateX(${f.y > 0 ? 2.5 : -2.5}deg)`,
    opacity: n(clamp((z - 0.66) / 0.24) * clamp((5.6 - z) / 0.8)),
    shade: n(clamp((z - 1.3) / 3.6) * 0.82), // far photos sit in the dark
  };
}

/*
  Upright screens get their own flight, from the same elements: eleven photos instead of fourteen, nearly as wide as the screen,
  hung high and low in turn so both halves stay full. The last one stops in front of the reader, just above the statement.
  Nothing here runs on laptops. The first five are the laptop's first five, so they load early on both; the rest load as they come near.
*/
const UPRIGHT = "(max-width: 899px) and (max-aspect-ratio: 1/1)";
const P_GAP = 0.5, P_NEAR = 1.14, P_FAR = 3.6, P_HIDE = 0.58;
const P_ROWS: [file: string, x: number, y: number, w: number, r: number][] = [
  ["gal-transformer-pole", 7, 13, 92, 1.3],
  ["gal-glass-insulators", -24, -33, 88, 1.3],
  ["gal-panel-display", 27, -36, 90, 1.3],
  ["gal-pole-switch", -26, 34, 80, 0.86],
  ["gal-cable-pipes", 24, 38, 88, 1],
  ["gal-transformer-crew", -20, -33, 88, 0.95],
  ["gal-line-tower", 25, 31, 88, 1.3],
  ["gal-panel-rack", 23, -34, 80, 0.86],
  ["gal-breaker-poles", -22, 33, 88, 0.95],
  ["gal-concrete-pole", -24, -34, 80, 0.9],
  ["about-18-1", 0, 9, 88, 1.3],
];
const PHONE = P_ROWS.map(([file, x, y, w, r]) => {
  const i = FLIGHT.findIndex((f) => SHOTS[f.shot].src.endsWith(`/${file}.jpg`));
  if (i < 0) throw new Error(`flight: "${file}" is not in the opening`);
  return { i, x, y, w, r };
});
const P_EARLY = 5, P_END = P_NEAR + (PHONE.length - 1) * P_GAP - 1;
const spot = FLIGHT.map((_, i) => PHONE.findIndex((p) => p.i === i)); // this photo's place in the upright flight, or -1

function poseUpright(k: number, cam: number) {
  const f = PHONE[k], z = P_NEAR + k * P_GAP - cam, n = (v: number) => +v.toFixed(3);
  if (z < P_HIDE || z > P_FAR) return { visibility: "hidden" as const, transform: "none", opacity: 0, shade: 1 };
  return {
    visibility: "visible" as const,
    transform: `translate(-50%, -50%) translate3d(${n(f.x / z)}vw, ${n(f.y / z)}svh, 0) scale(${n(1 / z)})${f.x ? ` perspective(50rem) rotateY(${f.x > 0 ? -6 : 6}deg)` : ""}`,
    opacity: n(clamp((z - P_HIDE) / 0.2) * clamp((P_FAR - z) / 0.6)),
    shade: n(clamp((z - 1.25) / 2.4) * 0.8),
  };
}

export function Flight({ open }: { open: (shot: number) => void }) {
  const root = useRef<HTMLElement>(null);
  const head = useRef<HTMLDivElement>(null);
  const floor = useRef<HTMLDivElement>(null);
  const [name, setName] = useState<number>();
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = root.current!, title = head.current!, dark = floor.current!, still = matchMedia("(prefers-reduced-motion: reduce)");
    const items = [...el.querySelectorAll<HTMLElement>("[data-fly]")], shades = items.map((x) => x.lastElementChild as HTMLElement);
    const upright = matchMedia(UPRIGHT), stage = el.firstElementChild as HTMLElement;
    let cam = 0, raf = 0, last = 0, wasUpright = upright.matches;
    const goal = () => {
      if (upright.matches) { // measured against the stage, which keeps its height when the browser's address bar slides away
        const way = el.offsetHeight - stage.offsetHeight;
        return still.matches || way < 50 ? 0 : clamp(-el.getBoundingClientRect().top / way) * P_END;
      }
      const r = el.getBoundingClientRect(), way = r.height - innerHeight;
      return still.matches || way < 50 ? 0 : clamp(-r.top / way) * END;
    };
    const paintUpright = () => {
      let turn = cam > 0; // one new photo a frame, so the first swipe does not stall on several at once
      items.forEach((it, i) => {
        const k = spot[i];
        if (k < 0) return;
        // Three photos ahead of the eye start loading; until then they are not on the page and cost nothing
        const away = P_NEAR + k * P_GAP - cam - P_FAR;
        if (it.hasAttribute("data-wait") && (away < 0 || (turn && away < 3 * P_GAP))) { it.removeAttribute("data-wait"); turn = false; }
        const p = poseUpright(k, cam);
        it.style.visibility = p.visibility;
        if (p.visibility === "hidden") return;
        it.style.transform = p.transform; it.style.opacity = String(p.opacity); it.style.pointerEvents = p.opacity < 0.5 ? "none" : "";
        shades[i].style.opacity = String(p.shade);
      });
      // Text is either there or gone, never left half faded under a resting finger
      stage.toggleAttribute("data-off", cam > 0.35); stage.toggleAttribute("data-end", cam > P_END - 0.6);
    };
    const paint = () => {
      if (upright.matches !== wasUpright) { // turned on its side: drop what the other flight wrote
        wasUpright = upright.matches;
        items.forEach((it) => { for (const k of ["visibility", "transform", "opacity", "pointer-events"]) it.style.removeProperty(k); });
        title.style.opacity = dark.style.opacity = ""; stage.removeAttribute("data-off"); stage.removeAttribute("data-end");
      }
      if (upright.matches) return paintUpright();
      items.forEach((it, i) => {
        const p = pose(i, cam);
        it.style.visibility = p.visibility;
        if (p.visibility === "hidden") return;
        it.style.transform = p.transform; it.style.opacity = String(p.opacity); it.style.pointerEvents = p.opacity < 0.5 ? "none" : "";
        shades[i].style.opacity = String(p.shade);
      });
      title.style.opacity = String(clamp(1 - cam / 0.9));
      dark.style.opacity = String(clamp((END - cam) / 0.7));
    };
    // The camera follows the scroll with a short ease, so a mouse notch glides; it stops asking for frames once there
    const step = (now: number) => {
      const to = goal(), dt = Math.min(50, now - last || 16); last = now;
      cam += (to - cam) * (1 - Math.exp(-dt / 90));
      if (Math.abs(to - cam) < 0.002) cam = to;
      paint();
      raf = cam === to ? 0 : requestAnimationFrame(step);
      if (!raf) last = 0;
    };
    const ask = () => {
      if (upright.matches && wasUpright && cam === P_END && el.getBoundingClientRect().bottom < 0) return; // past it: no frames
      raf ||= requestAnimationFrame(step);
    };
    cam = goal(); paint();
    addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask); still.addEventListener("change", ask);
    return () => { cancelAnimationFrame(raf); removeEventListener("scroll", ask); removeEventListener("resize", ask); still.removeEventListener("change", ask); };
  }, []);

  const named = name === undefined ? undefined : SHOTS[name];
  return (
    <section ref={root} className={s.flight} aria-label="Opening">
      <div className={s.stage}>
        {/* For the eye and the pointer. With a keyboard or a screen reader they come after the cards' own photos in the viewer */}
        <div aria-hidden="true" onPointerLeave={() => setName(undefined)}>
          {FLIGHT.map((f, i) => {
            const at = pose(i, 0), k = spot[i], up = k < 0 ? undefined : poseUpright(k, 0), shape = PHONE[k];
            return (
              <div key={f.shot} data-fly data-wide={k < 0 || undefined} data-wait={k >= P_EARLY || undefined} className={s.fly} onClick={() => open(f.shot)}
                onPointerMove={(e) => { if (e.pointerType === "mouse" && name !== f.shot) setName(f.shot); }}
                style={{
                  "--w": f.w, "--r": f.r, "--n": FLIGHT.length - i, "--v": at.visibility, "--t": at.transform, "--o": at.opacity, "--s": at.shade,
                  ...(up && { "--uw": shape.w, "--ur": shape.r, "--un": PHONE.length - k, "--uv": up.visibility, "--ut": up.transform, "--uo": up.opacity, "--us": up.shade }),
                } as React.CSSProperties}>
                <Image src={SHOTS[f.shot].src} alt={SHOTS[f.shot].title} fill loading={i < 5 ? "eager" : "lazy"} fetchPriority={i < 5 ? "high" : "low"} sizes={`${UPRIGHT} ${k === 0 ? 60 : 45}vw, 34vw`} draggable={false} />
                <i />
              </div>
            );
          })}
          <p className={s.name} data-on={named ? "" : undefined}>{named ? <><b>{named.title}</b>{named.client ? <span>{named.client}</span> : null}</> : null}</p>
        </div>
        <div ref={floor} className={s.floor} aria-hidden="true" />
        <div className={`wrap ${s.front}`}>
          <div ref={head}><h1>{GALLERY.title}</h1></div>
          <div className={s.row}>
            <a href="#photos">See {CARDS.length} more photos</a>
            <button type="button" className={s.pause} 
              onClick={() => { setPaused(!paused); dispatchEvent(new CustomEvent("sky-pause", { detail: !paused })); }}>
              {paused ? "Play motion" : "Pause motion"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
