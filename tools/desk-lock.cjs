// Proves the laptop version did not change: records box, type and colour of every element at laptop sizes, then compares.
// Use: tools/phone.sh desk-lock.cjs save|check [/about ...]     Records live in tools/.desk-lock (git-ignored)
const fs = require("fs"), path = require("path");
const { pool, launch, PAGES, BASE, slug } = require("./kit.cjs");
const dir = path.join(__dirname, ".desk-lock"), SIZES = [[1345, 600], [1440, 900], [1024, 768]];
(async () => {
  const mode = process.argv[2], pages = process.argv.slice(3).length ? process.argv.slice(3) : PAGES;
  fs.mkdirSync(dir, { recursive: true });
  const b = await launch(), jobs = []; let diff = 0;
  for (const [w, h] of SIZES) for (const rm of [true, false]) {
    const c = await b.newContext({ viewport: { width: w, height: h }, reducedMotion: rm ? "reduce" : "no-preference" });
    for (const p of pages) jobs.push(async () => {
      const page = await c.newPage(); await page.goto(BASE + p, { waitUntil: "load", timeout: 90000 }); await page.waitForFunction(() => { const e = document.querySelector("main *, body *"); return e && Object.keys(e).some((k) => k.startsWith("__react")); }, null, { timeout: 30000 }); await page.waitForTimeout(mode === "save" ? 2500 : 700);
      const read = () => page.evaluate((full) => [...document.querySelectorAll(".site *, body > * *")].filter((e) => !e.closest("script,style,nextjs-portal,next-route-announcer,iframe")).map((e) => {
        const r = e.getBoundingClientRect(), s = getComputedStyle(e), cls = String(e.className.baseVal ?? e.className).split(" ")[0].replace(/^WhatsAppFloat.*/, "");
        const base = [e.tagName, cls, s.display, s.position, s.fontSize, s.lineHeight, s.padding, s.gridTemplateColumns === "none" ? "" : s.display.includes("grid") ? s.gridTemplateColumns : ""];
        const line = (full && e.tagName !== "I" ? [...base, Math.round(r.x), Math.round(r.y + scrollY), Math.round(r.width), Math.round(r.height), s.color, s.backgroundColor] : base).join("|"); return [line, !e.getClientRects().length || !!e.closest(".visually-hidden")];
      }).filter((x) => !/^(VIDEO|SOURCE|PATH|LINE|CIRCLE|RECT|G|TEXT|TSPAN|STOP|DEFS)\|/i.test(x[0])), rm);
      const file = path.join(dir, `${slug(p)}-${w}${rm ? "-rm" : ""}.json`);
      if (mode === "save") fs.writeFileSync(file, JSON.stringify((await read()).map((x) => x[0])));
      else {
        const old = JSON.parse(fs.readFileSync(file));
        const compare = (now) => {
          const bag = new Map(); old.forEach((x) => bag.set(x, (bag.get(x) || 0) + 1));
          const added = now.filter(([x]) => { const n = bag.get(x) || 0; if (n) { bag.set(x, n - 1); return false; } return true; });
          // elements added for phones only (hidden on laptops) are fine
          return { gone: [...bag].filter(([, n]) => n > 0).map(([x]) => x), real: added.filter(([, hidden]) => !hidden).map(([x]) => x) };
        };
        let r = compare(await read());
        for (let k = 0; k < 3 && r.gone.length + r.real.length; k++) { await page.waitForTimeout(1500); r = compare(await read()); } // still settling, or a real change?
        const { gone, real } = r;
        if (real.length + gone.length) { diff++; console.log(`CHANGED ${p} @${w}${rm ? " still" : ""}: ${gone.length} gone, ${real.length} new`); gone.slice(0, 4).forEach((x) => console.log("   - " + x.slice(0, 220))); real.slice(0, 4).forEach((x) => console.log("   + " + x.slice(0, 220))); }
      }
      await page.close();
    });
  }
  await pool(jobs); await b.close(); console.log(mode === "save" ? "saved" : diff ? `${diff} views changed` : "laptop version unchanged");
})().catch((e) => { console.log(String(e).slice(0, 800)); process.exit(1); });
