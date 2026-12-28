# Chithii — marketing site for chithii.com

Public website for **Chithii** (চিঠি), an omnichannel customer-conversation platform (WhatsApp, Messenger,
Instagram, Telegram, website chat, AI, SLAs, reports, commerce) built in Dhaka, Bangladesh. Rebranded from
Get Assist / getassist.pro in November 2026 (see `MIGRATION.md`). Founders: MD Mahmudul Hasan Rudra and
Sifat A Rabbi (the site shows only "R" and "S" until they ask for full names: `founders` in `src/config/site.ts`). The product app itself is a separate Next.js codebase (not in this repo); this repo is only
the marketing site and its Cloudflare Worker.

Open the folder in VS Code through `chithii.code-workspace`.

## Stack

- **Astro 7**, static output (`build.format: 'file'`, `trailingSlash: 'never'`), `@astrojs/sitemap`.
- **Tailwind CSS v4** via `@tailwindcss/vite`; theme tokens in `src/styles/global.css` (`@theme`).
- Fonts self-hosted: Manrope, Noto Sans Bengali and JetBrains Mono (`@fontsource-variable/*`). Vite must never inline
  them as `data:` URLs (`assetsInlineLimit` in `astro.config.mjs`), because the CSP's `font-src` is `'self'` only.
- **Cloudflare Worker** `chithi` (`wrangler.jsonc`, `worker/`) serving `dist/` as static assets.
- Node 26 on this machine. Windows; files use LF (`.gitattributes`).

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Astro dev server on http://localhost:4321 (pages only; the Worker routes below do not run) |
| `npm run build` | Build to `dist/` — run this to check a change compiles |
| `npm run preview` | Serve the built `dist/` |
| `npx wrangler dev` | Run the Worker + built assets locally (needs `npm run build` first; secrets in `.dev.vars`) |
| `npm run brand` | Regenerate the logo, favicons, app icons and OG image from `scripts/brand-assets.mjs` (the mark is drawn there; masters in `logo/*.svg`) |
| `npm run art` | Redraw the threads-of-light pictures in `public/art/` |

Preview configs for Claude are in `.claude/launch.json` (`chithii-dev`, `chithii-preview`).

## Deploying

`npm run deploy` (build + `wrangler deploy`, signed in to the Chithii Cloudflare account) publishes to chithii.com.
Since December 2026 Cloudflare Workers Builds is **not** connected to GitHub: a push to `main` does not deploy (no
build check appears on commits). Deploy only when the user asks, from an up-to-date `main`, and check the live
site after. Someone has also deployed by hand from outside this repo before; `npx wrangler deployments list` shows it.
The pricing admin portal (`/admin`) also commits `src/data/pricing.json` to `main` through the GitHub API,
so pull before editing that file.

## Where things are

- `src/config/site.ts` — **one place** for brand name, domain, URLs (`appUrl`, `signupUrl`), emails, launch
  date, founders, legal dates, header and footer nav. Change these here, never hard-code them in pages.
- `src/layouts/Base.astro` — `<head>`: title, description, canonical, Open Graph, Twitter, JSON-LD
  (pages pass `title`, `description`, `jsonLd`). `src/layouts/Legal.astro` wraps the policy pages.
- `src/pages/` — one file per URL. `integrations/{facebook,instagram,whatsapp}.astro`.
- `src/data/` — page content as data: `features.ts`, `integrations.ts`, `pricing.json` (edited by the admin
  portal, validated by `worker/validate.js`), `pricing.ts`, `brandLogos.ts`.
- `src/components/` — Header, Footer, CTA, FAQ, InboxMock, LaunchBanner/LaunchPopup, Logo, Icon.
- `public/_headers` — security headers and the CSP. `public/_redirects` — redirects.
- `public/js/` — the only client JavaScript: GTM, launch countdown, pricing calculators.
- `worker/index.js` — www → apex redirect, `/api/geo` (country, currency, exchange rate), `/admin` pricing
  portal (secrets `ADMIN_PASSWORD`, `GITHUB_TOKEN` live in the Cloudflare dashboard, never in the repo).
- `legacy-redirects/` — getassist.pro → chithii.com URL map. `migration-source/` — archived old site; reference only.
- `docs/seo-audit-90-day-roadmap.md` — SEO audit (8 Dec 2026) and the 90-day plan the site work follows.
  `docs/theme-research.md` — market and buyer research behind the theme and homepage layout (22 Dec 2026).
  `docs/backlink-plan.md` — where to get listed, with ready listing copy.

## SEO

- Every page: `metaTitle` ≤ 60 characters (else "<title> | Chithii"), `description` ≤ 160 characters, one `<h1>`.
- Structured data: `src/config/schema.ts` (SoftwareApplication with offers from pricing.json, BreadcrumbList).
  Base adds Organization + WebSite on every page. Never add ratings, reviews or claims the page doesn't show.
- `/solutions/*`: one landing page per search intent, from `src/data/solutions.ts` (template
  `src/pages/solutions/[slug].astro`). Every claim must come from `features.ts` or pricing data; no hard-coded prices.
- `/guides/*`: practical guides, listed in `src/data/guides.ts`, one `.astro` file each in `src/pages/guides/` with
  `src/layouts/Guide.astro` (Article data, date, links to the others). Facts about Meta link to Meta's own page.
- Pages below `/integrations` and `/solutions` pass `breadcrumbs` (shown on the page and sent as BreadcrumbList).
- "Book a demo" links go to `/contact#demo`, which writes an email in the visitor's own mail app (`public/js/demo-request.js`; nothing is posted).
- `/llms.txt` (`src/pages/llms.txt.ts`) is the summary AI assistants read, built from the same data as the pages.
- The Worker 301s http → https and `/x/`, `/x.html`, `/index.html` → the clean URL (`cleanPath`).
- Product term is **workspace** (formerly "project"); data keys `projects` / `extraProject` stay for the admin portal.

## Rules that are easy to break

- **Strict CSP**: no inline `<script>` and no inline `<style>`/`style=""`. Client JS goes in `public/js/*.js`
  and is loaded with `src`. Stylesheets are never inlined (`inlineStylesheets: 'never'`). A new third-party
  host must be added to `public/_headers` (and to the Worker's `SECURITY` header for responses it builds).
- **Website chat** (our own product) loads on every page from `site.chat` in `src/config/site.ts`; its look is set in the Chithii app.
  It is why the CSP has `style-src-elem 'unsafe-inline'`. What it stores and sends is described on `/cookies` and `/privacy`;
  update them if its tracking settings change. To test under the CSP, build and run the `chithii-worker` preview.
- **Keep URLs stable.** `/integrations/facebook` and `/integrations/instagram` are referenced by Meta
  app reviewers. Don't rename pages without a redirect in `public/_redirects`.
- **Never market on the public site:** WhatsApp Legacy / QR-linked WhatsApp, Broadcast, Add Number to Groups,
  Groups Admin Maker, WhatsApp groups (they run only on QR-linked numbers) (Meta app-review risk). "Team groups" are the team's own
  internal groups (messages, calls, reports) and may be shown. WhatsApp is presented only via the official Cloud API.
- Messenger and Instagram are live (Meta-approved) — never "coming soon".
- No unverifiable claims ("best", "first", invented customer numbers or testimonials).
- Launch: grand launch is 1 January 2027 00:00 Dhaka (`site.launch`); `public/js/launch.js` flips the
  banner/popup to "open" at that moment.
- `wrangler.jsonc` routes, not custom domains, attach chithii.com — see the comments there before touching them.

## Design and motion

- **Read `docs/design-system.md` before any visual change.** Deep teal ink (#0c2f28) on near-white (#f8faf8) with white cards, teal `brand` (#0a7560) for buttons and chips to match the teal logo (#0d7c66), `sand`
  (pale mint #e9f2ee) for alternate sections, night bands for the close and footer; Manrope (display 500), Noto Sans Bengali
  for Bangla. Use the tokens (`page`, `sand`, `card`, `ink`, `muted`, `line`, `brand`, `night-*`), never the removed
  old names (`tide*`, `accent*`, `mist`, `marigold*`), gradients, violet or shadows at rest.
- **Threads of light** is the site's one picture world: live in the homepage hero (`public/js/threads.js`, WebGL2), still artwork
  elsewhere (`public/art/`, regenerate with `npm run art` from `scripts/threads-art.mjs`; classes `art art-*`). Every other page opens with `page-head on-night` + `data-night`. See the design system.
- Shared classes in `src/styles/global.css`: `container-site`, `section`, `h1`/`h2`/`h3`/`lead`/`eyebrow`, `btn btn-primary`
  / `btn-secondary` (`btn-light` / `btn-ghost-dark` on night), `card`, `card-link`, `chip-icon`, `link-arrow`, `nav-word`,
  `app-frame`. Page-only CSS goes in `src/styles/pages/<page>.css`, imported by the page.
- Motion is the hover layer only (buttons step 1px, linked cards lift 2px, underlines draw; 140/200 ms). Nothing
  moves on scroll except the homepage hero's inbox tilt and the one scroll story (`home/ChatStory.astro`, `public/js/chat-story.js`; its markup is the finished picture). Everything rests under `prefers-reduced-motion`.
- The launch popup opens after half the page or 20 s, once per phase — never on arrival.

## Conventions

- Commit messages: one plain sentence describing the user-visible change (see `git log`).
- Write copy in plain English; Bangla where it is the brand (চিঠি). Prices come from `pricing.json`, never hard-coded.
- After a change: `npm run build` must pass; check the page in the preview.
