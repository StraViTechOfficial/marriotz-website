"use client";
import { useEffect, useRef } from "react";
import s from "./Gallery.module.css";

/*
  The night behind the gallery, on one 2D canvas: a double-circuit line running to the horizon, sparks in the air,
  current passing down the conductors, and now and then a strike that lights the line. Scrolling walks along the line.
  The tower is a real shape: three cross-arms a side, a string at each arm tip holding the conductor, an earth wire on the peak.
  Behind the photo cards it is dim and still, and asks for no frames. Reduced motion: one still picture, no strike.
*/
const SPAN = 70, SAG = 3.6, OFF = 15, EYE = 7; // metres: tower to tower, sag, line to the right of the reader, eye height
const ARMS = [[18.5, 5.2], [22.8, 6.4], [27, 5]] as const, PEAK = 31, STRING = 1.7;
const WIRES: [number, number][] = [...ARMS.flatMap(([y, x]) => [[-x, y - STRING], [x, y - STRING]] as [number, number][]), [0, PEAK]];
const FAR = SPAN * 6;
type Pt = [number, number];
type Bolt = { path: Path2D; twigs: Path2D; born: number };

export function Sky() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!, page = cv.parentElement!, c = cv.getContext("2d")!;
    const cards = document.getElementById("photos")!, still = matchMedia("(prefers-reduced-motion: reduce)");
    const amber = getComputedStyle(cv).getPropertyValue("--brand").trim() || "#fca80c";
    let w = 0, h = 0, f = 0, cx = 0, cy = 0, raf = 0, last = 0, walk = scrollY * 0.07, quiet = 0, paused = false, covered = false, bolt: Bolt | null = null, next = 0, pace = 16, odd = false, owed = 0;
    const sparks = Array.from({ length: 80 }, () => ({ x: (Math.random() - 0.5) * 90, y: (Math.random() - 0.4) * 50, z: Math.random() * 120, s: 0.5 + Math.random() }));
    const pulses = [{ wire: 3, z: 10 }, { wire: 0, z: 180 }, { wire: 4, z: 320 }];

    const size = () => {
      const d = Math.min(devicePixelRatio || 1, cv.clientWidth < 900 ? 1.25 : 1.5);
      w = cv.clientWidth; h = cv.clientHeight; cv.width = w * d; cv.height = h * d; c.setTransform(d, 0, 0, d, 0, 0);
      f = Math.max(h, 520) * 1.05; cx = w * (w < 720 ? 0.36 : 0.46); cy = h * 0.66; bolt = null;
    };
    const px = (x: number, z: number) => cx + (x * f) / z, py = (y: number, z: number) => cy - ((y - EYE) * f) / z;
    const dim = (z: number) => Math.max(0, 1 - z / FAR) * Math.min(1, (z - 7) / 14); // fades far away and as it passes overhead
    // Lines are gathered into one path and stroked together: a tower, or a slice of all seven wires, is one stroke, not dozens
    const add = (pts: Pt[]) => pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
    const wireY = (y: number, z: number) => { const t = ((((z + walk) % SPAN) + SPAN) % SPAN) / SPAN; return y - 4 * SAG * t * (1 - t); };

    const tower = (z: number, a: number) => {
      c.globalAlpha = a * dim(z); c.lineWidth = Math.min(1.4, Math.max(0.5, 40 / z)); c.beginPath();
      const p = (x: number, y: number): Pt => [px(OFF + x, z), py(y, z)];
      const half = (y: number) => (y < 17 ? 3.6 - (y / 17) * 2.6 : 1);
      const lv = [0, 5, 9.5, 13.5, 17, 20.5, 24, 27];
      for (const k of [-1, 1]) add([...lv.map((y) => p(k * half(y), y)), p(0, PEAK)]);
      for (let i = 1; i < lv.length; i++) { const a0 = half(lv[i - 1]), a1 = half(lv[i]); add([p(-a0, lv[i - 1]), p(a1, lv[i])]); add([p(a0, lv[i - 1]), p(-a1, lv[i])]); }
      for (const [y, x] of ARMS) for (const k of [-1, 1]) { add([p(k, y - 0.2), p(k * x, y), p(k, y + 1.5)]); add([p(k * x, y), p(k * x, y - STRING)]); }
      c.stroke();
    };

    // A strike: one ragged channel from the cloud to low on the horizon, thinning side branches that do not reach the ground
    const crack = (a: Pt, b: Pt, rough: number): Pt[] => {
      let p = [a, b];
      for (let r = rough; r > 1.5; r *= 0.54) p = p.flatMap((q, i) => (i ? [[(p[i - 1][0] + q[0]) / 2 + (Math.random() - 0.5) * r, (p[i - 1][1] + q[1]) / 2 + (Math.random() - 0.5) * r * 0.5] as Pt, q] : [q]));
      return p;
    };
    const trace = (to: Path2D, p: Pt[]) => p.forEach(([x, y], i) => (i ? to.lineTo(x, y) : to.moveTo(x, y)));
    const strike = (now: number) => {
      const x = w * (Math.random() < 0.5 ? 0.06 + Math.random() * 0.26 : 0.68 + Math.random() * 0.26), end = cy - h * (0.02 + Math.random() * 0.08);
      const main = crack([x, -10], [x + (Math.random() - 0.5) * w * 0.16, end], h * 0.24), path = new Path2D(), twigs = new Path2D();
      trace(path, main);
      for (let i = 0; i < 5; i++) {
        const [bx, by] = main[Math.floor(main.length * (0.12 + Math.random() * 0.6))], side = Math.random() < 0.5 ? -1 : 1, len = h * (0.1 + Math.random() * 0.2);
        const twig = crack([bx, by], [bx + side * len * 0.8, by + len * 0.75], len * 0.4); trace(twigs, twig);
        const [tx, ty] = twig[Math.floor(twig.length * 0.55)]; trace(twigs, crack([tx, ty], [tx + side * len * 0.15, ty + len * 0.4], len * 0.2));
      }
      bolt = { path, twigs, born: now };
    };
    const light = (t: number) => (t < 50 ? t / 50 : t < 130 ? 1 - (t - 50) / 160 : t < 170 ? 0.5 + (t - 130) / 100 : Math.max(0, 0.9 * (1 - (t - 170) / 900) ** 2)); // rises, dips, returns once, fades

    const draw = (now: number, dt: number) => {
      const on = 1 - quiet * 0.72, age = bolt ? now - bolt.born : 0;
      if (bolt && age > 1070) bolt = null;
      const lit = bolt ? light(age) * (1 - quiet) : 0;
      c.clearRect(0, 0, w, h); c.lineCap = "round"; c.lineJoin = "round";
      if (bolt && lit > 0) {
        c.strokeStyle = amber; c.globalAlpha = lit * 0.1; c.lineWidth = 9; c.stroke(bolt.path);
        c.globalAlpha = lit * 0.5; c.lineWidth = 0.9; c.stroke(bolt.twigs);
        c.strokeStyle = "#fff3d6"; c.globalAlpha = lit * 0.9; c.lineWidth = 1.5; c.stroke(bolt.path);
      }
      c.strokeStyle = "#fff"; const a = (0.24 + lit * 0.4) * on, first = SPAN - (((walk % SPAN) + SPAN) % SPAN);
      for (let z = first + SPAN * 5; z > 8; z -= SPAN) tower(z, a);
      c.lineWidth = 0.8;
      for (let z = 8; z < FAR; ) { // short slices near the eye, longer ones far off
        const to = z + Math.min(z * 0.28, SPAN / 6), mid = (z + to) / 2; c.globalAlpha = a * dim(mid); c.beginPath();
        for (const [x, y] of WIRES) add([z, mid, to].map((q) => [px(OFF + x, q), py(wireY(y, q), q)]));
        c.stroke(); z = to;
      }
      c.strokeStyle = amber; c.lineWidth = 1.6;
      if (!still.matches) for (const p of pulses) {
        p.z += dt * 0.085; if (p.z > FAR) { p.z = 8; p.wire = Math.floor(Math.random() * 6); }
        const [x, y] = WIRES[p.wire];
        for (let k = 0; k < 6; k++) { const z = p.z - k * p.z * 0.035, n = z - p.z * 0.035; if (n < 8) break; c.globalAlpha = (1 - k / 6) * Math.min(1, dim(z) * 1.6) * (1 - quiet); c.beginPath(); add([[px(OFF + x, z), py(wireY(y, z), z)], [px(OFF + x, n), py(wireY(y, n), n)]]); c.stroke(); }
      }
      c.fillStyle = amber;
      for (const q of sparks) {
        const z = ((((q.z - walk * 0.8) % 120) + 120) % 120) + 3, x = px(q.x, z), y = py(q.y + 14, z);
        if (x < 0 || x > w || y < 0 || y > h) continue;
        c.globalAlpha = Math.min(1, (123 - z) / 40) * 0.6 * on; const r = Math.min(1.7, (q.s * 26) / z + 0.35); c.fillRect(x - r, y - r, r * 2, r * 2);
        if (!still.matches && !quiet) { q.y += dt * 0.0005 * q.s; if (q.y > 30) q.y = -20; }
      }
      c.globalAlpha = 1;
    };

    const frame = (now: number) => {
      raf = 0;
      if (w < 900 && quiet === 1) { // phones: behind the cards the picture stays as it is, so scrolling them costs no drawing
        if (cards.getBoundingClientRect().top < innerHeight * 0.6) { last = 0; return; }
        walk = scrollY * 0.07;
      }
      const dt = last ? Math.min(50, now - last) : 16; last = now;
      const to = scrollY * 0.07, hush = cards.getBoundingClientRect().top < innerHeight * 0.6 ? 1 : 0, k = still.matches ? 1 : 1 - Math.exp(-dt / 110);
      walk += (to - walk) * k; quiet += (hush - quiet) * k;
      if (Math.abs(to - walk) < 0.01) walk = to; if (Math.abs(hush - quiet) < 0.01) quiet = hush;
      const live = !still.matches && !paused && quiet < 1;
      if (live && !bolt && now > next) { if (next) strike(now); next = now + (next ? 4500 + Math.random() * 3500 : 900); }
      pace += (dt - pace) * 0.08; owed += live ? dt : 0;
      if ((pace < 21 && w >= 900) || (odd = !odd) || !live) { draw(now, owed); owed = 0; } // a slow machine draws the sky every other frame, so the photos stay smooth; a phone always does
      if (live || bolt || walk !== to || quiet !== hush) ask(); else last = 0;
    };
    const seen = () => { const r = page.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; };
    const ask = () => { if (!raf && !document.hidden && !covered && seen()) raf = requestAnimationFrame(frame); };
    const fit = () => { size(); ask(); };
    const pause = (e: Event) => { paused = (e as CustomEvent<boolean>).detail; ask(); };
    const cover = (e: Event) => { covered = w < 900 && (e as CustomEvent<boolean>).detail; ask(); }; // a photo is open over the page
    size(); ask();
    const ro = new ResizeObserver(fit); ro.observe(cv);
    addEventListener("scroll", ask, { passive: true }); document.addEventListener("visibilitychange", ask);
    addEventListener("sky-pause", pause); addEventListener("sky-cover", cover); still.addEventListener("change", ask);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); removeEventListener("scroll", ask); document.removeEventListener("visibilitychange", ask); removeEventListener("sky-pause", pause); removeEventListener("sky-cover", cover); still.removeEventListener("change", ask); };
  }, []);
  return <canvas ref={ref} className={s.sky} aria-hidden="true" />;
}
