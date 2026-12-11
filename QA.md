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
