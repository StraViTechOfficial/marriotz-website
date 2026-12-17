// Draws the Home landscape into public/scene/. Run: npm run draw
// Every layer shares one picture size, so the page can stack them and slide each at its own speed.
import { mkdirSync, writeFileSync } from "node:fs";
import { conductors } from "../../src/components/drawing/conductor.ts";
import { towerShadow, towerSvg } from "../../src/components/drawing/tower.ts";
import { HORIZON, PICTURE, poly, project, pt, scaleAt, seeded, type P2, type P3 } from "../../src/components/drawing/view.ts";

const C = {
  hillFar: "#b3c0c0", hillFarShade: "#a5b4b5",
  hill: "#8f9c8c", hillShade: "#7f8d7f", cliff: "#6d7a72",
  scrub: "#6f7c5c", scrubDark: "#58664b",
  grass: "#c9b274", grassDark: "#ae965a", grassLight: "#d9c68e",
  soil: "#a9593b", soilDark: "#8d4630", soilLight: "#bb6d4a",
  basalt: "#5b605e", basaltLight: "#787e7a",
  steel: "#535b58", steelBack: "#8d9693", disc: "#6b4638", discEdge: "#3f2a22",
  dead: "#8a908b", earth: "#6f7672",
  red: "#c8322b", yellow: "#e0a100", blue: "#1f5fa8",
};
const LINE = { d: 40, sag: 7.4, towers: [-835, -675, -515, -355, -195, -35, 125, 285] };
const SUN: P2 = [0.85, 0.5];
const L = PICTURE.left, R = PICTURE.left + PICTURE.width;

const file = (name: string, body: string) => {
  mkdirSync("public/scene", { recursive: true });
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${L} 0 ${PICTURE.width} ${PICTURE.height}" width="${PICTURE.width}" height="${PICTURE.height}">${body}</svg>`;
  writeFileSync(`public/scene/${name}.svg`, svg);
  console.log(name, Math.round(svg.length / 1024), "KB");
};
const shape = (ps: P2[], fill: string) => `<path d="${poly(ps)}" fill="${fill}"/>`;

// Deccan plateau: flat lava tops, a cliff step, then a long scree slope
function plateau(seed: number, hills: [x: number, half: number, height: number][], base: number, col: { body: string; shade: string; cliff: string }, detail: boolean) {
  const r = seeded(seed);
  let out = "";
  for (const [x, w, h] of hills) {
    const top = base - h;
    const step = h * 0.22;
    const side = (dir: number): P2[] => {
      const ps: P2[] = [[x + dir * w * 0.42, top]];
      ps.push([x + dir * w * 0.45, top + step * 0.9], [x + dir * w * 0.54, top + step * 1.15], [x + dir * w * 0.565, top + step * 1.75]);
      for (let t = 0.2; t <= 1.001; t += 0.2) ps.push([x + dir * w * (0.565 + t * 0.6 + t * t * 0.25), top + step * 1.75 + (h - step * 1.75) * (1 - (1 - t) ** 1.8) + (r() - 0.5) * h * 0.03]);
      return ps;
    };
    const left = side(-1), right = side(1);
    const crest: P2[] = [];
    for (let i = 1; i < 12; i++) crest.push([x - w * 0.42 + (w * 0.84 * i) / 12, top + (r() - 0.6) * h * 0.035]);
    out += shape([...left.slice().reverse(), ...crest, ...right, [x + w * 1.5, base + 60], [x - w * 1.5, base + 60]], col.body);
    // Slopes turned away from the sun, as gullies running down from the cliff
    const gullies = detail ? Math.round(w / 26) : 0;
    for (let i = 0; i < gullies; i++) {
      const u = -0.5 + (i + 0.2 + r() * 0.5) / gullies;
      const gx = x + u * w * 1.02, gy = top + step * (Math.abs(u) > 0.44 ? 1.9 : 1.02);
      const spread = 1 + Math.abs(u) * 1.1, len = (h - step) * (0.5 + r() * 0.42);
      const gw = w * (0.028 + r() * 0.035);
      out += shape([[gx, gy], [gx + gw * 0.7, gy + 1], [x + (gx - x) * spread + gw * 1.7, gy + len], [x + (gx - x) * spread + gw * 0.6, gy + len * 0.72]], col.shade);
    }
    {
      const band: P2[] = [], under: P2[] = [];
      for (let i = 0; i <= 26; i++) {
        const bx = x - w * 0.428 + (w * 0.856 * i) / 26;
        band.push([bx, top + step * (0.3 + r() * 0.12)]);
        under.unshift([bx, top + step * (0.72 + r() * 0.3)]);
      }
      out += shape([...band, ...under], col.cliff);
    }
  }
  return out;
}

// --- Far hills ---
file("hills-far", plateau(4, [[-60, 300, 92], [560, 240, 70], [980, 330, 118], [1640, 260, 84], [2150, 360, 126], [2680, 240, 80]], HORIZON, { body: C.hillFar, shade: C.hillFarShade, cliff: C.hillFarShade }, false)
  + `<path d="M${L} ${HORIZON - 12}H${R}V${HORIZON + 30}H${L}Z" fill="${C.hillFar}"/>`);

// --- Near hills and the scrub at their feet ---
{
  const r = seeded(11);
  let body = plateau(21, [[160, 210, 62], [1370, 280, 96], [1900, 190, 58], [2460, 260, 88]], HORIZON, { body: C.hill, shade: C.hillShade, cliff: C.cliff }, true);
  body += `<path d="M${L} ${HORIZON - 9}H${R}V${HORIZON + 30}H${L}Z" fill="${C.hill}"/>`;
  for (let x = L; x < R; x += 5 + r() * 13) {
    if (Math.sin(x / 130) + Math.sin(x / 47) * 0.6 < -0.5) continue;
    const s = 4 + r() * 7;
    body += `<ellipse cx="${x.toFixed(1)}" cy="${(HORIZON - s * 0.45).toFixed(1)}" rx="${(s * 1.15).toFixed(1)}" ry="${(s * 0.72).toFixed(1)}" fill="${r() > 0.45 ? C.scrub : C.scrubDark}"/>`;
  }
  body += `<path d="M${L} ${HORIZON - 3}H${R}V${HORIZON + 30}H${L}Z" fill="${C.scrub}"/>`;
  file("hills-near", body);
}

// --- The field, the line and the people: all one distance system ---
{
  const r = seeded(7);
  let out = `<path d="M${L} ${HORIZON}H${R}V900H${L}Z" fill="${C.grass}"/>`;
  const strip = (y0: number, y1: number, x0: number, x1: number, fill: string) => {
    const edge = (y: number, a: number, b: number): P2[] => Array.from({ length: 41 }, (_, i) => {
      const [p, q] = [Math.atan2(a, y), Math.atan2(b, y)]; // even steps of angle, so near edges stay smooth
      return project([Math.tan(p + ((q - p) * i) / 40) * y, y, 0]);
    });
    out += shape([...edge(y0, x0, x1), ...edge(y1, x0, x1).reverse()], fill);
  };
  // Fields, far to near
  strip(420, 900, -3000, 3000, C.grassLight);
  strip(230, 400, -900, -120, C.soilLight);
  strip(230, 380, 60, 1100, C.soilLight);
  strip(150, 215, -700, 900, C.grassDark);
  strip(92, 142, -420, -70, C.soil);
  strip(96, 140, 30, 500, C.soil);
  // The ploughed field the line crosses
  strip(22, 80, -900, 900, C.soil);
  for (let y = 23; y < 80; y += 1.5 + y * 0.012) {
    const ps: P2[] = [], qs: P2[] = [];
    const wide = 0.42 + r() * 0.16;
    for (let i = 0; i <= 90; i++) {
      const x = Math.tan(-1.5 + (3 * i) / 90) * y;
      const w = Math.sin(x * 0.07 + y) * 0.12;
      ps.push(project([x, y + w, 0]));
      qs.unshift(project([x, y + w + wide, 0]));
    }
    out += shape([...ps, ...qs], y % 3 > 1.5 ? C.soilDark : "#984e35");
  }
  // Standing grass on the unploughed verge, thinning with distance
  const tuft = ["", "", ""];
  for (let i = 0; i < 3800; i++) {
    const a = -1.95 + r() * 4, far = 20 + r() ** 1.6 * 130;
    const p: P3 = [Math.sin(a) * far, Math.cos(a) * far, 0];
    if (p[1] > 21) continue; // ploughed beyond here
    const [gx, gy] = project(p), h = scaleAt(p) * (0.15 + r() * 0.4);
    tuft[Math.floor(r() * 3)] += `M${pt([gx, gy])}l${((r() - 0.3) * h * 0.6).toFixed(1)} ${(-h).toFixed(1)}`;
  }
  tuft.forEach((p, i) => (out += `<path d="${p}" stroke="${[C.grassDark, C.grassLight, "#b89f62"][i]}" stroke-width="1.2" fill="none" stroke-linecap="round"/>`));
  // Clods catching the light
  let clods = "";
  for (let i = 0; i < 900; i++) {
    const y = 24 + r() * 50, x = Math.tan(-1.2 + r() * 2.2) * y;
    const [px, py] = project([x, y, 0]);
    const k = scaleAt([x, y, 0]) * (0.1 + r() * 0.16);
    clods += `M${pt([px - k, py])}l${k.toFixed(1)} ${(-k * 0.7).toFixed(1)}l${k.toFixed(1)} ${(k * 0.6).toFixed(1)}Z`;
  }
  out += `<path d="${clods}" fill="${C.soilLight}"/>`;

  // Unploughed ground left round each tower's legs, then the shadow, then the steel
  for (const s of LINE.towers) {
    const pad: P2[] = Array.from({ length: 36 }, (_, i) => {
      const a = (i / 36) * Math.PI * 2, j = 1 + (r() - 0.5) * 0.14;
      return project([s + Math.cos(a) * 7.4 * j, LINE.d + Math.sin(a) * 6.6 * j, 0]);
    });
    out += shape(pad, C.grass);
    out += towerShadow(s, LINE.d, SUN, scaleAt([s, LINE.d, 0]) > 10 ? "#70432f" : "#8a4731");
  }
  for (const s of LINE.towers) {
    out += towerSvg(s, LINE.d, { front: C.steel, back: C.steelBack, disc: C.disc, discEdge: C.discEdge });
    const k = scaleAt([s, LINE.d, 0]);
    if (k < 10) continue;
    // Concrete footings and tufts of grass at the legs
    for (const [dx, dy] of [[-3, 3], [3, 3], [-3, -3], [3, -3]]) {
      const at = project([s + dx, LINE.d + dy, 0]), top = project([s + dx, LINE.d + dy, 0.45]);
      out += `<path d="M${pt([at[0] - 0.42 * k, at[1] + 1])}L${pt([top[0] - 0.28 * k, top[1]])}H${(top[0] + 0.28 * k).toFixed(1)}L${pt([at[0] + 0.42 * k, at[1] + 1])}Z" fill="#b9bbb4"/>`;
    }
    let tufts = "";
    for (let i = 0; i < 130; i++) {
      const a = r() * Math.PI * 2, q = Math.sqrt(r());
      const [gx, gy] = project([s + Math.cos(a) * 7.6 * q, LINE.d + Math.sin(a) * 6.8 * q, 0]);
      const h = k * (0.25 + r() * 0.5);
      tufts += `M${pt([gx, gy])}l${((r() - 0.5) * h * 0.8).toFixed(1)} ${(-h).toFixed(1)}`;
    }
    out += `<path d="${tufts}" stroke="${C.grassDark}" stroke-width="1.1" fill="none" stroke-linecap="round"/>`;
  }

  // Two people at true height (1.7 m), beside the near tower
  const person = (p: P3, shirt: string, facing: number) => {
    const [x, y] = project(p);
    const k = scaleAt(p) * 1.7; // body height in picture units
    const u = (a: number, b: number) => `${(a * k * facing).toFixed(1)} ${(-b * k).toFixed(1)}`;
    const shade = project([p[0] + SUN[0] * 1.7, p[1] + SUN[1] * 1.7, 0]);
    return `<path d="M${pt([x, y])}L${pt(shade)}" stroke="rgba(45,28,24,.5)" stroke-width="${(k * 0.16).toFixed(1)}" stroke-linecap="round"/>`
      + `<g transform="translate(${pt([x, y])})">`
      + `<path d="M${u(-0.1, 0)}L${u(-0.085, 0.48)}H${(0.085 * k * facing).toFixed(1)}L${u(0.12, 0)}L${u(0.045, 0)}L${u(0.005, 0.36)}L${u(-0.03, 0)}Z" fill="#2d3438"/>`
      + `<path d="M${u(-0.095, 0.46)}L${u(-0.12, 0.8)}L${u(-0.05, 0.84)}L${u(0.05, 0.84)}L${u(0.12, 0.79)}L${u(0.095, 0.46)}Z" fill="${shirt}"/>`
      + `<path d="M${u(0.09, 0.78)}L${u(0.16, 0.6)}L${u(0.27, 0.64)}" fill="none" stroke="${shirt}" stroke-width="${(k * 0.065).toFixed(1)}" stroke-linejoin="round"/>`
      + `<circle cx="${(0.012 * k * facing).toFixed(1)}" cy="${(-0.905 * k).toFixed(1)}" r="${(k * 0.06).toFixed(1)}" fill="#6f4630"/>`
      + `<path d="M${u(-0.085, 0.925)}Q${u(-0.07, 1.02)} ${u(0.005, 1.02)}Q${u(0.075, 1.01)} ${u(0.08, 0.93)}L${u(0.125, 0.92)}V${(-0.91 * k).toFixed(1)}Z" fill="#f3f3f0"/></g>`;
  };
  out += person([-49, 36, 0], "#dfe1db", 1) + person([-44.2, 33.8, 0], "#48606e", 1);
  file("line", out);
}

// --- Conductors, dead and live, in the same place ---
{
  const w = conductors(LINE.towers, LINE.d, LINE.sag);
  const earth = `<path d="${w.earth}" fill="${C.earth}"/>`;
  file("wires-dead", earth + `<path d="${w.r}${w.y}${w.b}" fill="${C.dead}"/>`);
  file("wires-live", `<path d="${w.r}" fill="${C.red}"/><path d="${w.y}" fill="${C.yellow}"/><path d="${w.b}" fill="${C.blue}"/>`);
}

// --- Verge at the viewer's feet: passes fastest ---
{
  const r = seeded(33);
  const lip = (x: number) => 884 - 9 * Math.sin(x / 210) - 6 * Math.sin(x / 73 + 1);
  let out = "";
  const ground: P2[] = [];
  for (let x = L; x <= R; x += 15) ground.push([x, lip(x) + r() * 2]);
  out += shape([...ground, [R, 900], [L, 900]], C.grassDark);
  for (let i = 0; i < 13; i++) {
    const x = L + 120 + i * 228 + r() * 130, s = 9 + r() * 17, y = lip(x) + 5;
    out += shape([[x - s, y], [x - s * 0.8, y - s * 0.55], [x - s * 0.1, y - s * 0.86], [x + s * 0.7, y - s * 0.6], [x + s * 1.1, y]], C.basalt);
    out += shape([[x - s * 0.8, y - s * 0.55], [x - s * 0.1, y - s * 0.86], [x + s * 0.7, y - s * 0.6], [x + s * 0.05, y - s * 0.42]], C.basaltLight);
  }
  const blades = [C.grassDark, C.grass, C.grassLight];
  const paths = ["", "", ""];
  for (let i = 0; i < 2600; i++) {
    const x = L + r() * PICTURE.width;
    const clump = 0.35 + 0.65 * Math.max(0, Math.sin(x / 61) * Math.sin(x / 23 + 2));
    const h = (12 + r() * 34) * clump, lean = (r() - 0.35) * h * 0.7, y = lip(x) + 6;
    paths[Math.floor(r() * 3)] += `M${pt([x, y])}q${(lean * 0.2).toFixed(1)} ${(-h * 0.6).toFixed(1)} ${lean.toFixed(1)} ${(-h).toFixed(1)}`;
  }
  paths.forEach((p, i) => (out += `<path d="${p}" stroke="${blades[i]}" stroke-width="1.3" fill="none" stroke-linecap="round"/>`));
  file("verge", out);
}
