# Status: start here

Replace this file's contents as work moves. Never append history.

**Updated:** 24 December 2026 (every page unlocked on the founder's word; wording round, SEO v04 and the "How a project runs" rebuild committed with it)
**Phase:** every page in plan-v3 is rebuilt in the v3 style and served: Home, /about, /projects + every /projects/<slug>, /services + the four /services/<slug>, /quality-safety, /clients, /contact, and the old home at /oldhome (not linked). The site is UNLOCKED (24 Dec). Still unindexed until launch.
**SAFE TO CLEAR:** yes. Nothing running except the dev server (8090). Work is on main; check `git status -sb` for anything unpushed.

## NOW
- Two sessions work this repo. **STITCH-DESIGNER** owns `src/app/(site)/services/**`, `src/components/services/**`, `src/content/m/service-pages.ts`, `public/services/**`, the header (`src/components/ui/SiteHeader.tsx`, `HeaderBar.tsx`, `.module.css`), the lock tooling and Vercel publishing. This session owns everything else (Home sections, project/quality/clients/contact pages, footer, docs).
- **Lock:** off since 24 Dec. `tools/pages.sh lock` hides pages again (Home, /about, /projects and /services stay open); only on the founder's word. Use `import Link from "@/components/ui/Link"` (never next/link). No new folders in src/app. Never `git clean -x`, never push `full-site`.
- **Publishing:** live site https://marriotz-website.vercel.app is published by STITCH by hand from a clean clone of main (Vercel's GitHub app not yet allowed). Never run `vercel` from this folder. After a push, tell STITCH to publish.
- **GitHub repo is PUBLIC.** research/ and source/ are git-ignored and must stay so.

## 23 DEC (committed 24 Dec)
- **SEO wording v04** (content writer, agreed with Irfan) applied to main's working tree: About, Projects, 40 project pages, and Quality & Safety, Clients, Contact (patch paths remapped to `src/app/_locked/site/`; `tools/pages.sh save` run).
- **Founder's wording (23 Dec):** Home h1 "Government licensed turnkey electrical contractors & suppliers for industry"; About band "All electrification, from liaisoning to handover" + his paragraph; **7+ years everywhere** (was 15+: Home, Projects, About figure and text); "EHV to ELV" order (Home, footer, About facts); service 04 is "Liaisoning, Approvals & Testing" (Maintenance out of the title and sub; maintenance still listed as work done); "How a project runs" lines in `content/m/process.ts` (site survey; cable sizing and equipment rating; coordination and BOM preparation; load sanction and plan approval for new electricity connectivity; MSETCL/MSEDCL; CEIG plan approval and charging permission; Gram-Panchayat; design of earth pits).
- **Favicon:** `src/app/icon.png` + `apple-icon.png`, the logo's amber M on dark, made by `tools/favicon.mjs`. Home tab title now starts with "Marriotz |"; inner pages keep "<page> | Marriotz".
- Touched STITCH's files on the founder's direct word: `content/m/service-pages.ts` (approvals h1, sub, description). Tell STITCH.
- **Second pass (same day, "write content consistently"):** the new positioning carried through: hero lead and footer line ("from liaisoning to handover", government licensed turnkey contractors and suppliers), Home and layout descriptions, About text, FAQ scope answers in EHV-to-ELV order, "Liaisoning to handover" on service 01, BOM on the turnkey page, and "maintenance" out of service names, the Services lead, /services description, Contact text and the enquiry form option. Customer-side "send your BOQ" lines stay.
- **"How a project runs" rebuilt (23 Dec, founder: "serious bugs, find the root cause"):** `home3/build/BuildMotion.tsx` hold-and-step engine rewritten; reasons and rules are in its top comment and in docs/decisions.md. Also fixed: the Home Projects rail swallowed the wheel (`overflow-y: hidden`). Tests: `tools/swipe-test.cjs` (21 input cases; run also with `SLOW=4`) and `tools/frames-test.cjs`. All pass headless; NOT yet tried on his own trackpad and mouse. Dwell is now 4 s, card slide 0.55 s. 24 Dec (founder): the count waits while the pointer is on the cards, then goes on. Suite is 23 cases, passes at normal speed and SLOW=4. Production build of exactly what a commit would hold: passes (52 pages).
- To confirm with him: "Foundations, earth mat and design of earth pits" (he wrote only "design of earth pits"); v04 text said 15+ years, changed to his 7+.

## NEXT
1. Wait for the founder's look at: Home (Trusted by strip, testimonials, FAQ), footer wordmark, /projects + project pages, /quality-safety, /clients, /contact ("Get in touch").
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
1. Founder: looks listed in NEXT 1; whether to allow Vercel's GitHub app; repo public or private.
2. Client: founding year, photos (directors, office, crews in PPE), licence class/number, logo permissions, WhatsApp number, sample test report, claims in `docs/plan.md` and `docs/seeded/`.

## RIG
- Headless shots: `LD_LIBRARY_PATH=/home/muqsit/.cache/pw-libs/x/usr/lib/x86_64-linux-gnu`, Playwright at `/home/muqsit/stravitech/offertag-full/offertag-website/web/node_modules/playwright`, exe `~/.cache/ms-playwright/chromium_headless_shell-1255/.../chrome-headless-shell`. Tools: `tools/look.sh`, `tools/scrollshot.cjs`, `tools/swipe-test.cjs` (Home build input test, 21 cases, PASS/FAIL; `SLOW=4` for a slowed CPU), `tools/frames-test.cjs` (frame pacing).
- Code map: Home `src/components/home3/`; About `about3/`; Projects `projects3/` + explorer in `home3/ProjectExplorer.tsx` (views prop, ?view=map) and `home3/Reach.tsx` (`Explorer`); project pages `project/`; Q&S `quality3/` + `content/m/quality-page.ts`; Clients `clients3/` + `content/m/clients-list.ts`; Contact `contact3/`; footer `ui/SiteFooter.*`.
- Ports: 8774 and 8775 belong to STITCH mock-ups; leave them.
