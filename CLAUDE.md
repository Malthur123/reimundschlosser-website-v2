# reimundschlosser.com

Reimund Schlosser's personal website: a professional portfolio and blog, not a product marketing site. Reimund is an HR Business Partner (EMEA) based in London. The repo is still named `reimundschlosser-website-v2` (renaming would mean re-linking Netlify); the current version of the site is **v3**.

## Working rules

- **Never commit to `main` directly.** Work on a branch (currently `v3`), push it, and let Reimund review the Netlify deploy preview. Merge only with his explicit OK. Netlify publishes every commit to `main` straight to the live site.
- **Copy belongs to Reimund.** Homepage, About and blog text are written by him (Claude gives feedback only). Do not rewrite editorial copy while doing design or technical work. Portfolio pages may be drafted by Claude, then reviewed closely by him.
- British English everywhere.

## Tech stack

- **Eleventy 3** (`.eleventy.js`, CommonJS) builds `src/` into `_site/`. Node 24 on Netlify (`netlify.toml`), Node 22+ locally.
- **Decap CMS 3** at `/admin` for blog posts. Login is **"Sign in with GitHub"** through Netlify's OAuth provider (`backend: github` in `src/admin/config.yml`; Netlify: Project configuration → Security → OAuth). Git Gateway and Netlify Identity are no longer used. Setup steps are in `README.md`.
- **Netlify:** hosting, builds, deploy previews, Netlify Forms for the contact form (`data-netlify="true"` plus honeypot, sends to hey@reimundschlosser.com).
- **Self-hosted assets, no CDNs:** fonts (Geist, Geist Mono, Instrument Serif via `@fontsource`) and jsVectorMap (homepage world map) are npm packages, copied into `_site/fonts` and `_site/vendor` by `.eleventy.js`. Only Decap CMS itself loads from unpkg, on the admin page alone.
- Domain and email at Namecheap.

## Design source of truth

**[design/design-spec-v3-north-star.md](design/design-spec-v3-north-star.md)**: read this before any styling work. It matches Reimund's development plan "My North Star".

- All styling uses the tokens in `src/css/tokens.css`. No ad hoc colours.
- Gold (`--gold`) is the primary accent; coral, rose and violet support it.
- Geist for text, Instrument Serif Italic for one accent per h1 (`.glow`) and serif accents, Geist Mono for labels.
- Respect `prefers-reduced-motion` for all ambient and hover animation.
- The v2 design ("Deep Current, Warm") and its mockups are archived in `design/archive-v2/` for reference only.

## Structure

- Pages: `src/index.njk` (About/home), `src/portfolio.njk` + `src/portfolio/*.njk` (9 projects), `src/blog/` (posts in `src/blog/posts/*.md`, edited via the CMS), `src/contact.njk`.
- Layouts in `src/_includes/layouts/`, partials (nav, footer, project components) in `src/_includes/partials/`.
- Site-wide data (nav, footer role, location) in `src/_data/site.json`.
- Hidden development plan "My North Star" at `/north-star/` (`src/north-star.njk`, standalone layout, noindex, not in the menu). All its text is in `src/_data/northStar.js`; Reimund updates it quarterly through Claude (level 3: Claude drafts, he reviews). "Download PDF" uses the print stylesheet in `src/css/north-star.css` (one A4 landscape page per section).

## Commands

- `npm install`, then `npm start` (local server with live reload) or `npm run build`.
