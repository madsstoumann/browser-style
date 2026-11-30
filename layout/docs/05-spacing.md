# 5. Spacing: padding, margins and gaps

Spacing uses the same breakpoint attributes as the layouts. Each spacing token is a short
name with a size in brackets, and you can mix spacing and layout tokens freely:

```html
<lay-out xs="p(1)" lg="columns(4) p(4)">
```

*"One unit of padding everywhere; from 720px, four columns and four units of padding."*

## The tokens

| Token | Sets | Default |
|---|---|---|
| `p(N)` | Padding on all four sides | 0 |
| `pi(N)` | Padding left and right (inline) | 0 |
| `pb(N)` | Padding top and bottom (block) | 0 |
| `pbs(N)` | Padding at the top (block start) | 0 |
| `pbe(N)` | Padding at the bottom (block end) | 0 |
| `mbs(N)` | Margin above (block start) | 0 |
| `mbe(N)` | Margin below (block end) | 0 |
| `cg(N)` | Gap between columns (column gap) | 1 |
| `rg(N)` | Gap between rows (row gap) | 1 |

All tokens use **logical** directions, so "inline" follows the text direction and
right-to-left pages need no extra rules. There's no inline margin token, because the inline
margins are reserved for centring the layout.

## The scale

`N` is a multiplier of `--layout-space-unit`, which is `1rem` by default. You can write it as
a number or as a size word, and both spellings can be mixed:

| Number | Size | Word | Size |
|---|---|---|---|
| `0` | none | `3xs` | 0.0625 (1px) |
| `0.75` | 0.75rem | `2xs` | 0.125 (2px) |
| `1` | 1rem | `xs` | 0.25 (4px) |
| `2` | 2rem | `sm` | 0.5 (8px) |
| `3` | 3rem | `md` | 1 (16px) |
| `4` | 4rem | `lg` | 1.5 (24px) |
| | | `xl` | 2 (32px) |
| | | `2xl` | 3 (48px) |

The words cover the small end of the scale that whole numbers can't reach: `cg(xs)` is a
tight 4px gutter, and `cg(2xs)` is a 2px hairline. Change `--layout-space-unit` on a
`<lay-out>` to scale all of its spacing at once.

## Padding

`p()` pads all sides. Set a small value at `xs` and a larger one at `lg`, and the padding
grows with the screen:

```html
<lay-out xs="columns(2) p(1)" lg="columns(4) p(4)" style="--layout-bg: #e8e8e8">
```

| 420px: `p(1)` | 1000px: `p(4)` |
|---|---|
| ![Two columns with 1rem padding](assets/spacing-padding-xs.png) | ![Four columns with 4rem padding](assets/spacing-padding-lg.png) |

*Screenshots: [`spacing.html`](https://v4.browser.style/layout/dist/spacing.html), first example. The grey is `--layout-bg`, which shows
where the padding is.*

Use `pi()` and `pb()` to set the two axes separately, and `pbs()` and `pbe()` when the top
and bottom should differ:

```html
<lay-out xs="columns(2) pbs(1) pbe(2)" lg="columns(3) pbs(2) pbe(4)">
```

![Three columns with less padding above than below](assets/spacing-asymmetric.png)

## Gaps

Every layout has a 1-unit gap between its columns and rows by default. `cg()` and `rg()`
change them separately:

```html
<lay-out xs="columns(2) cg(1) rg(1)" lg="columns(3) cg(2) rg(3)">
```

![Three columns with a 2rem column gap and a 3rem row gap](assets/spacing-gaps.png)

Use `0` to close the gaps completely:

```html
<lay-out xs="columns(3) cg(0) rg(0)" lg="columns(4) cg(0) rg(0)">
```

![Four columns with no gaps](assets/spacing-gaps-zero.png)

### Hairlines

Combine tiny gaps with a background colour and you get thin dividing lines, made from the
background showing through:

```html
<lay-out xs="columns(2) cg(2xs) rg(2xs) p(2xs)" lg="grid(3c) cg(2xs) rg(2xs) p(2xs)"
         style="--layout-bg: #333">
```

![grid(3c) with 2px dark lines between and around the items](assets/spacing-hairlines.png)

### Lines in the gaps

For real rules in the gaps, without a background, use `gap-decorations` with `cols`,
`rows` or both:

```html
<lay-out lg="grid(3a) cg(2) rg(2)" gap-decorations="cols rows">
```

![grid(3a) with a vertical line between the top items and a horizontal line below them](assets/spacing-gap-decorations.png)

The line's width, style and colour come from `--layout-rule-w`, `--layout-rule-s` and
`--layout-rule-c`. Each token also has a column-only and a row-only spelling, such as
`--layout-col-rule-c` and `--layout-row-rule-w`.

Width, style and colour take lists, and the values cycle across the gaps. This draws a thick
line after every second row:

```html
<lay-out lg="columns(2) cg(2) rg(2)" gap-decorations="rows" style="--layout-row-rule-w: 1px, 3px">
```

![Six items in two columns, with a thin line after the first row and a thick line after the second](assets/spacing-gap-lists.png)

`--layout-rule-s` takes the same styles as `border-style`: `solid`, `dotted`, `dashed`,
`double`, `groove` and `ridge`. Give each axis its own style with `--layout-col-rule-s` and
`--layout-row-rule-s`:

```html
<lay-out lg="columns(3) cg(2) rg(2)" gap-decorations="cols rows"
         style="--layout-col-rule-s: dotted; --layout-col-rule-w: 2px; --layout-row-rule-s: double; --layout-row-rule-w: 4px">
```

![Six items in three columns, with dotted vertical lines and double horizontal lines](assets/spacing-gap-styles.png)

`--layout-rule-i` shortens the lines at their ends. The first value applies at the outer
edges and the second, after a slash, where lines cross. `overlap-join` makes crossing lines
meet, and it is the default where lines cross, so a line that ends at another line touches it.
Set it per axis with `--layout-col-rule-i` or `--layout-row-rule-i`. Here only the column
lines stop short, and the row lines run to the edges of the cards:

```html
<lay-out lg="grid(3a) cg(2) rg(2)" gap-decorations="cols rows" style="--layout-col-rule-i: 1rem / overlap-join">
```

![grid(3a) with vertical lines that stop 1rem short of the top and bottom, and horizontal lines that run edge to edge](assets/spacing-gap-inset.png)

`--layout-rule-v` picks which gaps get a line: `all`, `around` (next to at least one item)
or `between` (between two items). With `between`, a short last row draws no line into its
empty cell:

```html
<lay-out lg="columns(3) cg(2) rg(2)" gap-decorations="cols rows" style="--layout-rule-v: between">
```

![Five items in three columns, with no lines beside the empty sixth cell](assets/spacing-gap-visibility.png)

Add `stretch` and the lines run through the layout's padding to its outer edge: column lines
through the top and bottom padding, row lines through the side padding. The padding stays
around the items, while the lines divide the whole box:

```html
<lay-out lg="grid(3c) p(2) cg(2) rg(2)" gap-decorations="cols rows stretch" style="--layout-bg: #f2f2ee">
```

![grid(3c) on a light background: the vertical line runs from the top edge to the bottom edge, and the line between the two right items reaches the right edge](assets/spacing-gap-stretch.png)

`stretch` follows every padding token (`p()`, `pi()`, `pb()`, `pbs()`, `pbe()`), and with
`bleed` row lines reach the edges of the viewport. For an article with a sidebar, the body spans the sidebar's rows and each sidebar line
runs into the column line:

```html
<lay-out lg="grid(4b) pb(2) cg(2) rg(2)" gap-decorations="cols rows stretch" style="--layout-gtr: auto 1fr auto">
```

*Screenshots: [`gapdeco.html`](https://v4.browser.style/layout/dist/gapdeco.html), at 1000px.*

`--layout-rule-b` sets where lines break (`none`, `intersection` or `normal`), and
`--layout-rule-overlap: column-over-row` paints column lines on top of row lines.

Gap decorations draw in Chrome and Edge 149 and later. For Safari, add the fallback sheet
after `layout.css`:

```html
<link rel="stylesheet" href="@browser.style/layout/polyfills/gap-decorations.css">
```

It draws solid lines with each item's `::before` and `::after`, from the same width and
colour tokens. Its limits are listed in
[`core/base.md`](../core/base.md#gap-decorations-fallback).

## Margins

`mbs()` and `mbe()` add space above and below a single section. To space *all* sections the
same way, use the page gap below instead.

## Space between sections

Mark the element that directly contains your sections, usually `<body>` or `<main>`, with
`data-layout-root`. It becomes a one-column grid, and `data-page-gap` sets the gap between
its children in spacing units:

```html
<body data-layout-root data-page-gap="2">
  <h1>…</h1>
  <lay-out md="columns(2)">…</lay-out>
  <lay-out md="columns(3)">…</lay-out>
</body>
```

Only direct children are spaced, so layouts nested inside cards or carousels aren't
affected. To set the gap for a whole site, use `:root { --layout-page-gap: 3rem }`.

## Spacing changes per breakpoint

Like layouts, spacing tokens apply from their breakpoint upward. Here the gap shrinks to a
hairline when the layout becomes a grid:

```html
<lay-out xs="columns(2) cg(sm) rg(sm)" lg="grid(3a) cg(2xs) rg(2xs)">
```

> **Which breakpoints have spacing?** Spacing tokens are generated only at the breakpoints
> listed in the config. The default build has them at `xs` and `lg`, which covers "phone"
> and "desktop". A site build can add more, or include only the tokens and sizes the site
> uses. See [Configuration](10-configuration.md#spacing). `lg="cg(2)"` on a build without
> `lg` spacing does nothing, and the `--check` command reports it.

Next: [Bleed and widths →](06-bleed-and-widths.md)
