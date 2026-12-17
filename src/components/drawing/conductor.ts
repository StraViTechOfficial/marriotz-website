// Conductors hang in a curve between suspension towers. Drawn thicker than true (21 mm would vanish).
import { ARMS, clamp, PEAK } from "./tower.ts";
import { poly, project, scaleAt, type P2, type P3 } from "./view.ts";

function span(a: P3, b: P3, sag: number, steps: number): P3[] {
  return Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps;
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t - 4 * sag * t * (1 - t)];
  });
}

// A filled ribbon, so the wire grows as it nears the viewer
function ribbon(points: P3[], metres: number, least: number) {
  const top: P2[] = [], bottom: P2[] = [];
  const flat = points.map(project);
  flat.forEach((p, i) => {
    const a = flat[Math.max(0, i - 1)], b = flat[Math.min(flat.length - 1, i + 1)];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const w = Math.max(least, metres * scaleAt(points[i])) / 2;
    const nx = (-(b[1] - a[1]) / len) * w, ny = ((b[0] - a[0]) / len) * w;
    top.push([p[0] + nx, p[1] + ny]);
    bottom.unshift([p[0] - nx, p[1] - ny]);
  });
  return poly([...top, ...bottom]);
}

export function conductors(towers: number[], d: number, sag: number) {
  const out = { r: "", y: "", b: "", earth: "" };
  for (let i = 0; i < towers.length - 1; i++) {
    const [s0, s1] = [towers[i], towers[i + 1]];
    const steps = Math.min(Math.abs(s0), Math.abs(s1)) < 60 ? 130 : 26; // smooth where it passes close
    for (const side of [1, -1]) for (const arm of ARMS)
      out[arm.phase] += ribbon(span(clamp(s0, d, side, arm), clamp(s1, d, side, arm), sag, steps), 0.1, 0.8);
    out.earth += ribbon(span([s0, d, PEAK], [s1, d, PEAK], sag * 0.85, steps), 0.04, 0.5);
  }
  return out;
}
