// Clients page content, laid out after adlercontracts.in/clients: a grid of logo cells, each
// showing the client's name and line of business on hover. Logos and names: src/content/clients.ts.
// Lines of business are general descriptions of each firm, not marriotz.com wording (SEED, see
// docs/seeded/about-quality-clients.md).
export const CLIENTS_BANNER = {
  title: "Our Clients",
  sub: "Utilities, factories, IT parks, builders and hotels across Maharashtra trust Marriotz with their power.",
};

export const SECTOR: Record<string, string> = {
  "tata-communications": "Telecom & data centres",
  nipro: "Medical manufacturing",
  mahavitaran: "Power utility",
  capgemini: "IT services",
  "sharayu-toyota": "Automobile dealership",
  "iljin-india": "Electrical manufacturing",
  "tech-mahindra": "IT services",
  "khed-city": "Industrial SEZ",
  "jyoti-structures": "Transmission EPC",
  bvg: "Facility services",
  ahura: "Real estate",
  "flip-spaces": "Interior design & build",
  accurate: "Transformer manufacturing",
  "marvel-realtors": "Real estate",
  orbittal: "Electromechanical",
  "madhu-electricals": "Electrical contracting",
  unnamed: "Name to be confirmed",
};

// Clients named on marriotz.com's project list but without a logo file: shown as name cells
// so the grid closes at four full rows.
export const NAMED_CLIENTS = [
  { name: "Hyatt Pune", sector: "Hospitality" },
  { name: "Lenzing Modi", sector: "Fibre manufacturing" },
  { name: "Walchandnagar Industries", sector: "Heavy engineering" },
];
