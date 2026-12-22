# Browser Style — project architecture

**Browser Style** is a CSS-first component library and design system built on native browser
capabilities: design tokens, container queries, cascade layers, light-DOM custom elements.

**Repository:** https://github.com/madsstoumann/browser-style
**Homepage:** https://browser.style/ · **v4 preview:** https://v4.browser.style/
**Package scope:** `@browser.style/*`

> **v4 is the current line, and it is what you should be writing.** The operational
> guide — reading order, gates, sharp edges — is `docs/v4.md`, auto-loaded alongside
> this file. Pre-v4 code still sits on disk; see § Legacy at the bottom and never
> pattern-match from it.

## Project structure

```
browser-style/
├── package.json          Workspace root (npm workspaces)
├── ui/                   Component packages (46 published, ~194 dirs incl. unconverted)
│   ├── base/             @browser.style/base — tokens, reset, animation + stagger engines
│   ├── card/             @browser.style/card — THE card/content system (<ui-card>/<ui-media>/<ui-content>)
│   ├── carousel/         @browser.style/carousel — scroll-marker controls + Safari polyfill
│   ├── reveal/           @browser.style/reveal — <ui-reveal>, the second card host
│   ├── map/              @browser.style/map — <ui-map>, clustered keyless-raster maps
│   └── [component]/      Leaf packages (chip, sticker, avatar, accordion, …)
├── layout/               @browser.style/layout — <lay-out>, builder-generated grid CSS
├── forms/                The forms system (@browser.style/form-*): rules, flow, editor, embed,
│                         types/*, widgets/* — docs/forms.md
├── apps/                 Standalone apps, games & tools (not npm packages)
│   ├── games/  science/  media/  music/  utilities/
├── cms/
│   ├── baseline/         @browser.style/baseline — content models (UCM) + instances (UCF)
│   ├── editors/          CMS field editor components (@browser.style/editor-*)
│   └── integrations/     CMS platform wrappers (Contentful, Umbraco, …)
├── scripts/              Build, bundle, hash and publish utilities
├── dist/                 Site-only demo CSS bundle (content-hashed)
└── docs/                 v4.md, guide.md, performance.md, token-comparison.md, plans/
```

## Architecture principles

- **CSS-first** — native features (custom properties, container queries, cascade layers,
  `@property`, scroll-driven animation) over JavaScript. JS is progressive enhancement.
- **Light DOM, no Shadow DOM** — v4 elements are unregistered or lightly-registered custom
  elements styled by attribute selectors, so page CSS and frameworks reach them.
- **Token DSLs on attributes** — behaviour is selected by tokens (`variant="col lg:row"`,
  `media="asr(16/9) chip(ts)"`, `content="hl(lg) pad(md)"`, `lg="grid(3a) cg(sm)"`), not by
  class combinations.
- **Zero-specificity selectors** — `:where()` throughout, so consumers override without
  specificity wars.
- **Monorepo** — npm workspaces, independent versioning, published to the public registry.

## The v4 systems

| System | Path | Read |
|---|---|---|
| Design tokens & base | `ui/base/` | `DESIGN.md` (token reference) |
| Card / content system | `ui/card/` | `ui/card/AGENTS.md` (the master map) |
| Layout system | `layout/` | `layout/AGENTS.md` |
| Forms system | `forms/` | `docs/forms.md`, `forms/readme.md` |
| Carousel controls | `ui/carousel/` | `ui/carousel/readme.md`, `polyfill/readme.md` |
| Reveal (second host) | `ui/reveal/` | `ui/reveal/readme.md` |
| Content models | `cms/baseline/` | `cms/baseline/CLAUDE.md`, `pages/UCM.md`, `pages/UCF.md` |

`@browser.style/base` is a **required peer of everything** — it owns the global tokens, the
`[animate]`/`[animate-self]` engine, the stagger engine and the scroll-fade engine. Load it
first; the other packages assume it.

**Peer-exclusive bundles.** Four packages ship a `dist/` bundle — `ui/base`, `ui/card`,
`ui/carousel`, `ui/reveal`. A bundle contains only its own package's CSS, so pages load one
`<link>` per package in dependency order (base → carousel → card → reveal) and the requests
parallelise. `scripts/css-bundle.js` fails the build if a package inlines a foreign sheet.
Leaf packages ship `index.css` + `ui-<name>.css` with no bundle.

## Browser support baseline

**Chrome 150+ and Safari 26.5+. Firefox is not a support target.**

This is deliberately far ahead of the usual baseline — it is what lets the system be
CSS-first: typed `attr()`, `@property`, container **style** queries, `corner-shape`,
scroll-driven animation, `::scroll-marker` and `contrast-color()` are load-bearing, not
progressive enhancement. Do not add a fallback for a feature both baseline engines support;
do not ship a feature neither supports as the implementation.

The baseline is two engines, not one, and they diverge in three places that already have
handling — keep both arms working:

| Feature | Chrome 150 | Safari 26.5 | Consequence |
|---|---|---|---|
| Typed `attr()` | yes | **no** | `attr-fallback.js` (both copies) is required, not optional — a missing value kills the consuming property at computed-value time |
| `::scroll-marker` / `::scroll-button()` | yes | **no** | carousels need `/ui/carousel/polyfill/` for real DOM controls in Safari |
| `display: grid-lanes` (masonry) | **no** | yes | both `@supports` arms in `layout/core/base.css` are live; they must agree on lane count |

Feature-detect on a **real** property, never a custom property — `CSS.supports('--x',
'attr(…)')` returns `true` in Safari even though the feature is absent.

Per-package readmes carry "when did this land" tables for individual features. Those are
history, not the support contract; this section is the contract.

## Accessibility

**WCAG 2.1 AA is the standard.** Concretely, and checked before a demo page ships:

- **Contrast** ≥ 4.5:1 for body text, 3:1 for large text and UI boundaries. Watch for
  *muted compounding* — an alpha mix applied inside an already-muted ancestor lands near
  0.42 of the original and fails.
- **Structure** — one `<main>` landmark, heading order without gaps, and a visible button
  label contained in its `aria-label`.
- **Motion** — every always-running or scroll-driven animation honours
  `prefers-reduced-motion`.
- **Direction** — logical properties only; `ui/card/demo/media.rtl.html` is the RTL
  regression target.

Lighthouse's accessibility category must be **100** on a demo page (`perf-pass` skill,
definition of done). It is a floor, not proof: it cannot see pseudo-element hit targets,
which is why the native `::scroll-marker` path has never been audited
(`docs/plans/open-items.md`).

## Key docs & skills

| Doc | What it carries |
|---|---|
| `docs/v4.md` | **Auto-loaded.** Reading order, load-bearing facts, the verification gates, sharp edges |
| `DESIGN.md` | The design-token reference — every global token family |
| `docs/guide.md` | Narrative guide: card → section → page |
| `docs/forms.md` | Guide to the schema-driven forms system: form-rules, form-flow, form-editor, form-embed, the JSON formats and what is deferred |
| `docs/performance.md` | CPU/GPU policy, `will-change` rules, measured animation costs |
| `docs/sustainability.md` | The W3C Web Sustainability Guidelines mapped to this repo — status per guideline, the transfer-weight budget and rating scale, the disclosure-file audit |
| `docs/token-comparison.md` | Naming rationale vs Tailwind v4 / Open Props |
| `docs/html-head.md` | What the demo-page `<head>` carries and why — incl. why `theme-color` is rejected |
| `docs/llms-txt.md` | `llms.txt`, markdown alternates, the ARD manifest in `.well-known/` and the crawler policy behind `robots.txt` |
| `docs/plans/open-items.md` | The one live backlog (implemented plans are deleted, not archived) |

**Skills live in `.claude/skills/`** — invoke them instead of reconstructing a procedure:
`add-layout`, `build-layout`, `create-layout`, `add-card`, `add-card-token`, `add-schema`,
`build-demo`, `demo-css`, `perf-pass`, `convert-to-v4`.

## Development

**Run these from the repo root** — they are root-`package.json` scripts, and from a package
directory npm reports `Missing script`.

```bash
npm run build            # base, carousel, card, reveal, layout — an EXPLICIT -w list, not
                         # --workspaces: that swept cms/baseline too, and one root build
                         # then regenerated the whole Docusaurus site (~100 files of churn)
npm run build:docs       # the Docusaurus site (cms/baseline) — on demand, never from build
npm run test             # test --workspaces --if-present (ui/card is the real suite)
npm run build:demo       # ui/card/build.js + demo CSS bundle + polyfill inlining
npm run build:demo-css   # bundle ui/card/demo/demo.css -> /dist/demo.<hash>.min.css
npm run dev:demo         # watch mode for the demo bundle (no re-hashing) — see `demo-css` skill
npm run version-all      # npm version patch --workspaces + peer-dep sync
npm run publish-all      # scripts/publish.js (prompts for OTP)
npm run update-peers     # scripts/update-peer-deps.js
```

Package-local gates that the root does **not** reach (run them from the repo root):

```bash
node ui/card/tokens.build.js && node ui/card/tokens.lint.js   # token manifest ↔ CSS sync
node --test ui/card/render.test.js                            # renderer suite
node ui/card/schema.compare.js                                # renderer ↔ demo/schema.html
node ui/card/details.build.js && node ui/card/details.lint.js # details manifest ↔ render.js ↔ corpus ↔ editor
cd ui/icon && npm run build:icons                             # icon webfont; needs python3 fonttools
cd layout && npm run build:all                                # CSS + maps + demos + icons
```

**Workspaces:** `ui/*`, `layout`, `forms/*`, `forms/types/*`, `forms/widgets/*`, `ui/weather/*`, `ui/gui/*`, `ui/data/*`, `ui/charts/*`,
`ui/design-tokens/*`, `cms/baseline`, `cms/editors/*`.

## Component categories (`ui/`)

| Category | Examples |
|----------|----------|
| **Card system** | card, carousel, reveal + furniture: chip, sticker, beacon, save, play, lightbox, marquee |
| **Content sub-components** | accordion, avatar, badge, breadcrumbs, button-group, gradient-text, highlight, icon, progress, quote, rating, timeline |
| **Form controls** | checkbox, radio, select, range, input-button |
| **Data** (`ui/data/`) | grid, entry, mapper |
| **Charts** (`ui/charts/`) | chart + demo pages |
| **Navigation** | nav-compass, tabs, menu, scroll-spy |
| **Design tokens** (`ui/design-tokens/`) | core, editors, styles, utils |
| **Weather** (`ui/weather/`) | widget, overview, forecast-*, feelslike |
| **GUI** (`ui/gui/`) | app, control, group, panel, tabs, icon, icon-button |
| **CMS editors** (`cms/editors/`) | editor-card, editor-csp, editor-manifest |
| **Interactive** | piano-keys, rich-text, xy, color-picker, color-palette |

A `ui/` directory is only a package if it has a `package.json` — 58 of ~194 do. The rest are
unconverted v3 components (see § Legacy) or docs-only folders. Two packages are unconverted on
purpose: `ui/footer` and `ui/step` keep their class-based sheets (`.ui-footer`, `.ui-step`), packaged
because the cms and `<form-embed>` load them; converting them is the `convert-to-v4` skill.

## v4 component conventions

1. **Light DOM only** — no Shadow DOM, no `attachShadow`. Style with attribute selectors.
2. **`@layer bs-component`** for component CSS; `@layer layout.*` for layout CSS
   (layout.* outranks bs-component by declaration order — deliberate).
3. **`:where()`** for zero specificity.
4. **Tokens** — `--ui-{component}-{property}`, resolving to the global tokens in
   `ui/base/tokens.css`. No hardcoded fallbacks for global tokens (base is a required peer).
5. **Attributes over classes** — `variant=` / `media=` / `content=` / `theme=` token strings.
6. **`theme=`** — the shared colour axis: `<hue>-<step>` palette names (`green-300`,
   `gray-800`, `accent-700`; ten hues + `accent`, Tailwind's steps) plus `white`/`black`, with
   `ink`/`glass`/`border`/`outline`/`light`/`dark` looks, from `ui/base/theme.css`. The colours
   are generated from `ui/base/palette.json` (`node scripts/build-palette.js`).
7. **Events** — custom events with `bubbles: true, composed: true`.
8. **Naming** — kebab-case elements, camelCase JS, lowercase `readme.md` / uppercase
   `AGENTS.md` per package.
9. **Security** — never `innerHTML` with attribute or user data; `createElement` +
   `textContent`. Scope queries with `:scope >` or iterate `this.children`.
10. **CSS comments are one-line markers** — prose belongs in the markdown docs (`docs/v4.md`
    § Working discipline).

Converting an old component? Use the **`convert-to-v4`** skill.

## Documentation conventions

- Public API per package: `ui/<component>/readme.md` (lowercase).
- Internal architecture: `ui/<component>/AGENTS.md`, imported by a one-line `CLAUDE.md`.
- Generated docs are marked as such (`ui/card/docs/tokens.md`, the marker-injected
  `<!-- tokens:… -->` tables) — never hand-edit them; edit `ui/card/data/tokens.json`
  and rebuild.

## Legacy (v3 and earlier) — do not pattern-match

These exist on disk for reference or because something still links them. They use PascalCase
custom properties, Shadow DOM, class-based variants, or pre-v4 attributes. Do not copy their
patterns, and do not treat them as part of the system:

| Path | What it is |
|---|---|
| `content/` | The pre-v4 `<content-card>` line (`@browser.style/content-card` 1.0.1). **Not a workspace member.** The content system is now `ui/card`. |
| `ui/card_v1/` | The first card engine |
| `ui/card-expand/`, `ui/card-flip/`, `ui/product-card/` | Superseded by `ui/card` variants + `ui/reveal` |
| `layout/src/components/composer/` | Visual layout composer emitting pre-v4 attributes |
| `_v1/`, `_v2/`, `_tmp/` | Snapshots and scratch |

Unconverted `ui/*` folders without a `package.json` are v3 components awaiting the
`convert-to-v4` skill — usable as *input* to a conversion, never as a style reference.
