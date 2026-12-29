# @browser.style/content

> **Status:** shipped (v4). `<ui-content>` is the CSS-first content primitive extracted from the `ui-card` monolith into `ui/card/content.css`, per the 2026-06-20 media/content split design (plan doc removed 2026-08-19 — git history). This documents the implemented API.

A CSS-first **content (text) primitive** — a vertical flex column that styles a card's textual parts (eyebrow, headline, summary, byline, tags, actions, …) from a single inherited token namespace. It works **standalone** or **nested inside any host** (`<ui-card>`, `<ui-reveal>`, or your own layout), with no descendant-selector coupling to a parent.

`<ui-content>` is the sibling of `<ui-media>`: media owns the picture, content owns the words. `<ui-card>` / `<ui-reveal>` are thin *composition* layers that orchestrate the two primitives via layout.

## Features

- Pure CSS — zero JavaScript required
- Standalone **or** nested in `<ui-card>` / `<ui-reveal>` / any layout host
- Reads its own inherited `--ui-content-*` namespace — no `[variant]` ancestor needed
- Configured by a compact `content=` token DSL on **itself or any ancestor** (inheritance does the wiring)
- Auto-styled semantic parts via `data-part` (never keyed off the tag) — the same part renders identically as a phrasing element (inside a `<summary>`) or a flow/semantic element (in a revealed panel)
- Fluid container-query typography ramp (`cqi` `clamp()`) for body + headline, switchable per instance
- Overlay-aware: a host writes placement/ink tokens when content is stacked over media
- Theme-aware: host themes write the muted / eyebrow / tag ink into the content namespace
- Arbitrary values via `style="--ui-content-*"` — no exhaustive token list to memorize
- RTL-safe (logical properties throughout)

---

## Install

```bash
npm install @browser.style/content
```

Peer dependency:

```bash
npm install @browser.style/base
```

> `@browser.style/base` provides the global design token system (`--spacing-*`, `--color-*`, `--font-weight-*`, …). Because base is a required peer dependency, the global tokens `<ui-content>` references are always present — no hardcoded fallbacks are needed for them.

---

## Usage

### CSS-only (vanilla HTML)

```html
<link rel="stylesheet" href="@browser.style/base/index.css">
<link rel="stylesheet" href="@browser.style/content/index.css">
```

Or via CSS `@import`:

```css
@import '@browser.style/base';
@import '@browser.style/content/style';
```

```html
<ui-content content="scl(lg) pad(md) gap(sm)">
  <small data-part="eyebrow">New</small>
  <h2 data-part="headline">A standalone content block</h2>
  <p data-part="summary">Configured entirely from the <code>content=</code> attribute.</p>
</ui-content>
```

### Nested in a host

The `content=` attribute can sit on `<ui-content>` itself **or on any ancestor** — the tokens it sets are custom properties, which inherit down to the primitive:

```html
<!-- token on the host: inherits down to ui-content -->
<ui-card content="scl(lg) pad(md) gap(sm)">
  <ui-media>…</ui-media>
  <ui-content>
    <h2 data-part="headline">Headline</h2>
    <p data-part="summary">Body copy.</p>
  </ui-content>
</ui-card>
```

This is the core mechanism: there is **one rule set** that serves both cases — `<ui-content content="…">` matches itself; `<ui-card content="…"> … <ui-content>` matches the card and inherits the property down.

### Web Component

When the package ships a JS entry, importing it only registers the element — the HTML structure is identical to CSS-only:

```js
import '@browser.style/content';
```

`<ui-content>` is a CSS-first primitive; the element is functionally complete without JavaScript.

---

## The `content=` token DSL

`content=` is a compact attribute mini-language. Each modifier is a **3-letter code** with `()` arguments, plus one bare flag — `scr` (which also takes an axis arg). Every token simply writes a custom property, so an unsupported value is never a blocker — set the property directly via `style` (see *Arbitrary values*). (The old combined `ctr`/`end` bare flags are **removed** — use `plc()` for box placement and `tal()` for text alignment: `ctr` ≈ `plc(tc) tal(ctr)`, `end` ≈ `plc(te) tal(end)`.)

Argument vocabularies, the custom properties each token writes, and which tokens take the
`md:`/`lg:` container-query prefixes are **generated from `data/tokens.json`** — the manifest
`render.js` and `tokens.lint.js` read, so this inventory cannot drift from the CSS:

<!-- tokens:summary attr=content -->
| token | axis | args | aliases | bare | writes | md:/lg: | deprecated |
|---|---|---|---|---|---|---|---|
| `pad()` | padding | **size** none xs sm md lg xl 2xl | — | — | --ui-content-p | md: lg: (size) | — |
| `pb()` | padding | **size** none xs sm md lg xl 2xl | — | — | --ui-content-pb | md: lg: (size) | — |
| `pi()` | padding | **size** none xs sm md lg xl 2xl | — | — | --ui-content-pi | md: lg: (size) | — |
| `pbs()` | padding | **size** none xs sm md lg xl 2xl | — | — | --ui-content-pbs | md: lg: (size) | — |
| `pbe()` | padding | **size** none xs sm md lg xl 2xl | — | — | --ui-content-pbe | md: lg: (size) | — |
| `pis()` | padding | **size** none xs sm md lg xl 2xl | — | — | --ui-content-pis | md: lg: (size) | — |
| `pie()` | padding | **size** none xs sm md lg xl 2xl | — | — | --ui-content-pie | md: lg: (size) | — |
| `gap()` | spacing | **size** none xs sm md lg | — | — | --ui-content-gap | md: lg: (size) | — |
| `scl()` | type-scale | **size** sm md lg xl · **mode** fix fluid | — | — | --ui-content-fs --ui-content-headline --ui-content-tx-sm --ui-content-tx-md --ui-content-tx-lg --ui-content-tx-xl --ui-content-hl-xs --ui-content-hl-sm --ui-content-hl-md --ui-content-hl-lg --ui-content-hl-xl --ui-content-hl-2xl --ui-content-hl-3xl --ui-content-fs-sm --ui-content-fs-md --ui-content-fs-lg --ui-content-fs-xl --ui-content-fs-2xl --ui-content-headline-xs --ui-content-headline-sm --ui-content-headline-md --ui-content-headline-lg --ui-content-headline-xl --ui-content-headline-2xl --ui-content-headline-3xl | md: lg: (size) | — |
| `hl()` | type-group | **size** xs sm md lg xl 2xl 3xl · **tone** shr lgt med drk sld accent inv · **weight** 200 300 400 500 600 700 800 900 · **font** body head serif mono form · **flag** shd caps wide tight · **anim** rise | — | — | --ui-content-heading-ink --ui-content-heading-weight --ui-content-heading-text-shadow --ui-content-heading-font --ui-content-headline --ui-content-heading-transform --ui-content-heading-tracking | md: lg: (size) | — |
| `eb()` | type-group | **size** sm md lg xl · **tone** shr lgt med drk sld accent inv · **weight** 200 300 400 500 600 700 800 900 · **flag** flat shd | — | — | --ui-content-eyebrow-ink --ui-content-eyebrow-weight --ui-content-eyebrow-transform --ui-content-eyebrow-text-shadow --ui-content-eyebrow-fs | — | — |
| `tx()` | type-group | **size** sm md lg xl · **tone** shr lgt med drk sld accent inv · **weight** 200 300 400 500 600 700 800 900 · **flag** shd | — | — | --ui-content-body-ink --ui-content-body-weight --ui-content-body-text-shadow --ui-content-body-fs | — | — |
| `mt()` | type-group | **size** sm md lg xl · **tone** shr lgt med drk sld accent inv · **weight** 200 300 400 500 600 700 800 900 · **flag** shd | — | — | --ui-content-meta-ink --ui-content-meta-weight --ui-content-meta-text-shadow --ui-content-meta-base | — | — |
| `fnt()` | font | **font** body head serif mono form | — | — | --ui-content-font | — | — |
| `rds()` | corners | **size** non sm md lg xl 2xl full pill sm-sq md-sq lg-sq xl-sq 2xl-sq | — | — | --ui-content-radius --ui-content-squircle-exp | — | — |
| `plc()` | placement | **pos** ts tc te cs cc ce bs bc be | — | — | --ui-content-place-block --ui-content-place-inline | — | — |
| `wid()` | measure | **size** sm md lg xl 2xl | — | — | --ui-content-max | — | — |
| `tal()` | alignment | **value** start ctr end | — | — | --ui-content-text-align | — | — |
| `cd()` | countdown | **place** top head end · **size** md lg xl 2xl 3xl · **face** box bare | — | — | --ui-content-countdown-order --ui-content-head-order --ui-content-countdown-tiles-fs --ui-content-countdown-digits-fs --ui-content-countdown-word-fs --ui-content-countdown-bg --ui-content-countdown-tiles-gap --ui-content-countdown-tile-min --ui-content-countdown-tile-pad --ui-content-countdown-rule | — | — |
| `pnl()` | panel | **variant** sld | — | — | --ui-content-ov-ink --ui-content-heading-text-shadow --ui-content-eyebrow-text-shadow | — | — |
| `hdr()` | section-header | **variant** ctr spl | — | — | — | — | — |
| `scr()` | scroll | **value** x y | — | yes | --ui-scroll-fade-dir --ui-scroll-fade-start --ui-scroll-fade-end | — | — |
| `gate` | scroll | — | — | yes | --ui-scroll-fade-end | — | — |
<!-- /tokens -->

What each one is *for*:

| Token | Controls | Responsive (`md:`/`lg:`) |
|-------|----------|--------------------------|
| `scl()` | master type-scale step — swaps the active body **and** headline stop AND re-points the relational size ladder (see *Relational scale*). `fix` switches every stop to the global static scale, `fluid` back to the `cqi` clamps (see *Static scale*) | steps **Yes** (modes No) |
| `hl()` | headings group — headline size (only, relational), ink, weight, **font**, gradient, shadow | size **Yes** |
| `fnt()` | container font family for the whole column (`--ui-content-font`) | No |
| `eb()` | eyebrow group — size (relational), ink, weight, drop uppercase (`flat`), shadow | No* |
| `tx()` | body group — size (relational), ink, weight, shadow (summary/quote/list/address/timeline/price/stat) | No* |
| `mt()` | meta group — size (relational), ink, weight, shadow (meta/caption/byline/footer/tags/rating/options) | No* |
| `pad()` | padding, **all sides** (`--ui-content-p`) | **Yes** |
| `pb()` `pi()` | padding, **one axis** — block / inline (`--ui-content-pb` / `-pi`) | **Yes** |
| `pbs()` `pbe()` `pis()` `pie()` | padding, **one side** — block-start / block-end / inline-start / inline-end | **Yes** |
| `rds()` | corners on a **standalone** `<ui-content>` (`--ui-content-radius`) | No |
| `gap()` | row gap between parts (`--ui-content-gap`) | **Yes** |
| `plc()` | 3×3 placement of the content rows inside the column's box — same nine logical cells as the furniture grid, via flex alignment (block letter → `justify-content`, inline letter → `align-items`; NOT absolute positioning). Sits under the `ovr()` slots, above `ctr`/`end` | No |
| `wid()` | text measure — caps each row's `max-inline-size`: `sm` 35ch · `md` 50ch · `lg` 65ch · `xl` 80ch · `2xl` 100%. No-token default = `--width-prose` (65ch); `scr(x)` rows exempt | No |
| `tal()` | explicit `text-align` — `start` (default) / `ctr` / `end`. Sits under the `ovr()` slot (like `plc()`): `content=` inherits freely, so a group-level `tal(ctr)` never overrides a nested overlay card's cell-derived alignment | No |
| `cd()` | the countdown part — place (`top` / `head`), size (`md`–`3xl`) and face (`box` / `bare`). Alignment follows `tal()` and the `ovr()` cell; `wid()` never caps it. See *Countdown* | No |
| `scr` / `scr(y)` / `scr(x)` | *(bare flag + axis arg)* scrollable content + shared `ui-scroll-fade` edge mask (`ui/base/scroll.css`). Bare `scr` = `scr(y)` = vertical column; `scr(x)` = horizontal row | No |
| `gate` | *(bare flag)* the same `ui-scroll-fade` gradient held **static** — the text column fades out towards its block-end, no scrolling. The paywalled-preview look; size via `--ui-content-gate-size` (default `100cqb`) | No |

**Tone** (ink strength + hue): `shr` (30%) · `lgt` (45%) · `med` (65%, = muted) · `drk` (85%) · `sld` (100%, theme text) · `accent` · `inv` (white, for overlays).
**Weight**: `300`–`900` → `--font-weight-*` (`800` is a literal). **Vocabularies are disjoint** so a size, a tone, and a weight never collide inside one family — e.g. `hl(3xl)`, `hl(accent)`, and `hl(900)` compose freely.

\* Group **sizes** have no `md:`/`lg:` prefixed forms of their own — they don't need them: a group size names a step on the relational ladder, so a responsive `md:`/`lg:` `scl()` already shifts it per breakpoint (see *Relational scale*).

```css
/* parse layer — matches the element OR any ancestor. Whole-token (~=) matching,
   so base tokens don't collide with the md:/lg: prefixed forms. */
:where([content~="scl(lg)"]) { --ui-content-fs: var(--ui-content-fs-lg); --ui-content-headline: var(--ui-content-headline-lg); }
:where([content~="pad(lg)"]) { --ui-content-p:   var(--spacing-lg); }
:where([content~="gap(sm)"]) { --ui-content-gap: var(--spacing-sm); }
```

### Padding — seven tokens, one value set

Padding has three granularities. All seven tokens share the **same value set** — `none xs sm md lg xl 2xl` — and every one of them has `md:` and `lg:` forms.

| Granularity | Tokens | Writes |
|---|---|---|
| all sides | `pad()` | `--ui-content-p` |
| one axis | `pb()` block · `pi()` inline | `--ui-content-pb` / `--ui-content-pi` |
| one side | `pbs()` `pbe()` `pis()` `pie()` | `--ui-content-pbs` / `-pbe` / `-pis` / `-pie` |

The stems overlap the layout package's spacing vocabulary (`p pi pb pbs pbe` are shared) but not one-to-one: layout has no per-inline-side `pis`/`pie` — its set continues with `mbs mbe cg rg` instead. The value systems differ too — content uses the named `--spacing-*` steps, layout uses multiples of its own `--layout-space-unit`.

#### Precedence: side beats axis beats all-sides

Precedence lives in the **`var()` chain**, not the cascade. Each of the four physical longhands resolves through its own three-step fallback:

```css
:where(ui-content) {
  padding-block-start:  var(--ui-content-pbs, var(--ui-content-pb, var(--ui-content-p, var(--spacing-md))));
  --_pbe: var(--ui-content-pbe, var(--ui-content-pb, var(--ui-content-p, var(--spacing-md))));
  padding-block-end:    calc(var(--_pbe) * (1 + var(--ui-carousel-nav-end, 0)) + var(--ui-carousel-nav-end, 0) * var(--ui-carousel-arrow-size, 2.25rem));
  /* --ui-carousel-nav-end is the lay-out carousel's nav(end) flag: pbe · control row · pbe. Off a carousel it is 0 and the chain is the plain pbe. */
  padding-inline-start: var(--ui-content-pis, var(--ui-content-pi, var(--ui-content-p, var(--spacing-md))));
  padding-inline-end:   var(--ui-content-pie, var(--ui-content-pi, var(--ui-content-p, var(--spacing-md))));
}
```

Each token fills exactly **one slot**, and the slots have a fixed order. So:

```html
<ui-content content="pad(lg) lg:pbs(none)">…</ui-content>
```

At any width the four sides are `lg`. Once the card renders ≥ 44rem, `lg:pbs(none)` fills the `pbs` slot with `0` — the chain reaches `pbs` before `p`, so **block-start goes to 0 while the other three sides stay `lg`**. No ordering rule, no `!important`, no source-order dependency.

> **A breakpoint changes the VALUE in a slot; it never changes the slot order.** This is deliberately *unlike* CSS shorthand ordering. `content="pbs(sm) lg:pad(xl)"` keeps block-start at `sm` even at the `lg` tier, because the `pbs` slot is still filled. Predictable is the point: each of the seven tokens is its own independent override axis, which is what makes preset merging safe.

Because custom properties resolve per-side from the nearest declaring ancestor, the base token and the breakpoint token can even sit on **different elements** and still compose correctly.

`--ui-content-p` remains the all-sides slot, so every existing `pad()` token and the `style="--ui-content-p: …"` escape hatch keep working unchanged. A `padding` **shorthand** (as used by `lay-out-group`'s header reset and reveal's panel double-padding guard) resets all four longhands and therefore overrides the whole chain — that's intended.

### `rds()` — corners on a standalone `<ui-content>`

Inside a `<ui-card>` / `<ui-reveal>` the host owns the corners: it rounds itself and clips the inner areas through `overflow: hidden`, so media and content corners follow the arrangement. `rds()` on `content=` therefore targets the **standalone** case — a bare `<ui-content>` emitted as its own primitive (presets do this), which until this round had no token-level corners at all.

```
rds(sm)  rds(md)  rds(lg)  rds(xl)  rds(2xl)  rds(full)  rds(pill)   rds(non)
rds(sm-sq)  rds(md-sq)  rds(lg-sq)  rds(xl-sq)  rds(2xl-sq)  ← squircle (superellipse corner-shape)
```

Same scale as `variant="rds()"` on the card and `media="rds()"` on a standalone frame — the values come from the global `--radius-*` / `--radius-*-sq-fixed` / `--squircle-*` tokens in `@browser.style/base`, so all three stay in lock-step. Content takes the fixed-length squircle radii, where the card and media take percentages (`DESIGN.md` § Squircle corners).

> **Corners need a background to be visible.** `--ui-content-radius` defaults to `0` and is inert inside a card, because `<ui-content>` paints no background *until you give it one*. The canonical way is **`theme=`** — `<ui-content theme="gray-200" content="rds(lg)">` is a rounded plate (see [Theme surface](#theme-surface)); `style="background: …"` or a utility class work too. Rounding a transparent box is a no-op. For a **native node** inside the text column — a `data-part` group such as `office` — the pairing is `data-theme` + `data-box` (padding + corners from `theme.css`; `data-box="brd"` for a theme-matched hairline — [base/theme.md § Box](../../base/theme.md#box)).

`rds()` is substring-matched (like the card's and media's), which is safe here because it has no `md:`/`lg:` forms to shadow and `rds(sm)` is not a substring of `rds(sm-sq)`. The old `rds(none)` spelling was **removed in v5** on all three attributes — `rds(non)` is the only spelling.

### Arbitrary values (escape hatch)

The `()` tokens are *sugar* — each rule just writes a custom property. For any value not in the token list, set the property directly:

```html
<ui-content style="--ui-content-gap: 1.25rem; --ui-content-p: 2.5rem;">…</ui-content>
```

Because the padding chain reads four separate slots, the escape hatch works per-side too: `style="--ui-content-pis: 3ch"` indents only the inline-start edge and leaves `pad()` governing the rest.

### `scl()` vs the card's old `fs()`

`scl()` replaces the legacy `fs()` token. It lives on `content=` (typography is a content concern) and swaps the **active body and headline stop** in one go. Media overlays (`<ui-chip>` etc.) read the same inherited `--ui-content-fs` for sizing.

### Relational scale — how sizes compose with `scl()`

Size tokens name a **step on a ladder**, not an absolute stop:

- **No `scl()` present** → sizes are **fixed**: `hl(2xl) tx(xl)` is the 2xl headline clamp over the xl body clamp, at every width.
- **`scl()` present** (incl. responsive `md:`/`lg:` forms) → the master step **re-points the whole ladder**: `scl(sm)` shifts every named step one stop down, `scl(md)` is identity, `scl(lg)` one up, `scl(xl)` two up — **saturating at the ends**. So `scl(sm) hl(2xl)` renders the xl stop, and the mobile-first idiom

```html
<ui-content content="scl(sm) lg:scl(md) hl(2xl) tx(xl)">…</ui-content>
```

renders headline/summary at the xl/lg stops in a narrow container and steps them up to 2xl/xl once the container passes lg — every size token rides the master step while keeping its **relative** prominence.

**Headline ladder** (`hl()` steps; the body ladder for `tx()`/`eb()`/`mt()` follows the same pattern over `fs-sm`…`fs-2xl`):

| token | scl(sm) −1 | scl(md) 0 | scl(lg) +1 | scl(xl) +2 |
|-------|-----------|-----------|-----------|------------|
| `hl(sm)` | sm | sm | md | lg |
| `hl(md)` | sm | md | lg | xl |
| `hl(lg)` | md | lg | xl | 2xl |
| `hl(xl)` | lg | xl | 2xl | 3xl |
| `hl(2xl)` | xl | 2xl | 3xl | 3xl |
| `hl(3xl)` | 2xl | 3xl | 3xl | 3xl |

Note the saturation: under `scl(xl)` the display steps merge at `3xl`. The `scl(md)` column is the identity — which is also why existing scl-only markup renders exactly as before.

Under the hood: `scl()` writes the ladder vars `--ui-content-hl-{sm…3xl}` / `--ui-content-tx-{sm…xl}`, and each size token reads its ladder var with the absolute stop as fallback (all in `content.typography.css`). The group bases are the escape hatches: `--ui-content-body-fs` (Body), `--ui-content-meta-base` (Meta), `--ui-content-eyebrow-fs` (Eyebrow) — set them directly via `style=` for any off-ladder size.

### Static scale — `scl(fix)` / `scl(fluid)`

Fluidity is a **mode**, and `scl(fix)` turns it off: every stop is re-pointed from its hand-tuned `cqi` clamp to the **global static type scale** (`--font-size-*` in `ui/base/tokens.css`), so type changes only at the `md:`/`lg:` container breakpoints — never in between. Everything else keeps working unchanged (steps, the relational ladder, responsive prefixes, per-part ×-factors), just between discrete sizes:

```html
<!-- the designer's model: two exact sizes, switched at the lg breakpoint -->
<ui-card content="scl(fix) hl(lg) lg:hl(xl)">…</ui-card>  <!-- 1.875rem, then 3rem -->
```

Stop → global token mapping (the 3xl→5xl skip mirrors the fluid ramp's own big `lg`→`xl` jump):

| Stop | Body | Headline |
|------|------|----------|
| `sm` | `--font-size-sm` (0.875rem) | `--font-size-xl` (1.25rem) |
| `md` | `--font-size-base` (1rem) | `--font-size-2xl` (1.5rem) |
| `lg` | `--font-size-lg` (1.125rem) | `--font-size-3xl` (1.875rem) |
| `xl` | `--font-size-xl` (1.25rem) | `--font-size-5xl` (3rem) |
| `2xl` | `--font-size-2xl` (1.5rem) | `--font-size-6xl` (3.75rem) |
| `3xl` | — | `--font-size-7xl` (4.5rem) |

`scl(fluid)` is the explicit opt-out — a nested card inside a `fix` deck goes fluid again (the fluid clamps live in the `--ui-content-{fs,headline}-fluid-*` companion vars, single-sourced). Notes: the modes are **not** `md:`/`lg:` prefixable (a mode, not a step); mode tokens are matched at `(0,1,0)` self + descendant forms, so the **nearest mode token wins** — except an explicit `scl(fluid)` cannot be re-fixed further down (source-order tie-break). Rebrand the static scale globally by overriding `--font-size-*`, or per-scope by overriding the stop vars directly.

---

## Type styling — groups, tone, size, weight

Every part belongs to one of **four logical groups**. A group family token writes a group-level custom property; each part reads `var(--ui-content-{part}-X, var(--ui-content-{group}-X, <default>))`, so a group token restyles the whole group while a per-part `style="--ui-content-{part}-X"` still overrides one part.

| Group | Family | Group ink prop | Parts |
|-------|--------|----------------|-------|
| Eyebrow | `eb()` | `--ui-content-eyebrow-ink` | eyebrow |
| Headings | `hl()` | `--ui-content-heading-ink` | headline (+ bare `h2`–`h6`), subheadline |
| Body | `tx()` | `--ui-content-body-ink` | summary, quote, list, address, timeline, price, stat |
| Meta | `mt()` | `--ui-content-meta-ink` | meta, caption, byline, footer, tags, rating, options |

**Three disjoint arg vocabularies** (so whole-token matching can't confuse them):

- **tone** (ink): `shr` `lgt` `med` `drk` `sld` `accent` `inv` — an opacity ramp of the current ink (`shr` 30% → `sld` 100% via `--ui-content-{shr,soft,muted,drk}`), plus `accent` (`--color-accent-ink`) and `inv` (`#fff`, for overlays). Writes the group ink prop.
- **size** (all four families + `scl()`): `sm` `md` `lg` `xl` (+ `xs` `2xl` `3xl` on `hl()`). `scl()` is the master step (body **and** headline, `sm`–`xl`); `hl()` sizes the **headline only** (`sm`–`3xl`) so a display title can decouple from readable body copy; `eb()`/`tx()`/`mt()` size their group off the body ramp. All sizes are **relational** — they shift with `scl()` (see *Relational scale*). `3xl` is the display step (`clamp(2.5rem, 1rem + 11cqi, 8rem)`, the token formerly called `poster`).
- **weight**: `200`–`900` → `--font-weight-*` (`200` and `800` are literals; there is no `--font-weight-extralight` or `-extrabold`). Offered on `eb()`, `hl()`, `tx()`, `mt()`.

Plus flags: **`eb(flat)`** drops the eyebrow's default uppercase; **`shd`** on any family (`hl(shd)` `eb(shd)` `tx(shd)` `mt(shd)`) adds a legibility **text-shadow** to that group.

### Headline case and tracking

| Token | Writes | Value |
|---|---|---|
| `hl(caps)` | `--ui-content-heading-transform` | `uppercase` |
| `hl(wide)` | `--ui-content-heading-tracking` | `var(--tracking-wide)` |
| `hl(tight)` | `--ui-content-heading-tracking` | `var(--tracking-tighter)` |
| `hl(xs)` | `--ui-content-headline` | one step under `sm`: `clamp(0.90rem, 0.84rem + 0.4cqi, 1.05rem)`, `--font-size-base` under `scl(fix)`; for small section titles |

The headline reads `--ui-content-headline-{transform,tracking}`, then the group prop above, then the default (`none`, `--tracking-tight`). Bare `h2`–`h6` follow too; the subheadline does not.

### Site defaults — hooks a theme sets on `:root`

Each hook is read with a fallback, so nothing changes until it is set, and a preset word that writes the same property still wins (the word sits nearer the element than `:root`).

| Hook | Default | What it sets | Word that beats it |
|---|---|---|---|
| `--ui-content-heading-transform` | `none` | headline case | `hl(caps)` |
| `--ui-content-heading-tracking` | `var(--tracking-tight)` | headline letter spacing | `hl(wide)`, `hl(tight)` |
| `--ui-content-headline-hover` | `none` | `text-decoration` of the `cover` link on hover and focus, e.g. `underline` | — |
| `--ui-content-eyebrow-tracking` | `var(--tracking-wide)` | eyebrow and label letter spacing | — |
| `--ui-content-eyebrow-rhythm` | `0` | space between an eyebrow or label and the headline, added to the column gap | — |
| `--ui-content-meta-rhythm` | `0` | space above the first meta or byline row after the text, added to the column gap | — |
| `--ui-content-label-ink` | `var(--color-accent-ink)` | label colour | — |
| `--ui-content-gap` | `1em` | column gap | `gap()` |
| `--ui-content-headline-rhythm` | `0.25em` | space under the headline | — |
| `--ui-content-headline-line-height` | `calc(1em + 0.25rem)` | headline leading | — |
| `--ui-content-meta-fs` | `calc(var(--ui-content-fs) * 0.75)` | meta size | `mt()` |

The card-level hooks (`--ui-card-radius-base`, `--ui-card-shadow-base`, `--ui-card-bg-base`, `--ui-card-gap`) are in [ui-card-tokens.md § Site defaults](ui-card-tokens.md#site-defaults).

### Panel — `pnl(sld)`

A solid text panel. Over a host `ovr()` it shrinks to its rows and sits at the overlay position; without `ovr()` it fills the column like any background.

| Property | Default | Notes |
|---|---|---|
| `--ui-content-panel-bg` | `var(--color-surface)` | panel background |
| `--ui-content-panel-ink` | `var(--color-text)` | replaces the overlay's white ink; the legibility shadows are dropped |
| `--ui-content-panel-m` | `0` | margin around the panel |
| corners | `rds()` | `--ui-content-radius` |
| width | `wid()` | caps the rows; the panel follows them |
| padding | `pad()` | the column padding |

```html
<ui-card variant="ovr(cc) rds(non) shd(non)" media="asr(16/9)" content="pnl(sld) wid(sm) rds(sm) pad(xl) tal(ctr)">…</ui-card>
```

A `theme=` on the `<ui-content>` itself is a plate too ([Theme surface](#theme-surface)) and out-specifies `pnl(sld)`.

### `shd` — text-shadow for legibility

`shd` is an opt-in flag (disjoint from tone/size/weight) that turns on a text-shadow for a group — primarily for **overlaid** headline/eyebrow read over a `scm` scrim. It writes the group's shadow prop from the tunable `--ui-content-text-shadow` default (`0 1px 3px` of a 55% black), and each part reads `text-shadow: var(--ui-content-{part}-text-shadow, var(--ui-content-{group}-text-shadow, none))` — so shadows are off by default and overridable per part.

```html
<!-- explicit opt-in -->
<ui-content content="hl(shd) eb(shd)"> … </ui-content>
```

**Scrim synergy:** a host `ovr()` (overlay) **automatically** sets the headline + eyebrow shadow (`--ui-content-heading-text-shadow` / `--ui-content-eyebrow-text-shadow` → `--ui-content-text-shadow`), so overlaid titles get a legibility shadow over the scrim with no extra token. Turn it off per instance with `style="--ui-content-heading-text-shadow: none"`, or retune globally via `--ui-content-text-shadow`.

### `fnt()` — font families (container + heading split)

`fnt(<font>)` sets the font of the **whole text column**; `hl(<font>)` overrides **only the headline**. Both take the same disjoint arg set — `body` `head` `serif` `mono` `form` — which maps to the global `--font-*` tokens. Because those words don't collide with `hl()`'s size / tone / weight / flag args, `hl(serif)` etc. compose safely on the same token.

| Arg | Token | |
|-----|-------|---|
| `body` | `--font-body` | default sans column |
| `head` | `--font-heading` | the theme's heading stack (`inherit` by default) |
| `serif` | `--font-serif` | serif |
| `mono` | `--font-mono` | monospace |
| `form` | `--font-form` | system-UI (form controls) |

- **`fnt(<font>)`** writes `--ui-content-font` → the container `font-family`. `fnt(serif)` makes the **entire** column serif.
- **`hl(<font>)`** writes `--ui-content-heading-font` → the headline `font-family`. Since `--font-heading` resolves to `inherit`, a headline **follows the container font** unless `hl(<font>)` overrides it — so `hl(serif)` gives a **serif headline over a sans body** (the editorial split). Reverse it with `fnt(serif) hl(body)`.

```html
<!-- serif headline, sans body -->
<ui-content content="hl(serif)"> … </ui-content>
<!-- whole column monospace -->
<ui-content content="fnt(mono)"> … </ui-content>
```

Escape hatch: set `--ui-content-font` (column) or `--ui-content-heading-font` (headline) directly via `style` for any family not in the token set. Live demo: [content.typography.html](../demo/content.typography.html).

```html
<!-- big accent display title, light body, muted meta -->
<ui-content content="hl(3xl) hl(accent) tx(lgt) mt(med)">
  <small data-part="eyebrow">Featured</small>
  <h2 data-part="headline">Display headline</h2>
  <p data-part="summary">Readable body copy.</p>
  <p data-part="meta">Muted meta line.</p>
</ui-content>
```

Because `hl(<size>)` and `scl()` both write `--ui-content-headline` at zero specificity, the `hl()` rules are placed **after** every `scl()` form (base and responsive) in `content.typography.css`, so `hl(<size>)` wins when both appear — while still shifting *with* `scl()` via the ladder.

---

## Parts (`data-part`)

Content parts are **semantic children** marked with `data-part`. They are auto-styled — you don't add classes. Styling keys off `[data-part]`, **never the tag name**, which is what lets the same part render identically across two different content models (see *Tag choice by context* below).

| Part | Typical element | What it styles |
|------|-----------------|----------------|
| `eyebrow` | `<small data-part="eyebrow">` / `<p>` | Uppercase, tracked, accent-colored kicker above the headline |
| `label` | `<small data-part="label">` | A flag between the eyebrow and the headline (Live, Breaking, Opinion): bold, uppercase, eyebrow size, `--ui-content-label-ink`. `data-live` adds a pulsing dot (still under `prefers-reduced-motion`). Outside the headline, so the headline's `itemprop` text stays clean. See [§ Label](#label) |
| `headline` | `<h2 data-part="headline">` (also bare `h2`–`h6`) | The title — headline type ramp, bold weight, tight tracking, `text-wrap: pretty` |
| `subheadline` | `<p data-part="subheadline">` | Secondary title — muted color, normal weight, ~0.88× body |
| `summary` | `<p data-part="summary">` | The body / lede paragraph — body size, normal line-height |
| `body` | `<div data-part="body">` | The full article text — the `body` paragraphs under a `text: body` preset; for `article`/`news` it also carries `itemprop="articleBody"`. No rules of its own today; it is the hook the paywall's `cssSelector` names, and it survives the schema modes that strip microdata |
| `meta` | `<p data-part="meta">` | Small muted metadata line (date, read-time) — ~0.75× body. Also the **status-chip row** (`fields.chip`): a meta row holding more than one `<ui-chip>` becomes a wrapping flex row, gap `--ui-content-meta-chip-gap` |
| `caption` | `<figcaption data-part="caption">` | Same treatment as `meta`; usable inside `<ui-media>` (sits above the scrim) |
| `byline` | `<address data-part="byline">` | Author row — flex, centered; an inner `<img>` becomes a round avatar |
| `tags` | `<ul data-part="tags">` | Tag list — flex-wrap. Children are either **plain links** (default pill) or **`<ui-chip>`** (full colour palette) — see below |
| `actions` | `<div data-part="actions">` | Button / link row — flex-wrap with action gap. The accent (primary) CTA goes **last**, so it reads at the inline-end of the row and mirrors under `dir="rtl"`; `render.js` reorders it there whatever order the data declares |
| `footer` | `<footer data-part="footer">` | Trailing muted meta row — flex-wrap |
| `key` | `<strong data-part="key">` | **Meta group** — the label half of a `key: value` pair inside a meta run; bold, colon included |
| `count` | `<span data-part="count" data-icon="…">` | **Meta group** — one engagement counter (views / likes / shares / comments); the `data-icon` names its glyph |
| `reading-time` | `<span data-part="reading-time">` | inside `dateline` — takes the clock glyph, as the sibling `<time>` takes the calendar |
| `verified` | `<span data-part="verified">` | inside `byline-who` — a verified-purchase mark; the ✓ is a `::before` glyph, never a character in the text node |
| `price` | `<p data-part="price">` | **Body group** (prominent) — large current price; `<del>` struck original, `<small>` accent note; a discount rides an inline `<ui-chip>` |
| `stat` | `<p data-part="stat">` | **Body group** (prominent) — big `<data>` number + `<small>` unit; muted trend. A `<data data-count>` counts up as the card enters ([Counting number](#counting-number)) |
| `list` | `<ul>`/`<ol data-part="list">` | **Body group** — feature / step list; flex column. Three `data-variant`s: `checked` (included items, ✓ marker), `crossed` (excluded items, ✗ marker) and `menu` (priced rows — see below) |
| `address` | `<address data-part="address">` | **Body group** — postal block, no avatar (distinct from byline) |
| `timeline` | `<ol data-part="timeline">` | **Body group** — dated entries; muted `<time>` |
| `quote` | `<ui-quote data-part="quote">` wrapping `<blockquote>` | **Body group** — indented; composes with `@browser.style/quote` via `variant` |
| `rating` | `<div data-part="rating">` | **Meta group** — inline star row + count |
| `options` | `<ul data-part="options">` | **Meta group** — poll / comparison rows with `<progress>`; quiz rows with a verdict `<ui-chip>` |

Bare headings (`h2`–`h6`) are styled identically to `data-part="headline"` as a convenience, so plain semantic markup just works.

### Price and rating — keeping them on the cap-trimmed rhythm

Every row in `<ui-content>` gets `text-box: cap alphabetic`, so the vertical rhythm is the
column `gap` alone. Trimming only applies to **block containers** and inline boxes, so a
flex row keeps its full line height. Two parts were flex rows and therefore sat taller than
their text:

- **`price`** is now **inline flow** (a block `<p>`), not flex. The leading price is
  usually a bare text node, which inside flex becomes an anonymous item no selector can
  trim. The `<del>` / `<small>` / `<ui-chip>` children are spaced with
  `margin-inline-start: var(--ui-content-price-gap)`; the chip sits `vertical-align: middle`
  and overhangs the trimmed line box rather than growing it.
- **`rating`** stays `inline-flex`, but its text spans are trimmed (`> :not(input)`), and
  a **display-only** star input (`.ui-rating[disabled]` or `[readonly]`) gets
  `font: inherit` and `margin-block: calc((1cap − var(--ui-rating-size)) / 2)`. That
  undoes two leaks: `ui/base/form.css` gives every `[type=range]` a thumb-room
  `margin-block`, and an input does not inherit `font-size`, so `1.15em` resolved against
  16px. The negative margin lets the stars overhang into the gap, so the row measures one
  cap height like its neighbours. An interactive rating input is left alone.

Boxes that are boxes on purpose — tag chips, the CTA button, a chip inside a `meta` row —
keep their padding; that is visual weight, not leading.

Each part keeps its own `--ui-content-{part}-*` token(s) (see *Tokens*) for future per-part typography knobs.

#### `data-variant="menu"` — the priced row

Each `<li>` becomes a three-column grid (`auto 1fr auto`): name, optional label `<ui-chip>`, price.
The price is right-aligned and `tabular-nums`, so with a fixed two decimals the decimal points line
up down the list; the `<small>` description spans the full width on the row below. Children are
direct — a `<p>` wrapper would break the row onto two lines. Knobs:
`--ui-content-list-menu-gap` (row rhythm), `--ui-content-list-menu-cgap` (column gap),
`--ui-content-list-menu-ink` (description). Used by the `menu` type — see
[schema.md § Menu](schema.md).

#### Icon markers — `data-icon` on a list row

A `<li data-icon="bed">` replaces the bullet with an icon glyph. It is the **marker**, not
inserted content — so it inherits the row's `color` for free and never enters the accessible
name (generated marker content is not announced, which is what you want for a decorative icon
whose meaning is already in the text).

```html
<ul data-part="list">
  <li data-icon="king-bed">2 × Queen</li>
  <li data-icon="bathtub">2 bathrooms</li>
</ul>
```

Requires the opt-in sheet — the glyphs live in `@browser.style/icon`, not in the card bundle:

```html
<link rel="stylesheet" href="…/@browser.style/icon/icon-font.css">
```

Without it the row falls back to its normal bullet; nothing breaks. Names come from
[`ui/icon/icons.json`](../../icon/icons.json) in **kebab-case** (`square-foot`, not
`square_foot`); an unknown name is inert in the browser, so `render.test.js` § *icon markers*
fails the build on one instead. The same `--icon` property drives the `tel:` / `mailto:`
icons, which are `::before` glyphs for the same reason — one vocabulary, two placements.

Knobs: `--ui-content-list-icon-gap` (default `0.4em`, rides `letter-spacing` on the marker)
and `--ui-content-list-marker-ink` (defaults to `currentColor`, i.e. the row's own colour).

**`data-icon` on the `<ul>` marks the whole list** — one repeated glyph, for rows that do not
differ in kind (a discography, an episode list). A row-level `data-icon` still wins, so a list
default can be overridden per row:

```html
<ul data-part="list" data-icon="album">…</ul>   <!-- every row gets the record glyph -->
```

**Partial coverage renders mixed markers.** A `li[data-icon]` sets `list-style-type` while a
sibling without one falls through to the list's `disc`, so a list is all-or-nothing: either
every row carries a glyph, or the mark belongs on the list. That is why a list with only one
honestly-matching glyph takes none — or takes a list-level one instead.

**Prefer the marker over `::before` on a link.** Generated content on an element lands in that
element's *accessible name* — a private-use icon codepoint in front of a phone number,
measured. A `::marker` never does. That is why two contact methods render as a `<ul>` with
`data-icon="call"` / `data-icon="mail"` rather than a `<br>`-split `<p>`: they are a list, and
the list form is the accessible one. A lone contact stays a `<p>` and keeps its `::before` —
which **must** carry the alt-text arm, `content: var(--icon) / ""`, or the codepoint leaks
into the name again. Inside a `li[data-icon]` the `::before` is suppressed, so the icon is
never drawn twice.

**Why a font here and masks elsewhere.** `::marker` accepts almost nothing: `mask` and
`background` are dropped outright, an image `content:` can be neither tinted nor sized, and
`vertical-align` / `transform` / `translate` are all ignored — measured in Chrome 150, not
assumed. Only the font properties and `color` survive, so a text glyph is the only icon a
marker can carry. That is the opposite of the `::before` case, where a `mask` + `currentColor`
is strictly better; the contact icons moved to the font only so both placements share one
catalog. The glyphs are **baseline-shifted at build time** (`baselineShiftEm` in
`icons.json`) because Material Symbols centre their icon box at `+0.5em` above the baseline
while text centres near `+0.33em` — and `::marker` has no lever to correct it. See
[`ui/icon/readme.md` § Icon font](../../icon/readme.md).

#### Icons on buttons — `data-icon` on a `.ui-button`

The third placement (`<ui-chip>` has the same contract — `ui/chip/readme.md` § Icons). A CTA carries the glyph name on `data-icon`, exactly like a list row
(contact buttons too — `call` / `mail` — the inline `tel:`/`mailto:` text-link rule skips
`.ui-button` so the glyph is drawn once, sized and centred like every other button icon),
and `ui/base/button.css` draws it as a `::before` grid item (the button is an inline grid,
so the button's own `gap` spaces it): `<a class="ui-button" data-icon="shopping-cart">Add to
cart</a>`. Add `data-icon-at="end"` to put it **after** the text — that is where a chevron
goes, because it points at what follows: `<a class="ui-button" data-icon="chevron-right"
data-icon-at="end">Read more</a>`. Same rules as the other two placements: the name is the
closed catalogue (`ui/icon/icons.json` — the corpus test in `render.test.js` fails on a name
the font lacks), and the glyph is `content: var(--icon) / ""`, so it never reaches the
accessible name. Size rides `--button-icon-fs` (1.25em).

In JSON an action is `{ link, style, icon, iconAt }` (`iconAt` only knows `end`); the
loyalty join CTA reads `details.joinIcon`, the service contact CTA `details.channel.urlIcon`,
and Dataset downloads take theirs from the format (`csv` → `table-view`, `json` →
`data-object`; other formats get none). The demo cards: cart on the three buy buttons,
`play-arrow` / `play-circle` for demo and episode, `rss-feed` subscribe, `school` enrol,
`verified`, `send` apply, `skillet` cook, `how-to-reg` participate, `event-available`,
`rocket-launch` trial, `loyalty` join, `request-quote`, chevrons after *Read more* and *See
the series*.

#### Checked and crossed lists — one mark for the whole list

Where the rows do **not** differ in kind — a feature list, a set of excluded items, related
links — the mark belongs to the list, not to each row, and `data-icon` is the wrong tool.
Two list-level variants carry it:

```html
<ul data-part="list" data-variant="checked">…</ul>   <!-- included -->
<ul data-part="list" data-variant="crossed">…</ul>   <!-- excluded, muted rows -->
```

Both marks are icon-font glyphs — `--icon-check` and `--icon-close` — set on
`--ui-content-list-marker`, so they sit in the same catalog and at the same optical weight as
the per-row `data-icon` glyphs above. Each falls back to a **text** ✓/✗ when
`icon-font.css` is not linked: the `--icon-*` customs are then undefined and the `var()`
fallback fires, unlike the typed-`attr()` case in `docs/v4.md` where the property holds
literal text and no fallback ever fires. `font-family` degrades the same way, so the text
mark lands in the body font.

`data-part="links"` takes the ✓ glyph as its **default** marker (same fallback), on the same
reasoning — override per card with `--ui-content-links-marker`.

In `render.js`, `listPart(items, { checked: true })` / `{ crossed: true }` emit the variant.

##### Mark colour — global semantic tokens, and where they run out

The green ✓ and red ✗ are **not** demo-page styling. They come from the global semantic
tokens in `ui/base/tokens.css`, through two per-part knobs:

| Knob | Default | Resolves to |
|---|---|---|
| `--ui-content-list-checked-mark` | `--color-success` | `--color-green-800` |
| `--ui-content-list-crossed-mark` | `--color-error` | `--color-red-700` |
| `--ui-content-links-mark` | `currentColor` | the row's own ink |

`--color-success` / `--color-error` are the same tokens that produce `theme="green-800"` and
`theme="red-700"` — one palette, used for both a surface and a mark.

**They are page tokens, not theme tokens, and that is the sharp edge.** `theme=` swaps the
card's surface; the semantic colours do not follow it. Contrast of each mark against the
surface behind it, computed from the palette values (light page):

| Surface | ✓ checked (`green-800`) | ✗ crossed (`red-700`) |
|---|---|---|
| the page surface (white) | 7.09:1 | 6.42:1 |
| `theme="gray-800"` | 2.07:1 | 2.29:1 |
| `theme="green-800"` | **1.00:1 — invisible** | 1.10:1 |
| `theme="red-700"` | 1.10:1 | **1.00:1 — invisible** |

On the page surface both marks clear 4.5:1. Under a dark plate they land below the 3:1
UI-boundary floor, and `theme="green-800"` puts the success green on a success-green surface.

This matters because the mark is the **only** carrier of the included/excluded distinction —
the row text does not say "included", so an invisible mark is lost meaning, not lost
decoration.

Until the marks are theme-aware, a themed card must set them itself:

```css
ui-card[theme] {
  --ui-content-list-checked-mark: currentColor;
  --ui-content-list-crossed-mark: currentColor;
}
```

`contrast-color()` is in both baseline engines and is the obvious systematic fix; it is not
wired up here yet. Tracked in `docs/plans/open-items.md`.

The gap between mark and text is the shared `--ui-content-list-icon-gap` (`0.4em`,
`letter-spacing` on the marker).

#### Key rows — `key: value` inside a meta run

Several meta rows are really key/value pairs read as one dot-joined line — band members,
comic credits, recipe times, screen credits. The label is marked up, the value is not:

```html
<p data-part="meta">
  <strong data-part="key">Vocals:</strong> <span itemprop="member" …>Ida Krogh</span> ·
  <strong data-part="key">Guitar:</strong> <span itemprop="member" …>Jonas Riis</span>
</p>
```

**Every key carries a colon.** `render.js` normalises it — `keyed()` strips a trailing colon
from the label and adds exactly one back, so an author-supplied label (the screen-credit
`director.label`, which may be "Created and directed by") can spell it either way and still
lands consistent.

**The label is outside the microdata scope.** `Vocals` is editorial, `Ida Krogh` is the datum,
so the `itemprop` sits on the value's span and the key is plain text. Same shape everywhere.

Knobs: `--ui-content-key-weight` (default `600`) and `--ui-content-key-ink` (default
`inherit` — the key stays in the meta row's muted colour, and only weight separates it).

Emitted by `keyed()` at nine sites: musicgroup members, the five comic credits, recipe
prep/cook/serves, screen credits (director + starring), course instructor, achievement
issuer/expiry/id, software requirements.

Not key rows, deliberately: prose runs ("Formed in Copenhagen, 2019", "Check-in from 16:00"),
value+unit runs ("180 m² · 3 bedrooms") and bare value lists ("macOS · Windows · Switch").

### Structured parts — microdata scope + who uses them

The eight later parts each carry a schema.org scope and were added for specific content
types (conventions in [card.md § Microdata](card.md#microdata-conventions)). The CSS keeps
only structural essentials — visuals stay token-driven.

| Part | Markup | Microdata | Used by |
|---|---|---|---|
| `price` | `<p>` + `<meta itemprop="price">` carrying the machine number, the formatted current price as the plain **text node** beside it; display-only `<del>` original, `<ui-chip>` discount, `<small>` note — never `<data itemprop>` (see [schema.md § Price](schema.md#price)) | `Offer` / `PriceSpecification` / `MonetaryAmount` | product, course, booking, membership, software, job (salary) |
| `rating` | `<div>` + `<input class="ui-rating" disabled aria-hidden>` masked stars, `[data-sr]` full label, visible `<span aria-hidden>` count | `AggregateRating` / `Rating` | product, review, software |
| `list` | `<ul>` check-list / `<ol>` ordered | — | recipe, job, course, booking, location, membership |
| `address` | `<address>` block (no avatar — that's `byline`) | `PostalAddress` | business, location, event, contact |
| `stat` | `<p>` + `<data>` display number (no itemprop — the value is a `<meta>`), `<small>` unit, trend `<span>` | `QuantitativeValue` | statistic, fact |
| `timeline` | `<ol>` of `<li>` with `<time>` + text | `subEvent` → `Event` | timeline |
| `quote` | `<ui-quote variant>` wrapping `<blockquote>` + `<q>`/`<cite>` | — | quote (`bigquote`), review + social (plain) |
| `options` | `<ul>` of `<li>` with `<label>` + `<progress>` (poll) or a verdict `<ui-chip>` (quiz) | `suggestedAnswer` / `acceptedAnswer` → `Answer` / `ListItem` | poll, comparison, quiz (multiple choice) |

`quote` composes with `@browser.style/quote`: `variant` on the `<ui-quote>` wrapper
(`bigquote` / `breaker` / `code`) carries the visual style from `ui-quote.css`, and the
card-side hook is for card-scoped overrides only.

In rendered cards the wrapper's variant is **preset-authored**: the preset's
`parts.quote` value is written verbatim to the emitted `<ui-quote>` (the quote type
defaults to `bigquote`, review/social to none), and `parts.accordion` does the same
for the `<ui-accordion>` emitted by faq/recipe/job (its reserved word `popover`
switches the emitted markup to `<button popovertarget>`/`<div popover>` pairs
instead of `<details>` — native Popover API, no JS). `byline` avatars render through
`@browser.style/avatar` (`<ui-avatar>` with an `<abbr>` initials fallback — the card
sets no avatar styling at all; size it with the component's own `size=` attribute or
`--ui-avatar-size`), and the `options`
part's bare `<progress>` is styled by `@browser.style/progress`. See card.md
§ Sub-components for the full mapping and the deliberate non-goals (`rating` stays
hand-rolled until a v4 `ui-rating` display rewrite exists; `timeline` stays card-local).

#### Options — quiz grading is CSS-only

A graded multiple-choice quiz (`schemaType: "quiz"`, `details.format: "multiple-choice"`)
puts a verdict chip on **every** option, not only the answer key:

```html
<ul data-part="options" aria-live="polite">
  <li itemprop="suggestedAnswer" itemscope itemtype="https://schema.org/Answer">
    <label><input type="radio" class="--check" name="quiz-q1"> <span itemprop="text">…</span></label>
    <ui-chip data-verdict="wrong" theme="red-200">Wrong</ui-chip>
  </li>
  <li itemprop="acceptedAnswer" itemscope itemtype="https://schema.org/Answer">
    <label><input type="radio" class="--check" name="quiz-q1"> <span itemprop="text">…</span></label>
    <ui-chip data-verdict="correct" theme="green-100">Correct</ui-chip>
  </li>
</ul>
```

Two rules in `content.css` do the grading — no JavaScript:

| State | Selector | Result |
|---|---|---|
| untouched | `ui-chip[data-verdict]` | every chip `display: none` — no verdict is in the rendered text or the accessibility tree |
| answered | `> li:has(:checked) > ui-chip[data-verdict]` | the chosen row — and only it — shows its own verdict |

**Exactly one chip is ever visible**, the one for the option the reader picked. A wrong
pick does not reveal the key: `display: none` is the whole mechanism, so the answer is
absent from the rendered text, from `innerText` and from the accessibility tree until it
is chosen. (The `acceptedAnswer` itemprop is still in the source, as microdata requires —
this hides the answer from the reader, not from a parser.)

The hook is `data-verdict`, **not** the theme colour, so a retheme cannot regrade. The
chips sit inside the `<li>` but outside any `itemprop`, so the `Answer` keeps exactly
`position` + `text`. The poll shape shares this part and carries no verdict chips, so
both selectors above miss it.

`aria-live="polite"` rides the `<ul>` — a verdict appears through a CSS `display` change
rather than a DOM mutation, and a live region is what makes the browser expose it. It is
**not** `role="status"`, which would replace the list role and cost the option count.

#### Quiz questions, number answers and the score

`content.quiz.css` does the rest of the quiz with no script: how a question is answered beyond a radio list, the
explanation, and the score. The renderer writes this markup; [schema.md § Quiz](schema.md#quiz--quiz-three-cards-one-type-different-eligibility)
has the fields. `data-quiz` sits on the question's **host**: the slide's `<ui-card>` in a deck, the `<fieldset>` in one card.

| `data-quiz` | The question | Right when |
|---|---|---|
| `one` | a radio per option; only when there is a score | the checked radio has `data-right` |
| `several` | a checkbox per option and an Answer button | every `data-right` is checked and nothing else |
| `number` | `<input type="range">`, as a slider or as dots, and an Answer button | the guess is within `--ui-quiz-near` of `--ui-quiz-right` |
| `score` | the deck's last slide | |

| Part | What it is |
|---|---|
| `quiz` | the `<form>` round the questions: resets the score's counter, and its reset button is Try again |
| `options` with `data-variant="pictures"` | an `<img>` in each label |
| `quiz-guess` | the number question: `quiz-dots`, the number, `quiz-slider` round the range, `quiz-submit` |
| `quiz-submit` | `<label>` with a `required` checkbox: the Answer button. The scroller's `gate` waits for it |
| `quiz-result` | a live region: the verdict, the guess and the explanation, shown once the question is answered |
| `quiz-score` | `<b></b> of N`, the `<b>` printing the counter |

**The slider's value.** CSS cannot read an input's value, but it can see where the thumb is: the thumb has a
`view-timeline`, the host animates the registered `--ui-quiz-n` along it, and `round()` puts it on a step.

| Limit | Why |
|---|---|
| whole numbers | a counter prints integers: ask in minutes, not in 1.5 hours |
| about 1,000 steps from `min` to `max` | the value comes from the thumb's place on screen: on a phone 0 to 1,000 by 1 is right, 0 to 5,000 by 1 is off by one here and there |
| `quiz-slider` is `direction: ltr`, and an RTL host reverses the animation | the engines count an RTL scroller from different ends |

**The score.** `counter-increment` sits on the host, never inside it: a counter made inside a size container stays there.
The score's own `<ui-card>` is no size container either (`container-type: normal`), or WebKit prints 0. The score counts
right answers, so it can be read from the page's source, as a quiz with no server always can.

After an answer the options and the slider are out of reach until Try again: `pointer-events: none` on the options, so
arrow keys still move through a radio group, and the slider is hidden but laid out, because its thumb holds the guess.

| Custom property | Default | What |
|---|---|---|
| `--ui-quiz-dots` | `25` | dots in a row |
| `--ui-quiz-dot-max` | `1.25rem` | the largest dot, with its gap |
| `--ui-quiz-duration` | `0.9s` | the count to the right number; off with reduced motion |
| `--ui-quiz-slider-size`, `--ui-quiz-track-size` | `2.75rem`, `2px` | the slider's height, its line |
| `--ui-quiz-thumb-size`, `--ui-quiz-thumb-bg`, `--ui-quiz-thumb-radius` | `1.5rem`, `--color-accent`, `1rem` | the thumb |
| `--ui-quiz-picture-min`, `--ui-quiz-picture-ratio`, `--ui-quiz-picture-radius`, `--ui-quiz-pictures-gap` | two a row, more on a wide card; `4 / 3`; `--radius-md`; `--spacing-md` | the pictures |
| `--ui-quiz-gap`, `--ui-quiz-result-gap`, `--ui-quiz-result-rhythm`, `--ui-quiz-questions-gap` | `--spacing-md`, `--spacing-sm`, `1em`, `--spacing-md` | the space between the parts |
| `--ui-quiz-score-fs`, `--ui-quiz-score-rhythm` | `1.5em`, `0.35em` | the score |

**A control of your own** reads the same properties on the host: `--ui-quiz-at` is the number to draw (the guess, then the
right answer), `--ui-quiz-guess`, `--ui-quiz-right`, `--ui-quiz-min` and `--ui-quiz-max`. A speedometer is an element with
`rotate: calc(var(--ui-quiz-at) * 1deg)` in place of the dots.

#### Variant picker — who owns the look

The product pages' size picker (`details.variants.control: "buttons"`, [schema.md § Product](schema.md#product--product-subtype-productgroup)) is a **second** `<fieldset>` in the text column, and the two must not be confused:

| | element | who styles it |
|---|---|---|
| quiz question group | `<fieldset>` + `<legend>` | **content.css** — the bordered box above |
| variant picker | `<fieldset class="ui-button-group">` | **`ui/button-group`** — its own package |

**The split is look vs. placement.** `ui/button-group` owns the look — `render.js` writes the class, `demo/demo.css` bundles the sheet ([components.md](../components.md)) — and the card owns where it sits in the column. Recreating the look here would fork the component; two rules are all the card needs.

**Look — stop claiming it.** The quiz rule's bare `& > fieldset` was re-plating the picker with a border, radius and padding, because `.ui-button-group`'s own `all: unset` is **`:where()`-wrapped and therefore specificity 0**, while `& > fieldset` is 0,0,1. It now reads `& > fieldset:where(:not(.ui-button-group))` — `:where()`-wrapped in turn, so the quiz box keeps its 0,0,1 and nothing else in the cascade moves.

**Placement — `inline` cannot work by itself.** `<ui-content>` is a flex column, and a flex item's `display` is **blockified**: `data-variant="inline"`'s `inline-grid` computes to `grid`, so the group stretches the full column instead of shrinking to its options. The shrink-to-fit comes from the card side instead:

```css
& > fieldset.ui-button-group:where([data-variant~="inline"]) { align-self: start; }
```

The variant words come from the preset through the same seam as `parts.quote` / `parts.accordion` — **`parts.buttonGroup`**, default `inline rounded border` (the segmented control), validated by `tokens.lint.js` against `ui/button-group`'s vocabulary (`inline` · `rounded` · `border` · `outline`). `fs-sm` rides the class list: the picker is a control, not a row of body-sized buttons.

The general lesson for any packaged component rendered into `<ui-content>`: **a zero-specificity component sheet cannot defend itself against a card-side element selector**, and **any `display` the component sets is subject to the column's flex blockification.** Where the card system styles a bare tag (`fieldset`, and it is the only one), that rule has to name the exception rather than the component raising its own specificity to fight back.

### Counting number

A fact card's number counts up as the card scrolls into view, in CSS alone. The markup is what
`render.js` writes for `fact` (`docs/schema.md` § Fact):

```html
<p data-part="stat"><data value="91.8" data-count="1" data-digits="2" data-sep="." style="--ui-content-count-to: 918">91.8</data><small>%</small></p>
```

| Attribute / property | What it is |
|---|---|
| `data-count` | `0`, `1` or `2` decimals; its presence is what counts |
| `data-digits` | the number's whole digits (`2` for 91.8): the count is zero-padded to them, so it starts at `00.0`, not `0.0` |
| `--ui-content-count-to` | the number × 10^decimals, an integer (`918` for 91.8) |
| `--ui-content-count-from` | where the count starts, same scale; default `0`; higher than `-to` counts down |
| `data-sep` | the decimal sign, as the locale writes it (`.` / `,`) |
| `data-group` | the thousands sign, when the number has one; the count writes it from the start (`0,000` to `3,200`) |
| `--ui-content-count-dur` / `-ease` / `-delay` | `1.6s` / `--ease-out-3` / `0s` (`0.15s` after a triggered card) |

**The real text stays.** `--ui-content-count` is an `@property <integer>`; counters split it
into whole part, thousands and fraction, and a `::before` paints
them over the text, which is transparent (`-webkit-text-fill-color`), with alt text `/ ""`. A
reader, a crawler and a screen reader get "91.8", never a frame of the count. Tabular figures, an
end-aligned overlay and the zero padding keep the width still: no digit is added on the way. Counts only 0 ≤ value < 1,000,000 (one thousands
sign); the renderer leaves anything else plain.

**When it plays** — once, on time, never scrubbed:

| Where the card sits | What starts the count |
|---|---|
| no motion, or a layout with the scroll (`animate="fade-left()"`) | the card's own view timeline (`--ui-card-view`: the card is a scroll box, so an anonymous `view()` inside it would see the card, not the page). Half-way into the viewport, `ui-count-arm` flips `--ui-content-count-on` to `1`, and `@container style(--ui-content-count-on: 1)` starts the count. Until then `style(… : 0)` holds the start value |
| `animate="… deep"` | the same, on the item's `--animate-item` timeline |
| `animate="… trigger"` / `trigger-both` / `-down` / `-up` | the card's own `--animate-trigger` (`ui/base/animate.css`), with the card's stagger + 0.15s. `trigger` plays once; the others replay as the card comes back |
| `prefers-reduced-motion: reduce` | nothing: the final number |

A flip of `animation-play-state` did not start the count in this markup (Chrome 158), which is
why the start is a style query. In a horizontal carousel the card's block-axis timeline has no
scroller, so the number shows final. A preset turns the count off with `parts.stat: "still"`.
The count is rounded once (`--_cn`, `round(nearest, …)`) before it is split into the whole part
and the decimals. Safari 26 hands the animated `<integer>` to `calc()` as a fraction (229.99 on
the way to 230): split as it was, that drew the whole part rounded down and the remainder rounded
up, `22.10` for one frame, one digit wider, the number pushed over its qualifier (seen on an iPad,
2026-12-06). Fed 229.99, the old split draws `22.10` in Chrome too; the rounded one draws `23.0`.
Tested in Chrome 158; in Safari only from a screen recording of the unfixed count.

### Countdown

An event or an offer can count down to one of its dates: days, hours, minutes and seconds in four
tiles, a word above them ("Starts in"), and another word once the date has passed ("On now",
"Ended"). The card's `details.countdown` names the date (`docs/schema.md` § Countdown); `render.js`
writes the part, and the page loads one script:

```html
<div data-part="countdown" data-end="2027-05-20T17:00:00+02:00">
  <time datetime="2027-05-19T09:00:00+02:00">Starts May 19, 2027, 09:00 UTC+2</time>
  <span data-when="before" aria-hidden="true">Starts in</span>
  <span data-when="after">On now</span>
  <span data-when="ended">Ended</span>
  <ol aria-hidden="true"><li data-unit="d">days</li><li data-unit="h">hours</li><li data-unit="m">minutes</li><li data-unit="s">seconds</li></ol>
</div>
<script type="module" src="/ui/card/countdown.min.js"></script>
```

**The `<time>` is the content.** Without the script, and for a reader, a crawler and a screen
reader, the part is its date in words. CSS has no clock, so something has to say how far away the
date is: `countdown.js` (0.5 kB) reads each part's `datetime` (and `data-end`) once, writes the
seconds left as `--ui-content-countdown-to` (and `-end`) and sets `data-live`. After that nothing
writes to the page.

**One integer counts.** `--ui-content-countdown` is an `@property <integer>` of seconds left,
animated from `-to` to `0`, linear, over `-to` seconds, and it stops there. The tiles split it with
`round()` and `mod()` into four counters, zero-padded, so the units can never disagree, nothing
wraps past zero, and there is no cap at a year (browser.style's older `ui/countdown` has all three
problems). It is rounded up once before the split: Safari animates the integer through fractions.

**The words swap at the date.** Each `[data-when]` is shown or hidden by a `0s` `visibility`
animation delayed by the seconds left; the tiles leave by an animated `display: none` at the same
moment. With an end (`data-end`, written when a start counts and the event has an end), "On now"
shows until the end and "Ended" after it.

| Property | What it is |
|---|---|
| `--ui-content-countdown-to` / `-end` | seconds from load to the date / the end; written by `countdown.js` |
| `--ui-content-countdown-fs` | the part's size; default `0.78 ×` the text size |
| `--ui-content-countdown-gap` | between the word and the tiles, and between tiles; `--spacing-xs` |
| `--ui-content-countdown-bg` / `-radius` | a tile's fill (8 % of the ink) and corners (`--radius-sm`) |
| `--ui-content-countdown-digits-fs` | the digits, relative to a tile; `2.25em` |
| `--ui-content-countdown-tiles-fs` / `-word-fs` | the tile row and the words, relative to the part; `1em` (`cd()` sizes) |
| `--ui-content-countdown-tiles-gap` / `-tile-min` / `-tile-pad` | between tiles, a tile's least width, its padding; `--spacing-xs`, `4.25em`, `0.5em 0.75em` |
| `--ui-content-countdown-rule` | a line between two tiles; `none` (`cd(bare)` draws one) |
| `--ui-content-countdown-order` / `--ui-content-head-order` | flex `order` of the part, and of the eyebrow, label and headline; `0` (`cd(top)`, `cd(head)`) |
| `--ui-content-countdown-ink` / `-word-ink` / `-weight` | the part's ink, the words' ink, the date's weight |

**Place, size and face: `cd()`.** One `content=` token with three disjoint vocabularies, so they
compose (`cd(head) cd(3xl) cd(bare)`). Demo: `demo/countdown.html`.

| Token | What it does |
|---|---|
| no place | where `render.js` puts the part: after the date line (an event), under the price (a product) |
| `cd(top)` | the first row of the column |
| `cd(head)` | right under the eyebrow and headline, which move up with it |
| `cd(end)` | after every part (`order: 1`): the place in a `sub` listing, where rows are counted and a part only one card has must come last |
| `cd(md)` | the default size |
| `cd(lg)` `cd(xl)` | tiles `1.12em` / `1.25em`, digits `2.6em` / `3em`, words `1em` / `1.15em` |
| `cd(2xl)` | tiles `1.35em`, digits `clamp(3em, 10cqi, 4em)`, words `1.3em` |
| `cd(3xl)` | tiles `1.45em`, digits `clamp(3em, 11cqi, 8em)`, words `1.45em`: for a hero |
| `cd(box)` | the default face: tinted tiles |
| `cd(bare)` | no plates, no gaps, a thin rule between the units |

The move is visual (`order`, flex or, in a `sub` card, grid); the DOM order, and so what a screen reader reads, stays. The
part is not prose: it follows the text's alignment (`tal()`, or the host's `ovr()` cell, through
`justify-items`), and the `wid()` measure that caps the text rows does not cap it. A row too
tight for its tiles never squeezes one below its digits (`grid-auto-columns:
minmax(min-content, auto)`); `2xl` and `3xl` digits shrink with the card (`cqi`), so a phone keeps
the four units on one row.

Designers make a countdown the focal point only where the deadline is the message: a hero, a
launch. Everywhere else it stays small and close to the button that acts on it, and a grid of cards
has one timer, not one per card.

A date with a time and an offset counts to that instant everywhere, and its text names the offset
("09:00 UTC+2", `countdownZone`), so a reader in another zone knows it is not their clock. A date
with no offset counts in the reader's own zone and names none; a date with no time counts to the
start of that day, or, when it is an end, to the midnight after it (`countdownAt` in `render.js`).
A CMS that knows its site's zone writes the offset.

**Reduced motion.** `prefers-reduced-motion: reduce` gets no ticking: the date stays in words
until it passes, then the word ("On now", "Ended"). A preset leaves the part out with
`parts.countdown: "hidden"`.

**Cost.** The integer changes every frame, so the part's subtree recalculates style every frame
while it counts (Chrome ticks custom-property animations per frame; `steps()` did not change that).
Measured in `docs/performance.md`. Tested in Chrome 158; Safari not yet.

### Tags — plain links or `<ui-chip>`

`data-part="tags"` hosts two kinds of child, and they compose in the same container:

- **`<ui-chip>` children** — the canonical form and the `render.js` output: `<span data-part="tags"><ui-chip itemprop="keywords">Tag</ui-chip>…</span>` (flat — no `<ul>`/`<li>`; `keywords`, or `knowsAbout` on Person). A **bare `<ui-chip>` is the default grey pill**, sized to the tag row (the card sets `--ui-chip-font-size`/`-padding-*` to the pill metrics); add `theme=`, `variant="light"`/`"outline"`, `size=`, `radius=`, `fill=` for the options. A linked tag wraps the anchor: `<ui-chip itemprop="keywords"><a href="…">Tag</a></ui-chip>` — the itemprop stays **on the chip** (microdata value = textContent), so the href never leaks into the extracted keyword.
- **Plain links** — `<li><a href="…">Tag</a></li>` or direct `<a>` children render as the built-in **pill fallback** (`--ui-content-tag-bg` / `-color` / `-radius` / `-padding`). Hand-authored lists keep working; `<li>` wrappers dissolve via `display: contents` (scoped to `li` only — a direct-child chip keeps its box).

The bespoke pill is scoped to `& a:not(ui-chip *)`, so it never leaks onto a chip's own `<a>` — a `<ui-chip>` always styles itself. Mixing both in one container is fine.

**Focus on a linked tag swaps its fill and ink.** A ring around the *text inside* a chip reads as a stray box, so the anchor's outline is suppressed and the whole pill flips instead: `background-color: currentColor` makes the chip's own ink the fill, and the label takes `contrast-color()` against it (with a `--color-surface` declaration first, for engines without `contrast-color()`). The bespoke pill does the same through `--ui-content-tag-focus-bg` (default `--color-text`).

A **darkening veil was measured and rejected.** It only works on chips with light ink; anything with dark ink collapses — measured in light mode, label contrast fell from 12.1:1 → 4.4:1 on the grey pill, and a light palette step (dark ink on a light plate) fares worse. Darkening is the wrong direction whenever the label is the dark half of the pair, and no single veil direction is right for a palette that contains both light and dark steps.

The swap is the only variant that holds across the whole palette, light steps and dark steps alike: whatever the chip's ink is becomes the fill, and `contrast-color()` picks the label against it. Measured on the default grey chip:

| chip | idle → focus (light) | label on focus | state Δ |
|---|---|---|---|
| grey (default) | `#e6e6e6` → `#262626` | 15.1:1 | 12.1:1 |

Dark mode inverts the same way (grey `#666` → `#d9d9d9`, label 14.9:1, Δ 4.1:1). An **unthemed** `variant="outline"` chip is already unreadable at rest (label 1.25:1 on white — its ink falls back to `--color-button`) and is not a tag look to use.

---

## CRITICAL — tag choice by context

A `<ui-content>` can appear in two places inside a `<ui-reveal>`, and the two have **opposite content-model rules**. Pick the element tag to match the context; the `data-part` value stays the same, so the styling is identical either way.

| Context | Content model | Use |
|---------|---------------|-----|
| Inside `<summary>` (the trigger face) | **Phrasing content only** — `<p>`, `<h2>`, `<address>`, `<ul>` are **invalid** here | Phrasing elements with `data-part`: `<b data-part="headline">`, `<span data-part="summary">`, `<small data-part="eyebrow">` |
| The revealed panel — `::details-content`, **after** `</summary>` | Flow content allowed | Real **semantic tags**: `<h2 data-part="headline">`, `<p data-part="summary">`, `<address data-part="byline">` |

Because styling keys off `[data-part]` and never the tag, the **same part token renders identically in both** — the author just swaps a phrasing element (inside `<summary>`) for a flow/semantic element (in the revealed panel). This is precisely *why* parts stay `data-part` rather than becoming custom elements.

### Before / after

**Inside `<summary>` — phrasing-only (valid):**

```html
<summary>
  <ui-content>
    <small data-part="eyebrow">Featured</small>
    <b data-part="headline">The trigger headline</b>
    <span data-part="summary">A short teaser that toggles the panel.</span>
  </ui-content>
</summary>
```

**In the revealed panel — flow / semantic tags (valid):**

```html
<!-- after </summary>, inside ::details-content -->
<ui-content>
  <small data-part="eyebrow">Featured</small>
  <h2 data-part="headline">The trigger headline</h2>
  <p data-part="summary">The full article copy, now with real semantic structure.</p>
  <address data-part="byline"><img src="…" alt=""> Jane Doe</address>
</ui-content>
```

`<b>` → `<h2>`, `<span>` → `<p>`, (added) `<address>` — all sharing the same `data-part`, all styled the same.

---

## Typography ramp

The two fluid `cqi` `clamp()` scales (body + headline) live on `<ui-content>` (defined in `content.typography.css`). `scl()` swaps which stop is *active*; the full ladder is always defined so any stop is reachable via `style`. The clamps are single-sourced in `--ui-content-{fs,headline}-fluid-*` companion vars — the canonical stops default to them, and `scl(fix)` re-points the stops to the global static `--font-size-*` scale instead (see *Static scale*).

**Body scale** (`--ui-content-fs-{sm..2xl}`):

| Stop | `clamp()` |
|------|-----------|
| `sm` | `clamp(0.80rem, 0.74rem + 0.4cqi, 0.90rem)` |
| `md` *(default)* | `clamp(0.88rem, 0.80rem + 0.6cqi, 1.00rem)` |
| `lg` | `clamp(0.95rem, 0.86rem + 0.8cqi, 1.10rem)` |
| `xl` | `clamp(1.00rem, 0.92rem + 0.9cqi, 1.20rem)` |
| `2xl` | `clamp(1.08rem, 0.98rem + 1.1cqi, 1.32rem)` — ladder headroom only (no `scl(2xl)`/`tx(2xl)` token; reached when `scl(lg)`/`scl(xl)` shift `tx(lg)`/`tx(xl)` up) |

**Headline scale** (`--ui-content-headline-{sm..3xl}`):

| Stop | `clamp()` |
|------|-----------|
| `sm` | `clamp(1.05rem, 0.90rem + 1.0cqi, 1.35rem)` |
| `md` *(default)* | `clamp(1.20rem, 1.00rem + 1.6cqi, 1.75rem)` |
| `lg` | `clamp(1.45rem, 1.05rem + 3.0cqi, 2.50rem)` |
| `xl` | `clamp(1.90rem, 1.10rem + 5.5cqi, 4.50rem)` |
| `2xl` | `clamp(2.25rem, 1.20rem + 7cqi, 5.50rem)` — `hl()`-only display step |
| `3xl` | `clamp(2.50rem, 1.00rem + 11cqi, 8.00rem)` — `hl()`-only display step (formerly `poster`) |

`scl(lg)` sets `--ui-content-fs: var(--ui-content-fs-lg)` **and** `--ui-content-headline: var(--ui-content-headline-lg)` together.

> The `cqi` unit measures against the nearest **query container**. Inside `<ui-card>` / `<ui-reveal>` the host is that container, so the ramp is fluid with no extra markup. Standalone, drop `<ui-content>` inside an element with `container-type: inline-size` to get the same behaviour.
>
> **With no container, `cqi` does not "fall back to the preferred value".** Per spec a container-relative unit with no query container resolves against the **small viewport size** — `1cqi` becomes `1svi`. The `clamp()` still evaluates normally; its middle term is just measured against the viewport instead of the card. On a wide screen that pushes the ramp toward its `max`; in a narrow column it will *not* shrink, because the column isn't what's being measured. That's the practical reason to wrap a standalone `<ui-content>`.

If the standalone element also needs the `md:`/`lg:` tiers, name that wrapper `bs-card` and it does both jobs at once:

```html
<div style="container: bs-card / inline-size">
  <ui-content content="scl(md) lg:scl(xl) pad(lg) lg:pbs(none)">…</ui-content>
</div>
```

### Per-part size ratios

Parts size relative to the active body size (`--ui-content-fs`), so the whole block scales together:

| Part | Size relative to body |
|------|-----------------------|
| `headline` | the headline ramp (`--ui-content-headline`) |
| `subheadline` | ~0.88× |
| `summary` | 1× (body) |
| `eyebrow` | ~0.78× |
| `byline` | ~0.82× |
| `meta` / `caption` | ~0.75× |
| `tags` | ~0.72× |
| `footer` | ~0.78× |

### Label

`fields.label` renders `<small data-part="label">` after the eyebrow and before the headline. A string is the text; `{ text, live }` adds `data-live`.

| Property | Default |
|---|---|
| `--ui-content-label-ink` | `var(--color-accent-ink)` |
| `--ui-content-label-fs` | the eyebrow size |
| `--ui-content-label-weight` | `var(--font-weight-bold, 700)` |
| `--ui-content-live-duration` | `1.6s` (the dot's opacity pulse) |

### Headline rhythm (leading + space-after)

The headline's vertical rhythm is set by two size-independent formulas so it reads correctly from `sm` to `3xl` without per-step tuning:

- **`line-height: calc(1em + 0.25rem)`** — a *constant-leading* formula. The added leading is a fixed `0.25rem` at every size, so the effective ratio tightens as the type grows (md `1.75rem` → ~1.14; 3xl ~110px → ~1.04; asymptote → 1.0). Small headings stay airy, display headings stay tight. Override with `--ui-content-headline-line-height`.
- **`margin-block-end: 0.25em`** — *modular* rhythm: the gap after the heading scales with the heading's own em, so a bigger title gets a proportionally bigger gap to the body (this is in addition to the flex `gap()` between parts). Override with `--ui-content-headline-rhythm`. The em rule wins over the container's `& > * { margin: 0 }` reset (attribute/type specificity beats the zero-specificity reset).

---

## Overlay placement

When content is **stacked over media** (a host applies `ovr()` — overlay), the host writes the `--ui-content-ov-*` placement tokens *into* the content namespace, so the primitive stays self-contained:

| Token | Written by host `ovr()` | Standalone default |
|-------|-------------------------|--------------------|
| `--ui-content-ov-align` | `align-items` (start / center / end) | `normal` |
| `--ui-content-ov-justify` | `justify-content` (start / center / end) | `normal` |
| `--ui-content-ov-text` | `text-align` (start / center / end) | `start` |
| `--ui-content-ov-ink` | overlay ink color (e.g. `#fff`) | `inherit` |
| `--ui-content-ov-z` | stacking (`1` over media) | `auto` |

Example — host overlay at bottom-center:

```css
:where([variant*="ovr(bc)"]) {
  --ui-content-ov-justify: end; --ui-content-ov-align: center; --ui-content-ov-text: center;
  --ui-content-ov-ink: var(--ui-card-overlay-ink, #fff); --ui-content-ov-z: 1;
}
```

Standalone content gets the neutral `normal` / `inherit` / `start` / `auto` defaults — overlay placement is inert until a layout asks for it.

---

## Theme surface

`<ui-content>` is itself a consumer of the shared `theme=` axis
([base/theme.md](../../base/theme.md)): put `theme=` on the element and it paints the
resolved surface, with surface ink (`--color-text`, re-toned by `light`/`dark`
through `color-scheme`; add `ink` for the theme's paired ink).

```html
<ui-content theme="gray-200" content="rds(lg) pad(lg)">…</ui-content>   <!-- standalone plate -->
```

Native parts get the same plate with `data-theme` + `data-box` ([base/theme.md § Box](../../base/theme.md#box)) — the Organization demo's offices are `<div data-part="office" data-theme="gray-200 light" data-box="brd">` (`brd` = the theme-matched hairline).

Two things this unlocks: `rds()` finally has a background to round, and a
`<ui-reveal>` **flipside** can carry its own colour independent of the card's front
face — see [Two sides, two themes](../../reveal/readme.md#two-sides-two-themes).

Inside an `ovr()` card, a themed `<ui-content>` overlay becomes a solid/translucent
**plate** over the media (`theme="gray-400"`, or `theme="gray-800 glass"`) rather than a scrim-lit column: the
theme's ink replaces the overlay's `--ui-content-ov-ink` white, which is what a plate
wants. Leave `theme=` off to keep the scrim treatment.

## Theme ink

Host themes come from the shared `theme=` axis ([base/theme.md](../../base/theme.md)) and set the card surface (`theme="gray-200"`, `theme="gray-800"`, …). Adding the `dark` look (`theme="gray-700 dark"`, `theme="gray-800 dark"`) flips `color-scheme: dark` so the muted / eyebrow / tag ink and controls re-tone automatically (the ink ramp derives from `currentColor`, so most parts follow with no explicit write). Where a theme sets ink explicitly, those tokens live on `<ui-content>`, not on the card:

| Token | Read by | Themed by |
|-------|---------|-----------|
| `--ui-content-muted` | subheadline, meta, caption, byline, footer | theme |
| `--ui-content-eyebrow-ink` | eyebrow | theme |
| `--ui-content-tag-bg` | tags pills | theme |

On a themed card (`ui-card[theme]`) two of those follow the theme ink by default (`content.css` § themed-host relays): the **eyebrow** takes `currentColor` instead of the accent, and a bare `<progress>` bar's fill (`--ui-progress-fill`, from `@browser.style/progress`) does the same — so a light-plate goal card's bar paints in its own hue ink. An explicit token write on the card or page still overrides both.

An overlay card (`variant="ovr(…)"`) does the same for the eyebrow: it takes the overlay ink at `drk` strength (85% of `currentColor`, the value `eb(drk)` writes) instead of the accent, which cannot hold contrast on a photo. Any `eb()` tone token still wins, including `eb(accent)` to bring the accent back.

```css
:where([theme~="black"]) {
  --ui-content-muted: color-mix(in oklab, currentColor 60%, transparent);
  --ui-content-tag-bg: rgb(255 255 255 / 0.12);
}
```

> **Namespace trap:** the legacy tokens were `--ui-card-muted` / `--ui-card-eyebrow-color` / `--ui-card-tag-bg`. In v4 they move to the `--ui-content-*` spelling. A theme rule that still writes the old `--ui-card-*` names will silently lose its muted / eyebrow / tag remap.

> **`-color` → `-ink` rename (aliases REMOVED in v5):** per-part ink hooks are spelled
> `--ui-content-{part}-ink` (house term for text colour, cf. `--ui-content-ov-ink`). The old
> `--ui-content-{part}-color` names used to ride along as a second slot in each part's `var()`
> chain; that slot is **gone** — `-ink` is the only ink hook. Seven author-facing custom
> properties stopped resolving: `--ui-content-eyebrow-color`, `--ui-content-subheadline-color`,
> `--ui-content-summary-color`, `--ui-content-meta-color`, `--ui-content-byline-color`,
> `--ui-content-footer-color`, `--ui-content-rating-color`. Rename each to `-ink`. (Unrelated
> and untouched: `--ui-content-tag-color`, which is a pill fill hook, not an alias.)

---

## Tokens

All tokens live in the `--ui-content-*` namespace. Override per instance, per host, or globally.

### Container

| Token | Default | Description |
|-------|---------|-------------|
| `--ui-content-font` | `var(--font-body)` | Container font family (set by `fnt()`) |
| `--ui-content-heading-font` | `var(--font-heading)` (= `inherit`) | Headline font family (set by `hl(<font>)`; follows the column font otherwise) |
| `--ui-content-fs` | `var(--ui-content-fs-md)` | Active body font-size |
| `--ui-content-fs-sm` | `clamp(0.80rem, 0.74rem + 0.4cqi, 0.90rem)` | Body ramp — small |
| `--ui-content-fs-md` | `clamp(0.88rem, 0.80rem + 0.6cqi, 1.00rem)` | Body ramp — medium (default) |
| `--ui-content-fs-lg` | `clamp(0.95rem, 0.86rem + 0.8cqi, 1.10rem)` | Body ramp — large |
| `--ui-content-fs-xl` | `clamp(1.00rem, 0.92rem + 0.9cqi, 1.20rem)` | Body ramp — extra large |
| `--ui-content-fs-2xl` | `clamp(1.08rem, 0.98rem + 1.1cqi, 1.32rem)` | Body ramp — ladder headroom (no `scl(2xl)`/`tx(2xl)` token) |
| `--ui-content-headline` | `var(--ui-content-headline-md)` | Active headline font-size |
| `--ui-content-headline-xs` | `clamp(0.90rem, 0.84rem + 0.4cqi, 1.05rem)` | Headline ramp — below the ramp (`hl()`-only, section titles) |
| `--ui-content-headline-sm` | `clamp(1.05rem, 0.90rem + 1.0cqi, 1.35rem)` | Headline ramp — small |
| `--ui-content-headline-md` | `clamp(1.20rem, 1.00rem + 1.6cqi, 1.75rem)` | Headline ramp — medium (default) |
| `--ui-content-headline-lg` | `clamp(1.45rem, 1.05rem + 3.0cqi, 2.50rem)` | Headline ramp — large |
| `--ui-content-headline-xl` | `clamp(1.90rem, 1.10rem + 5.5cqi, 4.50rem)` | Headline ramp — extra large |
| `--ui-content-headline-2xl` | `clamp(2.25rem, 1.20rem + 7cqi, 5.50rem)` | Headline ramp — display (`hl()`-only) |
| `--ui-content-headline-3xl` | `clamp(2.50rem, 1.00rem + 11cqi, 8.00rem)` | Headline ramp — display (`hl()`-only; formerly `poster`) |
| `--ui-content-tx-{sm..xl}` / `--ui-content-hl-{xs..3xl}` | *(unset without `scl()`)* | Relational ladders written by `scl()` — read by all size tokens (see *Relational scale*) |
| `--ui-content-body-fs` | *(unset — body parts fall back to `--ui-content-fs`)* | Body-group base size (set by `tx(<size>)`) |
| `--ui-content-meta-base` | *(unset — meta parts fall back to `--ui-content-fs`)* | Meta-group base size (set by `mt(<size>)`) |
| `--ui-content-p` | `var(--spacing-md)` | Content padding (set by `pad()`) |
| `--ui-content-gap` | `1em` | Row gap between parts (set by `gap()`) |
| `--ui-content-muted` | `color-mix(in oklab, currentColor 65%, transparent)` | Muted ink (subheadline, meta, byline, footer) |

### Overlay (written by host `ovr()`)

| Token | Default | Description |
|-------|---------|-------------|
| `--ui-content-ov-align` | `normal` | `align-items` when overlaid |
| `--ui-content-ov-justify` | `normal` | `justify-content` when overlaid |
| `--ui-content-ov-text` | `start` | `text-align` when overlaid |
| `--ui-content-ov-ink` | `inherit` | Ink color when overlaid |
| `--ui-content-ov-z` | `auto` | Stacking when overlaid |

### Per-part

| Token | Default | Part |
|-------|---------|------|
| `--ui-content-eyebrow-ink` | `var(--color-accent-ink)` | eyebrow ink |
| `--ui-content-eyebrow-fs` | `calc(var(--ui-content-fs) * 0.78)` | eyebrow size |
| `--ui-content-eyebrow-weight` | `var(--font-weight-medium, 500)` | eyebrow weight |
| `--ui-content-eyebrow-tracking` | `var(--tracking-wide, 0.05em)` | eyebrow and label letter spacing |
| `--ui-content-eyebrow-rhythm` | `0` | extra space between an eyebrow or label and the headline |
| `--ui-content-label-ink` | `var(--color-accent-ink)` | label ink |
| `--ui-content-headline-tracking` | `var(--ui-content-heading-tracking, var(--tracking-tight))` | headline letter spacing |
| `--ui-content-headline-transform` | `var(--ui-content-heading-transform, none)` | headline case |
| `--ui-content-headline-hover` | `none` | `text-decoration` of the cover link on hover and focus |
| `--ui-content-headline-weight` | `var(--font-weight-bold, 700)` | headline weight |
| `--ui-content-headline-line-height` | `calc(1em + 0.25rem)` | headline line-height (constant-leading formula — see below) |
| `--ui-content-headline-rhythm` | `0.25em` | space after the headline (modular em rhythm — see below) |
| `--ui-content-subheadline-ink` | `var(--ui-content-muted)` | subheadline ink |
| `--ui-content-subheadline-fs` | `calc(var(--ui-content-fs) * 0.88)` | subheadline size |
| `--ui-content-subheadline-weight` | `var(--font-weight-normal, 400)` | subheadline weight |
| `--ui-content-summary-ink` | `inherit` | summary ink |
| `--ui-content-summary-fs` | `var(--ui-content-fs)` | summary size |
| `--ui-content-summary-clamp` | `none` | teaser truncation — set a line count (e.g. `3`) to clamp the summary. Unset means no clamp; the flex-box formatting context and `overflow: hidden` only switch on for cards that set it |
| `--ui-content-meta-ink` | `var(--ui-content-muted)` | meta / caption ink |
| `--ui-content-meta-fs` | `calc(var(--ui-content-fs) * 0.75)` | meta / caption size |
| `--ui-content-meta-rhythm` | `0` | extra space above the first meta or byline row after the text |
| `--ui-content-byline-fs` | `calc(var(--ui-content-fs) * 0.82)` | byline size |
| `--ui-content-byline-gap` | `var(--spacing-sm)` | byline gap |
| `--ui-content-tags-fs` | `calc(var(--ui-content-fs) * 0.72)` | tags size |
| `--ui-content-tags-gap` | `var(--spacing-xs, 0.35rem)` | tags gap |
| `--ui-content-tag-bg` | `var(--color-button, hsl(0, 0%, 90%))` | tag pill background |
| `--ui-content-tag-color` | `inherit` | tag pill text |
| `--ui-content-tag-radius` | `var(--radius-pill, 100px)` | tag pill corner radius — set to `0` (or a small radius) for square tags |
| `--ui-content-tag-padding` | `0.2em 0.7em` | tag pill padding (label is centered via `place-content`) |
| `--ui-content-tag-focus-bg` | `var(--color-text)` | fill a **bespoke** tag pill takes on `:focus-visible` (replaces the anchor's outline); the label auto-contrasts against it. A `<ui-chip>` swaps to its own ink instead and reads no token |
| `--ui-content-actions-gap` | `var(--spacing-sm)` | actions gap |
| `--ui-content-footer-ink` | `var(--ui-content-muted)` | footer ink |
| `--ui-content-footer-fs` | `calc(var(--ui-content-fs) * 0.78)` | footer size |
| `--ui-content-footer-gap` | `var(--spacing-sm)` | footer gap |

Override per instance or globally:

```css
ui-content {
  --ui-content-gap: 1.25rem;
  --ui-content-eyebrow-ink: hotpink;
}
```

---

## Examples

### Standalone

```html
<ui-content content="scl(lg) pad(md) gap(sm)">
  <small data-part="eyebrow">Guide</small>
  <h2 data-part="headline">Composing with content</h2>
  <p data-part="summary">A drop-in text column that styles its parts from one namespace.</p>
  <ul data-part="tags"><li>CSS</li><li>Primitive</li></ul>
</ui-content>
```

### Card body (flow content, full semantic tags)

```html
<ui-card content="scl(md) pad(lg) gap(sm)">
  <ui-media media="asr(16/9)"><img src="…" alt="…"></ui-media>
  <ui-content>
    <small data-part="eyebrow">Article</small>
    <h2 data-part="headline">The headline of the piece</h2>
    <p data-part="summary">A lede paragraph.</p>
    <address data-part="byline"><img src="…" alt=""> Jane Doe</address>
    <ul data-part="tags"><li>News</li><li>Design</li></ul>
  </ui-content>
</ui-card>
```

### Reveal `<summary>` (phrasing-only tags)

```html
<ui-reveal>
  <summary>
    <ui-content>
      <small data-part="eyebrow">Featured</small>
      <b data-part="headline">Trigger headline</b>
      <span data-part="summary">Teaser copy on the closed face.</span>
    </ui-content>
  </summary>
  <!-- panel below -->
</ui-reveal>
```

### Revealed panel (semantic tags)

```html
<!-- after </summary>, inside ::details-content -->
<ui-content content="gap(sm)">
  <small data-part="eyebrow">Featured</small>
  <h2 data-part="headline">Trigger headline</h2>
  <p data-part="summary">The full article copy with real headings and paragraphs.</p>
  <address data-part="byline"><img src="…" alt=""> Jane Doe</address>
</ui-content>
```

---

## Responsive

Breakpoints: **md = 25rem, lg = 44rem** — the card's own rendered width, not the viewport. Every size query is **named**: `@container bs-card (…)`.

**Responsive this round: `content=` *spacing* (`gap()` + all seven padding tokens) and *size* (`scl()`, `hl(<size>)`):**

```html
<ui-content content="scl(md) lg:scl(lg) hl(md) lg:hl(3xl) gap(sm) md:gap(lg) pad(md) md:pad(lg) lg:pbs(none)">…</ui-content>
```

### Two arms — the attribute can sit on the primitive or the host

Every responsive `content=` rule ships **two** selectors:

```css
/* spacing lives in ui-card.css; SIZE lives in content.typography.css (source
   order vs the base size rules is load-bearing — see that file's header) */
@container bs-card (inline-size >= 25rem) {                              /* md */
  /*                    host arm                          self arm                          */
  :where([content~="md:gap(lg)"]) :is(cq-box, summary), :where(ui-content[content~="md:gap(lg)"]) { --ui-content-gap: var(--spacing-lg); }
  :where([content~="md:pad(lg)"]) :is(cq-box, summary), :where(ui-content[content~="md:pad(lg)"]) { --ui-content-p:   var(--spacing-lg); }
  :where([content~="md:pbs(none)"]) :is(cq-box, summary), :where(ui-content[content~="md:pbs(none)"]) { --ui-content-pbs: 0; }
  :where([content~="md:scl(lg)"]) :is(cq-box, summary), :where(ui-content[content~="md:scl(lg)"]) { --ui-content-fs: var(--ui-content-fs-lg); --ui-content-headline: var(--ui-content-headline-lg); /* + re-points the tx/hl ladders */ }
}
@container bs-card (inline-size >= 44rem) { /* lg — same shape */ }
```

- **Host arm** — the attribute sits on `<ui-card>`/`<ui-reveal>`/`<lay-out-group>` and the rule targets the queryable descendant (`cq-box` in a card, `summary` in a reveal). The properties then inherit down to `<ui-content>`.
- **Self arm** — the attribute sits on the `<ui-content>` itself. This is the **renderer's canonical placement**. Nearest-wins keeps precedence right: a declaration on the primitive beats the one it would otherwise inherit from `cq-box`.

`variant=` deliberately gets **no** self arm — it arranges the two children, so it belongs on the host by nature.

### Container-query support matrix

| Context | Is a `bs-card` container? | `md:`/`lg:` `content=` works? |
|---|---|---|
| `<ui-card>` | yes (`container: bs-card / inline-size`) | yes — both arms |
| `<ui-reveal>` | yes (own `container-type`, name declared in `ui-card.css`) | yes — both arms; queryable descendant is `<summary>` |
| `<lay-out-group>` | **yes, new this round** | yes — self arm directly; for the attribute *on the group*, wrap the header in `<cq-box>` |
| `<lay-out>` | **no** — deliberately not a container | n/a (cards inside it keep their own query root) |
| standalone `<ui-content>` | no | **opt in** with a `bs-card`-named wrapper |

The queries are named on purpose. An *unnamed* size query resolves against the subject's nearest size container, so a self-armed `<ui-content>` standing outside a card could switch tiers off an unrelated ancestor's width. With the name, only the three container elements above match — and a standalone primitive opts in deliberately:

```html
<div style="container: bs-card / inline-size">
  <ui-content content="pad(md) lg:pad(2xl)">…</ui-content>
</div>
```

### `lay-out-group` headers

| Word | Header |
|---|---|
| *(none)* | title left, link at the end |
| `hdr(ctr)` | title, text and link stacked and centred |
| `hdr(spl)` | eyebrow and title in the first half, text and link in the second; one column under 30rem |

`hdr()` lives in `layout/core/group.css` (`@layer layout.base`, which must win over the header grid) and only acts on the group's header `<ui-content>`. A header link follows the band's ink on a themed group (`--layout-group-link-c`).

`lay-out-group` now declares `container-name: bs-card; container-type: inline-size`, so a group header supports the full `md:`/`lg:` `content=` vocabulary. Two equivalent paths — prefer the first:

```html
<!-- self arm: no extra markup -->
<lay-out-group>
  <ui-content content="pad(md) lg:pbs(none) lg:hl(3xl)">…</ui-content>
  <lay-out md="columns(2)">…</lay-out>
</lay-out-group>

<!-- attribute on the group: needs the queryable descendant -->
<lay-out-group content="pad(md) lg:pbs(none)">
  <cq-box><ui-content>…</ui-content></cq-box>
  <lay-out md="columns(2)">…</lay-out>
</lay-out-group>
```

A group is viewport-wide, so the card-scale thresholds (25rem / 44rem) act as a mobile/desktop switch for headers — which is what a section header usually wants. Declarations made on the group (or its `cq-box`) inherit into the nested `<lay-out>`'s cards too; a card's own nearer declaration wins, per the ladder's nearest-host-wins design.

> **Group headers ride the relational ladder too.** A base **size** token (`hl(2xl)`, `tx(lg)`, …) reads its ladder var (`--ui-content-hl-2xl`) rather than the absolute stop, and a responsive `md:`/`lg:` `scl()` re-points that var on the queryable descendant. So the base size rules ship a second declaration on the descendant, or the token would resolve its ladder var from *above* the breakpoint rule and stay fixed. That second declaration used to cover `<ui-card>`'s `<cq-box>` and `<ui-reveal>`'s `<summary>` only — it now covers **`lay-out-group`** as well. `<lay-out-group content="scl(md) lg:scl(xl) hl(2xl)">` therefore steps its header exactly the way the identical tokens step inside a card; before this round the `hl(2xl)` stayed pinned to the base stop while the body copy moved.

### Canonical placement

`render.js` emits `content=` **on the `<ui-content>`** and `media=` on the `<ui-media>`; `variant=` and `theme=` stay on the host. Hand-authored HTML keeps working with the attribute on the host or any ancestor — **ancestor placement remains the bulk-config mechanism**, and is the right tool when one declaration should govern a whole section of cards.

### What is still unprefixed

Content **tone/weight** (`eb()`/`hl()`/`tx()`/`mt()` ink + weight), group **sizes** (`eb()`/`tx()`/`mt()` `sm`–`xl`), `fnt()`, `plc()`, `wid()`, `tal()`, `scr`, `gate` and `rds()` have no `md:`/`lg:` forms. Tone/weight would cost a rule per token × tier × arm and is deferred; group sizes don't need prefixes at all, since a responsive `scl()` shifts them via the relational ladder. On the `media=` side only `asr()` is prefixable — see [media.md](./media.md#responsive).

**Axis:** bare `scr` (alias `scr(y)`) is a **vertical** scrolling column with a top/bottom fade; **`scr(x)`** is a **horizontal** scrolling row (`flex-direction: row`, `overflow-x: auto`) with a start/end fade — handy for a strip of thumbnails, tags or chips that overflows the card. Both drive the one scroll-edge-fade engine; `scr(x)` just flips the mask direction (`--ui-scroll-fade-dir: to var(--_dir-e)`, so it **mirrors under `dir="rtl"`**) and the timeline axis (`scroll(self inline)`). Cap the scroll extent with `--ui-content-scroll-bs` (block) as usual.

```html
<ui-content content="scr(x) gap(sm)">
  <ul data-part="tags"> … many pills … </ul>
</ui-content>
```

> **`scr` (content) vs `scr` (reveal):** `content="scr"` is the *content-column* scroll (scrollable text + `ui-scroll-fade` mask). `<ui-reveal>` has its **own** `scr` token on the host's `variant=` (the `flp` flip-panel / `grw` — or `lg:grw` — grow-morph panel scroll; it replaced the old `[scroll]` attribute) — that is a different mechanism on a different attribute. Don't conflate them.

---

## Accessibility

- **Use real semantic tags in flow contexts.** In a card body or revealed panel, use `<h2>`/`<h3>` for headlines, `<p>` for summaries, `<address>` for bylines, `<ul>` for tags. The `data-part` is for styling only — it does not replace semantics.
- **Mind heading levels.** `data-part="headline"` styles `h2`–`h6` identically; choose the level that fits the document outline, not the visual size.
- **Phrasing-only inside `<summary>`.** Flow elements are invalid there; use `<b>` / `<span>` / `<small>` with `data-part`. These carry no heading semantics, which is acceptable for a clickable trigger face — the real heading belongs in the revealed panel.
- **Decorative byline avatars** should use empty `alt=""`.
- **Quiz verdicts are announced, not just revealed.** The grading in `data-part="options"` is a CSS `display` change, which is not a DOM mutation; `aria-live="polite"` on the `<ul>` is what puts the revealed chip on the announcement queue. Keep it on the `<ul>` as an attribute — `role="status"` would replace the list role.

---

## Browser Support

All modern browsers.

| Feature | Support |
|---------|---------|
| Custom elements | All modern browsers |
| CSS custom properties / inheritance | All modern browsers |
| Container query units (`cqi`) | Chrome 105+, Firefox 110+, Safari 16+ |
| `color-mix()` (muted ink) | Chrome 111+, Firefox 113+, Safari 16.2+ |
| `text-box: cap alphabetic` (leading trim) | Chrome 133+ (progressive enhancement) |
| Scroll-driven `ui-scroll-fade` mask (`scr`) | Chrome 115+ (graceful fallback to a plain scroll) |
| `::details-content` (reveal panel styling) | Chrome 131+, with fallbacks |

---

## Internals (`content.css`, `content.typography.css`)

> The *why* behind the two sheets. These sections used to live as essay-length
> comment blocks in the CSS; the files keep one-line pointers back here plus the
> guardrail markers a future editor must not delete.

### Why the type layer is its own file

`content.typography.css` owns the scale stops, the master step `scl()`, the relational
ladders, the four styling groups (`eb`/`hl`/`tx`/`mt`) and `fnt()`. `content.css` keeps
spacing, container, scroll and the parts, and reads the group base props written over there
(`--ui-content-body-fs` for Body, `--ui-content-meta-base` for Meta). The split means a
standalone `<ui-content>` consumer gets the **whole** responsive type system from one file.

### Source order is load-bearing

Everything in the type layer is `:where()` — zero specificity on the host form, and the
`:is(cq-box, summary)` descendant forms all tie — so the cascade is decided purely by
**order within the file**:

```
base scl()  <  md:scl()  <  lg:scl()  <  base hl()  <  md:hl()  <  lg:hl()
```

`scl()` writes `--ui-content-headline` directly (the master default), and an explicit
`hl(<size>)` must beat it at **every** breakpoint. That is exactly why the responsive
`scl()`/`hl()` rules live in this file rather than with the other responsive tokens in
`ui-card.css`, and why the `hl()` block sits after every `scl()` form. Moving either
silently changes which one wins at a tier.

### Dual-declared size tokens, and why the `>` matters

Size tokens are declared **twice** — on the token host *and* on the host's own queryable
descendant:

```
ui-card[content]       > cq-box
lay-out-group[content] > cq-box
ui-reveal[content]     > details > summary
```

`var()` substitution happens where a custom property is **declared**, so only a
re-declaration on `cq-box`/`summary` can pick up a responsive `md:`/`lg:` `scl()` ladder
remap made there.

The `>` is deliberate: the dual declaration is scoped to the host's **own** box, not the
broad `:is(cq-box, summary)` the `md:`/`lg:` rules use. Without it, a size token on an outer
group would reach into nested cards and beat their nearer `scl()`/size declarations —
breaking nearest-host-wins.

The **`lay-out-group` arm** exists because a group is a `bs-card` container too (R-16,
`layout/core/group.css`) and takes the same `content=` tokens on the attribute-on-group
authoring shape (`<lay-out-group content> > <cq-box>`). Without it, a group header's
`md:`/`lg:` `scl()` ladder remapped on the `cq-box` while its `hl()`/`eb()`/`tx()`/`mt()`
size stayed resolved against the base ladder on the host — the header size simply never
moved with the responsive step.

The `md:`/`lg:` size queries are **named** (`bs-card`) for the same F-42 reason as the rest
of the system: a self-armed standalone primitive must never resolve its tiers against an
unrelated ancestor container.

### `scl(fix)` — the static stop mapping

`scl(fix)` re-points every stop from its fluid `cqi` clamp to the global static scale
(`--font-size-*` in `ui/base/tokens.css`):

| | sm | md | lg | xl | 2xl | 3xl |
|---|---|---|---|---|---|---|
| body | `sm` | `base` | `lg` | `xl` | `2xl` | — |
| headline | `xl` | `2xl` | `3xl` | `5xl` | `6xl` | `7xl` |

The headline `3xl→5xl` skip mirrors the fluid ramp's own big `lg→xl` jump. Because
`scl()`/`hl()`/the ladder are pure indirection through the stop vars, *everything* still
works — steps, relational shifting, `md:`/`lg:` jumps — just between static sizes.

**The one specificity exception in the file.** The stop-definition rule matches every
`ui-content`/`[content]` element, so `fix` must also re-declare on descendants — and its
**self** form must match the descendant form's `(0,1,0)`, hence `:is()` rather than
`:where()`. Otherwise a nested host's own mode token would lose to an ancestor's descendant
rule on the host element itself. `scl(fluid)` comes after `fix` in source, so on a tie fluid
wins — an explicit `scl(fluid)` cannot be re-fixed further down. Neither is `md:`/`lg:`
prefixable: they are **modes**, not steps. Both write only stop vars, so they never collide
with the `(0,0,1)` size rules.

### The four styling groups

Each group has a family token writing a group-level prop. A part reads its own
`--ui-content-{part}-X`, then the group `--ui-content-{group}-X`, then a default — so a group
token restyles the whole group while a per-part `style=` still overrides one part.

| Group | Token | Parts |
|---|---|---|
| Eyebrow | `eb()` | eyebrow |
| Headings | `hl()` | headline (+ bare `h2`–`h6`), subheadline |
| Body | `tx()` | summary, quote, list, address, timeline, price, stat |
| Meta | `mt()` | meta, caption, byline, footer, tags, rating, options |

Four **disjoint** arg vocabularies, so whole-token matching can never confuse them: tone
(`shr lgt med drk sld accent inv`), size (`sm md lg xl`, plus `2xl 3xl` on `hl`), weight
(`300`–`900`), plus the flag `eb(flat)` (drops uppercase). Size args read the ladder
with an absolute fallback — fixed without `scl()`,
shifted with it.

`scl(md)` writes the identity ladder **explicitly**, so a nested `scl(md)` resets an
ancestor's shifted ladder. Ladder values inherit as unresolved token streams (`clamp()` is
not evaluated inside custom properties), so they re-resolve wherever a size token
re-declares.

### Headline rhythm is mathematical

The headline defaults hold from `sm` to poster without a per-size table:

- `line-height: calc(1em + 0.25rem)` — a **constant-leading** formula. The extra leading is a
  fixed `0.25rem` whatever the size, so the *ratio* tightens as the type grows (md 1.75rem →
  1.14; poster ~110px → ~1.04; asymptote → 1.0).
- `margin-block-end: 0.25em` — **modular** rhythm: the space after the heading scales with
  the heading's own em.

This rule carries attribute/type specificity, so it wins over the container's
`& > * { margin: 0 }` reset at `(0,0,0)`. Both vars stay overridable.

### `plc()` is flex alignment, not positioning

`plc(<cell>)` uses the same nine logical cells as the media-furniture grid, but it is **not**
absolute positioning: the block letter drives `justify-content` (the flex column's main axis
— visible only when the column is taller than its rows, e.g. a row card beside `asr(1/1)`
media) and the inline letter drives `align-items`. `ovr()` placement
(`--ui-content-ov-*`) stays in charge in overlay mode, and `plc()` never touches
`text-align` — that is `tal()`.

`wid()`'s cap rides the **rows**, not the column box (`& > * { max-inline-size: … }`), so
`plc()`'s inline letter can still place the capped rows within the column.

### Padding: the precedence lives in the `var()` chain

Four longhands, each resolving side → axis → all-sides:

```css
padding-block-start: var(--ui-content-pbs, var(--ui-content-pb, var(--ui-content-p, var(--spacing-md))));
```

Precedence is therefore **not** cascade-based: whichever slot is filled nearest the front of
the chain wins, whatever order the tokens were written in and whichever element declared
them. That is what makes the seven padding stems compose in any order and at any breakpoint
— see *Precedence: side beats axis beats all-sides* above. The stems match `/layout`'s
spacing tokens (`p`/`pi`/`pb`/`pbs`/`pbe`/…) — same names, named `--spacing-*` steps instead
of layout's numeric unit multiples. All are whole-token (`~=`) matched so the base rules
never substring-match the `md:`/`lg:` forms declared in `ui-card.css`.

### `gate` holds the same gradient still

`content="gate"` is the paywalled-preview look: the text column fades out towards its
block-end and does **not** scroll. It reuses the engine's gradient — `--ui-scroll-fade-mask`
from `ui/base/scroll.css` — but writes only `--ui-scroll-fade-end` (the registered
non-inheriting `<length>` that `scr` animates) once, statically, and applies the mask:

```css
:where([content~="gate"]) ui-content, :where(ui-content[content~="gate"]) {
	--ui-scroll-fade-end: var(--ui-content-gate-size, 100cqb);
	mask: var(--ui-scroll-fade-mask);
}
```

No `max-block-size`, no `overflow`, no animation — so no `@supports` gate and no
reduced-motion arm. It is deliberately not `scr`: a gate that scrolls is not a gate.

**`mask-clip: no-clip` is load-bearing.** A mask's default `border-box` clip also clips
*hit-testing* of whatever a descendant paints outside the column — and the `cover` link's
`::after` overlay, the thing that makes the whole card clickable, is exactly that. With the
default clip the media area stopped being a link (measured in Chromium: the image hit-tested
as `IMG`, not the anchor; `no-clip` restores `A[cover]` on both the image and the text).
Nothing visible lives outside the column, so `no-clip` changes no pixels. Verify in Safari
when you touch this: if `no-clip` were unsupported there, the fallback is the old behaviour —
the text column stays clickable, the media does not — not a broken card.

**Why `100cqb`.** `<ui-card>` is an *inline-size* container only, so `cqb` has no block-axis
container and resolves to the small-viewport block size — larger than any column, which
drives the gradient's `calc(100% − …)` stop negative; it clamps to the previous stop and
leaves one opaque→transparent ramp over the whole column. Any `<length>` ≥ the column does
the same; `100%` is not accepted (the property is registered `<length>`). Shorten the ramp
per element with `--ui-content-gate-size` (e.g. `10rem` fades only the last lines).

Pair it with `details.paywalled` ([schema.md § Paywall](schema.md#paywall--isaccessibleforfree)):
the flag is the machine claim, the token is the look, and the renderer never derives one
from the other. The full-view example is the `prose-article-gate` preset behind
`demo/articles/news-paywall.html` — `scl(lg) gate` at the default size — the same
full-column ramp as the teaser — with the subscribe wall following un-faded. A mask hides nothing from a crawler or view-source — enforcement is
server-side.

### `scr` drives the shared scroll-edge-fade engine

`content="scr"` / `scr(y)` scroll the block axis (`scr` is the back-compat default);
`scr(x)` scrolls the inline axis as a row. The `@property` registrations, the
`ui-scroll-fade-s` / `ui-scroll-fade-e` keyframes and the `--ui-scroll-fade-mask` gradient are
**not** defined here — they are the shared engine in `ui/base/scroll.css`, also driven by
`<ui-reveal variant="scr">` and `<lay-out overflow="fade*">`; the mask direction follows
`--ui-scroll-fade-dir`. Whole-token matched so `scr`, `scr(x)` and `scr(y)` stay distinct.

**Four declarations, and their order is load-bearing.** Each arm inside the
`@supports (animation-timeline: scroll())` + `prefers-reduced-motion` gate reads:

```css
animation: ui-scroll-fade-s both linear, ui-scroll-fade-e both linear;
animation-timeline: scroll(self block);   /* scroll(self inline) for scr(x) */
animation-range: 0 var(--ui-scroll-fade-ramp-s), calc(100% - var(--ui-scroll-fade-ramp-e)) 100%;
mask: var(--ui-scroll-fade-mask);
```

`animation-timeline` and `animation-range-*` **must follow** the `animation` shorthand — the
shorthand resets both, so putting either first silently drops it. Two keyframes rather than
one because the per-edge ramp now rides `animation-range` instead of plateau keyframe stops
(`0 10%` + `both` fill is equivalent to the old `0%` / `10%,100%` plateau), and because the
two animations must write **disjoint** properties or they would compete for one value.

**Why the axis is spelled out twice.** `scr`/`scr(y)` and `scr(x)` cannot share one rule: a
`var()` is not allowed inside `scroll()`, so the axis has to be a literal. Every consumer's
axis is a compile-time constant anyway, which is what let the old **named** scroll timelines
(`--ui-scroll`, `--ui-reveal-scroll`) go away — `scroll(self …)` needs no name and no
`scroll-timeline` declaration on the scroller.

**Knobs are per-scroller, by design.** All eight engine properties are registered
`inherits: false`, so `--ui-scroll-fade-size-s`/`-e` (edge width, default `3rem`) and
`--ui-scroll-fade-ramp-s`/`-e` (how much scroll the ramp spans, default `10%`) must be set
**on the scrolling element itself** — setting them on `<ui-card>` or any other ancestor has
no effect. That is deliberate: it is what stops a `<lay-out overflow="fade">` carousel from
leaking its `100px` edge into a `content="scr"` column nested inside one of its slides.

`scr(x)` needs its children to refuse to shrink or wrap — `row nowrap` on the container,
`flex: 0 0 auto` on the items, `nowrap` text — or they reflow to fit instead of overflowing.
Its `tags` override is declared **after** the tags part rule so the `nowrap` wins at equal
specificity; a horizontal strip must not wrap, and pills/chips must hold their width.

### Tags: bespoke pill as the fallback

A tag can be a plain link (styled as the bespoke pill) **or** a `<ui-chip>` child, which
styles itself via `ui-chip.css` and unlocks the full chip colour palette and variants. The
bespoke pill is the **fallback**, scoped to links *not* inside a `<ui-chip>` so it never
leaks onto the chip's own `<a>`. The container font-size joins the Meta group; pill ink
stays pill-driven (`--ui-content-tag-color`), since it sits on a fill.

Graceful degradation: the muted ink falls back to the inherited color where `color-mix()` is unavailable, and leading-trim is simply skipped without `text-box` — the layout stays intact either way.

`cqi` has **two** distinct fallback stories, and only the first is about support:

- **Where container query units are unsupported** the whole `clamp()` term is invalid at computed-value time, so the declaration is dropped and the part renders at its inherited/UA size. Every ramp stop is still a plain custom property, so `style="--ui-content-fs: 1rem"` (or `scl(fix)`, which re-points every stop at the static `--font-size-*` scale) gives those browsers exact sizes.
- **Where `cqi` is supported but there is no query container** — a standalone `<ui-content>` outside a card — the unit is perfectly valid and resolves against the **small viewport**: `1cqi` = `1svi`. The clamp evaluates normally, just measured against the viewport instead of the column, which pushes the ramp toward its `max` on a wide screen and will *not* shrink in a narrow column. See the note under *Typography ramp*; the fix is a `container-type: inline-size` wrapper, not a fallback.
