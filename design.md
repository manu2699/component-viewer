# Component Viewer Design System

Design spec for the Component Viewer landing page + app. Feed this file to Claude at the start of any UI/styling session.

The whole product is a single self-contained `index.html`: a marketing landing page that doubles as the app. Drop a `.jsx`/`.tsx` file and the compiled React component takes over the full page.

---

## Stack

- **No framework, no build**: one static `index.html` with an inline `<style>` block and inline `<script>`. No bundler, no dev server.
- **Runtime libs**: React, ReactDOM, and Babel Standalone, all vendored in `vendor/` (no CDN). Babel compiles dropped JSX/TS in-browser.
- **Fonts**: Inter (optical size `14..32`, weights 300–800) via Google Fonts, with a system-UI fallback stack so it still works fully offline.
- **Icons**: inline SVG (no icon library).
- **PWA**: `manifest.webmanifest` + `sw.js` (cache-first shell, precaches vendored libs so the tool runs offline).
- **Preview locally**: any static server, e.g. `python3 -m http.server` then open `localhost:8000`. `file://` also works except the service worker.

---

## Color Palette

Warm near-black "Vault" palette. Blue is the primary accent, yellow the secondary. Defined as CSS custom properties on `:root` (light) with `:root.dark` overrides. **Dark is the default**: `class="dark"` ships on `<html>` and a pre-paint inline script keeps or flips it from `localStorage.theme` / `prefers-color-scheme`.

### Dark Mode (default, `:root.dark`)

| Token | Value | Usage |
|---|---|---|
| `--blue` | `#5BBCE8` | Links, accents, brackets, brand mark, active states |
| `--blue-hover` | `#7ACEF5` | Blue hover |
| `--blue-dim` | `rgba(91,188,232,0.10)` | Icon bg, glow fill, card glow |
| `--blue-border` | `rgba(91,188,232,0.20)` | Border glow on hover/focus |
| `--yellow` | `#F0C21A` | Accent-bar tail, dropzone "open" (drag) state |
| `--yellow-hover` | `#F8D040` | |
| `--yellow-dim` | `rgba(240,194,26,0.09)` | Tint |
| `--bg` | `#111110` | Page bg (warm near-black) |
| `--surface` | `#191918` | Cards, dropzone, eyebrow pill |
| `--surface2` | `#222220` | Ext chips, code bg |
| `--border` | `#2C2C29` | Default border |
| `--border-strong` | `#3C3C38` | Buttons, dropzone border |
| `--text` | `#E8E8E4` | Body text |
| `--text-muted` | `#9A9A96` | Secondary text, lede |
| `--text-faint` | `#6C6C68` | Metadata, sub labels |
| `--ok` | `#34D399` | (reserved) |
| `--danger` | `#FF6B7A` | Error panel |

### Light Mode (`:root` default)

| Token | Value |
|---|---|
| `--blue` | `#0880C4` |
| `--blue-hover` | `#0670AE` |
| `--blue-dim` | `rgba(8,128,196,0.09)` |
| `--blue-border` | `rgba(8,128,196,0.22)` |
| `--yellow` | `#C49000` |
| `--yellow-hover` | `#F0C21A` |
| `--bg` | `#FAFAF9` |
| `--surface` | `#F3F3F1` |
| `--surface2` | `#EAEAE7` |
| `--border` | `#E2E2DE` |
| `--border-strong` | `#D3D3CE` |
| `--text` | `#1C1C1A` |
| `--text-muted` | `#5C5C58` |
| `--text-faint` | `#8A8A85` |
| `--danger` | `#C0362C` |

`meta[name=theme-color]` and the manifest `theme_color`/`background_color` track `--bg` (`#111110`); the theme toggle rewrites the meta tag live.

---

## Spatial System

| Role | Value |
|---|---|
| Content max-width | `1120px` (`--content-max`) |
| Page padding | `0 28px` |
| Navbar height | `52px` (`--navbar-h`), sticky at `top: 2px` to clear the accent bar |
| Accent bar | `2px` fixed gradient at `top: 0`, blue → yellow → transparent |
| Hero padding | `52px 0 8px`, centered |
| Dropzone max-width | `720px` |
| Section padding | `48px 0` |
| Card/step radius | `14px` (`--radius`) |
| Button radius | `8px`; dropzone radius `20px` |

---

## Typography

- **Font**: `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, ...` (`--sans`)
- **Mono**: `'SF Mono', 'Fira Code', ui-monospace, Menlo, monospace` (`--mono`), used for eyebrows, code, brackets, step numbers
- **Smoothing**: `-webkit-font-smoothing: antialiased` on `html`
- **Weights**: 800 hero/title, 700 headings/cards, 600 lede-bold/summary, 500 UI labels

### Hierarchy
| Role | Size | Weight | Tracking |
|---|---|---|---|
| Hero `h1` | `clamp(2rem, 5vw, 3rem)` | 800 | `-0.04em` |
| Section `h2` | `1.25rem` | 700 | `-0.02em` |
| Card / step `h3` | `14px` | 700 | `-0.01em` |
| Body / lede | `clamp(15.5px, 2.2vw, 18.5px)` | 400 | normal |
| Eyebrow / section label | `11px` | 700 | `0.12em` uppercase, mono |
| Brand wordmark | `13.5px` | 800 | `0.02em` |

---

## Component Patterns

### Accent Bar
- `2px` fixed bar at `top: 0`, full width, `z-index: 50`
- `linear-gradient(90deg, var(--blue) 0%, var(--yellow) 60%, transparent 100%)`
- Hidden once a component mounts (`body.mounted`)

### Navbar (`.topbar`)
- Sticky, `top: 2px`, `52px`, frosted: `backdrop-filter: blur(16px) saturate(1.4)` over `color-mix(in srgb, var(--bg) 85%, transparent)`, `1px` bottom border
- Brand: `26×26` blue badge (`favicon.svg`, radius 6px, `box-shadow: inset 0 1px 0 rgba(255,255,255,0.2)`) + "JSX **Live Viewer**" where the second word is `var(--blue)`
- Actions: Install app button (hidden until `beforeinstallprompt`), GitHub link, theme toggle
- Theme toggle: `32×32` bordered button, radius `8px`, sun icon in dark / moon in light

### Hero
- Eyebrow pill: mono `11px` uppercase, `--surface` bg, blue pulse dot (`@keyframes pulse-dot`)
- `h1` "Drop a JSX file. *See it running.*": the emphasized clause is `var(--blue)`
- Lede in `--text-muted`; inline `<code>` in blue mono

### Signature Drop Zone (`.dropzone`)
- The identity element: a 3-col grid `‹  center  ›` with giant mono angle brackets in `var(--blue)`
- Card: `--surface` bg + top blue tint, `--border-strong` border, radius `20px`
- Hover/focus: `--blue-border` + `0 0 0 1px var(--blue-border), 0 20px 60px -30px var(--blue)`
- **Drag state (`.drag`)**: brackets part (`translateX ±10px scale 1.06`) and warm to `var(--yellow)`, the "gap opens" moment. Border goes solid `--blue`.
- Center: "Drop a component here" (700) + sub + ext chips (`.jsx .tsx .js .ts`) as mono pills on `--surface2`
- Below: privacy line (shield SVG + "Files never leave your device.")

### Feature Cards (`.grid` / `.card`)
- Grid `repeat(auto-fill, minmax(250px, 1fr))`, gap `12px`
- Card: `--surface`, radius `14px`, `--border`
- Hover: `--blue-border` + `0 0 0 1px var(--blue-border), 0 8px 32px rgba(0,0,0,0.18), 0 0 24px var(--blue-dim)`, `translateY(-2px)`
- Icon box `34×34`: `--blue-dim` fill, `--blue-border` border, blue inline SVG

### Steps (`.steps` / `.step`)
- 3-col grid (1-col below 640px), same card styling
- Mono step number `01/02/03` in blue

### FAQ (`<details>`)
- Border-separated rows; `summary` weight 600, blue mono `+` that rotates 45° when open
- Inline `<code>` in blue mono

### Runtime States
- `#status`: mono spinner row (`Reading… / Compiling…`), blue spinner top-border
- `.err`: red-tinted panel using `color-mix` off `--danger`; header + `<pre>` for the message
- **Mounted takeover (`body.mounted`)**: hides accent bar, aurora, navbar, and page; sets `background:#fff`; the user's component fills `#output`. A fixed `.float-bar` (top-right, dark frosted pills) offers "Open another" / "Back to viewer".

### Ambient Glow (`.aurora`)
- Fixed full-viewport layer of soft radial gradients in `--blue-dim` / `--yellow-dim` behind the hero. Hidden when mounted.

---

## Theme Toggle

- `class="dark"` on `<html>`, default dark
- Pre-paint inline `<script>` in `<head>` sets the class from `localStorage.theme`, falling back to `prefers-color-scheme`, before first paint (no flash)
- The toggle button flips the class, writes `localStorage.theme`, and updates `meta[name=theme-color]`
- All CSS vars cascade, no per-component JS

---

## Motion

- Transitions ~`.15–.28s` on borders, background, transform, bracket color
- `@keyframes`: `pulse-dot` (eyebrow), `spin` (status spinner)
- `@media (prefers-reduced-motion: reduce)` collapses all animation/transition durations to `~0`

---

## Responsive

- Single breakpoint at `640px`: steps collapse to 1 column; the brand wordmark hides (mark only)
- Hero type, dropzone padding, and bracket size use `clamp()` to scale fluidly

---

## Assets & File Map

```
component-viewer/
  index.html              ← everything: landing page + app (inline CSS + JS)
  sw.js                   ← service worker, cache-first shell (bump CACHE on asset change)
  manifest.webmanifest    ← PWA metadata; theme/background = #111110
  set-url.sh              ← stamps __SITE_URL__ / __GITHUB__ into deploy files
  robots.txt, sitemap.xml
  vendor/                 ← react, react-dom, babel (vendored, offline-first)
  examples/welcome.jsx    ← sample component to drop in
  icons/
    favicon.svg           ← blue badge + code glyph (source of truth for the mark)
    favicon-16/32.png, apple-touch-icon.png
    icon-192/512.png, icon-maskable-512.png
    og-image.png          ← 1200×630 social card (dark bg, blue badge + wordmark)
  design.md               ← this file
```

The `<>` code glyph on a blue gradient badge (`#5BBCE8 → #0670AE`) is the brand mark. `favicon.svg` is the source; the PNGs are rasterized from the same geometry. **After changing any cached asset (icons, index.html, vendor), bump `CACHE` in `sw.js`** or clients keep serving the stale copy.

---

## Notes for Future Work

- **Color tweaks**: touch only `--blue` / `--yellow` families in `:root` and `:root.dark` at the top of the `<style>` block, and everything cascades. Keep `meta[name=theme-color]`, the manifest, and the toggle's meta rewrite in sync with `--bg`.
- **New landing section**: reuse `.sec-head` (eyebrow + h2 + p) then a `.grid` of `.card`s.
- **Regenerating icons**: draw the glyph from `favicon.svg`'s geometry (viewBox `512`, strokes width 27, brackets + slash) onto a canvas at the target size; keep the blue gradient. Then bump the SW cache.
- **Never use em dashes** anywhere in site copy or docs. Use commas, periods, colons, or parentheses.
