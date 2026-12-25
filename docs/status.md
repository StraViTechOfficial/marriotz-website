# Status: start here

Replace this file's contents as work moves. Never append history.

**Updated:** 25 December 2026
**Phase:** **marriotz.com serves `main` at `7310bb2` and is OPEN to Google** (published 24 Dec 2026, about 21:20, with `SITE_LIVE=1` set for Production on Vercel). `BASE=https://marriotz.com LIVE=1 node tools/seo-check.cjs` passes. The night round and the founder's new Home film are live.
**Pages:** Home, /about, /services + 4, /projects + 41, /gallery, /quality-safety, /clients, /contact, /privacy-policy. /oldhome is deleted. All open to Google since 24 Dec 2026.

## THIS ROUND
- **25 Dec, on this machine only, not committed or published:** new Home film (`film3*`); EFC, Belding and TCC logos on Clients, logos in moving rows, all in view; new ongoing project `/projects/md-india-mundhwa`. Details: last two entries of `docs/decisions.md`. `/`, `/clients` and `/projects` differ from `tools/.desk-lock` on purpose: save it again once he approves.
- **Night round (24 Dec), live:** all of it is listed in the last entry of `docs/decisions.md`; pictures and speed in `docs/seo.md`. In short: alt text everywhere (`src/lib/seo/alt.ts`), loading shimmer (`src/lib/shimmer.ts`), our own dropdown (`src/components/forms/Select.tsx`), Services panel fixes (`ui/HeaderBar.tsx`), "Website by StraViTech" in the footer, darker `--faint`, Quality & Safety no longer shifts, and the **new Home film** (`public/video/film*`, `home2/HeroVideo.tsx`). `tools/.desk-lock` was saved after it.
- Lighthouse rig used that night was in a scratch folder (gone after a reboot): `npm i lighthouse`, Chrome at `~/.cache/ms-playwright/chromium-1248/chrome-linux64/chrome`, against a production build on 8097. Phone scores swing 15 to 20 points when this machine is busy: take three runs and compare against a control page.
- **Photos (24 Dec, evening):** Irfan's stock photos applied, mixed with the client's own; rule and choices in the last entry of `docs/decisions.md`. Main before it: branch `main-before-photos-2026-12-24` (to go back: point main at it). Gallery: all 73 of the client's photos plus 15 stock cards; `tools/gallery-test.cjs` expects 87 cards. Judge that test on a production build: on the dev server its hover case times out when the machine is busy. Gallery frame pacing at 4x slower CPU: mean 25.4 ms on the live site against a limit of 25 (was one frame over before too); the `reduced motion` case of the gallery test is flaky. `tools/.desk-lock` was saved again after this round.
- **Phones:** every page redesigned below 900 px; laptop unchanged except the footer's privacy link, the Quality safety photo and the two spellings. Rules: `docs/handoff/phone-brief.md`.
- **Enquiry forms** send by SMTP: `src/app/actions/enquiry.ts`, `src/lib/mail.ts`, `src/components/forms/useEnquiry.tsx`. Tested with a dummy mailbox, not yet with Zoho. Settings: `.env.example`.
- **Home's opening:** `src/components/home3/opening.ts`, run by `ui/HeadScript.tsx`. See it again with `/?opening`. Test: `OPENING=1 tools/phone.sh opening-test.cjs`; other tests treat it as seen (`tools/kit.cjs`). The hero film waits for it (`home2/HeroVideo.tsx`). The other ideas: `research/entrance-library/README.md`.
- **SEO:** `docs/seo.md`. Launch switch `SITE_LIVE=1`, read at build time.
- Founder's launch answers: last entry of `docs/decisions.md`.

## NEXT
Read `research/domain-move.md` (internal: plan, records as found, the prompt for the browser extension).
0. Search Console: add the Domain property, verify by DNS, submit `https://marriotz.com/sitemap.xml`, request indexing for Home, the four services, Projects, About, Contact (`docs/seo.md`, step 4). Bing the same. Run PageSpeed Insights on the public address (the API quota was used up on 24 Dec).
1. Founder looks at the photo round on marriotz.com and says keep or swap back. Irfan wanted the link before it went live: send it to him.
   On his word: set `SITE_LIVE=1` (Production) and deploy again. marriotz.com says noindex until then, so do not leave it long.
   Publish: push main, fresh clean clone of main in a scratch folder, `vercel link --project marriotz-website --scope krisha-project`, `vercel deploy --prod`. Never run `vercel` from this folder. The CLI is not on PATH: `~/.npm/_npx/67eb4586ca667318/node_modules/.bin/vercel` (signed in). Then test the public address with `BASE=`.
2. Domain moved and checked (https, www, old links, email records). Keep the old Firebase site a week or two.
3. On his word: `SITE_LIVE=1`, deploy again, Search Console (`docs/seo.md`).
4. He tries the site on a real phone. Never tested on one, nor on iPhone Safari.

## WAITING
- Founder: yes to push, publish and add the domain; Vercel Pro (the account is on Hobby, non-commercial only); Zoho app password (he types it into Vercel himself; the enquiry form cannot send until then); GitHub repo to private (it is public, notes included; offered, no answer); the hero film cuts to a man with his face in his hands soon after the opening (told; he wants the film kept as it is for now).
- Client: the names behind "45+ clients" (33 are named), original logo files; approve the privacy policy; real photos per project (about 20 repeats between projects), a crew photo in full PPE, larger originals; YM Motors, Chennai or Bhosari; opening hours; the Google listing.

## RULES THAT STILL HOLD
- Use `import Link from "@/components/ui/Link"`, never next/link. Never `git clean -x`. Never push `full-site`. research/ and source/ stay git-ignored.
- Before saying a change is done: `tools/phone.sh desk-lock.cjs check`, `phone.cjs`, `rail-test.cjs`, `gallery-test.cjs`, `swipe-test.cjs`, `nav-test.cjs` (Services panel), `select-test.cjs` (dropdowns), `hero-test.cjs`, `hero-gap-test.cjs`, `logo-rows-test.cjs`, `leave-test.cjs` (leaves each page mid-scroll; also with 390x780), and `node tools/seo-check.cjs`.

## RIG
- Headless shots: `LD_LIBRARY_PATH=/home/muqsit/.cache/pw-libs/x/usr/lib/x86_64-linux-gnu`, Playwright at `/home/muqsit/stravitech/offertag-full/offertag-website/web/node_modules/playwright`, exe `~/.cache/ms-playwright/chromium_headless_shell-1255/.../chrome-headless-shell`. Tools: `tools/look.sh`, `tools/scrollshot.cjs`, `tools/swipe-test.cjs` (Home build input test, 21 cases, PASS/FAIL; `SLOW=4` for a slowed CPU), `tools/frames-test.cjs` (frame pacing).
- Code map: Home `src/components/home3/`; About `about3/`; Projects `projects3/` + explorer in `home3/ProjectExplorer.tsx` (views prop, ?view=map) and `home3/Reach.tsx` (`Explorer`); project pages `project/`; Q&S `quality3/` + `content/m/quality-page.ts`; Clients `clients5/` + `content/m/clients-list.ts`; Contact `contact3/`; footer `ui/SiteFooter.*`.
- Production test: copy the files to a scratch folder, `cp -al node_modules`, `next build`, `next start -p 8097`. Judge speed there, not on the dev server (8090). Known: `gallery-test` frame pacing at 4x slower CPU fails by one frame.
- Ports: 8774 and 8775 belong to STITCH mock-ups; leave them.
