// Makes src/content/m/maharashtra.ts: Maharashtra's districts as a true top view (Mercator, fitted to the state).
// Source: geoBoundaries IND ADM2 (2021), Pathways Data / lgdirectory.gov.in, ODbL 1.0 (credit required).
// Run: node tools/make-map.mjs <geoBoundaries-IND-ADM2.geojson> [keep=0.02]
// Simplified as a topology (topojson), so neighbouring districts keep one shared border: no gaps, no overlaps.
import { readFileSync, writeFileSync } from "node:fs";
import { geoArea, geoMercator, geoPath } from "d3-geo";
import { topology } from "topojson-server";
import { presimplify, quantile, simplify } from "topojson-simplify";
import { feature, merge } from "topojson-client";

const [, , file, keepArg] = process.argv;
if (!file) throw new Error("Give the geoBoundaries IND ADM2 GeoJSON file");
const KEEP = Number(keepArg ?? 0.02);
const W = 800;

const NAMES = new Map(Object.entries({
  Ahmednagar: "Ahmadnagar", Ahmadnagar: "Ahmadnagar", Akola: "Akola", Amravati: "Amravati", Aurangabad: "Aurangabad", Beed: "Bid", Bid: "Bid",
  Bhandara: "Bhandara", Buldhana: "Buldana", Buldana: "Buldana", Chandrapur: "Chandrapur", Dhule: "Dhule", Gadchiroli: "Gadchiroli", Gondia: "Gondiya",
  Gondiya: "Gondiya", Hingoli: "Hingoli", Jalgaon: "Jalgaon", Jalna: "Jalna", Kolhapur: "Kolhapur", Latur: "Latur", Mumbai: "Mumbai",
  "Mumbai Suburban": "Mumbai", Nagpur: "Nagpur", Nanded: "Nanded", Nandurbar: "Nandurbar", Nashik: "Nashik", Osmanabad: "Osmanabad", Palghar: "Palghar",
  Parbhani: "Parbhani", Pune: "Pune", Raigad: "Raigad", Raigarh: "Raigad", Ratnagiri: "Ratnagiri", Sangli: "Sangli", Satara: "Satara",
  Sindhudurg: "Sindhudurg", Solapur: "Solapur", Thane: "Thane", Wardha: "Wardha", Washim: "Washim", Yavatmal: "Yavatmal",
}));

const src = JSON.parse(readFileSync(file, "utf8"));
const rough = (f) => { // mean of the outer ring's points, enough to tell Maharashtra's Aurangabad from Bihar's
  const r = f.geometry.type === "Polygon" ? f.geometry.coordinates[0] : f.geometry.coordinates.flatMap((p) => p[0]);
  return [0, 1].map((i) => r.reduce((n, p) => n + p[i], 0) / r.length);
};
const picked = src.features.filter((f) => {
  const name = NAMES.get(String(f.properties.shapeName).trim()); if (!name) return false;
  const [x, y] = rough(f); return x > 72 && x < 81.2 && y > 15.5 && y < 22.2;
});
// One object per district; Mumbai City and Mumbai Suburban become one.
const byName = new Map();
for (const f of picked) {
  const name = NAMES.get(String(f.properties.shapeName).trim());
  const polys = f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates;
  byName.set(name, [...(byName.get(name) ?? []), ...polys]);
}
const fc = { type: "FeatureCollection", features: [...byName].map(([name, polys]) => ({ type: "Feature", properties: { name }, geometry: { type: "MultiPolygon", coordinates: polys } })) };
console.log(fc.features.length, "districts:", fc.features.map((f) => f.properties.name).sort().join(", "));

// d3 wants rings wound clockwise on the sphere; GeoJSON files often wind them the other way.
for (const f of fc.features) if (geoArea(f) > 2 * Math.PI) f.geometry.coordinates = f.geometry.coordinates.map((p) => p.map((r) => [...r].reverse()));

let topo = topology({ d: fc }, 1e6);
topo = presimplify(topo);
topo = simplify(topo, quantile(topo, KEEP));
const districts = feature(topo, topo.objects.d);
const state = merge(topo, topo.objects.d.geometries);

const proj = geoMercator().fitWidth(W, state);
const path = geoPath(proj).digits(1);
const [[, y0], [, y1]] = path.bounds(state);
const H = Math.ceil(y1 - y0);
proj.translate([proj.translate()[0], proj.translate()[1] - y0]); // top edge at 0
const p2 = geoPath(proj).digits(1);

const out = districts.features.map((f) => {
  // label point: centroid of the district's largest piece (Mumbai's islands would pull it out to sea)
  const pieces = f.geometry.type === "MultiPolygon" ? f.geometry.coordinates : [f.geometry.coordinates];
  const big = pieces.map((c) => ({ type: "Polygon", coordinates: c })).sort((a, b) => geoArea(b) - geoArea(a))[0];
  const [x, y] = p2.centroid(big);
  return { name: f.properties.name, x: +x.toFixed(1), y: +y.toFixed(1), d: p2(f) };
}).sort((a, b) => a.y - b.y);

const ts = `// Made by tools/make-map.mjs (d3-geo Mercator, topojson-simplify, keep ${KEEP}) from geoBoundaries IND ADM2 (2021),
// Pathways Data / lgdirectory.gov.in, Open Database License 1.0. Credit is required. True top view, north up.
export const SIZE = [${W}, ${H}] as const;
export const OUTLINE = ${JSON.stringify(p2(state))};
export const DISTRICTS: { name: string; x: number; y: number; d: string }[] = ${JSON.stringify(out)};
`;
writeFileSync(new URL("../src/content/m/maharashtra.ts", import.meta.url), ts);
console.log(`SIZE ${W} x ${H}, ${Math.round(ts.length / 1024)} KB`);
