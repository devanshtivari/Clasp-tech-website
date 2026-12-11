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
