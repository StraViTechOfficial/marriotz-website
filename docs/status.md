# Status: start here

Replace this file's contents as work moves. Never append history.

**Updated:** 21 December 2026, morning (checkpoint)
**Phase:** every page in plan-v3 is rebuilt in the v3 style; all wait for the founder's look. The site is LOCKED except About and Projects: Home, /about, /projects + every /projects/<slug>, /services and the four /services/<slug> pages are served (About and Projects unlocked 22 Dec on the founder's word; pages.sh, hidden.mjs, Link.tsx and the pre-push hook keep them open). Branch content-writing (pushed) has every page unlocked for the content writer; never publish it.
**SAFE TO CLEAR:** yes. Nothing running except the dev server (8090). main = origin/main at `fa20c56` plus this checkpoint's local docs commit (not pushed; push only on his word).

## NOW
- Two sessions work this repo. **STITCH-DESIGNER** owns `src/app/(site)/services/**`, `src/components/services/**`, `src/content/m/service-pages.ts`, `public/services/**`, the header (`src/components/ui/SiteHeader.tsx`, `HeaderBar.tsx`, `.module.css`), the lock tooling and Vercel publishing. This session owns everything else (Home sections, project/quality/clients/contact pages, footer, docs).
- **Lock:** hidden route files live in `src/app/_locked/site/<name>/` (about, projects, quality-safety, clients, contact) and `_locked/root/oldhome`; editable, not served; ignored on main via `.git/info/exclude`, stored on local branch `full-site`. Use `import Link from "@/components/ui/Link"` (never next/link). After changing a hidden page: `tools/pages.sh save`; after adding files for one: `tools/pages.sh lock`; before any commit: `tools/pages.sh check`. Run `tools/pages.sh unlock` only when the founder says "unlock" (then tell STITCH). No new folders in src/app. Never `git clean -x`, never push `full-site`.
- **Publishing:** live site https://marriotz-website.vercel.app is published by STITCH by hand from a clean clone of main (Vercel's GitHub app not yet allowed). Never run `vercel` from this folder. After a push, tell STITCH to publish.
- **GitHub repo is PUBLIC.** research/ and source/ are git-ignored and must stay so.

## NEXT
1. Wait for the founder's look at: Home (Trusted by strip, testimonials, FAQ), footer wordmark, and, once he unlocks, /projects + project pages, /quality-safety, /clients, /contact ("Get in touch").
2. Fix what he asks, section by section, desktop (1345 x 600) then phone; sweep 320/375/768/1024 for sideways overflow.
3. Open items for later: WhatsApp number, real form service, two placeholder photos from SEO v03 (panels AMF item, approvals maintenance item), testimonial card mismatches and Rahatni/Rahatani spelling (see docs/seeded/seo-content.md), logo permissions, client to confirm seeded practice claims.

## RULINGS (this sitting, 19-21 Dec; logged in docs/decisions.md)
- Home "How a project runs": mouse-wheel trap, fast-spin skip, all-cards flash and tablet mode fixed.
- Projects page: head + Grid/Map browser (photo grid default, district map one click away) + contact band; the map left Home; project pages link back to /projects. Projects only from marriotz.com; seeds logged.
- Quality & Safety: tests by equipment (5 tabs, 7 s bar), three checks before charging, safety, handover documents; no ISO / incident figures / time limits.
- Clients: logo wall (hover or tap shows the work), every client by sector, testimonials as a reading list.
- Contact: ways to reach + enquiry form, "After you send", office with Google map embed (after krishamechatronics.com). Heading "Get in touch" (STITCH, founder's word).
- Footer: "Electromech / & Engineering Projects" beside MARRIOTZ in Bricolage Grotesque 500 (founder picked option 4; italics rejected; Compote shown but needs a paid licence).
- Home: "Clients include" → "Trusted by"; all small labels one caps style; "Selected projects · 6 of 40" line removed (said it twice).
- Clean-up (plan-v3 step 6): 46 unused old files deleted (in git history).

## WAITING
1. Founder: looks listed in NEXT 1; when to "unlock"; whether to allow Vercel's GitHub app; repo public or private.
2. Client: founding year, photos (directors, office, crews in PPE), licence class/number, logo permissions, WhatsApp number, sample test report, claims in `docs/plan.md` and `docs/seeded/`.

## RIG
- Headless shots: `LD_LIBRARY_PATH=/home/muqsit/.cache/pw-libs/x/usr/lib/x86_64-linux-gnu`, Playwright at `/home/muqsit/stravitech/offertag-full/offertag-website/web/node_modules/playwright`, exe `~/.cache/ms-playwright/chromium_headless_shell-1255/.../chrome-headless-shell`. Tools: `tools/look.sh`, `tools/scrollshot.cjs`, `tools/swipe-test.cjs` (Home build trackpad test).
- Code map: Home `src/components/home3/`; About `about3/`; Projects `projects3/` + explorer in `home3/ProjectExplorer.tsx` (views prop, ?view=map) and `home3/Reach.tsx` (`Explorer`); project pages `project/`; Q&S `quality3/` + `content/m/quality-page.ts`; Clients `clients3/` + `content/m/clients-list.ts`; Contact `contact3/`; footer `ui/SiteFooter.*`.
- Ports: 8774 and 8775 belong to STITCH mock-ups; leave them.
