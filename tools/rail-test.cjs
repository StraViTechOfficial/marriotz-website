// Phones: a vertical swipe that starts on a sideways rail must move the page. Finds every rail on each page and swipes on it, for real.
// Use: tools/phone.sh rail-test.cjs [/page ...]   (no page = all)
const { launch, PAGES, BASE, pool } = require("./kit.cjs");
(async () => {
  const pages = process.argv.slice(2).length ? process.argv.slice(2) : [...PAGES.filter((p) => p !== "/no-such-page"), "/projects?view=map", "/projects/evio-cummins-nipro"];
  const b = await launch(), c = await b.newContext({ viewport: { width: 390, height: 780 }, isMobile: true, hasTouch: true }); let bad = 0, n = 0;
  await pool(pages.map((p) => async () => {
    const g = await c.newPage(); await g.goto(BASE + p, { waitUntil: "load", timeout: 90000 }); await g.waitForTimeout(1200);
    const d = await c.newCDPSession(g), t = (type, x, y) => d.send("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x, y }] });
    const names = await g.evaluate(() => [...document.querySelectorAll(".site *")].filter((e) => e.scrollWidth > e.clientWidth + 4 && /auto|scroll/.test(getComputedStyle(e).overflowX) && e.getClientRects().length && getComputedStyle(e).visibility !== "hidden")
      .map((e, i) => { e.dataset.railTest = i; return String(e.className).split(" ")[0] || e.tagName + "." + [...e.attributes].map((a) => a.name).filter((x) => x.startsWith("data-")).join(); }));
    const line = [];
    for (let i = 0; i < names.length; i++) {
      const at = () => g.evaluate((k) => { const r = document.querySelector(`[data-rail-test="${k}"]`).getBoundingClientRect(); return { y: r.top + Math.min(r.height, 500) / 2, s: scrollY }; }, i);
      await g.evaluate((k) => { const e = document.querySelector(`[data-rail-test="${k}"]`), r = e.getBoundingClientRect(); scrollTo({ top: scrollY + r.top - 380 + Math.min(r.height, 500) / 2, behavior: "instant" }); }, i); await g.waitForTimeout(500);
      const from = await at();
      if (from.y < 90 || from.y > 740) { line.push(`${names[i]} not reachable`); continue; }
      await t("touchStart", 180, from.y); for (let k = 1; k <= 8; k++) { await t("touchMove", 180, from.y - 30 * k); await g.waitForTimeout(14); } await g.waitForTimeout(60); await t("touchEnd"); await g.waitForTimeout(250);
      const moved = (await at()).s - from.s; n++; if (moved < 100) { bad++; line.push(`TRAPPED ${names[i]} moved ${Math.round(moved)}`); } else line.push(`ok ${names[i].replace(/-module__\w+?__/, ".")}`);
    }
    console.log(p, "|", line.join(", ") || "no rails"); await g.close();
  }), 3);
  await b.close(); console.log(bad ? `${bad} of ${n} rails hold the page` : `PASS: ${n} rails`); process.exit(bad ? 1 : 0);
})().catch((e) => { console.log(String(e).slice(0, 500)); process.exit(1); });
