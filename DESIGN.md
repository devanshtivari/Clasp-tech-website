# Design system

Concept: **"The school register, gone live."** The site borrows the order of the
attendance register, the fee receipt book and the report card (ruled lines, tidy
columns, tick marks, a stamp, a teacher's red pen) and makes it live. Crisp,
modern and precise. Not a startup template, not nostalgic stationery.

Adjectives: confident, precise, warm, orderly, trustworthy.

## Colour tokens (light theme only)

Defined once as CSS variables in `src/app/globals.css` (`:root`) and mapped into
Tailwind v4 with `@theme` after `--color-*: initial;`, so Tailwind's default
palette does not exist. The same hex values are exported from
`src/lib/tokens.ts` for the Open Graph image, icons and `themeColor`. Hex values
appear nowhere else.

| Token | Hex | Tailwind | Use |
|---|---|---|---|
| `--paper` | `#F6F5F0` | `paper` | page background |
| `--paper-2` | `#ECEAE2` | `paper-2` | alternate section background |
| `--card` | `#FFFFFF` | `card` | cards, inputs, mockup surfaces |
| `--ink` | `#1B2430` | `ink` | main text, headings, focus ring on light surfaces |
| `--ink-2` | `#4A5563` | `ink-2` | secondary text |
| `--rule` | `#D9D4C7` | `rule` | decorative hairlines, table rules |
| `--rule-strong` | `#857E70` | `rule-strong` | input and checkbox borders, anything interactive |
| `--green` | `#123A63` | `green` | primary buttons, brand surfaces |
| `--green-deep` | `#0B1F3B` | `green-deep` | button hover, footer and CTA bands |
| `--paper-muted` | `#C9D6E5` | `paper-muted` | secondary text on green-deep |
| `--marigold` | `#E9A23B` | `marigold` | the one accent (underline, recommended-plan rule, hero total square, focus ring on green). Never text on light backgrounds. |
| `--red-pen` | `#B23A2A` | `red-pen` | red-pen marks only (strike-throughs, one circle) |
| `--ok` | `#256B42` | `ok` | "Present", "Paid" in mockups |
| `--warn` | `#8A5A10` | `warn` | "Due soon" in mockups |

Brand colour is navy blue (the "Ledger Navy" palette: #0B1F3B, #123A63, #C9D6E5), chosen for trust. The token names `green`, `green-deep` and `on-green` are kept from the first palette so no component changed; they hold the navy values.

Contrast (WCAG AA, measured): ink on paper 14.3:1, ink-2 on paper 6.9:1,
ink-2 on paper-2 6.3:1, paper on green 8.8:1, paper on green-deep 12.4:1,
paper-muted on green-deep 7.7:1, ok on card 6.4:1, warn on card 5.9:1,
rule-strong on card 4.0:1 and on paper 3.7:1 (non-text, ≥ 3:1), marigold
focus ring on green-deep 6.3:1 and on green 4.5:1.

Focus ring: 2px solid `--ink`, offset 2px on light surfaces; 2px `--marigold`
on `--green` / `--green-deep` (class `on-green` on the band).

Buttons on `--green-deep` bands: primary is `--paper` fill with `--green-deep`
text; secondary is a 1px `--paper-muted` outline with `--paper` text.

## Typography

Loaded with `next/font/google` (`display: "swap"`, `adjustFontFallback: false`),
each exposed as a CSS variable. Every family loads `latin` and `latin-ext`
because ₹ (U+20B9) lives in `latin-ext`.

| Role | Family | next/font variable | Tailwind class | Notes |
|---|---|---|---|---|
| Headings, wordmark, large prices | Anek Latin (wdth axis) | `--font-heading` | `font-head` | weight 600, `font-stretch: 87.5%`, tracking −0.01em at ≥ 32px, line-height 1.05–1.15 |
| Body and UI | Schibsted Grotesk 400/500/600 | `--font-body` | `font-text` | 17px desktop / 16px mobile, line-height 1.6, max 66ch |
| Small numbers, times, table figures, section numbers | Martian Mono 400, `preload: false` | `--font-mono` | `font-num` | tabular figures, sparingly, never eyebrow labels |
| Hindi | Anek Devanagari (devanagari, latin, latin-ext; preloaded) | `--font-hindi` | `font-deva` | last-resort fallback in every stack so ₹ and Hindi always render |

Stacks: `var(--font-heading), var(--font-hindi), sans-serif` · `var(--font-body),
var(--font-hindi), sans-serif` · `var(--font-mono), var(--font-hindi), monospace`.

Tailwind keys are `head / text / num / deva` (not `heading / body / mono`) so
the theme variables never collide with the next/font variables of the same name.

Scale (px), as Tailwind `text-13 … text-76`: 13, 14, 16, 17, 20, 24, 32, 44, 60, 76.
Hero headline: `clamp(40px, 6vw, 76px)` (`text-hero`).

## Spacing, layout, shape

- 4px base: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 (Tailwind `1 2 3 4 6 8 12 16 24 32`).
- Sections: 96px padding desktop, 64px mobile (`Section` primitive).
- Container: max 1200px, 24px side padding (16px under 400px).
- Grid: 12 columns, asymmetric splits (7/5, 5/7, 8/4). Headings left-aligned.
  No two consecutive sections share a layout.
- Feature walk-throughs: sticky mockup (5 cols) beside scrolling text (7 cols).
  Without JavaScript, or below 1024px, every text block shows its own mockup;
  above 1024px the enhancer turns this into a sticky swap.
- Radius: 4px (`rounded-sm`) for buttons, inputs, cards; 14px (`rounded-frame`)
  for device and mockup frames; 999px (`rounded-chip`) only for tiny status chips
  inside mockups.
- Borders over shadows. One shadow token, for device mockups only:
  `0 24px 48px -24px rgba(27,36,48,0.28)` (`shadow-device`).
- Ruled lines are an inline SVG `<pattern>` with `stroke="var(--rule)"`, never CSS
  gradients (`RuledBackground`).

## Motion

150–250ms, `cubic-bezier(0.2, 0.8, 0.2, 1)`. Allowed: the hero register filling
in (ticks row by row, the total counting once), the marigold underline drawing
once, red-pen strikes drawing once, the sticky mockup swap, tab / accordion /
filter transitions. All content is in the static HTML; effects only enhance.
An inline script adds `js` to `<html>` before paint; hidden start states apply
only under `html.js` and never under `prefers-reduced-motion: reduce`.

## Signature elements

- **Live register (hero):** a white panel ruled every 32px with one vertical
  margin rule, holding the principal's dashboard. Attendance ticks (`--ok`) fill
  in class by class, then the total gets an `--ink` tick on a `--marigold` square
  while "94%" counts up once. A parent phone sits on top with a working
  हिंदी | English toggle, opening in Hindi.
- **Ruled background:** at most two sections site-wide (home "Does this happen in
  your school?" and the 404 page).
- **Section numbers:** `01 / Fees` in Martian Mono. Never em dashes.
- **Red pen:** an uneven hand-drawn strike through each line of the home problem
  section (draws once); one red-pen circle around "GST included" on /pricing.
- **Marigold underline:** one hand-drawn underline under one key phrase per page,
  maximum.
- **Stamp:** "PAID" / "PRESENT", rotated −6°, `--ok`, 2px border, inside mockups only.
- **Mockups in code:** parent phone, principal dashboard, fee receipt, report
  card, WhatsApp reminder, teacher attendance, absence alert. Kanpur names, Indian
  number formats, a "Sample data" label on each, one-line screen-reader summary.
- **Trust diagram (/trust):** SVG, school devices → encrypted connection →
  servers in Mumbai (AWS) → daily backup in a second location in India, beside a
  role-access table.
- **Logo:** Anek Latin 600 wordmark plus a takhti mark (writing slate with a
  handle notch) in `--green`, crossed by one `--marigold` rule. If
  `brand.name` is not "Takhti", the wordmark is used alone.
- **Icons:** lucide-react, stroke 1.5, `--ink`, no circle or square backgrounds.
  Prefer no icon to a decorative one.
- **Photos:** no stock photos, no AI-generated people. Founder photos only if the
  files exist; otherwise a 72×72 initials tile.

## Banned

Purple, indigo, violet; gradients of any kind; glow blobs; glassmorphism; dark
mode; centred hero with a pill badge; mono uppercase eyebrow labels; three equal
icon-in-circle cards; zig-zag text/image rows; emoji as icons; one rounded card
and shadow repeated everywhere; Inter, Roboto, Poppins, Montserrat, Newsreader,
Fraunces, Instrument Serif, IBM Plex; vintage paper textures; stock photos;
"Trusted by" logo strips; fake testimonials or ratings; carousels; chat-bot
pop-ups; animated counters beyond the one hero total; floating 3D shapes.

## Hero direction

Two directions were built at `/hero-a` and `/hero-b`, screenshot at 375, 1024 and
1440px (kept in `qa-screenshots/hero-directions/`), then the temporary routes
were deleted.

- **A, register-forward (chosen).** 7/5 split. The live register (the principal's
  dashboard on a ruled page) fills the right column; the parent phone sits in the
  register's wide left margin on desktop and rests on blank ruled rows at the foot
  of the page on mobile.
- **B, phone-forward.** 6/6 split with a large parent phone in front and the
  register as a strip behind it.

Why A: the buyer is the principal, so the first screen leads with the principal's
own view (fees collected, today's attendance, leave waiting) and the parent phone
is the supporting proof, which matches the brief's 7/5 split and "the live
register with the phone on top". In B the phone hides the register's class
names, ticks and total, which is the signature element and the one allowed
counter, and on mobile it cut through the fee line. A keeps every number of
both mockups legible at 375px without shrinking text below 13px.
