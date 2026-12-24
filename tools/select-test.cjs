// The list fields (components/forms/Select.tsx) on /contact and /projects: mouse, keys, label, form value; phones keep the browser's select.
// Use: tools/phone.sh select-test.cjs     Pictures go to /tmp/marriotz-select. PASS / FAIL per case, exit 1 on any FAIL.
const { chromium } = require("/home/muqsit/stravitech/offertag-full/offertag-website/web/node_modules/playwright");
const BASE = process.env.BASE || "http://localhost:8090", OUT = "/tmp/marriotz-select/";
require("fs").mkdirSync(OUT, { recursive: true });
(async () => {
  const b = await chromium.launch();
  let bad = 0; const ok = (name, cond, extra = "") => { if (!cond) bad++; console.log(cond ? "PASS" : "FAIL", name, extra); };
  const p = await b.newPage({ viewport: { width: 1345, height: 600 } });
  p.on("pageerror", (e) => console.log("PAGEERROR", e.message));
  await p.goto(BASE + "/contact", { waitUntil: "networkidle" });
  const btn = p.locator('form [role="combobox"]');
  await btn.scrollIntoViewIfNeeded();
  const boxS = await p.locator('form select[name="work"]').boundingBox(), boxB = await btn.boundingBox();
  ok("button covers select", Math.abs(boxS.width - boxB.width) < 1 && Math.abs(boxS.height - boxB.height) < 1, JSON.stringify([boxS, boxB]));
  await p.screenshot({ path: OUT + "sel-closed.png" });
  await btn.click(); await p.waitForTimeout(400);
  ok("opens on click", await btn.getAttribute("aria-expanded") === "true");
  await p.screenshot({ path: OUT + "sel-open.png" });
  await p.locator('form [role="option"]').nth(2).hover(); await p.waitForTimeout(150);
  await p.screenshot({ path: OUT + "sel-hover.png" });
  await p.locator('form [role="option"]').nth(2).click(); await p.waitForTimeout(300);
  ok("click chooses", await p.locator('form select[name="work"]').inputValue() === "HT/LT panels & bus duct" && await btn.innerText() === "HT/LT panels & bus duct", await btn.innerText());
  ok("closed after choice", await btn.getAttribute("aria-expanded") === "false");
  ok("focus back on field", await btn.evaluate((e) => e === document.activeElement));
  await p.keyboard.press("ArrowDown"); await p.keyboard.press("ArrowDown"); await p.keyboard.press("Enter"); await p.waitForTimeout(200);
  ok("keys choose", await p.locator('form select[name="work"]').inputValue() === "MSEDCL approvals & liaisoning", await p.locator('form select[name="work"]').inputValue());
  await p.keyboard.press("Enter"); await p.keyboard.press("Escape"); await p.waitForTimeout(200);
  ok("escape closes", await btn.getAttribute("aria-expanded") === "false");
  await p.keyboard.press("t"); await p.keyboard.press("Enter"); await p.waitForTimeout(200);
  ok("typing finds a row", (await p.locator('form select[name="work"]').inputValue()).startsWith("T"), await p.locator('form select[name="work"]').inputValue());
  await btn.click(); await p.mouse.click(30, 300); await p.waitForTimeout(200);
  ok("outside press closes", await btn.getAttribute("aria-expanded") === "false");
  await p.locator("form label", { hasText: "Kind of work" }).locator("span").first().click(); await p.waitForTimeout(150);
  ok("label click focuses field", await btn.evaluate((e) => e === document.activeElement));
  // tab order: phone -> email -> work -> site
  await p.locator('form input[name="email"]').focus(); await p.keyboard.press("Tab");
  ok("tab reaches the field", await btn.evaluate((e) => e === document.activeElement));
  await p.keyboard.press("Tab");
  ok("tab leaves to site", await p.evaluate(() => document.activeElement.getAttribute("name")) === "site");
  // form data carries the value
  const sent = await p.evaluate(() => new FormData(document.querySelector("form")).get("work"));
  ok("form carries value", !!sent, sent);
  // projects filters
  await p.goto(BASE + "/projects", { waitUntil: "networkidle" });
  const d = p.locator('[role="combobox"][aria-label="District"]');
  await d.scrollIntoViewIfNeeded(); await p.evaluate(() => scrollBy(0, -150)); await p.waitForTimeout(300);
  const before = await p.locator("ul li a[href^='/projects/']").count();
  await d.click(); await p.waitForTimeout(400);
  await p.screenshot({ path: OUT + "sel-district.png" });
  const opt = p.locator('[role="listbox"][aria-label="District"] [role="option"]:not([aria-disabled])').nth(1);
  const name = await opt.innerText(); await opt.click(); await p.waitForTimeout(500);
  ok("district filter applies", (await d.innerText()) === name, name);
  await p.screenshot({ path: OUT + "sel-district-after.png" });
  // phone: native select shown, no button
  const ph = await b.newPage({ viewport: { width: 390, height: 780 }, hasTouch: true, isMobile: true });
  await ph.goto(BASE + "/contact", { waitUntil: "networkidle" });
  ok("phone keeps native select", await ph.locator('form select[name="work"]').isVisible() && !(await ph.locator('form [role="combobox"]').isVisible()));
  await ph.locator('form select[name="work"]').scrollIntoViewIfNeeded(); await ph.screenshot({ path: OUT + "sel-phone.png" });
  await b.close(); process.exit(bad ? 1 : 0);
})();
