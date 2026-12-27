# Data Chart: architecture

`ui-data-chart.css` is the component: it draws a `<table>` in `<data-chart>`. `index.js` is a convenience that writes that table from
JSON. A consumer that renders its own HTML (a CMS view) uses the stylesheet alone, so nothing the drawing needs may live in the script.
Public API: `readme.md`.

```
<data-chart type options style="--min;--max;--n">   container (inline-size), light DOM
  <table>                                           grid: caption row, plot, label row
    <caption>
    <thead aria-hidden="true">                      y-axis lines and labels, one <tr><th> each, top first
    <tbody style="--total">                         container (size; inline-size for bars), one grid track per row
      <tr><th scope="row">  <td style="--v;…">      a name, and one cell per series
  <ul>                                              legend
```

## How a type is drawn

- `--_share` = `(--v - --min) / (--max - --min)`, 0 to 1. Everything else is that share of the plot.
- **Column**: `block-size` = share of the plot's height, less the label row when there is one. Names never stretch a column: the
  row's track is `minmax(0, 1fr)`.
- **Bar**: `inline-size` = share of the width left by `--data-chart-label-w` and `--data-chart-value-w`. The tbody is an inline-size
  container here, so it is as tall as its rows.
- **Line, area**: every cell fills its slot and is cut by one `clip-path`. The point is in the middle of the slot, over its name; the
  slot's edges are half way to `--pv` and `--nv`. The line's thickness is divided by `cos()` of each half's angle, and the two halves
  meet in a mitre that is cut at three times the thickness.
- **Pie, donut**: every cell is a full circle on top of the others, with one slice painted by `conic-gradient` from `--av` over `--v`. With
  `gaps`, each cell's `::before` is a bar from the centre to the edge, turned to the slice's start, so a gap keeps its width all the
  way out. The donut's mask cuts it at the hole (`circle closest-side`, so `--_hole` is a share of the radius).
  A slice's label sits at its middle angle, `--_start + --_end / 2`, at `--_r` of the size from the centre: `sin()` for x, `-cos()`
  for y. `value-labels` moves the cell's own text there with uneven padding on a grid cell; `percent` writes
  `round(--v / --total * 100)` into a counter and shows it in `::after`, with the cell's own text at `font-size: 0`.
- **Range**: the bar layout; the cell is `(--to - --from)` of the width, lifted by `margin-inline-start` to `--from`.
- **Gauge**: the first row only. The tbody is 2:1 with `overflow: hidden`; the cell a full square whose top half shows. The arc is
  `::before` (conic from -90deg over 180deg, radial mask at `--_hole`), behind the cell's text by `isolation` + `z-index: -1`.
- **Combo**: a grouped column chart whose last cell takes the line's variables and clip-path (shared selectors), positioned
  absolutely over its row (`grid-area: auto`, or the containing block is the grid area) and widened by half the row gap each way so
  the segments meet. The `--_c` ladder is redone one lower so the line cell takes no column.
- **100% stacked**: `--_share` is `--v / --total`, with `--total` on the `<tr>`.
- **Funnel**: the bar layout, `justify-self: center`. **Bullet**: the bar layout, a full-width cell; bands are its background (towards
  `--_dir-e`, from ui/base), the bar `::before`, the target `::after`. **Meter**: the tbody is a flex track; each cell `--_share` of it.
- **Diverging**: `--_z` is where zero is; the cell is `abs(--_share - --_z)` wide from `min(--_share, --_z)`, all cells on row 1.
- **Lollipop / dumbbell**: the cell's background goes; `::before` and `::after` are the stick and the dot(s).
- **Box**: like candlestick: the cell reaches `--high`; `::before` the whiskers (`border-block` caps), `::after` the box, the median a
  hard stop in its gradient.
- **Scatter**: cells absolutely placed in the tbody at `--x` and `--v` with `cqi`/`cqb`; a bubble's diameter grows with
  `sqrt(--size / --size-max)` so its area follows the number. One colour unless `groups`.
- **Waffle**: each cell a full square with three background rectangles: the rest of its first row, the full rows, the start of its last
  row. Indices are `round()` of the cumulative percent, so runs meet. The tbody mask cuts the 10×10 grid.
- **Spark**: an option on any type; the caption, axes and names go, and the table is the element's height.
- **Waterfall**: a column of `abs(--v)`, lifted by `margin-block-end` to `min(--av, --av + --v)`. The colour mixes rise and fall by
  `clamp(0, --v * 1e6, 1)`, the sign of `--v`.
- **Polar**: the pie's circle with equal slices (`--_i` from `tr:nth-of-type()`, up to 16, over `--n`) and a radial mask at the share.
- **Radar**: every cell a full square cut by a `clip-path` triangle: the centre, its point, the next point (`--nv`). Names are the
  `th`s, absolutely placed around the tbody. `index.js` wraps `--nv` on the last row for radar only.
- **Heatmap**: each row a flex row; the cell's `--_heat` is `color-mix()` from lo to hi by the share, and its text is
  `contrast-color(--_heat)`. The thead is the column names, above the tbody.
- **Candlestick**: the cell reaches from `--min` to `--high`; `::before` is the wick, `::after` the body.
- **Stacked**: the row is a flex column or row, and every cell keeps its own share of the plot.

## Special types

`special/bullet.css`, `special/box.css` and `special/waffle.css` are opt-in sheets, kept out of `ui-data-chart.css` so the main
bundle holds the common types. Each is self-contained (bullet repeats the bar layout it needs); `index.js` still writes their
properties from JSON. Their `[type]` is doubled: `index.js` adopts the main sheet, which then comes after every `<link>`, so
a selector that only ties with a main-sheet rule (the `x-labels` block-size) loses.

## Easy to get wrong

- `writing-mode` turns `block-size` into the width: a vertical name is sized with `height`.
- `:is(table, …, td)` resets a page's own table styles inside the chart. Keep it before the rules that set the same properties.
- `--_c` counts the cells of a row with `:has(> td:nth-child(n))`, up to eight. `sibling-count()` would do it, but not in both engines.
- `data-quiet` is doubled in its selector to beat `[options*="value-labels"]`. A quiet cell keeps its text: it is transparent, not hidden.
- An empty `data-quiet=""` is still quiet: a template must leave the attribute out.
- `options` is matched by word (`~=`) where one word is the start of another (`value-labels`, `value-labels-out`), else by substring.
- Slice labels use physical `left`/`top`/padding on purpose: a conic gradient does not mirror in RTL, so logical offsets would put
  the label in the wrong slice.
- The colours are ten properties, `--c1` to `--c10`: per row, or per cell with `groups` and `stacked`.
- `index.js` adds the stylesheet to the root the chart is in, so a chart inside a component's shadow root is drawn too.
