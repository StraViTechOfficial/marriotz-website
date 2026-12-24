// Prints every file under src, and photo in the old page folders, that Home, the services pages and the 404 page do not use (follows their imports).
// Used by tools/pages.sh. While unlocked, the routes that would be hidden count as hidden.
import { readFileSync, readdirSync, statSync, existsSync } from "fs";
import { join, dirname, normalize, relative } from "path";
const R = process.cwd(), S = join(R, "src"), walk = (d) => readdirSync(d).flatMap((n) => { const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : [p]; });
const all = walk(S), shown = /^src\/app\/([^/]+\.(tsx?|css|ico|png|svg)|\(site\)\/([^/]+\.(tsx?|css)|services\/.*|about\/.*|projects\/.*))$/;
const find = (from, i) => {
  const b = i.startsWith("@/") ? join(S, i.slice(2)) : i.startsWith(".") ? normalize(join(dirname(from), i)) : null;
  return b && ["", ".tsx", ".ts", "/index.tsx", "/index.ts"].map((x) => b + x).find((p) => existsSync(p) && statSync(p).isFile());
};
const seen = new Set(), todo = all.filter((f) => shown.test(relative(R, f)));
while (todo.length) {
  const f = todo.pop(); if (seen.has(f)) continue; seen.add(f);
  if (!/\.(tsx?|css)$/.test(f)) continue;
  for (const m of readFileSync(f, "utf8").matchAll(/(?:from\s+|import\s*\(?\s*|src:\s*|url\(\s*)["']([^"']+)["']/g)) { const p = find(f, m[1]); if (p) todo.push(p); }
}
const keep = /\.(txt|d\.ts)$/; // licences and type files stay
// Photo folders made for the hidden pages: a photo counts as hidden unless visible code names it
const code = [...seen].filter((f) => /\.(tsx?|css)$/.test(f)).map((f) => readFileSync(f, "utf8")).join("\n"), P = join(R, "public");
const photos = ["about", "clients", "quality", "projects"].map((d) => join(P, "img", d)).filter(existsSync).flatMap(walk).filter((f) => !code.includes("/" + relative(P, f)));
console.log([...all.filter((f) => !seen.has(f) && !keep.test(f)), ...photos].map((f) => relative(R, f)).sort().join("\n"));
