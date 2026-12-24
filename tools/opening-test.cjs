// Home's opening. Use: OPENING=1 tools/phone.sh opening-test.cjs     PICS=/folder also saves the moments as pictures
const { launch, BASE } = require("./kit.cjs"), fs = require("fs"); process.env.OPENING = "1";
let bad = 0; const say = (ok, ...x) => { if (!ok) bad++; console.log(ok ? "PASS" : "FAIL", ...x); };
const has = (p) => p.evaluate(() => !!document.querySelector("html > canvas"));
(async () => {
  const b = await launch(), URL = BASE + "/";
  const open = async (o = {}, url = URL, before) => { const c = await b.newContext({ viewport: { width: 1345, height: 600 }, ...o }), p = await c.newPage(); p.errs = []; p.on("pageerror", (e) => p.errs.push(e.message)); p.on("console", (m) => m.type() === "error" && p.errs.push(m.text().slice(0, 200))); await before?.(p); await p.goto(url, { waitUntil: "commit" }); return p; };
  const jobs = [];
  for (const [w, h, phone] of [[1345, 600], [1440, 900], [390, 780, 1], [320, 640, 1], [844, 390, 1]]) jobs.push(async () => {
    const p = await open({ viewport: { width: w, height: h }, isMobile: !!phone, hasTouch: !!phone }, URL, (p) => p.addInitScript(() => {
      window.__f = []; window.__bare = 0; let l = 0, on = false;
      const t = (n) => { const cv = !!document.querySelector("html > canvas"); if (cv) { if (l) __f.push(n - l); on = true; } else if (!on && document.querySelector("header")) __bare++; l = n; requestAnimationFrame(t); }; requestAnimationFrame(t);
    }));
    await p.waitForFunction(() => __f.length > 5); await p.waitForFunction(() => !document.querySelector("html > canvas"), null, { timeout: 9000 }); await p.waitForTimeout(400);
    const r = await p.evaluate(() => { const a = __f.sort((x, y) => x - y); return { bare: __bare, late: a.filter((x) => x > 34).length, frames: a.length, p95: Math.round(a[Math.floor(a.length * 0.95)]), over: document.documentElement.scrollWidth - innerWidth }; });
    say(r.bare === 0 && r.over <= 0 && !p.errs.length, `${w}x${h} plays, page never shows first, leaves nothing`, JSON.stringify(r), p.errs.join(" | "));
    if (w === 1345) { await p.reload({ waitUntil: "load" }); say(!(await has(p)), "second load in the tab: no opening"); await p.goto(URL + "?opening", { waitUntil: "commit" }); say(await p.waitForFunction(() => document.querySelector("html > canvas"), null, { timeout: 9000 }).then(() => true, () => false), "/?opening plays it again"); }
    await p.context().close();
  });
  for (const how of ["wheel", "key", "click", "touch"]) jobs.push(async () => {
    const p = await open(how === "touch" ? { hasTouch: true, isMobile: true, viewport: { width: 390, height: 780 } } : {}); await p.waitForFunction(() => document.querySelector("html > canvas"), null, { timeout: 9000 }); await p.waitForTimeout(500); const was = await has(p);
    if (how === "wheel") await p.mouse.wheel(0, 200); if (how === "key") await p.keyboard.press("Tab"); if (how === "click") await p.mouse.click(600, 90); if (how === "touch") await p.touchscreen.tap(200, 90);
    await p.waitForTimeout(150); say(was && !(await has(p)), how, "ends it at once"); await p.context().close();
  });
  for (const [w, h] of [[1345, 600], [390, 780]]) jobs.push(async () => { // the film waits on its first frame, then starts as the opening ends
    const p = await open({ viewport: { width: w, height: h } }, URL, (p) => p.addInitScript(() => { window.__v = { max: 0 }; const t = () => { const v = document.querySelector("video"), cv = !!document.querySelector("html > canvas"), n = performance.now(); if (cv) { __v.saw = 1; if (v) __v.max = Math.max(__v.max, v.currentTime); } else if (__v.saw) __v.end ??= n; if (v?.currentTime > 0) __v.play ??= n; requestAnimationFrame(t); }; requestAnimationFrame(t); }));
    await p.waitForFunction(() => __v.play, null, { timeout: 15000 }); const r = await p.evaluate(() => ({ during: __v.max, gap: Math.round(__v.play - __v.end) })); say(r.during === 0 && r.gap >= 0 && r.gap < 500, `${w}: film starts as the opening ends`, JSON.stringify(r)); await p.context().close(); });
  jobs.push(async () => { const p = await open({ reducedMotion: "reduce" }); await p.waitForTimeout(700); say(!(await has(p)), "reduced motion: none"); await p.context().close(); });
  jobs.push(async () => { const p = await open({ javaScriptEnabled: false }); await p.waitForTimeout(700); say(await p.locator("h1").isVisible(), "no JavaScript: the page"); await p.context().close(); });
  jobs.push(async () => { const p = await open({}, URL, (p) => p.addInitScript(() => { HTMLCanvasElement.prototype.getContext = () => null; })); await p.waitForTimeout(900); say(!(await has(p)), "no canvas in the browser: the page"); await p.context().close(); });
  jobs.push(async () => { const p = await open({}, BASE + "/about"); await p.waitForLoadState("load"); await p.waitForTimeout(900); await p.locator('header a[href="/"]').first().click(); await p.waitForURL(URL); await p.waitForTimeout(500); say(!(await has(p)) && !p.errs.length, "coming from another page: none", p.errs.join(" | ")); await p.context().close(); });
  await Promise.all([0, 1, 2].map(async () => { while (jobs.length) await jobs.shift()().catch((e) => say(false, String(e).split("\n")[0])); }));
  if (process.env.PICS) for (const [w, h] of [[1345, 600], [390, 780]]) {
    // the clock is ours here, so each picture is an exact moment
    const p = await open({ viewport: { width: w, height: h } }, URL, (p) => p.addInitScript(() => { const q = []; let on = true, now = 1000; const real = requestAnimationFrame.bind(window); window.requestAnimationFrame = (f) => (on && String(f).includes("GROW") ? q.push(f) : real(f)); window.__to = (ms) => { while (now < 1000 + ms) { now += 10; const f = q.shift(); if (!f) return; f(now); } }; }));
    await p.waitForLoadState("load"); await p.waitForTimeout(600); const s = [];
    for (const t of [300, 480, 650, 760, 1000, 1300, 1500, 1650, 1800, 1950, 2100, 2310]) { await p.evaluate((t) => __to(t), t); s.push([t, (await p.screenshot({ type: "jpeg", quality: 80 })).toString("base64")]); }
    const q = await b.newPage({ viewport: { width: 1500, height: 300 } }); await q.setContent(`<body style="margin:0;background:#c0c;display:grid;grid-template-columns:repeat(${w > 700 ? 3 : 6},1fr);gap:5px;font:13px Arial;color:#fff">` + s.map(([t, x]) => `<div>${t}<img style="width:100%;display:block" src="data:image/jpeg;base64,${x}"></div>`).join("")); await q.waitForTimeout(200); await q.screenshot({ path: `${process.env.PICS}/opening-${w}.png`, fullPage: true });
  }
  await b.close(); console.log(bad ? bad + " FAILED" : "ALL PASS"); process.exit(bad ? 1 : 0);
})();
