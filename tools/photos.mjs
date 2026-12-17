// Makes public/photos and public/clients from the originals. Run: node tools/photos.mjs
// Originals stay in source/ (internal). Where each photo comes from is listed in src/content/photos.ts.
import { existsSync, mkdirSync } from "node:fs";
import sharp from "sharp";

const CLIENT = "source/images/";
const PHOTOS = {
  switchyard: "Sliderbanner-4.jpg",
  "yard-control-room": "services-5-1.jpg",
  "cable-trench": "Iljin-Shirwal-1.jpg",
  "bus-duct": "services-5-8.jpg",
  "breaker-board": "services-5-11.jpg",
  "iljin-gate": "Iljin-1.jpg",
  "nipro-yard": "Nipro-2.jpg",
  "whitehills-transformer": "HITE-1.jpg",
  "khed-yard": "Khed-1.jpg",
  "dct-transformer": "dc-2.jpg",
  "rastapeth-dtc": "MSEDCL-Rastapeth-1.jpg",
  "hv-breaker": "services-5-13.jpg",
  "men-on-transformer": "project-services-11.JPG",
  "unloading-transformer": "tata-2.jpg",
  "cable-tray": "Cap-1.jpg",
  "yard-from-above": "outside/yard-from-above.jpg",
};

mkdirSync("public/photos", { recursive: true });
mkdirSync("public/clients", { recursive: true });
for (const [name, file] of Object.entries(PHOTOS)) {
  if (!existsSync(CLIENT + file)) {
    console.log("MISSING", file);
    continue;
  }
  const made = await sharp(CLIENT + file).rotate().resize({ width: 2880, withoutEnlargement: true }).jpeg({ quality: 84, mozjpeg: true }).toFile(`public/photos/${name}.jpg`);
  console.log(name, `${made.width}x${made.height}`, `${Math.round(made.size / 1024)} KB`);
}
for (let i = 1; i <= 17; i++) {
  await sharp(`${CLIENT}client-${i}.png`).flatten({ background: "#fff" }).trim({ threshold: 12 })
    .resize({ height: 160, width: 420, fit: "inside", withoutEnlargement: true }).png().toFile(`public/clients/${i}.png`);
}
