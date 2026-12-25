// The Home film in the awkward cases. Use: tools/phone.sh hero-test.cjs
const { launch, BASE, pool } = require("./kit.cjs");
const PHONE = { viewport: { width: 390, height: 780 }, isMobile: true, hasTouch: true };
const look = (g) => g.evaluate(() => { const v = document.querySelector("section video"), i = document.querySelector("section picture img"); return { film: !!v, playing: !!v && !v.paused && v.currentTime > 0, shown: v ? +getComputedStyle(v).opacity : 0, src: v?.currentSrc.split("/").pop() ?? "", still: i.complete && i.naturalWidth > 0 }; });
const cases = {
  "no AV1: takes the H.264 copy": { before: (g) => g.route(/-av1\.mp4/, (r) => r.abort()), ok: (a) => a.playing && a.src === "film3-phone.mp4" },
  "laptop, no AV1: takes the H.264 copy": { o: { viewport: { width: 1345, height: 600 } }, before: (g) => g.route(/-av1\.mp4/, (r) => r.abort()), ok: (a) => a.playing && a.src === "film3.mp4" },
  "autoplay refused: the still stays": { before: (g) => g.addInitScript(() => { HTMLMediaElement.prototype.play = () => Promise.reject(new DOMException("no", "NotAllowedError")); Object.defineProperty(HTMLMediaElement.prototype, "autoplay", { set() {}, get: () => false }); const set = Element.prototype.setAttribute; Element.prototype.setAttribute = function (n, v) { if (n.toLowerCase() !== "autoplay") set.call(this, n, v); }; }), ok: (a) => !a.playing && a.shown === 0 && a.still },
  "film missing: the still stays": { before: (g) => g.route(/\.mp4/, (r) => r.abort()), ok: (a) => !a.playing && a.shown === 0 && a.still },
  "3G: no film, no download": { before: (g) => g.addInitScript(() => Object.defineProperty(Navigator.prototype, "connection", { get: () => ({ effectiveType: "3g" }) })), ok: (a) => !a.film && a.still },
  "data saver: no film": { before: (g) => g.addInitScript(() => Object.defineProperty(Navigator.prototype, "connection", { get: () => ({ saveData: true, effectiveType: "4g" }) })), ok: (a) => !a.film && a.still },
  "reduced motion: no film": { o: { ...PHONE, reducedMotion: "reduce" }, ok: (a) => !a.film && a.still },
  "scrolled away: stops, then goes on": { after: async (g) => { await g.evaluate(() => scrollTo(0, 3000)); await g.waitForTimeout(600); const off = await look(g); await g.evaluate(() => scrollTo(0, 0)); await g.waitForTimeout(900); return !off.playing && (await look(g)).playing; } },
  "stopped by the phone, app comes back: goes on": { after: async (g) => { await g.evaluate(() => document.querySelector("section video").pause()); await g.waitForTimeout(200); const off = await look(g); await g.evaluate(() => document.dispatchEvent(new Event("visibilitychange"))); await g.waitForTimeout(600); return !off.playing && (await look(g)).playing; } },
  "phone turned: takes the wide film": { after: async (g) => { await g.setViewportSize({ width: 844, height: 390 }); await g.waitForTimeout(2500); const a = await look(g); return a.playing && a.shown > 0.9 && a.src.startsWith("film3-av1"); } },
};
(async () => {
  const b = await launch(); let bad = 0;
  await pool(Object.entries(cases).map(([name, c]) => async () => {
    const x = await b.newContext(c.o ?? PHONE), g = await x.newPage();
    await c.before?.(g); await g.goto(BASE + "/", { waitUntil: "load" }); 
    // wait until the film shows, or until it is clear that it will not
    if (!/stays|no film/.test(name)) await g.waitForFunction(() => { const v = document.querySelector("section video"); return v && v.currentTime > 0.3; }, null, { timeout: 15000 }).catch(() => {});
    else await g.waitForTimeout(4000);
    const a = await look(g), ok = c.ok ? c.ok(a) : await c.after(g);
    if (!ok) bad++; console.log(ok ? "PASS" : "FAIL", name, ok ? "" : JSON.stringify(a)); await x.close();
  }), 2);
  await b.close(); console.log(bad ? `${bad} FAIL` : "ALL PASS"); process.exit(bad ? 1 : 0);
})();
