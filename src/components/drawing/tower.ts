// 132 kV double-circuit suspension tower, from research/04 section 2.1:
// 29.5 m to the peak, 6 m base, arms at 16, 20 and 24 m, nine discs a string, one earth wire.
import { line, poly, project, scaleAt, type P2, type P3 } from "./view.ts";

export const ARMS = [
  { phase: "r", z: 24, reach: 4.1 },
  { phase: "y", z: 20, reach: 4.3 },
  { phase: "b", z: 16, reach: 4.7 },
] as const;
export const PEAK = 29.5;
export const STRING = 1.6; // arm tip down to the conductor clamp

type Member = { a: P3; b: P3; width: number; back: boolean };

// Half-width of the square body at height z
function half(z: number) {
  if (z <= 14.4) return 3 + (0.85 - 3) * (z / 14.4);
  if (z <= 25.6) return 0.85 + (0.6 - 0.85) * ((z - 14.4) / 11.2);
  return Math.max(0.04, 0.6 * (1 - (z - 25.6) / (PEAK - 25.6)));
}

const LEVELS = [0, 4.4, 8, 10.8, 12.8, 14.4, 16, 17.6, 20, 21.6, 24, 25.6, 27.6, PEAK];

function members(s: number, d: number): Member[] {
  const out: Member[] = [];
  const corner = (i: number, z: number): P3 => {
    const h = half(z);
    const sx = i === 0 || i === 3 ? -1 : 1;
    const sy = i < 2 ? -1 : 1; // corners 0 and 1 are nearest the viewer
    return [s + sx * h, d + sy * h, z];
  };
  for (let k = 0; k < LEVELS.length - 1; k++) {
    const [z0, z1] = [LEVELS[k], LEVELS[k + 1]];
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      const back = i === 2 || i === (s < 0 ? 3 : 1);
      out.push({ a: corner(i, z0), b: corner(i, z1), width: z0 < 14 ? 0.2 : 0.14, back: i > 1 });
      out.push({ a: corner(i, z0), b: corner(j, z1), width: 0.085, back });
      out.push({ a: corner(j, z0), b: corner(i, z1), width: 0.085, back });
      if (k > 0) out.push({ a: corner(i, z0), b: corner(j, z0), width: 0.08, back });
      if (k < 3) {
        // Short redundant members that stiffen the long lower panels
        const mid = (p: P3, q: P3, t: number): P3 => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t];
        const w0 = half(z0), w1 = half(z1);
        const t = w0 / (w0 + w1); // height at which the two diagonals cross
        const cross = mid(corner(i, z0), corner(j, z1), t);
        out.push({ a: mid(corner(i, z0), corner(i, z1), t), b: cross, width: 0.06, back });
        out.push({ a: mid(corner(j, z0), corner(j, z1), t), b: cross, width: 0.06, back });
      }
    }
  }
  for (const arm of ARMS) {
    for (const side of [-1, 1]) {
      const tip: P3 = [s, d + side * arm.reach, arm.z];
      const lo = half(arm.z), hi = half(arm.z + 1.6);
      for (const sx of [-1, 1]) {
        const low: P3 = [s + sx * lo, d + side * lo, arm.z];
        const top: P3 = [s + sx * hi, d + side * hi, arm.z + 1.6];
        const back = side > 0;
        out.push({ a: low, b: tip, width: 0.12, back }, { a: top, b: tip, width: 0.1, back });
        const along = (p: P3, t: number): P3 => [p[0] + (tip[0] - p[0]) * t, p[1] + (tip[1] - p[1]) * t, p[2] + (tip[2] - p[2]) * t];
        for (const [t0, t1] of [[0, 0.3], [0.3, 0.6]]) {
          out.push({ a: along(low, t1), b: along(top, t0), width: 0.06, back }, { a: along(low, t1), b: along(top, t1), width: 0.06, back });
        }
        if (sx === 1) {
          const other: P3 = [s - lo, d + side * lo, arm.z];
          out.push({ a: along(low, 0.3), b: other, width: 0.06, back }, { a: along(low, 0.3), b: along(other, 0.6), width: 0.06, back });
        }
      }
    }
  }
  return out;
}

export const clamp = (s: number, d: number, side: number, arm: (typeof ARMS)[number]): P3 => [s, d + side * arm.reach, arm.z - STRING];

export function towerSvg(s: number, d: number, ink: { front: string; back: string; disc: string; discEdge: string }) {
  const groups = new Map<string, string>();
  for (const m of members(s, d)) {
    const k = scaleAt([s, d, 12]);
    const w = Math.max(k > 12 ? 0.8 : 0.45, m.width * k);
    const key = `${m.back ? 0 : 1}|${w.toFixed(1)}`;
    groups.set(key, (groups.get(key) ?? "") + line(project(m.a), project(m.b)));
  }
  let out = "";
  for (const [key, path] of [...groups].sort(([a], [b]) => a.localeCompare(b))) {
    const [front, w] = key.split("|");
    out += `<path d="${path}" stroke="${front === "1" ? ink.front : ink.back}" stroke-width="${w}"/>`;
  }
  let strings = "";
  for (const side of [1, -1]) for (const arm of ARMS) {
    const tip: P3 = [s, d + side * arm.reach, arm.z];
    const k = scaleAt(tip);
    const at = (z: number): P2 => project([tip[0], tip[1], z]);
    strings += `<path d="${line(at(arm.z), at(arm.z - STRING))}" stroke="${ink.front}" stroke-width="${Math.max(0.5, 0.05 * k).toFixed(1)}"/>`;
    if (k < 8) {
      strings += `<path d="${line(at(arm.z - 0.15), at(arm.z - 1.45))}" stroke="${ink.disc}" stroke-width="${Math.max(0.8, 0.24 * k).toFixed(1)}"/>`;
      continue;
    }
    for (let i = 0; i < 9; i++) {
      const [x, y] = at(arm.z - 0.2 - i * 0.145);
      const r = 0.1275 * k;
      strings += `<path d="M${(x - r).toFixed(1)} ${(y + 0.07 * k).toFixed(1)}Q${x.toFixed(1)} ${(y - 0.09 * k).toFixed(1)} ${(x + r).toFixed(1)} ${(y + 0.07 * k).toFixed(1)}Z" fill="${ink.disc}" stroke="${ink.discEdge}" stroke-width=".35"/>`;
    }
  }
  return `<g fill="none" stroke-linecap="round">${out}${strings}</g>`;
}

// The same steel laid on the ground by a low sun
export function towerShadow(s: number, d: number, sun: P2, colour: string) {
  const fall = (p: P3): P3 => [p[0] + sun[0] * p[2], p[1] + sun[1] * p[2], 0];
  if (scaleAt([s, d, 0]) < 10) {
    // Too far off for single bars to show: one tapering shape
    const tip = project(fall([s, d, PEAK]));
    return `<path d="${poly([project([s, d - 3, 0]), tip, project([s, d + 3, 0])])}" fill="${colour}"/>`;
  }
  let path = "";
  const k = scaleAt([s, d, 0]);
  for (const m of members(s, d)) if (m.width > 0.07) path += line(project(fall(m.a)), project(fall(m.b)));
  return `<path d="${path}" fill="none" stroke="${colour}" stroke-width="${Math.max(0.5, 0.1 * k).toFixed(1)}"/>`;
}
