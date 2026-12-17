// The camera for the Home landscape. One viewer stands beside the line and turns their head:
// a cylindrical view, so sliding the finished picture sideways stays true to perspective.
// Units: metres in the world, 900 units of height in the picture.

export type P3 = [x: number, y: number, z: number]; // along the line, away from the viewer, up
export type P2 = [number, number];

export const PICTURE = { left: -300, width: 3000, height: 900 };
export const HORIZON = 742;
const FOCAL = 1000; // picture units per radian
const EYE = 5; // metres above the field: the viewer is on a low rise
const CENTRE = 1890; // where the point nearest the viewer falls

export const distance = (p: P3) => Math.hypot(p[0], p[1]);
export const scaleAt = (p: P3) => FOCAL / distance(p); // picture units per metre

export function project(p: P3): P2 {
  return [CENTRE + FOCAL * Math.atan2(p[0], p[1]), HORIZON - ((p[2] - EYE) * FOCAL) / distance(p)];
}

const n = (v: number) => String(Math.round(v * 10) / 10);
export const pt = (p: P2) => `${n(p[0])} ${n(p[1])}`;
export const line = (a: P2, b: P2) => `M${pt(a)}L${pt(b)}`;
export const poly = (ps: P2[]) => `M${ps.map(pt).join("L")}Z`;

// Repeatable random numbers, so a redraw changes nothing by accident.
export function seeded(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
