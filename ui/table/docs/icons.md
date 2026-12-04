# Editor icons

The table package ships editor icons for picking table options in a CMS. They use the same
style as the [layout icons](https://v4.browser.style/layout/dist/icons.html) and the
[card icons](https://v4.browser.style/ui/card/demo/icons.html): a 100×100 viewBox, 4-unit
corners and the same greys. Preview of every icon:
[demo/icons.html](https://v4.browser.style/ui/table/demo/icons.html). Every option with its
icon and a live table: [demo/options.html](https://v4.browser.style/ui/table/demo/options.html).

## Files

| Path | What it is |
|---|---|
| `icons/*.json` | The source, one file per set |
| `icons.build.js` | Renders the JSON to SVG files and both demo pages |
| `dist/icons/<token>.svg` | The built icons, one file per choice |
| `demo/icons.html` | The generated preview page, grouped by set (do not edit) |
| `options.page.js` | Renders `demo/options.html`; maps each icon to the markup it writes |
| `demo/options.html` | The generated options demo: one live table per icon (do not edit) |

Build with `npm run build:icons` in `ui/table`, or `node ui/table/icons.build.js` from the
repo root. The build is idempotent and fails on two icons with the same file name or an
unknown choice.

## Using them in a CMS

The icons are part of the npm package:

```js
import iconUrl from '@browser.style/table/dist/icons/zebrarow-odd.svg'
```

or copy `node_modules/@browser.style/table/dist/icons/` into the CMS's static assets. Each
SVG is self-contained, 40×40 by default, and inherits `currentColor` for its dark parts.

## File names are tokens

Each file is named after the token it writes, so a CMS can go from a token to its icon
without a lookup table:

| Attribute | File |
|---|---|
| `data-variant` | the token itself: `block-border.svg`, `th-dark.svg`, `zebrarow-odd.svg`, `fixed.svg` |
| `data-hover` | `hover-<value>`: `hover-tr.svg`, `hover-col-outline.svg`, `hover-all.svg` |
| `data-size` | `size-<value>`: `size-sm.svg`, `size-lg.svg` |
| `data-row` | `row-<value>`: `row-success.svg`, `row-group.svg` |
| `data-cN` | `c-<value>`: `c-end.svg`, `c-tabular.svg` |
| `sticky` | `sticky-c0.svg`, `sticky-c0-c1.svg` |
| `<ui-table>` | `scroll.svg` (bare wrapper), `frame.svg` |
| `data-tint` + `tinted` | `tint-vertical.svg`, `tint-horizontal.svg`, `tint-2d.svg` |
| `<caption>`, `<tfoot>` | `caption-top.svg`, `caption-bottom.svg`, `tfoot.svg` |

Choices with no token are named `<set>-<default>`: `lines-grid`, `td-solid`, `th-plain`,
`th-divide-none`, `corners-square`, `split-none`, `zebrarow-none`, `zebracol-none`,
`tint-none`, `size-md`, `widths-auto`, `wrap`, `hover-none`, `container-none`,
`sticky-none`, `caption-none`, `tfoot-none`, `row-none`, `c-start`, `c-proportional`.

## The sets

The JSON `group` field groups the sets the way an editor picks them, and `order` sets the
order on the preview page. Each set is a single choice, except Hover: its rows compose,
just as `data-hover="tr td"` does.

| Group | Sets |
|---|---|
| Look | Lines, Line style, Header, Header divider, Corners, Separate |
| Fill | Row stripes, Column stripes, Tint |
| Size | Density, Column widths, Text |
| Hover | Row, Column, Cell, Header cell, All |
| Scroll and parts | Container, Sticky columns, Caption, Footer row |
| Selected row | Row state |
| Selected column | Alignment, Figures |

Rules a CMS should follow, from the CSS:

- Line style only applies when Lines is not None.
- `col-outline` does not work with `split-cols` or `split-rows`.
- Sticky columns need the frame.
- A horizontal tint paints through `<col>`, so it does not work with the frame.
- Column stripes and column hover need a `<colgroup>`. Write one always.

## Drawing rules

- A table is three equal columns, a header and two body rows. Cells are light grey tiles
  (`class="light"`, `#CCC`) and the 2-unit gap between them is the border.
- The gap under the header is 4, so the header stands out; a divider widens it to 10 and
  sits in it.
- Header tints, stripes and the footer row are mid grey (`class="mid"`, `#999`). Dark
  parts use `currentColor`.
- Hover shows a pointer on the hovered cell. A fill is mid grey (a hovered cell is dark);
  an outline is a dark ring in the gap, moved inside at the table edge.
- Row states use the real light-mode colours: the row is
  `color-mix(in oklab, var(--color-<state>) 15%, #fff)`, active is `--color-accent` and
  selected is `--color-highlight`. They are fixed hex values in the SVG, so update
  `STATE` in `icons.build.js` when those tokens change.

## JSON format

An icon is a list of choices, not a list of rects. `drawTable()` in `icons.build.js` draws
the base table and applies them:

```json
{ "id": "zebrarow-odd", "label": "Odd rows", "table": { "stripeRows": "odd" } }
```

| Choice | Values (default first) |
|---|---|
| `lines` | `grid` `rows` `none` |
| `lineStyle` | `solid` `dotted` `dashed` |
| `header` | `plain` `light` `dark` |
| `divider` | `none` `lg` `xl` `dotted` `dashed` `double` `groove` `ridge` |
| `corners` | `square` `rounded` |
| `split` | `none` `cols` `rows` |
| `stripeRows`, `stripeCols` | `none` `odd` `even` |
| `tint` | `none` `vertical` `horizontal` `2d` |
| `size` | `md` `sm` `lg` |
| `widths` | `equal` `auto` |
| `text` | none, `wrap` `nowrap` (draws text bars in the middle column) |
| `hoverRow`, `hoverCol`, `hoverCell` | `none` `fill` `outline` |
| `hoverHeader` | `none` `outline` |
| `hoverAll` | `false` `true` |
| `container` | `none` `scroll` `frame` |
| `sticky` | `0` `1` `2` (needs `container: "frame"`) |
| `caption` | `none` `top` `bottom` |
| `footer` | `false` `true` |
| `row` | `none` `active` `selected` `success` `warning` `error` `info` `group` |
| `align` | none, `start` `center` `end` (draws text bars in the first column) |
| `figures` | `proportional` `tabular` |
| `pointer` | `false` `true` |

## Right to left

Positions are drawn left to right. In an RTL editor, mirror the icons with
`:dir(rtl) .table-icon { scale: -1 1; }`.
