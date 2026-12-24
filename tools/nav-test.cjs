// The Services panel in the header: hover, pass over, click, leave, outside press, scroll, keys. 30 cases on two pages.
// Use: tools/phone.sh nav-test.cjs     PASS / FAIL per case, exit 1 on any FAIL. Run it three times: its faults were intermittent.
const { chromium } = require("/home/muqsit/stravitech/offertag-full/offertag-website/web/node_modules/playwright");
const BASE = process.env.BASE || "http://localhost:8090";
(async () => {
  const b = await chromium.launch();
  let bad = 0; const ok = (name, cond, extra = "") => { if (!cond) bad++; console.log(cond ? "PASS" : "FAIL", name, extra); };
  for (const path of ["/about", "/"]) {
    const p = await b.newPage({ viewport: { width: 1345, height: 600 } });
    p.on("pageerror", (e) => { bad++; console.log("PAGEERROR", e.message); });
    await p.goto(BASE + path, { waitUntil: "networkidle" });
    await p.waitForTimeout(path === "/" ? 3200 : 300);
    const open = () => p.locator("#services-panel").getAttribute("data-open").then((v) => v !== null);
    const li = p.locator('nav[aria-label="Main"] li', { hasText: "Services" }), chev = li.locator("button");
    const r = await li.boundingBox(), cx = r.x + r.width / 2, cy = r.y + r.height / 2;
    const rest = async () => { await p.mouse.move(300, 450); await p.waitForTimeout(500); };
    // 1 pass over quickly: stays shut
    await rest(); await p.mouse.move(r.x - 60, cy); await p.mouse.move(cx, cy, { steps: 3 }); await p.mouse.move(r.x + r.width + 80, cy, { steps: 3 }); await p.waitForTimeout(500);
    ok(path + " quick pass does not open", !(await open()));
    // 2 rest on it: opens
    await rest(); await p.mouse.move(cx, cy, { steps: 4 }); await p.waitForTimeout(400);
    ok(path + " hover opens", await open());
    // 3 click chevron after hover: stays open
    const c = await chev.boundingBox(); await p.mouse.move(c.x + c.width / 2, c.y + c.height / 2, { steps: 3 }); await p.mouse.down(); await p.mouse.up(); await p.waitForTimeout(350);
    ok(path + " chevron click after hover keeps it open", await open());
    // 4 second click closes, third opens (pointer still there)
    await p.mouse.down(); await p.mouse.up(); await p.waitForTimeout(350); ok(path + " second click closes", !(await open()));
    await p.mouse.down(); await p.mouse.up(); await p.waitForTimeout(350); ok(path + " third click opens", await open());
    // 5 travel down into the panel: stays; all four photos loaded
    await p.mouse.move(cx, 200, { steps: 8 }); await p.waitForTimeout(500);
    ok(path + " stays while pointer is in the panel", await open());
    ok(path + " four photos loaded", await p.evaluate(() => [...document.querySelectorAll("#services-panel img")].every((i) => i.complete && i.naturalWidth > 0)));
    // 6 leave: closes
    await p.mouse.move(cx, 560, { steps: 6 }); await p.waitForTimeout(600);
    ok(path + " leaving closes", !(await open()));
    // 7 leave and come back within the delay: stays
    await p.mouse.move(cx, cy, { steps: 4 }); await p.waitForTimeout(400); await p.mouse.move(cx, 200, { steps: 4 }); await p.mouse.move(cx, 520); await p.waitForTimeout(80); await p.mouse.move(cx, 200); await p.waitForTimeout(500);
    ok(path + " quick out and back stays open", await open());
    // 8 scroll under it closes
    await p.mouse.wheel(0, 400); await p.waitForTimeout(700);
    ok(path + " scrolling on closes", !(await open()), JSON.stringify(await p.evaluate(() => [scrollY, document.activeElement.tagName, document.querySelector("#services-panel").matches(":hover"), document.querySelector("nav[aria-label=Main] li button").matches(":hover")])));
    await p.evaluate(() => scrollTo(0, 0)); await rest();
    // 9 opened by click with the pointer away (keyboard): outside press closes
    await chev.focus(); await p.keyboard.press("Enter"); await p.waitForTimeout(300); ok(path + " Enter on chevron opens", await open());
    await p.mouse.click(300, 520); await p.waitForTimeout(300); ok(path + " press outside closes", !(await open()));
    // 10 escape
    await rest(); await chev.focus(); await p.keyboard.press("Enter"); await p.waitForTimeout(200); await p.keyboard.press("Escape"); await p.waitForTimeout(300);
    ok(path + " Escape closes and focus returns", !(await open()) && await chev.evaluate((e) => e === document.activeElement));
    // 11 rapid in/out ten times: ends shut, no stuck state
    for (let i = 0; i < 10; i++) { await p.mouse.move(cx, cy); await p.waitForTimeout(40); await p.mouse.move(300, 450); await p.waitForTimeout(40); }
    await p.waitForTimeout(600); ok(path + " rapid in and out ends shut", !(await open()));
    // 12 link in the panel goes to its page, panel shut there
    await p.mouse.move(cx, cy, { steps: 3 }); await p.waitForTimeout(400);
    await p.locator("#services-panel a").nth(1).click(); await p.waitForURL(/\/services\/.+/); await p.waitForTimeout(600);
    ok(path + " panel link navigates and shuts", !(await open()), p.url());
    await p.close();
  }
  await b.close(); process.exit(bad ? 1 : 0);
})();
