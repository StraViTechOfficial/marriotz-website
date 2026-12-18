// Makes public/logo-light.webp: the client's logo for dark grounds. Only the black lettering and grey bolt change; amber is untouched.
import sharp from "sharp";
const { data, info } = await sharp("public/logo.png").ensureAlpha().raw().toBuffer({ resolveWithObject: true });
for (let i = 0; i < data.length; i += 4) {
  const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
  if (Math.max(r, g, b) - Math.min(r, g, b) > 40) continue; // amber and its edges
  const y = Math.floor(i / 4 / info.width);
  const v = y > 100 ? 255 : 190; // lettering below, bolt above
  if (r < 160) data[i] = data[i + 1] = data[i + 2] = v;
}
await sharp(data, { raw: info }).trim().webp({ lossless: true, effort: 6 }).toFile("public/logo-light.webp").then((o) => console.log(o.width, o.height));
