# Chithii design system (redesign, December 2026)

চিঠি means "letter": **deep teal ink on clean, near-white paper with pale mint sections**, matching the teal letter-bubble logo. A calm, editorial, international SaaS look: the
page stays 90 to 95% neutral, the product (shown as live HTML) brings the colour, and teal is the one
accent. Tokens and shared classes live in `src/styles/global.css`; never add a second button, card,
radius, hairline or link style.

## Colour tokens (Tailwind names)

| Token | Value | Use |
| --- | --- | --- |
| `page` | #f8faf8 | main ground (body), near-white |
| `sand` | #e9f2ee | pale mint: alternate section ground (`section-sand`), the legal page head |
| `card` | #ffffff | cards, frames, product windows (`white` is the same) |
| `sunken` | #dce8e3 | panels inside cards, inputs, code |
| `ink` | #0c2f28 | every heading and running text |
| `muted` | #45635b | labels, meta, a heading's quieter run-on only; never paragraphs |
| `line`, `line-strong` | ink 14% / 30% | the one hairline / a stronger border (secondary button, hover) |
| `brand`, `brand-hover`, `brand-soft`, `brand-line` | #0a7560, #085f4e | primary button, icon chips, selected rows |
| `night`, `night-surface`, `night-deep`, `night-text`, `night-muted`, `night-line` | #0b3d33, #145247, #072b24 ... | dark bands: the closing CTA, the footer (night-deep), dark panels |
| `ok`, `warn`, `alert` (+ `-soft`, `-ink`) | | status dots and badges only |
| `wa`, `fb`, `ig`, `tg` | | real channel colours, only in product mocks beside real logos |

The old colour names (`tide*`, `accent*`, `mist`, `subtle`, `marigold*`, `cobalt*`, `bg-brand-gradient`) were removed
in December 2026 (`cobalt*` became `brand*` when the theme moved to teal): a class using them now draws nothing.

Never: gradients (no `bg-brand-gradient`, no gradient text, no glow blobs), violet or lavender, pure white as
a page ground, black, shadows at rest, glass or blur, coloured highlight bars behind words.

## Type

Manrope (display 500, text 400, buttons and labels 500), Noto Sans Bengali for Bangla (`font-bangla`),
JetBrains Mono for numbers and times inside product mocks (`font-mono`). Never 600+ for headings, never
bold-and-big; size and tight tracking carry headings (global base styles set the tracking).

| Class | Size (desktop / phone) | Use |
| --- | --- | --- |
| `h1` | 72 / 38 | the page's one h1 |
| `h2` | 48 / 30 | section headings |
| `h3` | 28 / 24 | sub-headings, big card titles |
| `lead` / `text-lead` | 20 / 18 | the line under a heading (max 62ch) |
| card title | `text-[1.25rem] font-medium` (20) | one line |
| body | 16/26 | all running text, in `ink` (or `ink/85` inside cards) |
| `eyebrow` / `text-label` | 13 / 500 | a small label in sentence case: never uppercase, never tracked |

Sentence case everywhere. Nothing under 13px. Lines at most 62 characters (`measure`).

## Layout

- One width: `container-site` (1280px max, gutter 80 / 48 / 24). Every block starts on its left line and
  ends on its right line; use `grid lg:grid-cols-12 gap-6` with spans 4/4/4, 6/6, 5+7, 3/3/3/3.
- Sections: `section` (padding 120/96 desktop, 72/64 phone). Alternate grounds `bg-page` and
  `section-sand`; separate sections by ground or space only, never rules or inset coloured boxes.
- Text left-aligned on the left line (headings, section heads, pricing heads); only the homepage hero is centred. Splits: text left, visual right, top-aligned, the same on every split; never
  alternate sides.
- Cards rows: first card on the left line, last on the right, one height per row, every row full.
- Homepage hero: centred words, then the product at full width (the familiar shape in this category). Other pages: left.
- Homepage order: hero, channels, AI, team, commerce, reports, prices, solutions, FAQ. Prices stay on the homepage.
- Hero: one screen at most, h1 + one lead (15 to 30 words) + at most two buttons + the product picture.
  One hard fact on the first screen.

## Components (shared classes)

- Buttons: `btn btn-primary` (the one filled action, teal `brand`) and `btn btn-secondary` (outline); on night
  bands `btn btn-light` and `btn btn-ghost-dark`. `btn-lg` once in a hero or close. Add the arrow
  `<svg class="m-arrow">` only to the main action. At most two buttons side by side.
- Cards: `card` (hairline, 20px radius, card fill, padding 32 / 24 on phones). A card that links:
  `card card-link` (lifts 2px). Icon chip: `chip-icon` with an `<Icon>` inside. Two boxes deep at most:
  never a card in a card for text.
- Text links: `link-arrow` (underline draws on hover, arrow moves 3px). Nav and footer words: `nav-word`.
- Product windows: `app-frame` (16px radius, one hairline, soft shadow): the app as live HTML with real
  channel names and believable Bangladeshi conversations (Bangla and English).
- FAQ: `<FAQ items>` shows every answer open. Closing band: `<CTA />` (night), then the footer.

## Motion

Only the hover layer: buttons step 1px up and press, linked cards lift 2px, links draw an underline,
arrows move 3px. 140ms in, 200ms out, ease `cubic-bezier(.2,.8,.2,1)`. Nothing moves on scroll: no
reveal, fade-in, parallax, marquee or entrance. A small loop inside a product mock is allowed (2.5 to 4 s,
rests under `prefers-reduced-motion`), written in CSS in a page stylesheet, never inline.

## Copy (from the taste skill)

h1 names the category and the buyer; headings name a thing; buttons are a verb + object ("Start free",
"Book a demo", "See pricing", "Compare plans"); never "Learn more", "Discover", "Explore". No metaphors,
filler (seamless, powerful, effortless, unlock, supercharge, next-generation), exclamation marks or
questions as headlines (FAQ entries aside). 60 to 80 words a screen outside product mocks. No invented
customers, quotes, numbers or logos.

## Strict CSP (do not break)

No inline `<script>`, `<style>` or `style=""`. Client JS only in `public/js/*.js`. Page-only CSS goes in
`src/styles/pages/<page>.css`, imported in the page's frontmatter (`import '../styles/pages/home.css'`).
