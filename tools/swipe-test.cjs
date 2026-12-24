// Input test of Home "How a project runs" (hold-and-step), smooth scrolling on like the founder's Chrome.
// Run: LD_LIBRARY_PATH=/home/muqsit/.cache/pw-libs/x/usr/lib/x86_64-linux-gnu node tools/swipe-test.cjs [only]
// Each case opens a fresh page, plays wheel events shaped like a trackpad or a mouse, and checks the stage.
// Prints PASS / FAIL per case and exits 1 if any failed. Headless only.
const { chromium } = require("/home/muqsit/stravitech/offertag-full/offertag-website/web/node_modules/playwright");
const exe = "/home/muqsit/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell";
const URL = process.env.URL || "http://localhost:8090/";
const only = process.argv[2];
const DWELL = 4000; // keep in step with BuildMotion

(async () => {
  const b = await chromium.launch({ executablePath: exe, args: ["--enable-smooth-scrolling"] });
  let failed = 0;
  const run = async (name, fn) => {
    if (only && !name.includes(only)) return;
    const p = await (await b.newContext({ viewport: { width: 1345, height: 600 } })).newPage();
    const errs = [];
    p.on("pageerror", (e) => errs.push(e.message));
    await p.goto(URL, { waitUntil: "load" });
    // Ready when the section is live and has stopped moving (sections above settle as they wake up): a fixed wait
    // was too short on a busy machine and the cases ran against a half-woken page.
    await p.waitForSelector("[data-build][data-live]", { timeout: 30000 });
    for (let same = 0, last = -1; same < 4;) { const y = await p.evaluate(() => Math.round(document.querySelector("[data-build]").getBoundingClientRect().top + scrollY)); same = y === last ? same + 1 : 0; last = y; await p.waitForTimeout(250); }
    if (process.env.SLOW) await (await p.context().newCDPSession(p)).send("Emulation.setCPUThrottlingRate", { rate: +process.env.SLOW }); // a busy or weak machine
    const st = () => p.evaluate(() => {
      const s = document.querySelector("[data-build]"), r = s.getBoundingClientRect(), n = parseFloat(getComputedStyle(s.firstElementChild).top) || 0;
      const pos = r.top > n + 2 ? "above" : r.bottom < innerHeight - 2 ? "below" : "in"; // where the reader is against the held stretch
      return { at: +s.dataset.at, pos, held: "held" in s.dataset, y: Math.round(scrollY) };
    });
    const wait = (ms) => p.waitForTimeout(ms);
    // A trackpad swipe: deltas rise to a peak, then fade as momentum, one event a frame
    // Events go out on the clock, one every 16 ms, without waiting for the page to answer each: a real trackpad
    // does not slow down because the page is busy. (Waiting made a slowed page look like separate mouse notches.)
    const stream = async (deltas, every = 16) => {
      const sent = [], t0 = Date.now();
      for (let i = 0; i < deltas.length; i++) {
        const due = t0 + i * every - Date.now();
        if (due > 0) await new Promise((r) => setTimeout(r, due));
        sent.push(p.mouse.wheel(0, deltas[i]).catch(() => {}));
      }
      await Promise.all(sent);
    };
    const swipe = async (dir = 1, peak = 40, tail = 14) => {
      const seq = [peak * 0.15, peak * 0.4, peak * 0.7, peak];
      for (let i = 1; i <= tail; i++) { const d = peak * Math.pow(0.78, i); if (d < 0.6) break; seq.push(d); }
      await stream(seq.map((d) => dir * d));
    };
    const gentle = async (dir = 1) => stream([1, 2, 3, 4, 5, 6, 6, 5, 4, 3, 2, 1].map((d) => dir * d));
    const notch = async (dir = 1) => p.mouse.wheel(0, dir * 100);
    const place = async (where) => { // put the page just outside the section, no wheel involved
      await p.evaluate((w) => {
        const s = document.querySelector("[data-build]"), r = s.getBoundingClientRect();
        scrollTo({ top: w === "above" ? r.top + scrollY - 420 : r.bottom + scrollY - innerHeight + 420, behavior: "instant" });
      }, where);
      await wait(300);
    };
    const arrive = async (dir = 1) => { // swipe in until the section holds the screen
      await place(dir > 0 ? "above" : "below");
      for (let i = 0; i < 10; i++) { await swipe(dir, 60); await wait(process.env.SLOW ? 900 : 350); if ((await st()).pos === "in") break; } // wait out the glide before swiping again
      await wait(700);
    };
    await p.mouse.move(700, 300);
    const t = { p, st, wait, swipe, gentle, notch, place, arrive, stream };
    let ok = false, note = "";
    try { [ok, note] = await fn(t); } catch (e) { note = "threw " + e.message.slice(0, 200); }
    if (errs.length) { ok = false; note += " PAGE ERRORS " + errs.join(" | ").slice(0, 200); }
    if (!ok) failed++;
    console.log(`${ok ? "PASS" : "FAIL"}  ${name}  ${note}`);
    await p.context().close();
  };
  const j = (o) => JSON.stringify(o);

  await run("arrive from above holds at stage 1", async (t) => { await t.arrive(1); const s = await t.st(); return [s.pos === "in" && s.at === 0, j(s)]; });
  await run("one swipe moves one stage", async (t) => { await t.arrive(1); await t.swipe(1, 40); await t.wait(900); const s = await t.st(); return [s.at === 1 && s.pos === "in", j(s)]; });
  await run("gentle swipe moves one stage", async (t) => { await t.arrive(1); await t.gentle(1); await t.wait(900); const s = await t.st(); return [s.at === 1, j(s)]; });
  await run("long momentum still one stage", async (t) => { await t.arrive(1); await t.swipe(1, 140, 40); await t.wait(900); const s = await t.st(); return [s.at === 1 && s.pos === "in", j(s)]; });
  await run("two quick swipes move two stages", async (t) => { await t.arrive(1); await t.swipe(1, 40, 6); await t.wait(120); await t.swipe(1, 40, 6); await t.wait(1300); const s = await t.st(); return [s.at === 2, j(s)]; });
  await run("swipe during the last one's momentum counts", async (t) => { await t.arrive(1); await t.swipe(1, 60, 12); await t.swipe(1, 60, 12); await t.wait(1300); const s = await t.st(); return [s.at === 2, j(s)]; });
  await run("slow steady drag is one stage", async (t) => { await t.arrive(1); await t.stream(Array(45).fill(4)); await t.wait(900); const s = await t.st(); return [s.at === 1 && s.pos === "in", j(s)]; });
  await run("jittery momentum is still one stage", async (t) => {
    await t.arrive(1);
    await t.stream([8, 30, 55, 48, 52, 39, 44, 31, 36, 24, 29, 18, 22, 13, 16, 9, 12, 6, 8, 4, 5, 2, 3, 1]);
    await t.wait(900); const s = await t.st(); return [s.at === 1 && s.pos === "in", j(s)];
  });
  await run("three separate swipes, three stages", async (t) => { await t.arrive(1); for (let i = 0; i < 3; i++) { await t.swipe(1, 30, 10); await t.wait(520); } await t.wait(700); const s = await t.st(); return [s.at === 3 && s.pos === "in", j(s)]; });
  await run("swipe up goes back one", async (t) => { await t.arrive(1); await t.swipe(1, 40); await t.wait(900); await t.swipe(1, 40); await t.wait(900); await t.swipe(-1, 40); await t.wait(900); const s = await t.st(); return [s.at === 1 && s.pos === "in", j(s)]; });
  await run("mouse notches walk through and leave", async (t) => {
    await t.place("above"); const seen = [];
    for (let i = 0; i < 40; i++) { await t.notch(1); await t.wait(260); const s = await t.st(); seen.push(s.pos === "in" ? s.at : s.pos[0]); if (s.pos === "below") break; }
    const s = await t.st(), stages = [...new Set(seen.filter((x) => typeof x === "number"))];
    return [s.pos === "below" && stages.join() === "0,1,2,3,4,5", seen.join("")];
  });
  await run("fast mouse spin does not skip the section", async (t) => {
    await t.place("above"); await t.stream(Array(12).fill(100), 30); await t.wait(900);
    const s = await t.st(); return [s.pos === "in" && s.at <= 1, j(s)];
  });
  await run("hard trackpad flick does not skip the section", async (t) => {
    await t.place("above"); await t.swipe(1, 420, 30); await t.wait(900);
    const s = await t.st(); return [s.pos === "in" && s.at <= 1, j(s)];
  });
  await run("waits, then moves on by itself (pointer off the cards)", async (t) => {
    await t.p.mouse.move(1000, 300); await t.arrive(1); await t.wait(DWELL + 600);
    const s = await t.st(); return [s.at === 1, j(s)];
  });
  await run("pointer on the cards: the count waits, then goes on", async (t) => {
    await t.arrive(1); await t.p.mouse.move(300, 380); await t.wait(DWELL + 1500); const a = await t.st();
    await t.p.mouse.move(1000, 300); await t.wait(DWELL + 600); const s = await t.st();
    return [a.at === 0 && s.at === 1, j(a) + " then " + j(s)];
  });
  await run("pointer on the cards: a swipe still steps", async (t) => { await t.arrive(1); await t.p.mouse.move(300, 380); await t.wait(300); await t.swipe(1, 40); await t.wait(900); const s = await t.st(); return [s.at === 1 && s.pos === "in", j(s)]; });
  await run("last stage: swipe down leaves; page not held", async (t) => {
    await t.arrive(1);
    for (let i = 0; i < 5; i++) { await t.swipe(1, 40, 8); await t.wait(800); }
    const a = await t.st(); await t.swipe(1, 60); await t.wait(600); const s = await t.st();
    return [a.at === 5 && a.pos === "in" && s.pos === "below", j(a) + " then " + j(s)];
  });
  await run("first stage: swipe up leaves upward", async (t) => { await t.arrive(1); await t.swipe(-1, 60); await t.wait(600); const s = await t.st(); return [s.pos === "above", j(s)]; });
  await run("coming back up from below holds at the last stage", async (t) => {
    await t.arrive(-1); const a = await t.st(); await t.swipe(-1, 40); await t.wait(900); const s = await t.st();
    return [a.pos === "in" && a.at === 5 && s.at === 4 && s.pos === "in", j(a) + " then " + j(s)];
  });
  await run("re-entry from above starts at stage 1 again", async (t) => {
    await t.arrive(1); await t.swipe(1, 40); await t.wait(900); await t.swipe(1, 40); await t.wait(900);
    await t.place("above"); await t.arrive(1); const s = await t.st();
    return [s.pos === "in" && s.at === 0, j(s)];
  });
  await run("scrollbar drag passes through, nothing stuck", async (t) => {
    await t.place("above");
    for (let i = 0; i < 12; i++) { await t.p.evaluate(() => scrollBy({ top: 150, behavior: "instant" })); await t.wait(60); }
    const s = await t.st(); await t.swipe(1, 60); await t.wait(500); const s2 = await t.st();
    return [s.pos === "below" && s2.y > s.y, j(s) + " then " + j(s2)];
  });
  await run("keys step while held", async (t) => { await t.arrive(1); await t.p.keyboard.press("ArrowDown"); await t.wait(700); await t.p.keyboard.press("PageDown"); await t.wait(700); await t.p.keyboard.press("ArrowUp"); await t.wait(700); const s = await t.st(); return [s.at === 1 && s.pos === "in", j(s)]; });
  await run("bar click picks a stage", async (t) => { await t.arrive(1); await t.p.click('[data-bar="3"]'); await t.wait(700); const s = await t.st(); return [s.at === 3 && s.pos === "in", j(s)]; });

  await b.close();
  console.log(failed ? `${failed} FAILED` : "ALL PASS");
  process.exit(failed ? 1 : 0);
})();
