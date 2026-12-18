// Client logos for the marquee: public/clients/<name>.webp, from the client's own files in source/images.
// Near-white is pushed to white so old JPEG backgrounds do not show on the white band. Prints the list for src/content/clients.ts.
import sharp from "sharp";
const NAMES = ["Tata Communications", "Sharayu Toyota", "Tech Mahindra", "Iljin India", "Nipro", "Capgemini", "BVG", "Khed City", "Mahavitaran (MSEDCL)", "Accurate", "Ahura", "Flip Spaces", "Jyoti Structures", "Madhu Electricals", "Marvel Realtors", "Orbittal", ""];
for (const [i, name] of NAMES.entries()) {
  const slug = name ? name.toLowerCase().replace(/\(.*/, "").trim().replace(/ /g, "-") : "unnamed";
  const flat = await sharp(`source/images/client-${i + 1}.png`).flatten({ background: "#fff" }).linear(1.07, 0).png().toBuffer();
  const o = await sharp(flat).trim({ background: "#fff", threshold: 14 }).resize({ height: 160, width: 420, fit: "inside", withoutEnlargement: true }).webp({ quality: 90, effort: 6 }).toFile(`public/clients/${slug}.webp`);
  // Equal area, so a wide wordmark and a round badge look the same size
  const h = Math.min(62, Math.sqrt((6400 * o.height) / o.width)), w = Math.min(150, (h * o.width) / o.height);
  console.log(`  { name: "${name}", file: "${slug}", width: ${Math.round(w)}, height: ${Math.round((w * o.height) / o.width)} }, // ${o.width}x${o.height} ${o.size}b`);
}
