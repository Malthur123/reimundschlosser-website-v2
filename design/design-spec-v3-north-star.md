# Design spec v3: "North Star"

Adopted site-wide in December 2026. It is taken from Reimund's development plan "My North Star", so the website and the plan share one visual language. It replaces v2's "Deep Current, Warm" design (archived in `design/archive-v2/`).

**Mood:** editorial, calm, premium. Midnight sky with a warm aurora. A celestial motif (four-point star, starfield, soft glows) that stays in the background.

## 1. Colour tokens (`src/css/tokens.css`)

| Token | Value | Use |
|---|---|---|
| `--bg` | `#0b1020` | Page background (midnight navy) |
| `--bg-raised` | `#121830` | Opaque panels: mobile menu, map tooltips |
| `--surface` | `rgba(243,237,228,.035)` | Cards |
| `--surface-2` | `rgba(243,237,228,.06)` | Card hover, banner fallbacks |
| `--line` | `rgba(243,237,228,.1)` | Hairlines, card borders |
| `--line-strong` | `rgba(243,237,228,.18)` | Timeline lines, input borders, chips |
| `--ink` | `#f3ece2` | Headings, bold text (warm cream) |
| `--ink-soft` | `#cdc5ba` | Body text |
| `--muted` | `#a8a1a6` | Labels, secondary text |
| `--gold` | `#f9be78` | **Primary accent.** Buttons, links, stars, labels |
| `--peach` | `#ffbfa0` | Serif accents (chapter words, pull quotes) |
| `--coral` | `#ffa08d` | Support accent |
| `--rose` | `#fb9dc2` | Support accent |
| `--violet` | `#c8aefa` | Support accent, cool end of the aurora |
| `--aurora` | gold → coral → violet gradient | Thin lines (phase strip) |

Rules:
- Gold is the workhorse. Coral, rose and violet support it (gradients, map regions, phase dots); they never carry a button or a link.
- No pure black or white.
- Aurora glows are radial gradients in amber `rgba(227,141,61,…)`, red `rgba(205,95,98,…)` and violet `rgba(113,76,166,…)`, blurred, behind content. Use the `.cell.a` (warm) and `.cell.b` (violet) classes.
- The map uses gold for Europe, coral for the Americas and violet for Asia-Pacific.

## 2. Typography (self-hosted, see `src/css/fonts.css`)

| Role | Font | Typical setting |
|---|---|---|
| Headings, body, UI | **Geist** (variable) | h1 600, letter-spacing −0.05em, line-height ~0.95; body 17px / 1.65 |
| Display accent | **Instrument Serif Italic** | One accent per h1 (`<span class="glow">`), chapter words, pull quotes |
| Labels, numbers, eyebrows | **Geist Mono** | 11–12px, uppercase, letter-spacing .12–.16em, `--muted` or `--gold` |

- The `.glow` accent is serif italic with a gold → peach → rose gradient. Use it for exactly one phrase in the hero and one word in each page h1.
- Headings are big and tight. Page heads use `clamp(56px, 10vw, 136px)`.
- British English in all copy.

## 3. Shape and components

- **Radius:** `--radius` 28px for cards and panels, `--radius-sm` 16px for small cards; `999px` for buttons, chips and pills.
- **Buttons:** `.btn.primary` = gold fill, navy text. `.btn.warm` and `.back` = translucent cream with a thin border.
- **Eyebrow:** `.eyebrow` = mono label with a gold four-point star before it (`--star` mask). `.project-crumb` and `.post-meta` work the same way.
- **Cards:** `--surface` background, `--line` border, gold-tinted border on hover. No heavy shadows.
- **Timelines:** hairline top border with a small dot (journey chapters, stat band).
- **Pull quotes and blockquotes:** serif italic in peach, with a thin gold → coral → violet bar on the left.
- **Nav:** sticky, translucent navy with blur, star before the name, small glowing gold dot under the active link.

## 4. Motion and accessibility

- Aurora glows "breathe" slowly (14s). Everything ambient stops under `prefers-reduced-motion`.
- Focus ring: 2px gold outline (`:focus-visible`).
- Body text `--ink-soft` on `--bg` passes WCAG AA comfortably; keep `--muted` for labels, not long text.

## 5. Artwork

Portfolio tiles and banners (`src/images/portfolio/*.svg`, inline SVGs in `src/portfolio/*.njk`) use the same palette: navy backgrounds `#111833` / `#1a2140` / `#2a2240`, gold as the main colour, coral, rose and violet as supports, cream `#f3ece2` for text.
