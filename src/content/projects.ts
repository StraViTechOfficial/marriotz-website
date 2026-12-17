import { photos, type Photo } from "./photos";

// Facts as marriotz.com states them. Six chosen projects; the full list comes with the Projects page.
export type Project = { slug: string; client: string; place: string; voltage: string; capacity?: string; work: string; photo: Photo };

export const projects: Project[] = [
  { slug: "iljin", client: "Iljin Global India", place: "Kesurdi MIDC, Satara", voltage: "22 to 132 kV", capacity: "16 MVA", work: "Voltage upgrade with part of the tower line and substation", photo: photos.iljinGate },
  { slug: "nipro", client: "Nipro India", place: "Shirwal", voltage: "132 kV", work: "Tower line, bay extension and charging permission", photo: photos.niproYard },
  { slug: "white-hills", client: "White Hills", place: "In progress", voltage: "22/0.433 kV", capacity: "4,000 kVA", work: "RMUs, VCB panels, transformers and a 6,300 A bus duct", photo: photos.whiteHills },
  { slug: "khed-sez", client: "Khed Economic Infrastructure", place: "Rajgurunagar, Pune", voltage: "33/11 kV", capacity: "20 MVA", work: "Two substations, their bays and a 33 kV overhead line", photo: photos.khedYard },
  { slug: "dct", client: "DC&T Global", place: "In progress", voltage: "11/0.433 kV", capacity: "2,000 kVA", work: "Incoming supply and full electrification of a container data centre", photo: photos.dctTransformer },
  { slug: "msedcl-rastapeth", client: "MSEDCL Rastapeth", place: "Pune", voltage: "HT and LT", work: "Transformer centres, and overhead lines moved underground", photo: photos.rastapeth },
];
