# School software website

Marketing site for {BRAND} (currently "Sclasp"): school management software for Kanpur and Lucknow schools.
Next.js (App Router, TypeScript), Tailwind CSS v4, static export. No server needed: the build is a folder of HTML, CSS, JS and images.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000, live reload
npm run build      # static site in out/
npm start          # serve out/ at http://localhost:4321 (after a build)
```

Node 20 or newer.

## Change the words, prices and features

Everything the owners are likely to edit lives in three files. Change them, rebuild, done.

| File | What it holds |
|---|---|
| `src/config/site.ts` | Brand name and tagline, site URL, phone, WhatsApp number, email, address, hours, reply times, founders, proof (live school count, reference schools), onboarding weeks, form endpoint, GA4 id, company name, GSTIN, legal "last updated" date, social links |
| `src/content/features.ts` | Every feature, which plans include it, and `status: "live" \| "coming"`. A `coming` feature gets a "Coming in 2027" tag everywhere it is listed. To launch a feature, change its status to `"live"`. |
| `src/content/plans.ts` | Per-child prices, minimums, setup fee, WhatsApp allowances, add-ons, calculator range, the student count from which Pragati is recommended, GST rate. The calculator, plan cards, comparison table, home teaser and structured data all read from here. |

Other copy lives in `src/content/` (`faq.ts`, `school-day.ts`, `modules.ts`, `nav.ts`) and in the page files under `src/app/`.

**Placeholders.** Values in square brackets (for example `[phone number]`) show on the page as typed so they are easy to spot. A call, WhatsApp or email link whose value still contains `[` or `XXXX` is not rendered: WhatsApp buttons fall back to the booking page, and the footer and booking page show the placeholder text. Once you set real values, the links appear everywhere (header menu, hero, action bar, footer, booking page, CTA bands).

**Renaming the brand.** Change `brand.name` in `site.ts`. Every `{BRAND}` in the copy follows. If the name is not "Takhti", the slate mark is dropped and the wordmark is used alone (also in the icons and the Open Graph image). Replace `public/logo.svg` with the new wordmark. The brand was renamed from "Takhti" to "Sclasp", so the site now shows the wordmark alone and the icons show "S".

**Forms.** With `forms.endpoint` empty, "Request a visit" and "Send referral" open WhatsApp with the form filled in as a message (needs `contact.whatsappNumber`). With an endpoint set (for example a Formspree, Basin or your own URL), the forms POST JSON there and show the thank-you message.

**Analytics.** Set `analytics.ga4Id` to load Google Analytics 4. Events: `book_visit_submit`, `refer_submit`, `whatsapp_click`, `call_click`, `pricing_calc_change`.

## Founder photos

Put square photos at the paths given in `site.ts`:

- `public/founders/devansh.jpg`
- `public/founders/brother.jpg`

At least 640×640 px, under 200 KB each. The build checks whether each file exists: if it does, the photo is shown; if not, a small initials tile is shown (or nothing, while the name is still in square brackets).

## Product screenshots

Real screenshots can sit beside the code-built mockups on `/product`. Save PNG files in `public/product/`, named after the module they belong to:

`fees.png`, `attendance.png`, `exams.png`, `communication.png`, `staff.png`, `office.png`, `principal.png`, `ai.png` (add `-2`, `-3` for more, e.g. `fees-2.png`).

Keep each under 200 KB (export at the size it is shown, roughly 1,200 px wide, and compress). Do not use stock photos or AI-generated people.

## Checks

```bash
npm run lint
npm run typecheck
npm run build
npm run qa         # copy rules, colour rules, axe, links, H1s/titles, pricing maths, forms, interactions
npm run budget     # first-load JavaScript per route
npm run shots      # screenshots of every route at 375 and 1440 px into qa-screenshots/
```

`npm run qa` and `npm run shots` use Playwright's Chromium (`npx playwright install chromium` if it is not on your machine). Results of the last full run are in `QA.md`; design decisions are in `DESIGN.md`.

## Deploy

**Vercel:** import the repository; the defaults work (framework Next.js, build `npm run build`). Set `url` in `site.ts` to the live domain first, so canonical URLs, the sitemap and the Open Graph image point at it.

**Any static host** (Netlify, Cloudflare Pages, S3, a plain web server): run `npm run build` and upload the `out/` folder. Use `404.html` as the not-found page. URLs end with a slash (`/pricing/`), and each route is a folder with an `index.html`.

## Before launch

- Fill every placeholder in `site.ts` (phone, WhatsApp, email, address, company name, GSTIN if you want it shown, legal date, site URL).
- Add founder photos and the second founder's name.
- Check `features.ts` statuses and `plans.ts` numbers.
- Have a lawyer review `/privacy`, `/terms` and `/refund-policy` (drafts; each file starts with a DRAFT comment).
