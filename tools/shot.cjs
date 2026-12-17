// Screenshots of the running site. Headless only; never opens the founder's browser.
// Run: LD_LIBRARY_PATH=/home/muqsit/.cache/pw-libs/x/usr/lib/x86_64-linux-gnu node tools/shot.cjs <outDir>
// Env: URL page address (default http://localhost:8090/) · W, H viewport · P file prefix
//      FULL=1 whole page · RM=1 reduced motion · NOJS=1 JavaScript off
//      SEL + F: scroll through the element SEL, at these fractions of its scroll length, e.g. SEL='#power' F=0,0.5,1
// Prints page errors and any sideways overflow. Keep one run under 100 seconds.
const { chromium } = require("/home/muqsit/stravitech/offertag-full/offertag-website/web/node_modules/playwright");
const fs = require("fs");
const path = require("path");
const E = process.env;
const exe = "/home/muqsit/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell";

(async () => {
  const out = process.argv[2];
  if (!out) throw new Error("Give an output folder");
  fs.mkdirSync(out, { recursive: true });
  const [W, H, name] = [+(E.W || 1440), +(E.H || 900), E.P || "shot"];
  const browser = await chromium.launch({ executablePath: exe });
  try {
    const context = await browser.newContext({ viewport: { width: W, height: H }, reducedMotion: E.RM ? "reduce" : "no-preference", javaScriptEnabled: !E.NOJS });
    const page = await context.newPage();
    page.on("pageerror", (e) => console.log("PAGE ERROR", e.message.slice(0, 300)));
    page.on("console", (m) => m.type() === "error" && console.log("CONSOLE", m.text().slice(0, 300)));
    await page.goto(E.URL || "http://localhost:8090/", { waitUntil: "load", timeout: 60000 });
    await page.waitForTimeout(1500);
    const save = (tag, options = {}) => page.screenshot({ path: path.join(out, `${name}-${W}${tag}.png`), ...options });
    if (E.SEL) {
      const box = await page.locator(E.SEL).first().boundingBox();
      if (!box) throw new Error(`Nothing visible matches ${E.SEL}`);
      const start = await page.evaluate(() => window.scrollY);
      for (const f of (E.F || "0,0.5,1").split(",").map(Number)) {
        await page.mouse.move(W / 2, H / 2);
        const goal = start + box.y + f * Math.max(0, box.height - H);
        await page.mouse.wheel(0, goal - (await page.evaluate(() => window.scrollY)));
        await page.waitForTimeout(1200);
        await save(`-${String(Math.round(f * 100)).padStart(3, "0")}`);
      }
    } else await save(E.FULL ? "-full" : "", { fullPage: !!E.FULL });
    const over = E.NOJS ? 0 : await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    console.log(`saved to ${out}; sideways overflow ${over}px`);
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.log(String(e).slice(0, 600));
  process.exit(1);
});
