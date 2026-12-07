# Using the layout system from a CMS

This document is for a project that renders `<lay-out>` from CMS content and builds its own
`layout.css`. It explains the markup the CMS stores, and how to generate a
`layout.config.json` from that content so the stylesheet holds exactly the layouts and
spacing the content uses.

It is written so it can be handed to an AI coding agent as-is: paste the whole file into a
session working in the CMS repository, or point the agent at
[this file on GitHub](https://github.com/madsstoumann/browser-style/blob/v4/layout/docs/cms-layout-config.md). The
[configuration chapter](10-configuration.md) of the guide covers the same builder for a
hand-written config.

Requires **`@browser.style/layout@2.0.0`** or later:

```bash
npm install @browser.style/layout@^2.0.0 @browser.style/base
```

Live demos of every layout: [v4.browser.style/layout](https://v4.browser.style/layout/).

---

## 1. The markup

A `<lay-out>` (or `<lay-out-group>`) carries one attribute per breakpoint. Each value is a
space-separated list of tokens:

```html
<lay-out md="columns(2) cg(sm)" lg="bento(6a) pb(3)" xl="items(start)">
```

### Breakpoints

Mobile-first: `xs` (the base, every width), `sm` 380px, `md` 540px, `lg` 720px, `xl` 920px,
`xxl` 1140px. A value applies from its breakpoint upward, until a larger breakpoint
attribute holds a layout token of its own.

**Breakpoint tokens are one-way.** A larger breakpoint changes a layout to another layout,
or adds to it; it never switches a feature off. `circle()`, `conveyor()`, the scroll stacks, and
`subgrid` stay on at every larger width once they start. A CMS editor should offer them as
"from this width up", with no "off" option at larger breakpoints. The one feature that
switches off is a carousel, with `until()` on the `overflow` attribute (see
[§ 2](#2-attributes-outside-the-breakpoints)).

### Layout tokens

A layout token is `prefix(id)`. Use **one layout token per breakpoint attribute**. Each
prefix belongs to a family, defined by a JSON file in the package's `layouts/` folder, and
**the config refers to a family by its file name**, which differs from the prefix for three
of them:

| Config key (file name) | Prefix | Variants | Notes | Demo |
|---|---|---|---|---|
| `columns` | `columns` | `1` – `6` | | [columns](https://v4.browser.style/layout/dist/columns.html) |
| `ratios` | `ratio` | `25:75` `33:66` `40:60` `60:40` `66:33` `75:25` `25:25:50` `25:50:25` `50:25:25` | | [ratios](https://v4.browser.style/layout/dist/ratios.html) |
| `grid` | `grid` | `3a`–`3d` `4a`–`4e` `5a`–`5h` `6a` `6b` | | [grid](https://v4.browser.style/layout/dist/grid.html) |
| `asymmetrical` | `asym` | `l-r` `r-l` `t-b` `b-t` `tl-br` `bl-tr` | | [asym](https://v4.browser.style/layout/dist/asymmetrical.html) |
| `bento` | `bento` | `4a` `6a` `6b` `7a` `7b` `7c` `8a` `8b` `9a` `9b` | | [bento](https://v4.browser.style/layout/dist/bento.html) |
| `lanes` | `lanes` | `auto` `2` – `6` | Masonry; `lanes-min` / `lanes-max` attributes size `lanes(auto)` | [lanes](https://v4.browser.style/layout/dist/lanes.html) |
| `mosaic` | `mosaic` | `photo` `scatter` `hex` `pinwheel` `cornerstone` | `mosaic(photo)` is 4 columns and 10 items | [mosaic](https://v4.browser.style/layout/dist/mosaic.html) |
| `stack` | `stack` | `layers`, and the scroll stacks `pin` `reveal` `seq` `deck` `pan` `depth` | See [Stacks](#stacks) | [stack](https://v4.browser.style/layout/dist/stack.html) |
| `conveyor` | `conveyor` | `tl-br` `br-tl` `bl-tr` `tr-bl` | Scroll-driven; generated at `xs` only, so it applies at every width | [conveyor](https://v4.browser.style/layout/dist/conveyor.html) |
| `circle` | `circle` | `ring` `hub` | See [Circles](#circles) | [circle](https://v4.browser.style/layout/dist/circle.html) |
| `autofit` | `auto` | `fit` `fill` | `repeat(auto-fit \| auto-fill, minmax(min(7.5rem, 100%), 1fr))` | [auto](https://v4.browser.style/layout/dist/autofit.html) |

Most variants are designed for a set number of items, given as `items` on each variant in
`layouts/<family>.json`. A CMS can read that number to warn an editor whose block holds
fewer or more items than the chosen layout expects. `layouts-map.js` (exported as
`@browser.style/layout/maps`) has the `srcset` sizes for every token, for responsive images.

#### Stacks

`stack(layers)` layers the children in one grid cell. The six scroll stacks turn a stack
into a scroll-driven scene. The deck is tuned with custom properties on the element, which
need no config: `--layout-stack-top`, `--layout-stack-offset`, `--layout-stack-scale-step`,
`--layout-stack-dim-step`, `--layout-stack-tilt` and `--layout-stack-perspective`. See
[Scroll stacks](04-layouts.md#scroll-stacks) for all of them.

- The plain stack matches any name inside `stack(…)`, so the family has to be listed as the
  string `"stack"`. `{ "stack": ["stack(layers)"] }` builds nothing and the builder warns
  `Layout variant 'stack(layers)' not found`. The scroll stacks can be picked one by one:
  `{ "stack": ["stack(seq)"] }`.
- The package's own config lists `stack` at `xs` only. A stack that starts at a larger
  breakpoint (`lg="stack(seq)"`) needs `stack` at that breakpoint too, about 1.2 KB
  minified per breakpoint for the whole family.
- The scroll stacks need `"animations"` in the config's `common` list.

#### Circles

`circle(ring)` places the items around a circle and `circle(hub)` puts the first item in the
centre. Like the plain stack, the ring matches any name, so list the family as the string
`"circle"`. `{ "circle": ["circle(ring)"] }` builds nothing.

### Spacing tokens

`name(step)`, with the names `p` (all sides), `pi`, `pb`, `pbs`, `pbe`, `mbs`, `mbe`, `cg`
(column gap) and `rg` (row gap). A step is a number (`0`, `0.75`, `1`, `2`, `3`, `4`) or a
size word (`3xs`, `2xs`, `xs`, `sm`, `md`, `lg`, `xl`, `2xl`), from the `spacing.steps`
ladder in the config. Details: [Spacing](05-spacing.md).

### Alignment tokens

- `items(start|center|end|stretch|fill)`: row alignment. The builder emits these at every
  breakpoint.
- `subgrid`: lines up the inner rows of cards across a row. The builder emits it from `md`
  up, so `xs="subgrid"` and `sm="subgrid"` do nothing. The row count comes from the global
  `subgrid="N"` attribute, one value for every breakpoint:
  `<lay-out subgrid="3" md="columns(3) subgrid">`.

## 2. Attributes outside the breakpoints

These attributes are read by `base.css` and work with any config. A CMS stores them as
plain attributes on the block:

| Attribute | Example | Reference |
|---|---|---|
| `overflow` | `overflow="preview until(lg)"`: a carousel below `lg`, the `lg` layout from `lg` up. `until()` takes `md`, `lg`, `xl` or `xxl` | [Carousels](09-carousels.md) |
| `media` | `media="nav(blw) arw(bare) mrk(pll)"`: carousel controls | [Carousels](09-carousels.md) |
| `bleed`, `width` | `bleed` (full-width band), `width="md"` (narrower content column) | [Bleed and widths](06-bleed-and-widths.md) |
| `theme` | `theme="gray-300"` | [Themes and sections](07-themes-and-sections.md) |
| `gap-decorations` | `gap-decorations="cols rows"`, styled with `--layout-rule-w/-s/-c/-i/-b/-v/-overlap` | [`core/base.md`](../core/base.md#gap-decorations) |
| `animate`, `animate-self` | `animate="fade-up()"` | [Animations](08-animations.md) |
| `subgrid` | `subgrid="3"` | above |
| `lanes-min`, `lanes-max` | `lanes-min="12rem"` | [`core/base.md`](../core/base.md#lanes-min) |

The page itself uses `data-layout-root` and `data-page-gap` on the element that holds the
top-level sections (see the [readme](../readme.md)).

## 3. Scripts and fallbacks on the page

- **Safari needs `polyfills/attr-fallback.js`.** The layout reads `bleed`, `columns`,
  `rows`, `self`, `size`, `subgrid`, `lanes-min`/`lanes-max` and more with typed `attr()`,
  which Safari lacks. The script runs only where typed `attr()` is missing:

  ```html
  <script type="module" src="/node_modules/@browser.style/layout/polyfills/attr-fallback.js"></script>
  ```

- **Gap decorations** draw natively in Chrome and Edge 149. For Safari, add the opt-in
  fallback after `layout.css`. It sits inside `@supports not (row-rule: 1px solid)`,
  so Chrome skips it:

  ```html
  <link rel="stylesheet" href="/node_modules/@browser.style/layout/polyfills/gap-decorations.css">
  ```

- Load `@browser.style/base` before `layout.css`. `overflow="fade"`, `animate` and the
  carousel controls use its engines.

## 4. The config

```json
{
  "element": "lay-out",
  "layoutContainer": { "element": "body", "maxWidth": 1024, "margin": "1rem", "setRoot": true },
  "core": ["base", "group"],
  "common": ["animations"],
  "spacing": {
    "steps": [0, 0.75, 1, 2, 3, 4,
      { "label": "3xs", "value": 0.0625 }, { "label": "2xs", "value": 0.125 },
      { "label": "xs", "value": 0.25 }, { "label": "sm", "value": 0.5 },
      { "label": "md", "value": 1 }, { "label": "lg", "value": 1.5 },
      { "label": "xl", "value": 2 }, { "label": "2xl", "value": 3 }],
    "tokens": [],
    "breakpoints": ["xs", "lg"]
  },
  "breakpoints": {
    "xs":  { "type": "@media", "srcsetMin": "240px", "layouts": ["stack"],
             "spacing": { "pi": [1], "pb": [1, 3] } },
    "sm":  { "type": "@media", "min": "380px", "layouts": [] },
    "md":  { "type": "@media", "min": "540px", "layouts": ["circle", { "columns": ["columns(2)"] }] },
    "lg":  { "type": "@media", "min": "720px",
             "layouts": [{ "bento": ["bento(6a)"], "grid": ["grid(3a)"], "stack": ["stack(seq)"] }],
             "spacing": { "cg": ["sm", 2], "pb": [3] } },
    "xl":  { "type": "@media", "min": "920px", "layouts": [] },
    "xxl": { "type": "@media", "min": "1140px", "layouts": [] }
  }
}
```

| Key | What it sets |
|---|---|
| `layoutContainer` | The page column: `maxWidth` becomes `--layout-bleed-mw`, `margin` becomes `--layout-mi` |
| `core` | `base` (the engine) and `group` (`<lay-out-group>`). Keep both |
| `common` | `animations`: the scroll stacks. Keep it when any content uses `stack(pin\|reveal\|seq\|deck\|pan\|depth)` |
| `spacing.steps` | The size ladder. It only defines values, so keep the full ladder |
| `spacing.tokens` | The spacing emitted at every spacing breakpoint. `[]` leaves it to each breakpoint's own `spacing` |
| `spacing.breakpoints` | The breakpoints that emit spacing |
| `breakpoints.<bp>.layouts` | A family as a string (`"circle"`) emits every variant; an object (`{ "grid": ["grid(3a)"] }`) emits single variants |
| `breakpoints.<bp>.spacing` | Steps per token: `{ "cg": ["sm", 2] }`, by label or number. `"*"` means every step |

The builder nests each breakpoint's spacing rules under one selector by default, which is
smaller and behaves the same; `"spacing": { "nest": false }` writes flat selectors.

A breakpoint resets the layout it inherits only when its attribute holds a token from a
family configured at that breakpoint. So `md="grid(3a)" lg="cg(sm)"` keeps the `md` grid at
`lg`, and a layout token the breakpoint doesn't generate also leaves the smaller
breakpoint's layout in place.

## 5. Generating the config from content

1. **Collect** every stored layout attribute object, `{ xs, sm, md, lg, xl, xxl }`, from all
   content that renders a `<lay-out>` or `<lay-out-group>`: saved entries, templates,
   presets and defaults.
2. **Classify** each token, after splitting each value on whitespace:
   - **Layout token** (a known prefix from the table in § 1): add it to
     `breakpoints.<bp>.layouts` under its family's file name, as
     `{ "<file name>": ["prefix(id)", …] }`. List `stack(layers)` and `circle(…)` as the
     family strings `"stack"` and `"circle"`. Once a family is listed as a string at a
     breakpoint, leave it out of that breakpoint's object.
   - **Spacing token**: add its step to `breakpoints.<bp>.spacing.<name>`, keeping the step
     as written (`"sm"` or `2`).
   - **`items(…)`**: nothing to add. **`subgrid`**: nothing to add at `md` and up; at `xs`
     or `sm` report it as having no effect.
   - **Anything else** is a typo or an unsupported token: report it, with the content it
     came from, and leave it out of the config.
3. **Always keep `"stack"` at `xs`.** If any content uses a scroll stack, keep
   `"animations"` in `common`.
4. **Spacing:** set `spacing.breakpoints` to the breakpoints where a spacing token was found,
   `spacing.tokens` to `[]`, and `spacing.steps` to the full ladder above.
5. **Keep all six breakpoints** with their `min` values, even when `layouts` is empty. `xs`
   needs `srcsetMin` for the srcset map.
6. **Validate the other attributes** while collecting: `overflow` tokens `until(md|lg|xl|xxl)`
   only (report `until(xs)` and `until(sm)`), and a `subgrid` token should come with a
   `subgrid="N"` attribute on the same element when the cards have more than one row.
7. **Sort** families, variants and steps, so the generated config diffs cleanly between runs.
8. **Write the attribute objects** to `layout-usage.json` as an array, then build and check:

   ```bash
   npx browser-style-layout --config ./layout.config.json --output ./dist/layout.css --check ./layout-usage.json
   ```

   `--check` and its files go last. It also reads HTML files and scans them for
   `<lay-out>` and `<lay-out-group>` start tags, which suits a check of rendered pages.

## 6. Reading the check

```
⚠ lg="grid(3c)" is used 2× but not in this build: it does nothing in the browser
    ./layout-usage.json

1 token(s) missing from layout.config
```

Content uses a token that the generated CSS has no rule for. The browser ignores it, and at
that breakpoint the element keeps the layout and spacing it had at the smaller breakpoints.
The command exits with code 1 when anything is missing, so it can run in CI or after each
regeneration.

When a generated config fails the check, fix the generator, unless the token itself is a
typo in the content. A clean run prints:

```
✓ Every token in 42 layout element(s) is in this build
```

`layout.min.css` is written next to `layout.css` when `postcss` and `cssnano` are installed
in the CMS project.

## 7. Prompt for an agent

To have an AI agent build or update the generator, give it this file and:

> This project renders `<lay-out>` elements from CMS content using `@browser.style/layout`.
> Read `cms-layout-config.md` and build a script that collects every stored layout attribute
> object (including templates, presets and defaults), generates `layout.config.json` by the
> rules in § 5, writes `layout-usage.json`, and runs the builder with `--check`. Report
> unknown tokens and the § 5 validation findings with the content they came from, and do
> not add them to the config. Run the script and show me the check output and the size of
> `layout.css`.
