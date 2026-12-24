# SEO: what is in place, how to go live

Checked with `node tools/seo-check.cjs` (52 pages; run it after any change to a page, a title or a photo).

## Where things are
| What | Where |
|---|---|
| Titles, descriptions, share photos, change dates, company profiles | `src/content/m/seo.ts` (service and project words stay in `service-pages.ts` and `projects.ts`) |
| Site address, launch switch, old addresses | `src/lib/seo/site.ts`; `/Projects`, `/Services`, `/Contact` are in `src/proxy.ts` |
| Head tags · structured data | `src/lib/seo/meta.ts` · `src/lib/seo/jsonld.tsx` |
| Sitemap, robots, manifest | `src/app/sitemap.ts`, `robots.ts`, `manifest.ts` |
| Share images, 1200 x 630 | `public/og`, made by `tools/og.mjs` |
| Cache and security headers | `next.config.ts` |

**When a page's words or photos change,** change its `updated` day in `seo.ts`. When a title or share photo changes, run
`tools/phone.sh "$PWD/tools/og.mjs"`. When a photo is replaced, give it a new file name (browsers keep photos 30 days).

**Company type:** schema.org has one type for electrical contracting, `Electrician`, a kind of local business. The services,
"HT/LT", "220 kV" and all-India area in the same data make the scale clear.

## Pictures and speed (24 Dec 2026, night)
- **Alt text:** every picture a visitor is meant to read has it. A project's photo is named by `src/lib/seo/alt.ts`: "site photograph" for the client's own,
  "representative photo" for stock, so stock never claims a job. Logos say "<company> logo". Pictures that only repeat what is beside them, or sit in a hidden
  layer (the hero film, the services disc), stay empty on purpose.
- **While a photo loads** its box shows a grey ground with a moving band (`src/lib/shimmer.ts`, `placeholder={SHIMMER}`). Not for logos or thumbnails.
- **A page's main photo** carries `priority fetchPriority="high"`: in Next 16 `priority` alone no longer asks for high priority.
- **Measured** with Lighthouse on a production build (Google's PageSpeed API allows no more tests today): laptop 99 to 100 on all eleven pages tested;
  phone 96 to 99, except About 83 and Projects 88, whose figure is the test's own estimate on a local server (the picture was painted at 0.18 s). Accessibility and
  best practices 100 on all. Quality & Safety no longer shifts on load (was 0.21). Run PageSpeed on the public address after publishing and judge there.
- Tried and dropped: styles inside the page (`inlineCss`). No gain in three runs each way, and the page tripled in size.

## Going live
Until launch every page, photo and header says noindex. `robots.txt` blocks nothing on purpose: a crawler must open a page to see its noindex.

1. In Vercel, Production only: `SITE_LIVE=1`. (`NEXT_PUBLIC_SITE_URL` is only needed if the address is not https://marriotz.com.)
   Both are read at build time: **deploy again** after setting them.
2. Domain: `marriotz.com` is the main one. `www.marriotz.com` redirects to it (today www shows a Google 404). Set the vercel.app address to redirect too;
   it stays noindex in any case, as do previews.
3. `BASE=https://marriotz.com LIVE=1 node tools/seo-check.cjs` must pass.
4. Google Search Console: add a **Domain** property for marriotz.com and verify it with the DNS record it gives. (Or put its HTML-tag code in
   `GOOGLE_SITE_VERIFICATION` and deploy.) Submit `https://marriotz.com/sitemap.xml`. Then use URL Inspection, "Request indexing", for Home, the four services,
   Projects, About and Contact. Do the same in Bing Webmaster Tools (it can import from Google).
5. Google Business Profile: a listing already exists (the contact page's map). The client claims it, then sets the name, phone, website and address
   exactly as on the site, a category for electrical contracting, the four services and real photos.
6. After two to four weeks: Search Console, Pages report. Look for pages not indexed and for old addresses returning 404.

**The list of pages under the result (sitelinks)** is Google's choice; nobody can switch it on. It shows mostly for searches of the company's name, once the pages
are indexed. What helps is done: one name, one menu, short distinct titles, breadcrumbs, links in words. What is left is time, the Business Profile, and other sites
(clients, suppliers, directories, LinkedIn) naming and linking to Marriotz.

## Searches and the page that answers them
No search volumes are held in this repo; Irfan has the Semrush figures.

| Search | Page | State |
|---|---|---|
| Marriotz, MEEP electrical | `/` | Covered |
| Electrical contractor in Pune, turnkey electrical contractor | `/`, `/services/turnkey-electrical-projects` | Covered |
| HT LT contractor | `/`, turnkey page | Covered |
| 33/11 kV, 132 kV, 220 kV substation contractor | `/services/ehv-substations-and-lines` | Covered; finished work to 132 kV |
| 33 kV line contractor, RMU, metering kiosk, HT cable laying | Substations page, project pages | Covered as items |
| MSEDCL liaisoning, load sanction, CEIG approval | `/services/approvals-and-liaisoning` | Covered |
| HT/LT panel supplier, VCB, PCC, MCC, APFC, bus duct | `/services/panels-bus-duct-automation` | Covered |
| Transformer testing, thermography | `/quality-safety`, approvals page | Covered |
| Industrial electrical contractor | `/clients` | Partly |
| Electrical contractor in Chakan, Hinjewadi, Bhosari MIDC | Project pages, FAQ | **Gap** |
| How to get an HT connection in Maharashtra | An answer on the turnkey page | **Gap** |
| Rooftop solar for factories | An item on the turnkey page | Thin; no solar project to show |

**Proposed, not built:** (1) *HT connection in Maharashtra: load, voltage, papers, steps*, a guide checked by the client's engineer; it answers a question buyers search
before they need a contractor. (2) *Electrical work in Pune's MIDC areas*, one page with the real jobs there; not a copy per area. (3) A privacy policy, because the site has an
enquiry form; the old site linked to one that never existed.

## Only the client can supply
Social profile links (add to `SAME_AS`) · access to the Google Business Profile and to the domain's DNS · one address spelling, Rahatani or Rahatani, used everywhere ·
founding year, opening hours, licence number and GSTIN (left out of the data until confirmed) · whether MEEP or Marriotz is the name to lead with everywhere (the logo reads MEEP).
