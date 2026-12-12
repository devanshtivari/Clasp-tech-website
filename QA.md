# QA log

Screenshots: `qa-screenshots/` (375×812 and 1440×900, full page, reduced motion).
Each page gets a three-line critique against the brief, then the fixes made.

## Step 3: hero directions

1. A (register-forward) and B (phone-forward) built at /hero-a and /hero-b; see `qa-screenshots/hero-directions/`.
2. First pass of both: the phone hid the register's class names and total; A's phone also ran into the paragraph at 1440px; at 1024px the fees value wrapped.
3. Fixed in A: wide left margin on the register for the phone (≥ 1024px), blank ruled rows for it below 1024px, 32px rows throughout. Chose A (reasons in DESIGN.md).

## Home `/`

1. Hero is 7/5 and left-aligned; register and phone legible at 375 and 1440; ₹ renders in Martian Mono in the register and Schibsted/Anek elsewhere. The header showed "Book a visit" on mobile (class conflict); fixed so mobile has logo and Menu only.
2. Problem section: ruling first ran through the middle of the struck lines. Fixed by ruling only the list area on a 32px grid, so each line sits on a rule and the red strike repeats on every wrapped line.
3. First-month walk-through: PAID stamp overlapped "Amount" and the receipt's hairlines broke at the column gap; fixed. Step height cut from 72vh to 62vh so the sticky swap doesn't leave long empty runs. Founder fallback works (initials tile for Devansh, no tile for "[Brother's name]").

## Pricing `/pricing`

1. H1 with the one red-pen circle around "GST included."; calculator first, then three plan cards with live values for the typed count; 800 students shows Pragati as "Our pick" with ₹79,200, ₹39,600 + ₹39,600, ₹8.25, includes ₹12,081 GST.
2. At 1440 the calculator card was half empty; made it a full-width horizontal row. The comparison table's sticky header had the wrong background and the row rules vanished with `border-separate`; fixed (rules on cells, card background).
3. At 375 the −/+ stepper overflowed and the instalment values wrapped under the label; input narrowed, "students" hidden below 640px, instalment row allowed to wrap with values kept on one line. Plan switcher shows one plan column at a time on mobile.

## Product `/product`

1. H1, sub and a sticky sub-navigation (scrolls sideways on mobile, sits under the header, takes its place when the mobile header hides); marks the module in view.
2. Modules 1–4 use the sticky mockup swap (5/7); Staff and Office are a side-by-side pair; the principal's view gets a wide dashboard (4/8); AI help flips to mockup-left with the closing line in the heading font. No two neighbouring sections share a layout.
3. The header's current-page marker was a marigold underline (marigold may not be a meaningful mark on light backgrounds, and only one hand-drawn underline per page); changed to ink. "Coming in 2027" tags show on admission enquiries and in the Coming next list.

## A school day `/a-school-day`

1. H1, the small "An example day at a 900-student school." label and the sub; seven entries with mono times, role, text, and a mini mockup or chip.
2. First version read as a ruled list rather than a timeline; added a continuous vertical spine with a square marker per entry, aligned to each role heading.
3. Filter chips (All · Principal · Office · Teachers · Parents) use `aria-pressed`, dim other roles without reflow (text keeps 5.7:1 contrast while dimmed), announce the change politely, and are hidden without JavaScript.

## Data and trust `/trust`

1. Trust diagram (devices → encrypted connection → Mumbai servers → daily backup, "Stored in India" bracket) sits beside the role-access table near the top; vertical below 1024px.
2. First diagram was drawn for a wider box and rendered at about 11px text in its 7-column slot; redrawn at the column's real width so labels are 13–17px. The mobile version clipped its last box's bottom border; fixed.
3. Eight sections use the brief's copy verbatim, each a 5/7 hairline row; section 3 links to the role table; CTA band at the foot.

## About `/about`

1. H1 with the page's one marigold underline, the three paragraphs, and the "We are new…" line because `proof.liveSchools` is empty.
2. Founder cards: initials tile for Devansh, no tile for "[Brother's name]" (still in brackets); no empty photo squares.
3. "How we work" is a hairline list in the heading font; the CTA band repeats the home CTA copy.

## Book a visit `/book-a-visit`

1. One-column form with large inputs, required markers, "+91" prefix, Mon–Sat day checkboxes, a 300-character note with a counter; side panel "Other ways to reach us" shows phone, email, address and hours as placeholder text (no links until filled).
2. At 375 the H1 broke as "20-" / "minute"; "20-minute" now never breaks.
3. The sticky action bar is hidden on this page, as the brief requires.

## Refer a school `/refer`

1. H1, sub, three numbered steps, the five rules and the form under "Tell us about them" with the required "I've told them I'm sharing their number" checkbox.
2. Rules and form were both heading-left/content-right rows back to back; rules now sit under their heading in two columns so neighbouring sections differ.
3. Action bar hidden here; form validates both Indian phone numbers.

## Legal `/privacy`, `/terms`, `/refund-policy`

1. Plain-English drafts with "Last updated: [date]" and numbered hairline sections; each file starts with the DRAFT comment, no banner on the page.
2. Content follows the brief: data in India, the school as data fiduciary and us as processor, consent, export and deletion, the 60-day guarantee, two instalments, GST included, refunds within 15 working days.
3. Each ends with a next step ("Book a visit →").

## 404

1. "Marked absent." on a register page: an unruled header strip, then ruled lines the sentence sits on, with a margin rule. This and the home problem list are the only two ruled sections.
2. First version ran the ruling through the heading and drew a short floating margin line; rebuilt as a panel.
3. Links to the homepage and to the booking page.

## Polish (360, 768, 1024, 1440)

1. 360: the parent phone covered half of "3 leave requests waiting" in the hero register; added one more blank ruled row below 1024px so the phone rests on empty lines.
2. 768: "Always included" was five narrow columns (the support line wrapped to 14 lines); now a numbered hairline list below 1024px, five columns from 1024px.
3. 1024: hero register, sticky swap, plan cards and footer hold; buttons darken on hover and move 1px on press; every focusable element shows the ink ring (marigold on green).

## QA loop

### Round 1

- `npx eslint .`: 1 error (setState inside an effect in the header, used to close the menu after navigation). Fixed by adjusting state during render. `npx tsc --noEmit`: clean. `npm run build`: clean, every route static.
- `node scripts/qa.mjs`: 2 serious axe violations on /pricing (a `<dl>` held a plain `<div>` line); moderate heading-order on /pricing (plan names were H3 under the H1); minor aria-allowed-role (phone frames were `<figure role="img">` with a figcaption). All fixed.
- Copy, colour, links, H1, titles, pricing maths: passed first time.

### Round 2

- eslint, tsc and build clean. `scripts/qa.mjs`: **all checks passed** (12 routes × 375/1440, 0 axe violations of any impact, 0 copy or colour findings, 11 internal link targets plus /og.png, /favicon.ico, /icon.png, /apple-touch-icon.png, /logo.svg, /sitemap.xml, /robots.txt all 200, one H1 per page, unique titles, no sideways scroll, no console errors).
- Pricing through the real calculator: 800 → Pragati, ₹79,200, ₹39,600 + ₹39,600, ₹8.25, ₹12,081 GST · 400 → Shuruaat, ₹34,999, ₹17,500 + ₹17,499, ₹7.29, ₹5,339 GST · 1,000 + branches → Shikhar, ₹1,69,000 · 900 → Pragati ₹89,100, matching the home teaser.
- Interactions (375px): header hides on scroll down and returns on scroll up; action bar appears after the first screen, hides near the footer, while an input has focus, and on /book-a-visit and /refer; menu sheet takes focus, closes on Escape and returns focus; phone opens in Hindi and switches to English; day filters dim other roles with no movement; plan switcher and FAQ work by keyboard.
- Forms: empty submit marks every required field and focuses the first; "12345" is rejected as a phone. With a test WhatsApp number (temporary build) the submit handler opens `https://wa.me/919999999999?text=…` with the form values and shows "One last step: press Send in WhatsApp. We'll call you within one working day." With a test endpoint (intercepted) it POSTs JSON and shows "Thank you, Asha Gupta. We'll call you within one working day to fix a time." With the shipped placeholders it says online booking isn't connected yet and points to the contact details.
- JS budget (`node scripts/js-budget.mjs`): 145–148 KB gzipped first-load per route, own code 10.6–13.8 KB (budgets 160 / 30).
- Lighthouse 13, mobile, local static server, Playwright Chromium:

| Route | Performance | Accessibility | Best practices | SEO | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|
| `/` | 98 | 100 | 100 | 100 | 1.5 s | 140 ms | 0 |
| `/pricing` | 94 | 100 | 100 | 100 | 2.4 s | 100 ms | 0 |
| `/product` | 99 | 100 | 100 | 100 | 1.7 s | 90 ms | 0 |

- Images: no file in `public/` over 200 KB (`/og.png` is 54 KB).

### Round 3: independent verification

Three separate review agents checked the build against the brief (copy, design, function/accessibility/tech) without changing anything. What they found and what was done:

- **Design, must-fix:** /trust scrolled sideways from 1024 to 1199px (the role table didn't fit its 4-column slot). The diagram and table now stack until 1280px and sit 7/5 side by side from there; the table also scrolls on its own if it ever has to. No sideways scroll at 320, 360, 768, 1023, 1024, 1100, 1200, 1279, 1280, 1366 or 1440 on any route.
- **Design:** the trust diagram is redrawn (boxes 168, gaps 88) so its 14px labels stay at least 13px and the connector words clear the boxes. /product no longer zig-zags: the principal's view is now stacked (heading, features, then a wide dashboard). On phones the school-day time sits above each entry, not squeezed into its own column. The hero text clears the phone by 32px from 1024px up. Body copy is held to about 66 characters a line (`measure` is now 33em). Body text is 16px on phones and 17px from 768px, as the brief says. Heading line-heights are within 1.05–1.15. Chips outside mockups are square (999px only inside mockups); the go-live markers are square. Spacing is on the 4px scale outside the hero register mockup. The problem section's bottom padding is 64/96. The red-pen circle no longer touches "pricing.". Plan figures line up across cards at 1024px. The हिंदी toggle label is centred.
- **Function/accessibility:** day filters dimmed by opacity, which gave 25 serious contrast failures. They now dim by colour (text and chips to ink-2, markers to rule-strong, mockups to greyscale), and `qa.mjs` runs axe after choosing a filter. A bottom scroll padding keeps focused items clear of the action bar. Submit events fire only after a real send or WhatsApp hand-off. Without JavaScript the forms are replaced by a note, so personal data is never sent in a URL, and "Menu" becomes a link to the footer. The page no longer scrolls behind the open menu. An emptied calculator field goes back to the current number. If a popup blocker stops WhatsApp, the hand-off panel links to it. The hero phone gives screen readers its one-line summary and the language buttons only. The Devanagari font (about 250 KB) is no longer preloaded on every page. The 404 heading now breaks the same way with either font (layout shift down from 0.18 to 0.001), and the 404 page has its own description and no canonical.
- **Copy:** invented refund lines removed (setup fee not refunded, GST in the refund, "confirm in writing"); "signed order form" became "contract"; the Google Analytics line no longer claims it can't identify anyone; the JSON-LD says Web and Android (no iOS); "Homework, with PDFs and photos" became "Homework"; the terms link to the refund policy; the GPS add-on reads "Per bus, through our partner. Ask us."; fallback lines on the forms name only the contact routes that are actually filled in.
- **Re-checked after the fixes:** eslint, tsc and build clean. `scripts/qa.mjs`: all checks passed, now also covering no-JS forms and menu, the scroll lock, the emptied calculator field, analytics timing and the WhatsApp retry link. Passed again with a test WhatsApp number and with a test endpoint (both temporary builds, config restored). JS budget 145–148 KB per route, own code 10.6–13.8 KB.

| Lighthouse 13, mobile | Performance | Accessibility | Best practices | SEO | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|
| `/` | 99 | 100 | 100 | 100 | 1.5 s | 90 ms | 0 |
| `/pricing` | 94 | 100 | 100 | 100 | 2.4 s | 70 ms | 0 |
| `/product` | 99 | 100 | 100 | 100 | 1.7 s | 50 ms | 0 |
| `/a-school-day` | 100 | 100 | 100 | 100 | 1.2 s | 80 ms | 0 |

Left as is, on purpose: the home page was built inside the "Step 3" hero commit (history isn't rewritten). The liability cap, Kanpur courts and "never sell data" lines in the legal drafts are flagged for the lawyer and owners.
