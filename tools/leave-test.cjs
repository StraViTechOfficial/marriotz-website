// Leaves every page in the middle of a scroll and fails on any script error. Use: tools/phone.sh leave-test.cjs [1345x600|390x780] [/page ...]
// When the old page's elements go, it sends one more scroll and runs the waiting animation frames at once, before React has
// cleaned up. That is the moment a scroll handler that still reads a ref breaks ("Cannot read properties of null").
const { launch, PAGES, BASE } = require("./kit.cjs");
const args = process.argv.slice(2), size = args.find((a) => /^\d+x\d+$/.test(a)) || "1345x600", [W, H] = size.split("x").map(Number);
// (a missing page is always left with a full load, so it is not in the list)
const pages = args.filter((a) => a.startsWith("/")), list = pages.length ? pages : PAGES.filter((p) => p !== "/no-such-page");
(async () => {
  const b = await launch(); let bad = 0;
  const one = async (path) => {
    const c = await b.newContext({ viewport: { width: W, height: H }, isMobile: W < 900, hasTouch: W < 900 }), p = await c.newPage(), errors = [];
    p.on("pageerror", (e) => errors.push(e.message.split("\n")[0]));
    await p.addInitScript(() => {
      const raf = window.requestAnimationFrame.bind(window), stop = window.cancelAnimationFrame.bind(window), waiting = new Map();
      window.requestAnimationFrame = (f) => { const id = raf((t) => { waiting.delete(id); f(t); }); waiting.set(id, f); return id; };
      window.cancelAnimationFrame = (id) => { waiting.delete(id); stop(id); };
      window.__arm = () => {
        const old = document.querySelector("main section, main > *"); window.__late = 0;
        new MutationObserver((_, o) => {
          if (old.isConnected) return;
          o.disconnect(); window.dispatchEvent(new Event("scroll")); window.dispatchEvent(new Event("resize"));
          for (const [id, f] of [...waiting]) if (waiting.has(id)) { waiting.delete(id); stop(id); window.__late++; try { f(performance.now()); } catch (e) { reportError(e); } }
        }).observe(document.body, { childList: true, subtree: true });
      };
    });
    try {
      await p.goto(BASE + path, { waitUntil: "load", timeout: 60000 }); await p.waitForTimeout(900);
      const to = path === "/contact" ? "/about" : "/contact";
      await p.evaluate(() => { window.__same = true; window.scrollTo(0, document.body.scrollHeight * 0.45); }); await p.waitForTimeout(250);
      await p.evaluate((to) => { window.__arm(); let n = 0; const go = () => { window.scrollBy(0, 9); if (n++ < 60) setTimeout(go, 16); }; go(); [...document.querySelectorAll(`a[href="${to}"]`)].pop().click(); }, to);
      await p.waitForURL("**" + to, { timeout: 30000 }); await p.waitForTimeout(500);
      const [same, late] = await p.evaluate(() => [window.__same, window.__late]);
      if (!same) errors.push("page reloaded, so nothing was tested"); else if (!late) errors.push("no late frame ran, so nothing was tested");
      await p.goBack(); await p.waitForTimeout(500); // and back in again
    } catch (e) { errors.push(String(e).split("\n")[0]); }
    if (errors.length) bad++;
    console.log(errors.length ? "FAIL" : "PASS", size, path, [...new Set(errors)].join(" | ").slice(0, 300)); await c.close();
  };
  const q = [...list]; await Promise.all([0, 1, 2].map(async () => { while (q.length) await one(q.shift()); }));
  await b.close(); console.log(bad ? bad + " FAILED" : "ALL PASS"); process.exit(bad ? 1 : 0);
})();
