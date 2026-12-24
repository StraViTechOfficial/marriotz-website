// Phone check of pages: real touch swipes, screenshots per screen joined into sheets, and a list of faults.
// Use: tools/phone.sh phone.cjs /about [/clients ...]   (no page = all)
// FRAME=1 also checks the header and footer (the lead owns them). Give one or two pages and one or two widths per run.
// Env: W=320,360,390,430,768 · H=780 · OUT=folder · SHOTS=0 no pictures · RM=1 reduced motion · NOJS=1
const fs = require("fs"), path = require("path"), sharp = require("sharp");
const { pool, launch, PAGES, BASE, slug } = require("./kit.cjs");
const E = process.env, out = E.OUT || "/tmp/marriotz-phone";
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const pages = process.argv.slice(2).length ? process.argv.slice(2) : PAGES;
  const b = await launch(), jobs = []; let bad = 0;
  for (const w of (E.W || "390").split(",").map(Number)) {
    const c = await b.newContext({ viewport: { width: w, height: +(E.H || 780) }, isMobile: true, hasTouch: true, deviceScaleFactor: 2, reducedMotion: E.RM ? "reduce" : "no-preference", javaScriptEnabled: !E.NOJS });
    for (const p of pages) jobs.push(async () => {
      const page = await c.newPage(), faults = [];
      page.on("pageerror", (e) => faults.push("PAGE ERROR " + e.message.slice(0, 200)));
      page.on("console", (m) => m.type() === "error" && !/404/.test(m.text()) && faults.push("CONSOLE " + m.text().slice(0, 200)));
      await page.goto(BASE + p, { waitUntil: "load", timeout: 90000 }); await page.waitForTimeout(1200);
      const cdp = await c.newCDPSession(page), H = +(E.H || 780), shots = [];
      let last = -1;
      for (let i = 0; i < 60; i++) {
        if (E.SHOTS !== "0") shots.push(await page.screenshot({ type: "jpeg", quality: 70, scale: "css" }));
        if (E.NOJS) break;
        const x = w / 2, steps = 8, from = H * 0.82, dist = H * (E.SHOTS === "0" ? 0.8 : 0.72), touch = (type, y) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x, y }] });
        await touch("touchStart", from); for (let k = 1; k <= steps; k++) { await touch("touchMove", from - dist * k / steps); await page.waitForTimeout(12); }
        await page.waitForTimeout(60); await touch("touchEnd"); // held still before letting go, so no fling
        await page.waitForTimeout(E.SHOTS === "0" ? 120 : 350);
        const y = await page.evaluate(() => scrollY); if (y === last) break; last = y;
      }
      if (!E.NOJS) faults.push(...await page.evaluate((SHELL) => {
        const f = [], vw = document.documentElement.clientWidth, name = (e) => `${e.tagName.toLowerCase()}.${String(e.className.baseVal ?? e.className).split(" ")[0]} "${(e.innerText || e.getAttribute("aria-label") || "").trim().slice(0, 40)}"`;
        const over = document.documentElement.scrollWidth - innerWidth; if (over > 0) f.push(`OVERFLOW ${over}px`);
        const clipped = (e) => { for (let a = e.parentElement; a; a = a.parentElement) { if (/auto|scroll|hidden|clip/.test(getComputedStyle(a).overflowX) && a !== document.body) return true; } return false; };
        const seen = new Set(), add = (k, t) => { if (!seen.has(k)) { seen.add(k); f.push(t); } };
        for (const e of document.querySelectorAll("body *")) {
          const r = e.getBoundingClientRect(), cs = getComputedStyle(e); if (!r.width || !r.height || cs.visibility === "hidden" || e.closest(".visually-hidden,[aria-hidden=true],svg" + (SHELL ? "" : ",header[class*=SiteHeader],footer[class*=SiteFooter]"))) continue;
          if ((r.right > vw + 1 || r.left < -1) && !clipped(e) && cs.position !== "fixed") add("w" + name(e), `WIDE ${name(e)} ${Math.round(r.left)}..${Math.round(r.right)}`);
          const own = [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
          if (own && parseFloat(cs.fontSize) < 12) add("t" + e.className, `SMALL TEXT ${cs.fontSize} ${name(e)}`);
          if (own && e.scrollWidth > e.clientWidth + 1 && /hidden|clip/.test(cs.overflowX)) add("c" + name(e), `CUT TEXT ${name(e)}`);
          if (e.matches("a,button,summary,input,select,textarea") && (r.height < 40 || r.width < 32) && !(e.matches("a") && cs.display === "inline" && e.closest("p"))) add("b" + name(e), `SMALL TAP ${Math.round(r.width)}x${Math.round(r.height)} ${name(e)}`);
          if (e.matches("input,select,textarea") && parseFloat(cs.fontSize) < 16) add("z" + name(e), `IOS ZOOM input ${cs.fontSize} ${name(e)}`);
          if (e.tagName === "IMG" && e.complete && !e.naturalWidth && e.loading !== "lazy") add("i" + e.src, `BROKEN IMG ${e.src}`);
        }
        return f;
      }, !!E.FRAME));
      if (shots.length) {
        const h = Math.round(H * (300 / w)), n = shots.length, per = 6;
        for (let k = 0; k * per < n; k++) {
          const part = await Promise.all(shots.slice(k * per, k * per + per).map((x) => sharp(x).resize(300, h).toBuffer()));
          await sharp({ create: { width: part.length * 310, height: h, channels: 3, background: "#f0f" } }).composite(part.map((input, i) => ({ input, left: i * 310, top: 0 }))).jpeg({ quality: 78 }).toFile(path.join(out, `${slug(p)}-${w}${E.RM ? "-rm" : ""}${E.NOJS ? "-nojs" : ""}-${k + 1}.jpg`));
        }
      }
      bad += faults.length; console.log(`== ${p} @${w}: ${shots.length} screens, ${faults.length} faults`); faults.slice(0, 40).forEach((x) => console.log("   " + x));
      await page.close();
    });
  }
  await pool(jobs); await b.close(); console.log(`sheets in ${out}; ${bad} faults`);
})().catch((e) => { console.log(String(e).slice(0, 800)); process.exit(1); });
