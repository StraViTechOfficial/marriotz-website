// The Home film ends on the MEEP logo. On tall screens (phones, tablets held upright, a phone showing the desktop site) the logo must be
// whole and clear of the words. Measured from the picture's box, which the film shares. Laptops: left as the founder wants them (25 Dec 2026).
// Use: tools/phone.sh hero-gap-test.cjs     The logo's box in the 1920 x 1080 film was read off his film.
const { launch, BASE, pool } = require("./kit.cjs");
const BOX = [991, 1773, 371, 710], NEED = 40;
const SIZES = [[980, 1900], [980, 2120], [980, 1740], [1024, 1366], [1200, 1920], [900, 1100], [1000, 1010], [820, 1180], [768, 1024], [600, 900], [430, 930], [390, 780], [375, 667], [320, 640]];
(async () => {
  const b = await launch(); let bad = 0;
  await pool(SIZES.map(([w, h]) => async () => {
    const c = await b.newContext({ viewport: { width: w, height: h }, reducedMotion: "reduce" }), g = await c.newPage(); await g.goto(BASE + "/", { waitUntil: "load", timeout: 60000 }); await g.waitForTimeout(300);
    const r = await g.evaluate(({ box, need }) => {
      const i = document.querySelector("section picture img"), f = i.getBoundingClientRect(), k = Math.max(f.width / 1920, f.height / 1080), [ox, oy] = getComputedStyle(i).objectPosition.split(" ").map(parseFloat);
      const X = f.left + (f.width - 1920 * k) * ox / 100, Y = f.top + (f.height - 1080 * k) * oy / 100, L = { l: X + box[0] * k, r: X + box[1] * k, t: Y + box[2] * k, b: Y + box[3] * k };
      const gap = (e) => { const g = document.createRange(); g.selectNodeContents(e); const q = [...g.getClientRects()]; return Math.round(Math.max(L.l - Math.max(...q.map((a) => a.right)), Math.min(...q.map((a) => a.top)) - L.b)); };
      const pick = document.querySelector("section ul").getBoundingClientRect(), bar = document.querySelector("header").getBoundingClientRect().bottom;
      return { headline: gap(document.querySelector("h1")), text: gap(document.querySelector("h1 + p")), photos: pick.height ? Math.round(Math.max(pick.top - L.b, L.l - pick.right)) : null, header: Math.round(L.t - bar), rightEdge: Math.round(innerWidth - L.r), leftEdge: Math.round(L.l), button: Math.round(innerHeight - document.querySelector('section a[href="/contact"]').getBoundingClientRect().bottom) };
    }, { box: BOX, need: NEED });
    const ok = r.headline >= NEED && r.text >= NEED && (r.photos === null || r.photos >= NEED) && r.header >= 15 && r.rightEdge >= 15 && r.leftEdge >= 15 && (r.button >= 0 || h < 700);
    if (!ok) bad++; console.log(ok ? "PASS" : "FAIL", `${w}x${h}`, JSON.stringify(r)); await c.close();
  }), 4);
  await b.close(); console.log(bad ? `${bad} FAIL` : "ALL PASS"); process.exit(bad ? 1 : 0);
})().catch((e) => { console.log(String(e).slice(0, 500)); process.exit(1); });
