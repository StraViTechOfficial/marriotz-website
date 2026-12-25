// The moving logo rows on /clients: every client in view at every moment. Use: tools/phone.sh logo-rows-test.cjs
const { launch, BASE, pool } = require("./kit.cjs");
const SIZES = [[2560, 1300, 2], [1920, 1080, 2], [1440, 900, 2], [1345, 600, 2], [1024, 768, 3], [1200, 800, 2], [980, 1900, 3], [768, 1024, 3], [600, 900, 5], [430, 930, 5], [390, 780, 5], [320, 640, 5]];
let bad = 0; const say = (ok, name, x) => { if (!ok) bad++; console.log(ok ? "PASS" : "FAIL", name, ok ? "" : JSON.stringify(x)); };
const x = (g) => g.evaluate(() => [...document.querySelectorAll("[data-row-to]")].filter((r) => r.getClientRects().length).map((r) => ({ x: r.firstElementChild.getBoundingClientRect().left, to: r.dataset.rowTo, scroll: r.scrollLeft, state: getComputedStyle(r.firstElementChild).animationPlayState, name: getComputedStyle(r.firstElementChild).animationName })));
// For each client: how much of its cell is on the screen, both copies added up (1 = all of it)
const seen = (g, at) => g.evaluate((q) => { const sum = {}, W = document.documentElement.clientWidth; let small = 99, squashed = 0;
  document.querySelectorAll("[data-row-to]").forEach((r) => { if (!r.getClientRects().length) return; const t = r.firstElementChild;
    if (q !== null) { const a = t.getAnimations()[0]; a.pause(); a.currentTime = a.effect.getTiming().duration * q; }
    t.querySelectorAll("li").forEach((l) => { const b = l.getBoundingClientRect(), i = l.querySelector("img"), n = i.getBoundingClientRect(); sum[i.alt] = (sum[i.alt] ?? 0) + Math.max(0, Math.min(W, b.right) - Math.max(0, b.left)) / b.width;
      small = Math.min(small, Math.sqrt(n.width * n.height)); if (Math.abs(n.width / n.height - i.naturalWidth / i.naturalHeight) > 0.12 * (n.width / n.height) || n.width > b.width) squashed++; }); });
  return { n: Object.keys(sum).length, short: Object.entries(sum).filter(([, v]) => Math.abs(v - 1) > 0.02), small: Math.round(small), squashed }; }, at);
(async () => {
  const b = await launch(), jobs = [], open = async (o) => { const c = await b.newContext(o), g = await c.newPage(); await g.goto(BASE + "/clients", { waitUntil: "load", timeout: 90000 }); await g.waitForTimeout(500); return [c, g]; };
  for (const [w, h, rows] of SIZES) jobs.push(async () => {
    const [c, g] = await open({ viewport: { width: w, height: h } });
    const p = await x(g); await g.waitForTimeout(900); const q = await x(g), step = q.map((r, i) => r.x - p[i].x);
    say(q.length === rows && step.every((d, i) => (i % 2 ? d < -3 : d > 3) && Math.abs(Math.abs(d) - Math.abs(step[0])) < 4), `${w}: ${rows} rows, right and left in turn, one speed`, step);
    const all = []; for (const at of [0, 0.13, 0.37, 0.5, 0.81, 0.9999]) all.push(await seen(g, at));
    say(all.every((r) => r.n === 19 && !r.short.length && !r.squashed), `${w}: all 19 clients on the screen at every moment, none squashed (smallest logo ${all[0].small} px)`, all);
    say(await g.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${w}: page does not scroll sideways`);
    const box = await g.locator('section[aria-label="Client logos"]').boundingBox(); say(box.height <= h * 0.6, `${w}: the rows fit in one screen (${Math.round(box.height)} px)`, box); await c.close();
  });
  jobs.push(async () => { const [c, g] = await open({ viewport: { width: 1345, height: 600 } }), box = await g.locator("[data-row-to]").first().boundingBox();
    await g.mouse.move(600, box.y + 40); await g.waitForTimeout(150); const a = await x(g); await g.waitForTimeout(500); const d = await x(g);
    say(a.every((r, i) => r.state === "paused" && Math.abs(r.x - d[i].x) < 0.5), "mouse on a row stops both", [a, d]);
    await g.mouse.move(600, 100); await g.waitForTimeout(150); say((await x(g)).every((r) => r.state === "running"), "mouse away: both go on");
    await g.evaluate(() => { const t = document.querySelector("[data-row-to] > *").getAnimations()[0]; t.currentTime = 0; }); // the first row starts on its second copy
    const hit = await g.evaluate(() => { const r = document.querySelector("[data-row-to]").getBoundingClientRect(), a = document.elementFromPoint(300, r.top + 40)?.closest("a"); return { copy: !!a?.closest("[aria-hidden]"), href: a?.getAttribute("href") }; });
    say(hit.copy && !!hit.href, "a logo of the second copy can be clicked", hit);
    const names = [], off = []; await g.evaluate(() => document.querySelector("[data-row-to] a").focus()); await g.keyboard.press("Shift+Tab");
    for (let i = 0; i < 19; i++) { await g.keyboard.press("Tab"); await g.waitForTimeout(50); const r = await g.evaluate(() => { const e = document.activeElement; if (!e.closest("[data-row-to]")) return null; const q = e.getBoundingClientRect(); return { n: e.querySelector("img").alt, copy: !!e.closest("[aria-hidden]"), seen: q.left >= -1 && q.right <= innerWidth + 1 }; }); if (!r) break; names.push(r.n); if (r.copy || !r.seen) off.push(r); }
    say(names.length === 18 && !off.length, "Tab goes through every linked logo once, each in view", { names, off });
    await g.evaluate(() => document.activeElement.blur()); await g.waitForTimeout(200); say((await x(g)).every((r) => !r.scroll && r.name !== "none"), "after Tab the rows move again"); await c.close(); });
  for (const w of [1345, 768, 375]) jobs.push(async () => { const [c, g] = await open({ viewport: { width: w, height: 800 }, reducedMotion: "reduce" }), r = await seen(g, null), still = await g.evaluate(() => !document.querySelector("[data-row-to] > *").getAnimations().length);
    say(still && r.n === 19 && !r.short.length, `${w}, reduced motion: still, all 19 in view`, r); await c.close(); });
  await pool(jobs, 4); await b.close(); console.log(bad ? `${bad} FAIL` : "ALL PASS"); process.exit(bad ? 1 : 0);
})().catch((e) => { console.log(String(e).slice(0, 600)); process.exit(1); });
