import { DISTRICTS, OUTLINE, SIZE } from "@/content/m/maharashtra";
import { PROJECTS, districtOf, servicesOf } from "@/content/m/projects";
import { SERVICES } from "@/content/m/services";
import { ProjectExplorer, type Row } from "./ProjectExplorer";
import sh from "./shared.module.css";
import s from "./Reach.module.css";

// The project explorer (on /projects since 19 Dec; the Home section Reach() is no longer placed): a flat district map of Maharashtra beside the full project list, filtered together
// by district, sector, status and service. The map outlines are drawn here on the server and handed to the
// explorer as children, so their path data is not sent again as script. Filters live in the URL
// (?district=&sector=&status=&work=); the service cards link to /projects?work=<service>#project-map.
// Without JS: the whole list and the map with every count.
const ROWS: Row[] = PROJECTS.map((p) => ({
  slug: p.slug, title: p.title, client: p.client, place: p.place, district: districtOf(p), sector: p.category,
  status: p.status, voltage: p.voltage, photo: p.photos[0], photos: p.photos.length, work: p.work, services: servicesOf(p),
}));
const COUNT: Record<string, number> = {};
for (const r of ROWS) if (r.district) COUNT[r.district] = (COUNT[r.district] ?? 0) + 1;
// Where each district's tag sits: the coast districts' tags out in the sea to the west, the rest to the east.
// [x, y] of the tag's anchor in map units; side "w" means the tag ends at x, "e" that it starts there.
const TAGS: Record<string, [number, number, "w" | "e"]> = {
  Palghar: [-24, 180, "w"], Thane: [-24, 236, "w"], Mumbai: [-24, 292, "w"], Raigad: [-24, 372, "w"], Ratnagiri: [-24, 478, "w"],
  Pune: [215, 306, "e"], Satara: [232, 486, "e"], Akola: [470, 66, "e"],
};
const PINS = DISTRICTS.filter((d) => COUNT[d.name]).map((d) => ({ name: d.name, x: d.x, y: d.y, tag: TAGS[d.name] ?? [d.x + 30, d.y - 30, "e"] as [number, number, "w" | "e"] }));
const SHORT: Record<string, string> = {
  "turnkey-electrical-projects": "Turnkey electrification",
  "ehv-substations-and-lines": "Substations & lines",
  "panels-bus-duct-automation": "Panels & bus duct",
  "approvals-and-liaisoning": "Approvals & liaisoning",
};
const WORKS = SERVICES.map((sv) => ({ slug: sv.slug, label: SHORT[sv.slug] ?? sv.title }));
const level = (n = 0) => (n === 0 ? 0 : n === 1 ? 1 : n < 5 ? 2 : 3);

/** The explorer with the map outlines drawn on the server. Home shows the map view; /projects opens on the photo
 *  grid with the map one click away. */
export function Explorer({ views = ["map"] }: { views?: ("grid" | "map")[] }) {
  return (
    <ProjectExplorer rows={ROWS} pins={PINS} works={WORKS} size={[SIZE[0], SIZE[1]]} views={views}>
      {DISTRICTS.map((d) => <path key={d.name} d={d.d} data-district={d.name} data-level={level(COUNT[d.name])} />)}
      <path d={OUTLINE} data-outline="" />
    </ProjectExplorer>
  );
}
export const PROJECT_FIGURES = { total: ROWS.length, ongoing: ROWS.filter((r) => r.status === "Ongoing").length, districts: Object.keys(COUNT).length };

export function Reach() {
  const districts = Object.keys(COUNT).length, pinned = ROWS.filter((r) => r.district).length;
  return (
    <section id="project-map" className={`${sh.white} ${sh.pad} ${s.section}`} aria-labelledby="reach-title">
      <div className="wrap">
        <div className={s.head}>
          <h2 id="reach-title" className={sh.h2}>Projects across Maharashtra</h2>
          <p className={sh.lead}>
            {ROWS.length} projects; {pinned} of them in {districts} districts on the map, the rest without a stated town. Pick a district, a sector or a kind of work to narrow the list.
          </p>
        </div>
        <Explorer />
      </div>
    </section>
  );
}
