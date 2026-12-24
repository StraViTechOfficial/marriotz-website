// /gallery. Two kinds of photo, 24 Dec 2026 (founder: keep the client's photos and the new ones).
// 1. Marriotz's own, from marriotz.com: they carry the project's `slug`, so the client, place and link show. They are 500 px,
//    so they are cards only (never wider than about 420 px) and open at their own size in the viewer.
// 2. Free stock (Pexels, Unsplash), /photos/stock/gal-*: large and sharp, for the opening and among the cards. None is a
//    Marriotz site, so none names a client. Stock that showed American or Japanese pole equipment was left out.
// `title` says only what the photo shows. No photo shows twice on the page.
import { projectBySlug } from "./projects";

export const KINDS = ["Substations & transformers", "Panels", "Cabling & earthing", "Overhead lines"] as const;
export type Kind = (typeof KINDS)[number];
export type Shot = { src: string; title: string; kind: Kind; big?: boolean; large: boolean; client?: string; place?: string; href?: string };

const [SUB, PAN, CAB, OHL] = KINDS;
type Row = [file: string, title: string, kind: Kind, slug?: string, big?: true];
const g = (name: string, title: string, kind: Kind, big?: true): Row => [`photos/stock/gal-${name}`, title, kind, undefined, big];
const own = (name: string, title: string, kind: Kind, slug: string): Row => [`projects/${name}`, title, kind, slug];
const ROWS: Row[] = [
  // the opening
  g("transformer-pole", "Transformer on a pole structure", SUB),
  g("glass-insulators", "Glass disc insulators on a line", OHL),
  g("panel-display", "Checking readings on a panel", PAN),
  g("pole-switch", "Pole-top switch and insulators", OHL),
  g("cable-pipes", "Pipes for underground cable", CAB),
  g("transformer-crew", "Working on a power transformer", SUB),
  g("line-tower", "Transmission line tower", OHL),
  g("panel-rack", "Control panel, wired inside", PAN),
  g("breaker-poles", "High-voltage breaker in the yard", SUB),
  g("concrete-pole", "Concrete line pole", OHL),
  own("about-18-1", "Power transformer in the yard", SUB, "khed-sez"),
  g("outdoor-panels", "Outdoor panels on a plinth", PAN),
  g("wall-conduits", "Wall boxes with their conduits", CAB),
  g("lattice-tower", "Lines on a lattice tower", OHL),
  // the cards below it: two wide photos, then rows of three, the client's photos and stock mixed
  g("long-control-desk", "Control desk", PAN, true),
  ["photos/switchyard", "Outdoor switchyard under its line gantry", SUB, undefined, true],
  own("tata-2", "Transformer being unloaded on site", SUB, "tata-communications"),
  g("panel-electrician", "Wiring a control panel", PAN),
  own("Iljin-3", "Linemen on a two-pole structure", OHL, "iljin-kesurdi"),
  own("EVIO-3", "Power cables dressed through tray bends", CAB, "evio-cummins-nipro"),
  g("power-transformer", "Power transformer with its oil tank", SUB),
  own("Walchandnagar-1", "Panel line-up in the switch room", PAN, "walchandnagar"),
  g("line-pole", "Line pole with its insulators", OHL),
  own("HITE-1", "Transformer on its plinth", SUB, "white-hills"),
  g("cable-tray", "Cable tray under the ceiling", CAB),
  own("EVIO-6", "Panel room, full line-up", PAN, "evio-cummins-nipro"),
  own("Linear-3", "Four-pole structure with isolators", OHL, "linear-mulshi"),
  g("yard-busbars", "Busbars and insulators in the yard", SUB),
  own("tata-3", "Earth electrode set in its pit", CAB, "tata-communications"),
  g("panel-room", "Panel room with panels on both sides", PAN),
  own("dc-2", "Transformer with its conservator tank", SUB, "dct-global"),
  g("tower-arms", "Tower arms with insulators", OHL),
  own("Aryan-3", "Cable pipes laid in an open trench", CAB, "aryan-enterprises"),
  own("Orbittal-Electromech-2", "Panel with air circuit breakers", PAN, "orbittal-electromech"),
  own("Accurate-1", "Pole-mounted distribution transformer", SUB, "accurate-ambernath"),
  g("switch-panel", "Panel with switches and indicators", PAN),
  own("India-Bulls-3", "Cables turned down a wall tray", CAB, "india-bulls"),
  g("cable-drums", "Cable drums ready to use", CAB),
  own("Shri-1", "Transformer with cooling fans", SUB, "shri-mahavir-akola"),
  own("Bramha-1", "Panels on a raised floor", PAN, "bramha-multicon"),
  own("Prakash-1", "Four-leg pole structure", OHL, "prakash-ratnagiri"),
  g("breaker", "Breaker in its enclosure", PAN),
  own("Stani-2", "Cable ladder down a steel frame", CAB, "stani-enterprises"),
  own("MSEDCL-Rastapeth-1", "Transformer centre on two poles", SUB, "msedcl-rastapeth"),
  g("cable-rows", "Cables laid side by side", CAB),
  own("sm-india-1", "Long panel line-up", PAN, "sm-power-chinchwad"),
  own("dc-4", "Overhead line pole", OHL, "dct-global"),
  g("desk-meters", "Meters and lamps on a control desk", PAN),
  own("Cap-3", "Perforated tray along a wall", CAB, "capgemini-hinjewadi"),
  g("tension-pole", "Pole where the lines are pulled tight", OHL),
  own("Mahindra-3", "Panels being placed", PAN, "tech-mahindra"),
  own("Accurate-3", "Two line structures side by side", OHL, "accurate-ambernath"),
  g("breaker-row", "Breakers in two rows", PAN),
  own("msedcl-infra-3", "Line pole above the trees", OHL, "msedcl-infra"),
  g("copper-core", "Copper core of a cable", CAB),
];
const LARGE_OWN = ["photos/switchyard", "projects/about-18-1"]; // the client's files that are wider than 1500 px

export const SHOTS: Shot[] = ROWS.map(([file, title, kind, slug, big]) => {
  const p = slug ? projectBySlug(slug) : undefined;
  if (slug && !p) throw new Error(`gallery: no project "${slug}"`);
  return { src: `/${file}.jpg`, title, kind, big, large: file.startsWith("photos/stock/") || LARGE_OWN.includes(file), client: p?.client, place: p?.place, href: p && `/projects/${p.slug}` };
});

// The opening: photo, where it hangs (x in vw and y in svh from the centre, at full size) and its shape. First is nearest.
export type Flying = { shot: number; x: number; y: number; w: number; r: number };
const at = (file: string) => { const i = ROWS.findIndex((r) => r[0].endsWith(`/${file}`)); if (i < 0) throw new Error(`gallery: no photo "${file}"`); return i; };
export const FLIGHT: Flying[] = ([
  ["gal-transformer-pole", 21, -9, 28, 1.4],
  ["gal-glass-insulators", -27, -21, 24, 1.4],
  ["gal-panel-display", 30, 34, 23, 1.4],
  ["gal-pole-switch", -8, -40, 21, 0.9],
  ["gal-cable-pipes", -34, 22, 24, 1],
  ["gal-transformer-crew", 33, -36, 24, 1],
  ["gal-line-tower", 14, 42, 24, 1.4],
  ["gal-panel-rack", -37, -30, 22, 0.9],
  ["gal-breaker-poles", 37, 12, 22, 1],
  ["gal-concrete-pole", -17, 44, 22, 1],
  ["about-18-1", 13, -42, 25, 1.4],
  ["gal-outdoor-panels", -39, 6, 22, 0.95],
  ["gal-wall-conduits", 34, 40, 20, 0.85],
  ["gal-lattice-tower", -24, -42, 23, 1.3],
] as [string, number, number, number, number][]).map(([f, x, y, w, r]) => ({ shot: at(f), x, y, w, r }));

// The cards: every photo that is not in the opening, so no photo shows twice on the page
export const CARDS = SHOTS.map((_, i) => i).filter((i) => !FLIGHT.some((f) => f.shot === i));

export const GALLERY = {
  title: "The electrical work we do",
  statement: "Switchyards, transformers, panels, cables and overhead lines. Photos with a client's name are from our projects; the others show the same kinds of work.",
};
