// Frame pacing of Home "How a project runs" on a slowed CPU (4x), stage by stage. Headless only.
// Run: LD_LIBRARY_PATH=/home/muqsit/.cache/pw-libs/x/usr/lib/x86_64-linux-gnu node tools/frames-test.cjs
// Prints, per stage change: frames, the worst frame, and how many took over 34 ms (a dropped frame at 60 Hz).
const { chromium } = require("/home/muqsit/stravitech/offertag-full/offertag-website/web/node_modules/playwright");
const exe = "/home/muqsit/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell";
(async () => {
  const b = await chromium.launch({ executablePath: exe, args: ["--enable-smooth-scrolling"] });
  const p = await (await b.newContext({ viewport: { width: 1345, height: 600 } })).newPage();
  await p.goto(process.env.URL || "http://localhost:8090/", { waitUntil: "load" });
  await p.waitForTimeout(1500);
  const cdp = await p.context().newCDPSession(p);
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  await p.mouse.move(900, 300);
  await p.evaluate(() => { const s = document.querySelector("[data-build]"); scrollTo({ top: s.getBoundingClientRect().top + scrollY - 300, behavior: "instant" }); });
  await p.waitForTimeout(300);
  for (let i = 0; i < 6; i++) { await p.mouse.wheel(0, 100); await p.waitForTimeout(200); }
  await p.waitForTimeout(1500);
  const record = (ms) => p.evaluate((ms) => new Promise((done) => {
    const t = []; let last = performance.now(); const end = last + ms;
    const f = (now) => { t.push(now - last); last = now; now < end ? requestAnimationFrame(f) : done({ frames: t.length, worst: Math.round(Math.max(...t)), over34: t.filter((x) => x > 34).length, mean: +(t.reduce((a, c) => a + c, 0) / t.length).toFixed(1) }); };
    requestAnimationFrame(f);
  }), ms);
  for (let k = 1; k <= 5; k++) {
    const r = record(2600);
    await p.mouse.wheel(0, 100);
    console.log(`to stage ${k + 1}`, JSON.stringify(await r), "at", await p.evaluate(() => document.querySelector("[data-build]").dataset.at));
    await p.waitForTimeout(1500);
  }
  console.log("idle, current flowing", JSON.stringify(await record(2000)));
  await b.close();
})();
