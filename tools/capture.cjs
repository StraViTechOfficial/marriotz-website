// Filmstrip of outside websites for research. Headless only. Run: node tools/capture.cjs <outDir> name=url ...
// Saves <name>.jpg (desktop, scrolled in steps), <name>-phone.jpg, and prints text, effects and what moves by itself.
const { chromium } = require("/home/muqsit/stravitech/offertag-full/offertag-website/web/node_modules/playwright");
const sharp = require("sharp");
const fs = require("fs");
const exe = "/home/muqsit/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell";
const [, , out, ...list] = process.argv;
fs.mkdirSync(out, { recursive: true });

async function strip(page, file, W, H, cols, max) {
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  const step = Math.max(H * 0.9, (total - H) / (max - 1) || H);
  const cells = [];
  for (let i = 0; i < max && (i === 0 || i * step < total - H * 0.3); i++) {
    await page.mouse.wheel(0, i ? step : 0);
    await page.waitForTimeout(1100);
    const w = W > 600 ? 640 : 300;
    const h = Math.round((w * H) / W);
    cells.push({ input: await sharp(await page.screenshot({ timeout: 15000 })).resize(w, h).toBuffer(), left: (i % cols) * (w + 8), top: Math.floor(i / cols) * (h + 8), w, h });
  }
  const { w, h } = cells[0];
  await sharp({ create: { width: cols * (w + 8), height: Math.ceil(cells.length / cols) * (h + 8), channels: 3, background: "#f0f" } })
    .composite(cells.map(({ input, left, top }) => ({ input, left, top }))).jpeg({ quality: 78 }).toFile(file);
  return total;
}

(async () => {
  const browser = await chromium.launch({ executablePath: exe });
  for (const item of list) {
    const [name, url] = [item.slice(0, item.indexOf("=")), item.slice(item.indexOf("=") + 1)];
    for (const phone of [false, true]) {
      const [W, H] = phone ? [390, 800] : [1440, 900];
      const context = await browser.newContext({ viewport: { width: W, height: H }, isMobile: phone, hasTouch: phone });
      const page = await context.newPage();
      try {
        await page.goto(url, { waitUntil: "domcontentloaded", timeout: 35000 });
        await page.waitForTimeout(4500);
        for (const label of ["Accept all", "Accept All", "Accept", "Allow all", "Got it", "I agree"]) {
          const b = page.getByRole("button", { name: label, exact: true }).first();
          if (await b.isVisible().catch(() => false)) { await b.click({ timeout: 1500 }).catch(() => {}); break; }
        }
        await page.addStyleTag({ content: process.env.HIDE ? `${process.env.HIDE}{display:none!important}` : "" }).catch(() => {});
        if (!phone) {
          const info = await page.evaluate(() => ({
            h: [...document.querySelectorAll("h1,h2,h3")].map((e) => e.innerText.trim().replace(/\s+/g, " ")).filter((t) => t.length > 2).slice(0, 34),
            nav: [...document.querySelectorAll("header a, nav a")].map((a) => a.innerText.trim()).filter(Boolean).slice(0, 16),
            buttons: [...new Set([...document.querySelectorAll("a[class*=btn],a[class*=button],button")].map((a) => a.innerText.trim()).filter((t) => t && t.length < 40))].slice(0, 12),
            video: [...document.querySelectorAll("video")].length, canvas: document.querySelectorAll("canvas").length, lottie: document.querySelectorAll("lottie-player,dotlottie-player,[data-animation-type=lottie]").length,
            looping: [...new Set(document.getAnimations().filter((a) => a.effect?.getTiming().iterations === Infinity).map((a) => a.animationName || "anim"))].slice(0, 8),
            fonts: [...new Set([...document.querySelectorAll("h1,h2,p")].slice(0, 20).map((e) => getComputedStyle(e).fontFamily.split(",")[0]))],
          }));
          console.log(`\n## ${name} ${url}\n` + JSON.stringify(info));
        }
        const total = await strip(page, `${out}/${name}${phone ? "-phone" : ""}.jpg`, W, H, phone ? 6 : 3, phone ? 6 : 9);
        console.log(name, phone ? "phone" : "desktop", "height", total, "overflow", await page.evaluate(() => document.documentElement.scrollWidth - innerWidth));
      } catch (e) {
        console.log(`\n## ${name} ${phone ? "phone" : "desktop"} FAILED`, String(e).slice(0, 160));
      }
      await context.close();
    }
  }
  await browser.close();
})();
