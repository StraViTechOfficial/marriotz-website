// Shared by phone.cjs and desk-lock.cjs: headless browser, one or two at a time on this machine.
const { chromium } = require("/home/muqsit/stravitech/offertag-full/offertag-website/web/node_modules/playwright");
const exe = "/home/muqsit/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell";
const PAGES = ["/", "/about", "/services", "/services/turnkey-electrical-projects", "/services/ehv-substations-and-lines", "/services/panels-bus-duct-automation",
  "/services/approvals-and-liaisoning", "/projects", "/projects/nipro-shirwal", "/projects/iljin-kesurdi", "/projects/walchandnagar", "/gallery", "/quality-safety", "/clients", "/contact", "/privacy-policy", "/no-such-page"];
// Runs jobs a few at a time in one browser: quick, without filling the memory.
const pool = async (jobs, n = 4) => { let i = 0; await Promise.all(Array.from({ length: n }, async () => { while (i < jobs.length) await jobs[i++](); })); };
// Home's opening (home3/opening.ts) counts as already seen, so the other tests look at the page itself. OPENING=1 lets it play.
const launch = async () => {
  const b = await chromium.launch({ executablePath: exe }), make = b.newContext.bind(b);
  const seen = (x) => (process.env.OPENING ? x : x.addInitScript(() => { try { sessionStorage.setItem("opening", "1"); } catch {} }).then(() => x));
  b.newContext = async (o) => seen(await make(o));
  const page = b.newPage.bind(b); b.newPage = async (o) => seen(await page(o));
  return b;
};
module.exports = { pool, launch, PAGES, BASE: process.env.BASE || "http://localhost:8090",
  slug: (p) => (p === "/" ? "home" : p.slice(1).replace(/\//g, "_")) };
