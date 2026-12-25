// Clients page (v3, 19 Dec 2026). Built from marriotz.com: the 17 logos (src/content/clients.ts), the
// projects (projects.ts, client and main contractor as the old site names them) and the six testimonials.
// Each logo links to the projects done for or through that firm; the mapping is ours, from the project texts.
// The unnamed logo stays out until the client names it. Permission to show every logo: client to confirm.
import { clients } from "@/content/clients";
import { PROJECTS, type Project } from "./projects";

type Logo = { name: string; file: string; width: number; height: number; role: string; projects: string[] };

const WORK: Record<string, { role: string; projects: string[] }> = {
  "tata-communications": { role: "Client", projects: ["tata-communications"] },
  nipro: { role: "Client", projects: ["nipro-shirwal", "evio-cummins-nipro"] },
  mahavitaran: { role: "Utility client", projects: ["msedcl-lavasa", "sms-vasai", "jyoti-nagar-road", "accurate-ambernath", "linear-mulshi", "prakash-ratnagiri", "msedcl-rastapeth", "msedcl-infra"] },
  capgemini: { role: "Client", projects: ["capgemini-hinjewadi"] },
  "sharayu-toyota": { role: "Client", projects: ["sharayu-toyota"] },
  "iljin-india": { role: "Client", projects: ["iljin-kesurdi"] },
  "tech-mahindra": { role: "Client", projects: ["tech-mahindra"] },
  "khed-city": { role: "Client", projects: ["khed-sez"] },
  "jyoti-structures": { role: "Main contractor", projects: ["jyoti-nagar-road"] },
  bvg: { role: "Client", projects: ["bvg-india"] },
  ahura: { role: "Client", projects: ["ahura-punawale"] },
  "flip-spaces": { role: "Client", projects: ["flip-spaces"] },
  accurate: { role: "Main contractor", projects: ["accurate-ambernath"] },
  "marvel-realtors": { role: "Client", projects: ["marvel-viman-nagar"] },
  orbittal: { role: "Client and main contractor", projects: ["orbittal-electromech", "tata-communications"] },
  "madhu-electricals": { role: "Main contractor", projects: ["tech-mahindra", "dy-power-chakan"] },
};

// Added by the founder on 25 Dec 2026, logos from each company's own site. Belding is the parent of DC&T Global (its logo
// says so), so it links to that project. TCC Concept has no project named yet: its logo is not a link.
const ADDED: Logo[] = [
  { name: "EFC", file: "efc", width: 150, height: 33, role: "Client", projects: ["md-india-mundhwa", "efc-limited"] },
  { name: "Belding India", file: "belding", width: 150, height: 40, role: "Parent company of DC&T Global", projects: ["dct-global"] },
  { name: "TCC Concept", file: "tcc-concept", width: 106, height: 61, role: "Client", projects: [] },
];
export const LOGOS: Logo[] = [...clients.filter((c) => c.name && WORK[c.file]).map((c) => ({ ...c, ...WORK[c.file] })), ...ADDED];

// The moving rows on the Clients page, in the order they pass; LogoRows.tsx cuts the list into rows. Wide and tall logos alternate.
const ORDER = ["tata-communications", "nipro", "efc", "mahavitaran", "capgemini", "sharayu-toyota", "iljin-india", "tech-mahindra", "khed-city", "belding",
  "ahura", "jyoti-structures", "bvg", "flip-spaces", "accurate", "marvel-realtors", "tcc-concept", "madhu-electricals", "orbittal"];
export const ROW_LOGOS = ORDER.map((file) => {
  const { name, width, height, projects } = LOGOS.find((l) => l.file === file)!;
  return { name, file, width, height, href: file === "mahavitaran" ? "/projects?sector=Utility" : projects[0] && `/projects/${projects[0]}` };
});

// The directory: every client named on the project list, grouped by sector. MSEDCL's divisions are one client.
const ownerOf = (p: Project) => (/MSEDCL/.test(p.client) ? "MSEDCL (Mahavitaran)" : p.client.replace(/ for MSEDCL$/, ""));
export type Entry = { name: string; sector: Project["category"]; projects: { slug: string; title: string; place: string }[] };
const byName = new Map<string, Entry>();
for (const p of PROJECTS) {
  const name = ownerOf(p);
  const e = byName.get(name) ?? { name, sector: p.category, projects: [] };
  e.projects.push({ slug: p.slug, title: p.title, place: p.place });
  byName.set(name, e);
}
export const SECTORS = ["Industrial", "Commercial", "Residential", "Utility", "Infrastructure", "Renewable"] as const; // this order balances the three columns
export const DIRECTORY = SECTORS.map((sector) => ({
  sector,
  entries: [...byName.values()].filter((e) => e.sector === sector).sort((a, b) => b.projects.length - a.projects.length || a.name.localeCompare(b.name)),
})).filter((g) => g.entries.length);
export const CLIENT_COUNT = byName.size;

// SEED: marriotz.com has no intro text for its clients (docs/seeded/about-quality-clients.md)
export const CLIENTS_HEAD = {
  title: "Our clients: industry, utilities and buildings",
  lead: "Marriotz is an industrial and commercial electrical contractor for factories, IT offices, builders, hotels and MSEDCL. 45+ clients served so far, including Tata Communications, Capgemini and Nipro.",
  photo: { src: "/photos/iljin-gate.jpg", alt: "Marigold garland on the gate of a newly finished substation, with the yard behind" },
};
