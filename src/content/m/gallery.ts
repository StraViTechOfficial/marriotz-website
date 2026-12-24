// /gallery. Photos from marriotz.com, chosen from the 130 on the project pages plus the larger ones of its services page.
// Left out (24 Dec 2026, founder agreed): repeats, cut-outs on white, "EEP" watermarks, a diagram, a scheme poster and
// stock scenes (rooms, offices, warehouses, handshakes, American poles). The list is in docs/seeded/gallery.md.
// `title` says only what the photo shows. `slug` ties it to the project; it is missing where marriotz.com shows the same
// photo under more than one client, or under none, so no photo is credited to a client by guess.
import { projectBySlug } from "./projects";

export const KINDS = ["Substations & transformers", "Panels", "Cabling & earthing", "Overhead lines"] as const;
export type Kind = (typeof KINDS)[number];
export type Shot = { src: string; title: string; kind: Kind; big?: boolean; client?: string; place?: string; href?: string };

const [SUB, PAN, CAB, OHL] = KINDS;
type Row = [file: string, title: string, kind: Kind, slug?: string, big?: true];
// Order is the page's order: two wide photos, then six square ones, three times over; then the rest
const ROWS: Row[] = [
  ["photos/switchyard", "Outdoor switchyard under its line gantry", SUB, undefined, true],
  ["projects/about-18-1", "Power transformer in the yard", SUB, "khed-sez", true],
  ["projects/tata-2", "Transformer being unloaded on site", SUB, "tata-communications"],
  ["projects/EVIO-3", "Power cables dressed through tray bends", CAB, "evio-cummins-nipro"],
  ["projects/Walchandnagar-1", "Panel line-up in the switch room", PAN, "walchandnagar"],
  ["projects/Iljin-3", "Linemen on a two-pole structure", OHL, "iljin-kesurdi"],
  ["projects/tata-3", "Earth electrode set in its pit", CAB, "tata-communications"],
  ["projects/HITE-1", "Transformer on its plinth", SUB, "white-hills"],

  ["photos/yard-control-room", "Switchyard beside the control building", SUB, undefined, true],
  ["photos/bus-duct", "Bus duct over the main panels", PAN, undefined, true],
  ["projects/Shri-2", "Cables laid and tied on a curved tray", CAB],
  ["projects/EVIO-6", "Panel room, full line-up", PAN, "evio-cummins-nipro"],
  ["projects/Linear-3", "Four-pole structure with isolators", OHL, "linear-mulshi"],
  ["projects/dc-2", "Transformer with its conservator tank", SUB, "dct-global"],
  ["projects/MERLIN-LT-2", "Cable terminations on the busbars", CAB, "merlin-bhingarwala"],
  ["projects/Accurate-1", "Pole-mounted distribution transformer", SUB, "accurate-ambernath"],

  ["projects/services-5-15", "Busbars and isolators in the yard", SUB, undefined, true],
  ["projects/services-5-12", "Control desk", PAN, undefined, true],
  ["projects/Aryan-3", "Cable pipes laid in an open trench", CAB, "aryan-enterprises"],
  ["projects/jyoti-1", "Pole-top switch and insulators", OHL, "jyoti-nagar-road"],
  ["projects/Orbittal-Electromech-2", "Panel with air circuit breakers", PAN, "orbittal-electromech"],
  ["projects/sms-1", "Three transformers on one structure", SUB, "sms-vasai"],
  ["projects/India-Bulls-3", "Cables turned down a wall tray", CAB, "india-bulls"],
  ["projects/Shri-1", "Transformer with cooling fans", SUB, "shri-mahavir-akola"],

  ["projects/Bramha-1", "Panels on a raised floor", PAN, "bramha-multicon"],
  ["projects/Khed-1", "Substation yard, conductor drum in front", SUB],
  ["projects/MSEDCL-Rastapeth-2", "Cable drum on site", CAB, "msedcl-rastapeth"],
  ["projects/tata-1", "Panel ready for installation", PAN, "tata-communications"],
  ["projects/dc-4", "Overhead line pole", OHL, "dct-global"],
  ["projects/HITE-2", "Transformer and its marshalling box", SUB, "white-hills"],
  ["projects/Walchandnagar-3", "Cable trays at several levels", CAB, "walchandnagar"],
  ["projects/EVIO-4", "Panel line-up on the shop floor", PAN, "evio-cummins-nipro"],
  ["projects/Aryan-2", "Transformer on a pole structure", SUB, "aryan-enterprises"],
  ["projects/Iljin-1", "Garlanded gate of a switchyard", SUB, "iljin-kesurdi"],
  ["projects/Orbittal-Electromech-3", "Cables rising on a wall tray", CAB, "orbittal-electromech"],
  ["projects/jyoti-2", "Overhead line along a road", OHL, "jyoti-nagar-road"],
  ["projects/Hyatt-3", "Main panel with its indicators", PAN, "hyatt-pune"],
  ["projects/Iljin-Shirwal-1", "Trench cut for underground cable", CAB],
  ["projects/MSEDCL-Rastapeth-1", "Transformer centre on two poles", SUB, "msedcl-rastapeth"],
  ["projects/Mahindra-3", "Panels being placed", PAN, "tech-mahindra"],
  ["projects/Stani-2", "Cable ladder down a steel frame", CAB, "stani-enterprises"],
  ["projects/msedcl-infra-3", "Line pole above the trees", OHL, "msedcl-infra"],
  ["projects/sm-india-1", "Long panel line-up", PAN, "sm-power-chinchwad"],
  ["projects/Sharayu-4", "Earthing electrodes before installation", CAB, "sharayu-toyota"],
  ["projects/Ajutech-2", "Transformer on a two-pole structure", SUB],
  ["projects/Nipro-3", "Panel with numerical relays", PAN, "nipro-shirwal"],
  ["projects/Accurate-3", "Two line structures side by side", OHL, "accurate-ambernath"],
  ["projects/Ajutech-3", "Cable trays under a roof", CAB],
  ["projects/Lenzing-1", "Transformer centre with its boxes", SUB],
  ["projects/Ahura-3", "Panels behind a fenced enclosure", PAN, "ahura-punawale"],
  ["projects/Stani-3", "Conduits tied in before concreting", CAB, "stani-enterprises"],
  ["projects/ts-3", "Pole-top isolators", OHL, "ts-wind-satara"],
  ["projects/Marvel-1", "Floor-standing LT panel", PAN, "marvel-viman-nagar"],
  ["projects/Lenzing-3", "Transformer below its HT structure", SUB],
  ["projects/Shri-3", "Overhead cable trays indoors", CAB, "shri-mahavir-akola"],
  ["projects/Madhu-1", "LT panel with switch handles", PAN, "dy-power-chakan"],
  ["projects/sms-2", "Transformer between two poles", SUB, "sms-vasai"],
  ["projects/msedcl-infra-2", "Tall line structures", OHL, "msedcl-infra"],
  ["projects/Cap-2", "Distribution boards on the wall", PAN],
  ["projects/Iljin-Shirwal-3", "Cable trays seen from below", CAB, "iljin-kesurdi"],
  ["projects/dc-5", "Open panel with its breaker", PAN, "dct-global"],
  ["projects/sms-3", "Two-pole line structure", OHL],
  ["projects/HITE-4", "Row of floor-standing panels", PAN, "white-hills"],
  ["projects/Cap-3", "Perforated tray along a wall", CAB, "capgemini-hinjewadi"],
  ["projects/Stani-1", "Outdoor panel with cable chamber", PAN, "stani-enterprises"],
  ["projects/Prakash-1", "Four-leg pole structure", OHL, "prakash-ratnagiri"],
  ["projects/Flip-1", "Wall boxes with their conduits", PAN, "flip-spaces"],
  ["projects/SHANTI-3", "Fused service box", PAN, "shanti-construction"],
  ["projects/ts-2", "Line across open ground", OHL],
  ["projects/Flip-2", "LT panel with feeder switches", PAN],
  ["projects/MERLIN-LT-3", "Breaker in its enclosure", PAN, "merlin-bhingarwala"],
  ["projects/Iljin-Shirwal-2", "Single pole with its insulators", OHL],
  ["projects/SHANTI-2", "Energy meter in its case", PAN, "shanti-construction"],
];

export const SHOTS: Shot[] = ROWS.map(([file, title, kind, slug, big]) => {
  const p = slug ? projectBySlug(slug) : undefined;
  if (slug && !p) throw new Error(`gallery: no project "${slug}"`);
  return { src: `/${file}.jpg`, title, kind, big, client: p?.client, place: p?.place, href: p && `/projects/${p.slug}` };
});

// The opening: photo, where it hangs (x in vw and y in svh from the centre, at full size) and its shape. First is nearest.
export type Flying = { shot: number; x: number; y: number; w: number; r: number };
const at = (file: string) => { const i = ROWS.findIndex((r) => r[0].endsWith(`/${file}`)); if (i < 0) throw new Error(`gallery: no photo "${file}"`); return i; };
export const FLIGHT: Flying[] = ([
  ["switchyard", 21, -9, 34, 1.5], ["EVIO-3", -27, -21, 24, 1.25], ["Walchandnagar-1", 30, 34, 23, 1.3],
  ["Iljin-3", -8, -40, 21, 0.85], ["about-18-1", -34, 22, 33, 1.5], ["Shri-2", 33, -36, 24, 1.2],
  ["tata-2", 14, 42, 24, 1.15], ["dc-2", -37, -30, 24, 1], ["EVIO-6", 37, 12, 25, 1.2],
  ["Linear-3", -17, 44, 22, 0.9], ["yard-control-room", 13, -42, 31, 1.3], ["tata-3", -39, 6, 22, 1],
  ["MERLIN-LT-2", 34, 40, 23, 1.1], ["sms-1", -24, -42, 23, 1], ["bus-duct", 36, -16, 32, 1.35],
  ["Aryan-3", -33, 34, 24, 1.15], ["HITE-1", 9, 43, 25, 1.25], ["jyoti-1", -36, -18, 22, 0.9],
  ["Orbittal-Electromech-2", 34, -40, 24, 1.2], ["services-5-15", -30, 26, 32, 1.4], ["Accurate-1", 37, 20, 21, 0.85],
  ["India-Bulls-3", -13, -42, 23, 1.05], ["Shri-1", 26, -26, 25, 1.2], ["services-5-12", -27, 14, 31, 1.35],
] as [string, number, number, number, number][]).map(([f, x, y, w, r]) => ({ shot: at(f), x, y, w, r }));

export const GALLERY = {
  title: "Our electrical work in photos",
  statement: "The switchyards, transformers, panels, cable runs and overhead lines we work on.",
};
