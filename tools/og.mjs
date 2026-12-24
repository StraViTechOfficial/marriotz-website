// Makes the share images (what WhatsApp, LinkedIn and Google show for a link) in public/og: 1200 x 630, one per main page and
// service page, and one per project that has a photo known to be its own (content/m/seo.ts, projectShot).
// Run again after a title, a share photo or a project changes: tools/phone.sh /<this folder>/og.mjs
import { createRequire, registerHooks } from "node:module";
import { mkdirSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
registerHooks({ resolve: (s, c, next) => { try { return next(s, c); } catch (e) { if (/^\.\.?\//.test(s)) return next(`${s}.ts`, c); throw e; } } });
const { PAGES, SERVICE_SEO, serviceTitle, projectShot, ogName } = await import(`${root}/src/content/m/seo.ts`);
const { PROJECTS } = await import(`${root}/src/content/m/projects.ts`);
const { launch } = createRequire(import.meta.url)("./kit.cjs");

const b64 = (file) => readFileSync(`${root}/${file}`).toString("base64");
const font = b64("src/fonts/mona-sans.woff2");
const logo = b64("public/logo-bar-white.webp");
const jobs = [
  ...Object.entries(PAGES).map(([path, p]) => ({ name: ogName(path), photo: p.photo, title: p.title.replace(/^Marriotz \| /, "") })),
  ...Object.entries(SERVICE_SEO).map(([slug, s]) => ({ name: ogName(`/services/${slug}`), photo: s.photo, title: serviceTitle(slug) })),
  ...PROJECTS.flatMap((p) => { const photo = projectShot(p); return photo ? [{ name: ogName(`/projects/${p.slug}`), photo, title: p.title, line: p.place }] : []; }),
];
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const html = (j) => `<!doctype html><style>
@font-face{font-family:Mona;src:url(data:font/woff2;base64,${font});font-weight:200 900;font-stretch:75% 125%}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;display:grid;grid-template-columns:600px 600px;background:#171a1c;color:#fff;font-family:Mona,Arial}
div{display:flex;flex-direction:column;padding:56px 48px 52px 60px}
.logo{width:250px}
h1{margin-top:auto;font-size:62px;line-height:1.04;font-weight:650;font-stretch:80%;letter-spacing:-.01em;text-wrap:balance}
p{margin-top:24px;font-size:27px;color:#c9cbc8}
.photo{width:600px;height:630px;object-fit:cover}
</style><div><img class="logo" src="data:image/webp;base64,${logo}"><h1>${esc(j.title)}</h1><p>${esc(j.line ?? "marriotz.com")}</p></div><img class="photo" src="data:image/jpeg;base64,${b64(`public${j.photo}`)}">`;

const out = `${root}/public/og`;
mkdirSync(out, { recursive: true });
for (const f of readdirSync(out)) if (!jobs.some((j) => `${j.name}.jpg` === f)) rmSync(`${out}/${f}`);
const browser = await launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const j of jobs) {
  await page.setContent(html(j));
  await page.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map((i) => i.decode())]));
  await page.screenshot({ path: `${out}/${j.name}.jpg`, type: "jpeg", quality: 84 });
}
await browser.close();
console.log(`${jobs.length} share images in public/og`);
