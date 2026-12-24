// /gallery. Two kinds of photo, 24 Dec 2026 (founder: keep the client's photos and the new ones; it is their gallery, so
// every one of the 73 photos he approved earlier is here, and stock is the smaller part: 13 in the opening, 15 cards of 87).
// 1. Marriotz's own, from marriotz.com: they carry the project's `slug`, so the client, place and link show. They are 500 px,
//    so they are square cards (never wider than about 420 px; the wide ones are 1000 px files) and open at their own size in the viewer.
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
  ["projects/about-18-1", "Power transformer in the yard", SUB, "khed-sez"],
  g("outdoor-panels", "Outdoor panels on a plinth", PAN),
  g("wall-conduits", "Wall boxes with their conduits", CAB),
  g("lattice-tower", "Lines on a lattice tower", OHL),
  // the cards below it. The first 24 show before "Show all": two wide photos then six square ones, three times over
  // (on phones the first of each eight is full width, so it must be a large file). After them, the rest of the client's photos.
  g("long-control-desk", "Control desk", PAN, true),
  ["photos/switchyard", "Outdoor switchyard under its line gantry", SUB, undefined, true],
  ["projects/tata-2", "Transformer being unloaded on site", SUB, "tata-communications"],
  g("panel-electrician", "Wiring a control panel", PAN),
  ["projects/Iljin-3", "Linemen on a two-pole structure", OHL, "iljin-kesurdi"],
  ["projects/EVIO-3", "Power cables dressed through tray bends", CAB, "evio-cummins-nipro"],
  g("power-transformer", "Power transformer with its oil tank", SUB),
  ["projects/Walchandnagar-1", "Panel line-up in the switch room", PAN, "walchandnagar"],

  ["photos/yard-control-room", "Switchyard beside the control building", SUB, undefined, true],
  g("yard-busbars", "Busbars and insulators in the yard", SUB, true),
  ["projects/HITE-1", "Transformer on its plinth", SUB, "white-hills"],
  g("line-pole", "Line pole with its insulators", OHL),
  ["projects/EVIO-6", "Panel room, full line-up", PAN, "evio-cummins-nipro"],
  ["projects/Linear-3", "Four-pole structure with isolators", OHL, "linear-mulshi"],
  g("cable-tray", "Cable tray under the ceiling", CAB),
  ["projects/tata-3", "Earth electrode set in its pit", CAB, "tata-communications"],

  ["photos/bus-duct", "Bus duct over the main panels", PAN, undefined, true],
  g("desk-meters", "Meters and lamps on a control desk", PAN, true),
  ["projects/dc-2", "Transformer with its conservator tank", SUB, "dct-global"],
  g("panel-room", "Panel room with panels on both sides", PAN),
  ["projects/Aryan-3", "Cable pipes laid in an open trench", CAB, "aryan-enterprises"],
  ["projects/Orbittal-Electromech-2", "Panel with air circuit breakers", PAN, "orbittal-electromech"],
  g("tower-arms", "Tower arms with insulators", OHL),
  ["projects/Accurate-1", "Pole-mounted distribution transformer", SUB, "accurate-ambernath"],

  ["projects/Shri-2", "Cables laid and tied on a curved tray", CAB, undefined],
  ["projects/MERLIN-LT-2", "Cable terminations on the busbars", CAB, "merlin-bhingarwala"],
  ["projects/services-5-15", "Busbars and isolators in the yard", SUB, undefined],
  ["projects/services-5-12", "Control desk", PAN, undefined],
  ["projects/jyoti-1", "Pole-top switch and insulators", OHL, "jyoti-nagar-road"],
  g("switch-panel", "Panel with switches and indicators", PAN),
  ["projects/sms-1", "Three transformers on one structure", SUB, "sms-vasai"],
  ["projects/India-Bulls-3", "Cables turned down a wall tray", CAB, "india-bulls"],
  ["projects/Shri-1", "Transformer with cooling fans", SUB, "shri-mahavir-akola"],
  ["projects/Bramha-1", "Panels on a raised floor", PAN, "bramha-multicon"],
  ["projects/Khed-1", "Substation yard, conductor drum in front", SUB, undefined],
  ["projects/MSEDCL-Rastapeth-2", "Cable drum on site", CAB, "msedcl-rastapeth"],
  ["projects/tata-1", "Panel ready for installation", PAN, "tata-communications"],
  ["projects/dc-4", "Overhead line pole", OHL, "dct-global"],
  ["projects/HITE-2", "Transformer and its marshalling box", SUB, "white-hills"],
  g("cable-drums", "Cable drums ready to use", CAB),
  ["projects/Walchandnagar-3", "Cable trays at several levels", CAB, "walchandnagar"],
  ["projects/EVIO-4", "Panel line-up on the shop floor", PAN, "evio-cummins-nipro"],
  ["projects/Aryan-2", "Transformer on a pole structure", SUB, "aryan-enterprises"],
  ["projects/Iljin-1", "Garlanded gate of a switchyard", SUB, "iljin-kesurdi"],
  ["projects/Orbittal-Electromech-3", "Cables rising on a wall tray", CAB, "orbittal-electromech"],
  ["projects/jyoti-2", "Overhead line along a road", OHL, "jyoti-nagar-road"],
  ["projects/Hyatt-3", "Main panel with its indicators", PAN, "hyatt-pune"],
  ["projects/Iljin-Shirwal-1", "Trench cut for underground cable", CAB, undefined],
  ["projects/MSEDCL-Rastapeth-1", "Transformer centre on two poles", SUB, "msedcl-rastapeth"],
  g("breaker", "Breaker in its enclosure", PAN),
  ["projects/Mahindra-3", "Panels being placed", PAN, "tech-mahindra"],
  ["projects/Stani-2", "Cable ladder down a steel frame", CAB, "stani-enterprises"],
  ["projects/msedcl-infra-3", "Line pole above the trees", OHL, "msedcl-infra"],
  ["projects/sm-india-1", "Long panel line-up", PAN, "sm-power-chinchwad"],
  ["projects/Sharayu-4", "Earthing electrodes before installation", CAB, "sharayu-toyota"],
  ["projects/Ajutech-2", "Transformer on a two-pole structure", SUB, undefined],
  ["projects/Nipro-3", "Panel with numerical relays", PAN, "nipro-shirwal"],
  ["projects/Accurate-3", "Two line structures side by side", OHL, "accurate-ambernath"],
  ["projects/Ajutech-3", "Cable trays under a roof", CAB, undefined],
  g("cable-rows", "Cables laid side by side", CAB),
  ["projects/Lenzing-1", "Transformer centre with its boxes", SUB, undefined],
  ["projects/Ahura-3", "Panels behind a fenced enclosure", PAN, "ahura-punawale"],
  ["projects/Stani-3", "Conduits tied in before concreting", CAB, "stani-enterprises"],
  ["projects/ts-3", "Pole-top isolators", OHL, "ts-wind-satara"],
  ["projects/Marvel-1", "Floor-standing LT panel", PAN, "marvel-viman-nagar"],
  ["projects/Lenzing-3", "Transformer below its HT structure", SUB, undefined],
  ["projects/Shri-3", "Overhead cable trays indoors", CAB, "shri-mahavir-akola"],
  ["projects/Madhu-1", "LT panel with switch handles", PAN, "dy-power-chakan"],
  ["projects/sms-2", "Transformer between two poles", SUB, "sms-vasai"],
  g("tension-pole", "Pole where the lines are pulled tight", OHL),
  ["projects/msedcl-infra-2", "Tall line structures", OHL, "msedcl-infra"],
  ["projects/Cap-2", "Distribution boards on the wall", PAN, undefined],
  ["projects/Iljin-Shirwal-3", "Cable trays seen from below", CAB, "iljin-kesurdi"],
  ["projects/dc-5", "Open panel with its breaker", PAN, "dct-global"],
  ["projects/sms-3", "Two-pole line structure", OHL, undefined],
  ["projects/HITE-4", "Row of floor-standing panels", PAN, "white-hills"],
  ["projects/Cap-3", "Perforated tray along a wall", CAB, "capgemini-hinjewadi"],
  ["projects/Stani-1", "Outdoor panel with cable chamber", PAN, "stani-enterprises"],
  ["projects/Prakash-1", "Four-leg pole structure", OHL, "prakash-ratnagiri"],
  g("breaker-row", "Breakers in two rows", PAN),
  ["projects/Flip-1", "Wall boxes with their conduits", PAN, "flip-spaces"],
  ["projects/SHANTI-3", "Fused service box", PAN, "shanti-construction"],
  ["projects/ts-2", "Line across open ground", OHL, undefined],
  ["projects/Flip-2", "LT panel with feeder switches", PAN, undefined],
  ["projects/MERLIN-LT-3", "Breaker in its enclosure", PAN, "merlin-bhingarwala"],
  ["projects/Iljin-Shirwal-2", "Single pole with its insulators", OHL, undefined],
  ["projects/SHANTI-2", "Energy meter in its case", PAN, "shanti-construction"],
];
const LARGE_OWN = ["photos/switchyard", "projects/about-18-1", "photos/yard-control-room", "photos/bus-duct", "projects/services-5-15", "projects/services-5-12"]; // the client's files of 1000 px or more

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
