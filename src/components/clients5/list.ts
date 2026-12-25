// Every client by sector. Names and grouping come from DIRECTORY, facts from projects.ts.
// PHOTO: picked by eye from each project's own set (no cut-outs, watermarks, office stock or hotel rooms).
import { DIRECTORY } from "@/content/m/clients-list";
import { projectBySlug } from "@/content/m/projects";

const PHOTO: Record<string, string> = {
  "nipro-shirwal": "Nipro-2", "khed-sez": "Khed-1", "lenzing-patalganga": "Lenzing-3", "msedcl-lavasa": "MSEDCL-Rastapeth-1", "ahura-punawale": "Ahura-3", "marvel-viman-nagar": "Marvel-1",
  "ajutech-rajgurunagar": "Ajutech-3", "iljin-kesurdi": "Iljin-3", "tech-mahindra": "Mahindra-3", "flip-spaces": "Flip-1", "bramha-multicon": "Bramha-1", walchandnagar: "Walchandnagar-1",
  "ts-wind-satara": "ts-3", "eon-hadapsar": "Eon-2", "ih-engineered": "IH-3", "dy-power-chakan": "Madhu-3", "stani-enterprises": "Stani-1", "capgemini-hinjewadi": "Cap-3", "tata-communications": "tata-1",
  "sharayu-toyota": "Sharayu-2", "hyatt-pune": "Hyatt-3", "orbittal-electromech": "Orbittal-Electromech-2", "shri-mahavir-akola": "Shri-1", "evio-cummins-nipro": "EVIO-3", "india-bulls": "India-Bulls-3",
  "merlin-bhingarwala": "MERLIN-LT-2", "shanti-construction": "SHANTI-2", "sm-power-chinchwad": "sm-india-1", "bvg-india": "BVG-3", "aryan-enterprises": "Aryan-2", "efc-limited": "EFC-2", "white-hills": "HITE-1", "dct-global": "dc-2",
};
// LOGO: each company's own logo, /clients/<name>.webp. A client without an entry has no official logo we could confirm: its row shows none.
const LOGO: Record<string, string[]> = {
  "evio-cummins-nipro": ["cummins", "nipro"], "dy-power-chakan": ["dy-power"], "iljin-kesurdi": ["iljin-india"], "lenzing-patalganga": ["lenzing"],
  "nipro-shirwal": ["nipro"], "orbittal-electromech": ["orbittal"], "sm-power-chinchwad": ["sm-power"], walchandnagar: ["walchandnagar"],
  "white-hills": ["whitehills"], "capgemini-hinjewadi": ["capgemini"], "efc-limited": ["efc"], "flip-spaces": ["flip-spaces"], "hyatt-pune": ["hyatt"],
  "marvel-viman-nagar": ["marvel-realtors"], "sharayu-toyota": ["sharayu-toyota"], "tata-communications": ["tata-communications"],
  "tech-mahindra": ["tech-mahindra"], "ahura-punawale": ["ahura"], "india-bulls": ["indiabulls"], "merlin-bhingarwala": ["merlin"],
  "msedcl-lavasa": ["mahavitaran"], "bvg-india": ["bvg"], "dct-global": ["dct-global"], "khed-sez": ["khed-city"],
};
// A client with several projects gets one row: its words, and the project list filtered to its jobs
const MANY: Record<string, Pick<Row, "work" | "rating" | "place" | "href">> = {
  "msedcl-lavasa": { work: "8 projects: lines, substations and cabling", rating: "33, 22 & 11 kV", place: "Pune, Palghar, Thane, Ratnagiri", href: "/projects?sector=Utility" },
  "efc-limited": { work: "2 office projects, both under way", rating: "LT", place: "Mundhwa, Pune", href: "/projects?sector=Commercial&status=Ongoing" },
};
export type Row = { logos: string[];  name: string; work: string; rating: string; place: string; href: string; photo: string };
export const SECTOR_ROWS: { sector: string; rows: Row[] }[] = DIRECTORY.map((g) => ({
  sector: g.sector,
  rows: g.entries.map((e) => {
    const p = projectBySlug(e.projects.find((x) => PHOTO[x.slug])!.slug)!;
    return {
      logos: LOGO[p.slug] ?? [],
      name: e.name.replace(/ \(I\)| (Engineering Project )?Pvt\. Ltd\.| Ltd\.| Limited| LLP/g, ""), photo: `/projects/${PHOTO[p.slug]}.jpg`,
      href: `/projects/${p.slug}`,
      work: p.work ?? p.title,
      rating: [p.voltage, p.capacity].filter(Boolean).join(", "),
      place: p.place,
      ...(e.projects.length > 1 ? MANY[p.slug] : {}),
    };
  }),
}));
export const CONTRACTORS = [
  ["Accurate Transformers", "accurate-ambernath"], ["EVIO", "evio-cummins-nipro"], ["Jyoti Structures", "jyoti-nagar-road"], ["Linear Enterprises", "linear-mulshi"], ["Madhu Electricals & Engineering", "dy-power-chakan"],
  ["Orbittal Electromech", "tata-communications"], ["Prakash Electrical Engg. Corporation", "prakash-ratnagiri"], ["SMS Infrastructures", "sms-vasai"], ["SVA Electricals", "india-bulls"], ["Zurch Infrastructures", "nipro-shirwal"],
].map(([name, slug]) => { const p = projectBySlug(slug)!; return { name, href: `/projects/${slug}`, job: p.title }; });
