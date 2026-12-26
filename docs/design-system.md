# Chithii design system (redesign, December 2026)

চিঠি means "letter": **deep teal ink on clean, near-white paper with pale mint sections**, matching the teal letter-bubble logo. A calm, editorial, international SaaS look: the
page stays 90 to 95% neutral, the product (shown as live HTML) brings the colour, and teal is the one
accent. On the homepage and the closing band the product stands in one world of its own, **threads of light** (below). Tokens and shared classes live in `src/styles/global.css`; never add a second button, card,
radius, hairline or link style.

## Colour tokens (Tailwind names)

| Token | Value | Use |
| --- | --- | --- |
| `page` | #f8faf8 | main ground (body), near-white |
| `sand` | #e9f2ee | pale mint: alternate section ground (`section-sand`) |
| `card` | #ffffff | cards, frames, product windows (`white` is the same) |
| `sunken` | #dce8e3 | panels inside cards, inputs, code |
| `ink` | #0c2f28 | every heading and running text |
| `muted` | #45635b | labels, meta, a heading's quieter run-on only; never paragraphs |
| `line`, `line-strong` | ink 14% / 30% | the one hairline / a stronger border (secondary button, hover) |
| `brand`, `brand-hover`, `brand-soft`, `brand-line` | #0a7560, #085f4e | primary button, icon chips, selected rows |
| `night`, `night-surface`, `night-deep`, `night-text`, `night-muted`, `night-line` | #0b3d33, #145247, #072b24 ... | dark bands: the homepage hero and story, feature cards, the closing CTA, the footer (night-deep) |
| `glow` | #8ff0d2 | light in the threads: ticks and small marks on night grounds only |
| `ok`, `warn`, `alert` (+ `-soft`, `-ink`) | | status dots and badges only |
| `wa`, `fb`, `ig`, `tg` | | real channel colours, only in product mocks beside real logos |

The old colour names (`tide*`, `accent*`, `mist`, `subtle`, `marigold*`, `cobalt*`, `bg-brand-gradient`) were removed
in December 2026 (`cobalt*` became `brand*` when the theme moved to teal): a class using them now draws nothing.

Never: gradients outside the threads artwork (no `bg-brand-gradient`, no gradient text, no glow blobs), violet or lavender, pure white as
a page ground, black, shadows at rest, glass or blur, coloured highlight bars behind words.

## Threads of light

Every conversation is a thread, and all of them run into one inbox. It is the site's one picture world; never add a second.

- **Live, in the homepage hero only** (`public/js/threads.js`, WebGL2, no library): each channel's threads run from its
  logo into the inbox window, with a bright bead for each message. Positions are read from the page. It has a pause
  button, stops off screen, shows one still frame under `prefers-reduced-motion`, and without WebGL2 or JavaScript the
  hero stands on plain `night-deep`. The words sit in a quiet zone where the threads are dimmed.
- **Still, everywhere else** (`public/art/*.webp`, drawn by `scripts/threads-art.mjs`; run `npm run art` after a change):
  `art art-ai`, `art-commerce`, `art-reports` behind feature cards (`.feature`, in an `.art-row` one picture runs across
  the cards), `art-story` behind the scroll story, `art-close` behind the closing band on every page.
- Text on artwork keeps 4.5:1 against the brightest thread behind it: darken the picture there, never the words.
- Page heads: every page but the homepage starts with `page-head on-night` + `data-night` (light on the right, words on the
  left). Colourings: `is-pricing` (gold), `is-whatsapp`, `is-messenger`, `is-instagram` (the channel's own colour);
  `is-wide` when words also run along the foot. Anything on the right side of a head is a `card`, never bare text.
- `on-night` gives the ordinary tokens (`ink`, `muted`, `line`, `card`...) their night values, so normal markup reads on a
  dark ground; `card` and `app-frame` inside it go back to day by themselves, anything else with `on-day`.
- Product pictures on /features and /solutions stand on artwork (`FeatureVisual.astro` picks it by area).
- A section on night carries `data-night`: the header takes night colours while it is over one (`public/js/header-night.js`).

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
- Text left-aligned on the left line (headings, section heads, pricing heads); only the homepage hero is centred. On /pricing the plan cards rise out of the night head. Splits: text left, visual right, top-aligned, the same on every split; never
  alternate sides.
- Cards rows: first card on the left line, last on the right, one height per row, every row full.
- Homepage hero: centred words, then the product at full width (the familiar shape in this category). Other pages: left.
- Homepage order: hero, channels, scroll story, AI, team, commerce, reports, prices, solutions, FAQ. Prices stay on the homepage.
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
- FAQ: `<FAQ items>` shows every answer open. Closing band: `<CTA />` (threads artwork), then the footer.

## Motion

Only the hover layer: buttons step 1px up and press, linked cards lift 2px, links draw an underline,
arrows move 3px. 140ms in, 200ms out, ease `cubic-bezier(.2,.8,.2,1)`. Nothing moves on scroll, with
two exceptions (below): no reveal, fade-in, parallax, marquee or entrance. A small loop inside a product mock is allowed (2.5 to 4 s,
rests under `prefers-reduced-motion`), written in CSS in a page stylesheet, never inline.

The first is the homepage hero: its threads flow, and the inbox window tilts up to straight over the first
half screen of scroll. The second is the homepage scroll story (`src/components/home/ChatStory.astro`, `public/js/chat-story.js`): one
pinned scene where five messages gather into the inbox, AI answers, and payment and delivery follow. The markup is
the finished picture; the script only plays it. It stays a normal still section without JavaScript, under
`prefers-reduced-motion` and in windows under 600px tall. Transforms and opacity only. Never add another.

## Copy (from the taste skill)

h1 names the category and the buyer; headings name a thing; buttons are a verb + object ("Start free",
"Book a demo", "See pricing", "Compare plans"); never "Learn more", "Discover", "Explore". No metaphors,
filler (seamless, powerful, effortless, unlock, supercharge, next-generation), exclamation marks or
questions as headlines (FAQ entries aside). 60 to 80 words a screen outside product mocks. No invented
customers, quotes, numbers or logos.

## Strict CSP (do not break)

No inline `<script>`, `<style>` or `style=""`. Client JS only in `public/js/*.js`. Page-only CSS goes in
`src/styles/pages/<page>.css`, imported in the page's frontmatter (`import '../styles/pages/home.css'`).

## Page parts added in the December 2026 upgrade

- **Covers** (`src/components/CoverCard.astro`): linked cards for lists of pages (solutions, guides) open with a strip of
  threads artwork and the page's icon. The artwork is chosen per page, in the data or the list page.
- **Channel cards** on /integrations: only channels with their own page are dark, each in its channel's light. Dark means
  "opens a page"; white cards there are not links.
- **Wide feature cards** (`.wide-lit`, features.css): the two-column cards stand on artwork, with a scrim under the words.
- **White card on a dark head**: buttons inside return to the day look by themselves (`.on-night .card .btn-primary`).
- **Contact demo request** (`public/js/demo-request.js`): the choices only write an email in the visitor's own mail app.
  Nothing is posted or stored, so it is not a `<form>`; if that ever changes, /privacy must say so.
- **On this page** lists follow the reader from 1024px (`.toc`).
