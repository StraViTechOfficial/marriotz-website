# Status: start here

Replace this file's contents as work moves. Never append history.

**Updated:** 24 December 2026, launch round
**Phase:** launch round and the new Clients page committed, pushed and published to https://marriotz-website.vercel.app (hidden from Google). Next is launch day.
**Pages:** Home, /about, /services + 4, /projects + 40, /gallery, /quality-safety, /clients, /contact, /privacy-policy. /oldhome is deleted. All hidden from Google until launch.

## THIS ROUND
- **Phones:** every page redesigned below 900 px; laptop unchanged except the footer's privacy link, the Quality safety photo and the two spellings. Rules: `docs/handoff/phone-brief.md`.
- **Enquiry forms** send by SMTP: `src/app/actions/enquiry.ts`, `src/lib/mail.ts`, `src/components/forms/useEnquiry.tsx`. Tested with a dummy mailbox, not yet with Zoho. Settings: `.env.example`.
- **SEO:** `docs/seo.md`. Launch switch `SITE_LIVE=1`, read at build time.
- Founder's launch answers: last entry of `docs/decisions.md`.



## NEXT
1. Founder tries it on a real phone. Never tested on one yet, nor on iPhone Safari.
2. To publish again: commit, push, then `vercel deploy --prod` from a clean clone of main linked to the Vercel project `marriotz-website`. Never run `vercel` from this folder.
3. Launch day: hosting plan, SMTP settings, domain (keep the Zoho mail records), one real test enquiry, then `SITE_LIVE=1` and Search Console.

## WAITING
- Founder: Zoho app password (goes into the hosting settings), hosting account, domain login, repo to private.
- Client: the names behind "45+ clients" (33 are named), original logo files; approve the privacy policy; real photos per project (about 20 repeats between projects), a crew photo in full PPE, larger originals; YM Motors, Chennai or Bhosari; opening hours; the Google listing.

## RULES THAT STILL HOLD
- Use `import Link from "@/components/ui/Link"`, never next/link. Never `git clean -x`. Never push `full-site`. research/ and source/ stay git-ignored.
- Before saying a change is done: `tools/phone.sh desk-lock.cjs check`, `phone.cjs`, `rail-test.cjs`, `gallery-test.cjs`, `swipe-test.cjs`, `leave-test.cjs` (leaves each page mid-scroll; also with 390x780), and `node tools/seo-check.cjs`.

## RIG
- Headless shots: `LD_LIBRARY_PATH=/home/muqsit/.cache/pw-libs/x/usr/lib/x86_64-linux-gnu`, Playwright at `/home/muqsit/stravitech/offertag-full/offertag-website/web/node_modules/playwright`, exe `~/.cache/ms-playwright/chromium_headless_shell-1255/.../chrome-headless-shell`. Tools: `tools/look.sh`, `tools/scrollshot.cjs`, `tools/swipe-test.cjs` (Home build input test, 21 cases, PASS/FAIL; `SLOW=4` for a slowed CPU), `tools/frames-test.cjs` (frame pacing).
- Code map: Home `src/components/home3/`; About `about3/`; Projects `projects3/` + explorer in `home3/ProjectExplorer.tsx` (views prop, ?view=map) and `home3/Reach.tsx` (`Explorer`); project pages `project/`; Q&S `quality3/` + `content/m/quality-page.ts`; Clients `clients5/` + `content/m/clients-list.ts`; Contact `contact3/`; footer `ui/SiteFooter.*`.
- Ports: 8774 and 8775 belong to STITCH mock-ups; leave them.
