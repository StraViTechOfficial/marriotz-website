// Makes the browser-tab icons from the client's logo: its amber "M" on the site's dark ground.
// src/app/icon.png (tab) and src/app/apple-icon.png (phone home screen); Next serves both by file name.
import sharp from "sharp";
const M = { left: 46, top: 0, width: 85, height: 94 }; // the first letter of MEEP in public/logo.png
const make = async (size, pad, radius, out) => {
  const inner = size - pad * 2;
  const m = await sharp("public/logo.png").extract(M).resize(inner, inner, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  const ground = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${radius}" fill="#171a1c"/></svg>`);
  await sharp(ground).composite([{ input: m, left: pad, top: pad }]).png().toFile(out);
};
await make(256, 40, 48, "src/app/icon.png");
await make(180, 30, 0, "src/app/apple-icon.png"); // iOS rounds the corners itself
