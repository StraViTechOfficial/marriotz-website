// Checks what search engines read on every page. Plain fetch, no browser; about 20 seconds. Exit code 1 on any FAIL.
// Use: node tools/seo-check.cjs            the dev server, which must be closed to search engines
//      BASE=https://marriotz.com LIVE=1 node tools/seo-check.cjs     after launch: must be open
// FAIL = must be fixed. note = worth a look.
const BASE = (process.env.BASE || "http://localhost:8090").replace(/\/$/, "");
const SITE = (process.env.SITE || "https://marriotz.com").replace(/\/$/, "");
const LIVE = process.env.LIVE === "1";
const MAX = +process.env.MAX || (BASE.includes("localhost") ? 3 : 12); // requests at once: the dev server is shared, go easy
const PUBLIC = 53; // Home, 8 main pages, 4 services, 40 projects
const fails = [], notes = [];
const fail = (p, m) => fails.push(`FAIL ${p}: ${m}`), note = (p, m) => notes.push(`note ${p}: ${m}`);

const get = async (path, method = "GET") => {
  for (let t = 0; ; t++) {
    try {
      const r = await fetch(path.startsWith("http") ? path : BASE + path, { method, redirect: "manual", signal: AbortSignal.timeout(40000), headers: { "user-agent": "seo-check" } });
      // a 500 on the dev server is mostly a file being saved half way: wait once
      if (r.status >= 500 && !t) { await new Promise((ok) => setTimeout(ok, 6000)); continue; }
      return r;
    }
    catch (e) { if (t) return { status: 0, headers: new Headers(), text: async () => "", json: async () => ({}) }; }
  }
};
const pool = async (list, fn, n = 8) => { const q = [...list]; await Promise.all(Array.from({ length: Math.min(n, MAX) }, async () => { while (q.length) await fn(q.shift()); })); };
const decode = (s) => s.replace(/&(?:#x([0-9a-f]+)|#(\d+)|(amp|lt|gt|quot|apos|nbsp));/gi, (_, h, d, n) => (h ? String.fromCodePoint(parseInt(h, 16)) : d ? String.fromCodePoint(+d) : { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " }[n.toLowerCase()]));
const attr = (tag, name) => { const m = tag.match(new RegExp(`\\s${name}(?:="([^"]*)"|(?=[\\s/>]))`, "i")); return m ? decode(m[1] ?? "") : undefined; };
const text = (html) => decode(html.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
const metaOf = (html, key) => { const t = (html.match(/<meta\b[^>]*>/gi) || []).find((x) => attr(x, "name") === key || attr(x, "property") === key); return t && attr(t, "content"); };
const pathOf = (url) => url.slice(SITE.length) || "/";

(async () => {
  const t0 = Date.now();
  // robots.txt and sitemap
  const robots = await (await get("/robots.txt")).text();
  if (/^disallow:\s*\/\s*$/im.test(robots)) fail("/robots.txt", "blocks the whole site");
  if (LIVE !== new RegExp(`^sitemap: ${SITE}/sitemap.xml`, "im").test(robots)) fail("/robots.txt", LIVE ? "does not name the sitemap" : "names the sitemap before launch");
  const mapRes = await get("/sitemap.xml"), xml = await mapRes.text();
  if (mapRes.status !== 200) fail("/sitemap.xml", `status ${mapRes.status}`);
  const entries = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => m[1]);
  const urls = entries.map((e) => decode(e.match(/<loc>([^<]*)/)[1]));
  const photos = new Set([...xml.matchAll(/<image:loc>([^<]*)/g)].map((m) => decode(m[1])));
  if (urls.length !== PUBLIC) fail("/sitemap.xml", `${urls.length} pages, expected ${PUBLIC}`);
  if (new Set(urls).size !== urls.length) fail("/sitemap.xml", "lists a page twice");
  for (const u of [...urls, ...photos]) if (!u.startsWith(SITE)) fail("/sitemap.xml", `foreign address ${u}`);
  entries.forEach((e, i) => { const d = e.match(/<lastmod>([^<]*)/)?.[1]; if (!d || new Date(d) > new Date()) fail("/sitemap.xml", `lastmod "${d}" for ${urls[i]}`); });

  // pages
  if ((await get("/")).status === 0) { console.log(`FAIL ${BASE} does not answer`); process.exit(1); }
  const seen = { title: new Map(), description: new Map(), h1: new Map() };
  const links = new Map(), files = new Set([...photos].map(pathOf)), ids = new Map(), linkedFrom = new Map();
  await pool(urls.map(pathOf), async (p) => {
    const res = await get(p);
    if (res.status !== 200) return fail(p, `status ${res.status}`);
    // React streams hidden copies and scripts: read the page without its scripts
    const raw = await res.text(), html = raw.replace(/<(script|style|template)\b[\s\S]*?<\/\1>/gi, (m) => (/^<script[^>]*ld\+json/i.test(m) ? m : "")), body = html.slice(html.indexOf("<body"));
    ids.set(p, new Set([...body.matchAll(/\sid="([^"]*)"/g)].map((m) => decode(m[1]))));

    const titles = html.match(/<title>[^<]*<\/title>/g) || [], title = text(titles[0] || ""), desc = metaOf(html, "description") || "";
    if (titles.length !== 1) fail(p, `${titles.length} title tags`);
    if (title.length > 60) (title.length > 65 ? fail : note)(p, `title is ${title.length} characters: ${title}`);
    if (!/\bMarriotz\b/.test(title)) fail(p, "title lacks Marriotz");
    if (desc.length < 120 || desc.length > 155) (desc.length < 100 || desc.length > 165 ? fail : note)(p, `description is ${desc.length} characters`);

    const canon = (html.match(/<link\b[^>]*rel="canonical"[^>]*>/gi) || []).map((t) => attr(t, "href"));
    if (canon.length !== 1 || (canon[0].replace(/\/$/, "") !== (SITE + p).replace(/\/$/, ""))) fail(p, `canonical is ${canon.join(", ") || "missing"}`);
    const rm = metaOf(html, "robots") || "", rh = res.headers.get("x-robots-tag") || "";
    if (LIVE ? /noindex/.test(rm + rh) : !(/noindex/.test(rm) && /noindex/.test(rh))) fail(p, `robots meta "${rm}", header "${rh}"`);

    for (const k of ["og:title", "og:description", "og:url", "og:image", "og:image:alt", "og:site_name", "twitter:card", "twitter:image"]) if (!metaOf(html, k)) fail(p, `${k} missing`);
    const og = metaOf(html, "og:image"); if (og?.startsWith(SITE)) files.add(pathOf(og)); else fail(p, `og:image is ${og}`);

    // structured data
    const nodes = [];
    for (const m of html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) try { nodes.push(...JSON.parse(m[1])["@graph"]); } catch (e) { fail(p, `JSON-LD does not parse: ${e.message}`); }
    const has = (t) => nodes.filter((n) => n["@type"] === t);
    const all = text(body.replace(/<script[\s\S]*?<\/script>/gi, ""));
    for (const t of ["Electrician", "WebSite", ...(p === "/" ? [] : ["BreadcrumbList"]), ...(p.startsWith("/services/") ? ["Service", "FAQPage"] : [])]) if (has(t).length !== 1) fail(p, `${has(t).length} ${t} in JSON-LD`);
    if (nodes.filter((n) => n.url === SITE + (p === "/" ? "" : p) && /Page$|Gallery$/.test(n["@type"])).length !== 1) fail(p, "no page node in JSON-LD");
    for (const f of has("FAQPage")) for (const q of f.mainEntity) if (!all.includes(q.name.replace(/\s+/g, " ")) || !all.includes(q.acceptedAnswer.text.replace(/\s+/g, " "))) fail(p, `FAQ in JSON-LD is not on the page: ${q.name}`);
    const known = new Set(nodes.map((n) => n["@id"]));
    JSON.stringify(nodes, (k, v) => { if (v && typeof v === "object" && Object.keys(v).length === 1 && v["@id"] && !known.has(v["@id"])) fail(p, `JSON-LD points to nothing: ${v["@id"]}`); return v; });
    for (const b of has("BreadcrumbList")) for (const i of b.itemListElement) if (!urls.some((u) => u === i.item)) fail(p, `breadcrumb to ${i.item}`);

    // headings, pictures, links
    const heads = [...body.matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi)].map((m) => ({ n: +m[1], t: text(m[2]) }));
    const h1 = heads.filter((h) => h.n === 1);
    if (h1.length !== 1) fail(p, `${h1.length} h1`);
    heads.forEach((h, i) => { if (!h.t) fail(p, `empty h${h.n}`); if (i && h.n > heads[i - 1].n + 1) fail(p, `h${heads[i - 1].n} "${heads[i - 1].t}" is followed by h${h.n} "${h.t}"`); });
    if (heads[0] && heads[0].n !== 1) note(p, `first heading is h${heads[0].n} "${heads[0].t}"`);
    for (const img of body.match(/<img\b[^>]*>/gi) || []) if (attr(img, "alt") === undefined) fail(p, `picture without alt: ${attr(img, "src")?.slice(0, 80)}`);
    for (const m of body.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)) {
      const href = attr(` ${m[1]}>`, "href");
      const alt = (m[2].match(/<img\b[^>]*>/gi) || []).map((x) => attr(x, "alt") || "").join(" "), label = attr(` ${m[1]}>`, "aria-label") || text(m[2]) || alt.trim() || text((m[2].match(/<title>[\s\S]*?<\/title>/) || [""])[0]);
      if (href === undefined) { note(p, `link without an address: "${label}"`); continue; }
      if (href === "" || href === "#") fail(p, `link goes nowhere: "${label}"`);
      if (attr(` ${m[1]}>`, "aria-hidden") === "true") continue; // a second, silent way to press something already linked in words
      if (!label) fail(p, `link without words: ${href}`);
      if (/^(click here|read more|more|here|link)$/i.test(label)) note(p, `link says only "${label}": ${href}`);
      if (/^[/#]/.test(href)) { const u = new URL(href, BASE + p); const to = decodeURI(u.pathname); if (!links.has(to + u.hash)) links.set(to + u.hash, p); if (to !== p) linkedFrom.set(to, (linkedFrom.get(to) || new Set()).add(p)); }
    }
    for (const [k, v] of [["title", title], ["description", desc], ["h1", h1[0]?.t]]) { if (seen[k].has(v)) fail(p, `same ${k} as ${seen[k].get(v)}`); else seen[k].set(v, p); }
  });

  // every internal link, every photo in the sitemap, every share image
  const pages = new Set(urls.map(pathOf)), others = new Set();
  for (const [l, from] of links) { const [to, hash] = l.split("#"); if (!pages.has(to)) others.add(to); else if (hash && !ids.get(to)?.has(decodeURIComponent(hash))) note(from, `link to ${l}: no such place on the page`); }
  await pool([...others], async (p) => { const r = await get(p); if (r.status !== 200) fail(p, `linked from ${[...linkedFrom.get(p) || []][0]}, status ${r.status}`); }, 12);
  await pool([...files], async (p) => { const r = await get(p, "HEAD"); if (r.status !== 200 || !/^image\//.test(r.headers.get("content-type") || "")) fail(p, `photo: status ${r.status}`); }, 24);
  for (const p of pages) { const n = linkedFrom.get(p)?.size || 0; if (!n) fail(p, "no page links to it"); else if (n < 2) note(p, "only one page links to it"); }

  // addresses outside the sitemap
  const old = { "/About%20Us": "/about", "/About%20Us.html": "/about", "/Our%20Team": "/about", "/Our%20Team.html": "/about", "/Projects": "/projects", "/Projects.html": "/projects", "/Services": "/services", "/Services.html": "/services",
    "/Testimonial": "/clients", "/Testimonial.html": "/clients", "/Contact": "/contact", "/Contact.html": "/contact", "/contact.html": "/contact", "/index.html": "/", "/home": "/", "/home.html": "/", "/privacy-policy.html": "/privacy-policy" };
  await pool(Object.entries(old), async ([from, to]) => { const r = await get(from), l = r.headers.get("location"); if (r.status !== 308 || new URL(l, BASE).pathname !== to) fail(from, `status ${r.status}, goes to ${l}`); });
  const miss = await get("/no-such-page"); if (miss.status !== 404) fail("/no-such-page", `status ${miss.status}`);
  const missP = await get("/projects/no-such-project"); if (missP.status !== 404) fail("/projects/no-such-project", `status ${missP.status}`);
  const od = await get("/oldhome"); if (od.status !== 404) fail("/oldhome", "the old draft is back");
  const view = await (await get("/projects?view=map")).text(); if (!view.includes(`rel="canonical" href="${SITE}/projects"`)) fail("/projects?view=map", "canonical is not /projects");
  const man = await get("/manifest.webmanifest"); if (man.status !== 200) fail("/manifest.webmanifest", `status ${man.status}`); else for (const i of (await man.json()).icons) if ((await get(i.src)).status !== 200) fail("/manifest.webmanifest", `icon ${i.src}`);

  console.log([...notes.sort(), ...fails.sort()].join("\n"));
  console.log(`\n${urls.length} pages, ${links.size} internal links, ${files.size} pictures, ${Object.keys(old).length} old addresses, ${((Date.now() - t0) / 1000).toFixed(0)} s, expected ${LIVE ? "OPEN" : "CLOSED"} to search engines`);
  console.log(fails.length ? `${fails.length} FAIL, ${notes.length} notes` : `PASS, ${notes.length} notes`);
  process.exit(fails.length ? 1 : 0);
})();
