# Data Chart

A `<table>` drawn as columns, bars, a line, an area, a circle, candlesticks or a poll, in CSS alone. `<data-chart>` is a
light-DOM element: write the table yourself and load the stylesheet, or give the element JSON and let its script write the table.

```bash
npm install @browser.style/data-chart@next
```

| File | What it is |
|------|------------|
| `index.css` (`ui-data-chart.css`) | Draws the table. No JavaScript needed |
| `index.js` | Optional. Writes the table from JSON, and brings the stylesheet itself |

## CSS only: a table with its numbers as properties

```html
<link rel="stylesheet" href="/ui/charts/chart/index.css">

<data-chart type="column" options="x-labels value-labels value-labels-out" style="--min:0;--max:100">
  <table>
    <tbody>
      <tr><th scope="row">1975</th><td style="--v:23">23 %</td></tr>
      <tr><th scope="row">1976</th><td style="--v:77">77 %</td></tr>
    </tbody>
  </table>
</data-chart>
```

| Property | On | Needed by |
|----------|----|-----------|
| `--min`, `--max` | `<data-chart>` | Every type but pie and donut. Default 0 and 100 |
| `--v` | `<td>` | Every type but candlestick: the number |
| `--pv`, `--nv` | `<td>` | Line, area: the number before and the number after. The first and last repeat their own |
| `--n` | `<data-chart>` | Line: how many rows there are. Default 12 |
| `--av` | `<td>` | Pie, donut: the sum of the numbers before this one |
| `--total` | `<tbody>` | Pie, donut: the sum of all numbers |
| `--x` | `<td>` | Scatter: the point's x, on the scale of `--x-min` and `--x-max` (on `<data-chart>`, default 0 and 100) |
| `--size` | `<td>` | Scatter: makes the point a bubble, on the scale of `--size-max` |
| `--target`, `--b1`, `--b2` | `<td>` | Bullet: the target mark, and where the bands change |
| `--low`, `--q1`, `--median`, `--q3`, `--high` | `<td>` | Box plot |
| `--from`, `--to` | `<td>` | Range: where the bar starts and ends, on the scale of `--min` and `--max` |
| `--total` | `<tr>` | `stacked-full`: the row's sum |
| `--av` | `<td>` | Waterfall: the running total before this change. A `<td data-total>` starts at zero |
| `--n` | `<data-chart>` | Polar, radar: how many rows there are |
| `--nv` | `<td>` | Radar: the next row's number; on the last row, the first row's |
| `--open`, `--high`, `--low`, `--close` | `<td>` | Candlestick, with `data-direction="up"` or `"down"` |

- A `<th>` or `<td>` with `data-quiet` is in the page for a reader and not drawn: use it when there is no room for every name.
- Several `<td>` in a row are a group (`options="groups"`) or the parts of one column or bar (`options="stacked"`).
  A row holds up to eight.
- A heatmap's `<thead>` is one row of column names (`<th scope="col">`), read with the table; `y-grid` draws rings on polar and radar charts.
- A legend is a `<ul>` after the table. The y-axis is a `<thead aria-hidden="true">` with one row per line, top first.

## JSON: let the script write the table

### Loading data from a JSON file

You can load data from an external JSON file by providing the path to the file in the `data` attribute.

```html
<data-chart
  type="area"
  data="../data-chart/demo/temperature.json"
  options="caption-end x-labels value-labels y-grid y-labels"
  items-xs="5"
  items-sm="10"
></data-chart>
```

The component will fetch the JSON file and render the chart. The JSON file should have a `settings` object and a `data` array.

Example `temperature.json`:
```json
{
  "settings": {
    "min": 0,
    "max": 15,
    "caption": "Hourly Temperature Readings (°C)",
    "yAxis": [0, "", 3, "", 6, "", 9, "", 12, "", 15]
  },
  "data": [
    {
      "value": 6.4,
      "label": "01:00",
      "displayValue": "6.4°",
      "displayLabel": false
    },
    {
      "value": 6.3,
      "label": "02:00",
      "displayValue": "6.3°"
    }
  ]
}
```

### Inline data

You can also provide the data directly as a JSON string in the `data` attribute. The JSON should include a `settings` object (optional) and a `data` array.

```html
<data-chart
  options="x-labels y-labels y-grid groups"
  type="column"
  data='{
    "settings": {"legend": ["January", "February", "March"]},
    "data": [
      {"label": "2022", "value": [10, 20, 30]},
      {"label": "2023", "value": [15, 25, 35]},
      {"label": "2024", "value": [20, 30, 40]}
    ]
  }'
></data-chart>
```

### Column Chart

```html
<data-chart
  options="x-labels y-labels y-grid groups"
  type="column"
  data='{
    "settings": {"legend": ["January", "February", "March"]},
    "data": [
      {"label": "2022", "value": [10, 20, 30]},
      {"label": "2023", "value": [15, 25, 35]},
      {"label": "2024", "value": [20, 30, 40]}
    ]
  }'
></data-chart>
```

### Bar Chart

```html
<data-chart
  options="x-labels"
  type="bar"
  data='{
    "data": [
      {"label": "Apples", "value": 40},
      {"label": "Oranges", "value": 60},
      {"label": "Bananas", "value": 80}
    ]
  }'
></data-chart>
```

### Donut Chart

```html
<data-chart
  type="donut"
  data='{
    "settings": {"legend": ["Red", "Green", "Blue"]},
    "data": [
      {"value": 20},
      {"value": 30},
      {"value": 50}
    ]
  }'
></data-chart>
```

### Pie Chart

```html
<data-chart
  type="pie"
  data='{
    "settings": {"legend": ["Red", "Green", "Blue"]},
    "data": [
      {"value": 20},
      {"value": 30},
      {"value": 50}
    ]
  }'
></data-chart>
```

### Candlestick Chart

```html
<data-chart
  type="candlestick"
  options="caption x-labels y-grid y-labels"
  data='{
    "settings": {
      "min": 100,
      "max": 120,
      "caption": "Stock Price"
    },
    "data": [
      {
        "label": "W1",
        "value": 108.5,
        "displayValue": "$108.50",
        "open": 105.2,
        "high": 110.8,
        "low": 104.1,
        "close": 108.5
      },
      {
        "label": "W2",
        "value": 112.3,
        "displayValue": "$112.30",
        "open": 108.5,
        "high": 114.2,
        "low": 107.9,
        "close": 112.3
      }
    ]
  }'
></data-chart>
```

### Poll Chart

```html
<data-chart
  type="poll"
  options="x-labels"
  data='{
    "data": [
      {"label": "Option A", "value": 950, "displayValue": "950 votes / 5%"},
      {"label": "Option B", "value": 2191, "displayValue": "2191 votes / 13%"},
      {"label": "Option C", "value": 1857, "displayValue": "1857 votes / 11%"}
    ]
  }'
></data-chart>
```

### Responsiveness

`items-xs` (chart narrower than 400px, 1 to 8) and `items-sm` (400px to 700px, 4 to 12) are how many rows are shown. The width is the
chart's own, not the screen's. Bars, polls, pies and donuts always show every row.

In this example, the chart will show 5 items when it is narrower than 400px, and 10 between 400px and 700px.

```html
<data-chart
  type="area"
  data="../data-chart/demo/temperature.json"
  items-xs="5"
  items-sm="10"
></data-chart>
```

## Special types

Three types are not in `ui-data-chart.css`. Each is its own sheet in `special/`, loaded after the main one:

| Type | Sheet | Draws |
|------|-------|-------|
| `bullet` | `special/bullet.css` | A bar over bands (`--b1`, `--b2`) with a `--target` mark |
| `box` | `special/box.css` | Whiskers from `--low` to `--high`, a box from `--q1` to `--q3`, a line at `--median` |
| `waffle` | `special/waffle.css` | A hundred squares filled by share (`--v`, `--av`, `--total`) |

```html
<link rel="stylesheet" href="/ui/charts/chart/index.css">
<link rel="stylesheet" href="/ui/charts/chart/special/waffle.css">
```

From npm: `@browser.style/data-chart/special/waffle.css`.

## Attributes

| Attribute | Default | Description |
|-----------|---------|-------------|
| `type` | — | `column`, `bar`, `range`, `funnel`, `meter`, `waterfall`, `line`, `area`, `pie`, `donut`, `polar`, `radar`, `gauge`, `heatmap`, `scatter`, `candlestick` or `poll` |
| `options` | — | Space-separated display options |
| `items-xs`, `items-sm` | — | Rows shown in a narrow chart |
| `data` | — | With the script: JSON, or the URL of a JSON file |
| `reverse` | — | With the script: the y-axis labels in the order given |

## Data Structure

### Data Properties

Each data item is an object that can contain:

- `value` (required): The data value. Can be a single number/string or an array of values for grouped charts.
- `label` (optional): The label for this data point.
- `displayValue` (optional): Custom display text for the value. If `false`, hides the value display.
- `displayLabel` (optional): Custom display text for the label. If `false`, hides the label display.
- `styles` (optional): Custom CSS styles for this data point (string or array of strings for grouped data).

#### Candlestick-Specific Properties
For candlestick charts, each data item should also include:
- `open`: Opening price
- `high`: Highest price
- `low`: Lowest price  
- `close`: Closing price

The `value` property typically matches the `close` value for candlestick charts.

### Settings Object

The settings object can contain:
- `min`: Minimum value for the chart scale
- `max`: Maximum value for the chart scale
- `caption`: Chart title/caption
- `yAxis`: Array of y-axis labels
- `legend`: Array of legend items
- `style`: Global styles for the chart

## Display Options

The `options` attribute controls chart display features. Multiple options can be combined with spaces:

### Caption Options
- `caption`: Show the chart caption
- `caption-start`: Align caption to start
- `caption-end`: Align caption to end

### Label Options
- `x-labels`: Show x-axis labels
- `x-labels-vertical`: Display x-axis labels vertically
- `y-labels`: Show y-axis labels
- `y-labels-end`: Align y-axis labels to end

### Grid Options
- `x-grid`: Show vertical grid lines
- `y-grid`: Show horizontal grid lines

### Value Display Options
- `value-labels`: Show value labels on data points
- `value-labels-center`: Center-align value labels
- `value-labels-end`: End-align value labels
- `value-labels-out`: Values outside the column or bar, above or after it

### Pie and Donut Options
- `gaps`: A line in `--data-chart-gap-c` between the slices, `--data-chart-gap-w` wide
- `value-labels`: The cell's own text in the middle of its slice
- `percent`: Each slice's share of the total, rounded to a whole percent, in the middle of its slice. Rounded shares can add up to 99 or 101
- `hole-sm`, `hole-lg`: Donut: a hole of 40% or 75% of the radius (default 57%). Gauge: 50% or 85% (default 70%)

A slice smaller than `--data-chart-label-min` (default `0.04`, 4%) shows no label.

### Grouping Options
- `groups`: Several numbers in a row, side by side (columns) or under each other (bars)
- `stacked`: Several numbers in a row as the parts of one column or bar
- `stacked-full`: With `stacked`, each row fills the plot (100% stacked). Needs `--total` on each `<tr>`; the script sets it
- `diverging`: Bar: bars from zero, both ways, and every cell of a row on one line (a population pyramid). Needs a negative `--min`
- `lollipop`: Column, bar: a stick and a dot instead of the bar
- `dumbbell`: Range: two dots joined by a line
- `spark`: Line, area, column: inline and text-sized, with no caption, axes or names. A `<table>` cannot sit in a `<p>`: put the sentence in a `<div>`
- `combo`: Column with `groups`: the last cell of every row is drawn as a line over the columns, on the same axis. Its cells need `--pv` and `--nv`, and the chart `--n`

Example:
```html
<data-chart options="caption-end x-labels y-grid y-labels groups"></data-chart>
```

## Browser compatibility

Chrome 150+ and Safari 26.5+. The numbers are custom properties, not typed `attr()`, so no engine needs a polyfill.

## Accessibility

The chart is a table and is read as one. With `value-labels` left out, or with `data-quiet`, the text is still in the table, only not drawn.
When the chart is repeated by a full table beside it, put `aria-hidden="true"` on the `<data-chart>`.

## Errors

The script logs data it cannot read to the console, and leaves the chart as it was.

## Custom Properties

| Name | Description |
|------|-------------|
| `--data-chart-bar-bdrs` | Border radius for bars |
| `--data-chart-bar-c` | Text color for value labels |
| `--data-chart-bar-fs` | Font size for bar value labels |
| `--data-chart-bar-fw` | Font weight for bar value labels |
| `--data-chart-bar-gap` | Gap between bars |
| `--data-chart-bar-label-pi` | Padding inline for bar labels |
| `--data-chart-bar-miw` | Minimum inline width for bars |
| `--data-chart-bar-p` | Padding for bars |
| `--data-chart-bar-bg` | Background for bars |
| `--data-chart-bdc` | Border color for labeled grid lines |
| `--data-chart-bds` | Border style for labeled grid lines |
| `--data-chart-bdrs` | Border radius for the chart container |
| `--data-chart-bdw` | Border width for labeled grid lines |
| `--data-chart-bg` | Chart background |
| `--data-chart-heat-lo`, `--data-chart-heat-hi` | Heatmap: the colours for the lowest and highest number |
| `--data-chart-heat-h`, `--data-chart-heat-gap`, `--data-chart-heat-bdrs` | Heatmap: cell height, gap and radius |
| `--data-chart-radar-bg`, `--data-chart-radar-p` | Radar: the shape's colour, and the room around it for the names |
| `--data-chart-waterfall-up`, `--data-chart-waterfall-down`, `--data-chart-waterfall-total` | Waterfall: the colours of a rise, a fall and a total |
| `--data-chart-dot`, `--data-chart-stick-w` | Lollipop, dumbbell, scatter: the dot's size and the stick's width |
| `--data-chart-bubble-max` | Scatter: the size of the largest bubble. Default `4rem` |
| `--data-chart-bullet-band1`, `-band2`, `-band3`, `--data-chart-bullet-bar`, `--data-chart-bullet-target` | Bullet colours |
| `--data-chart-box-whisker`, `--data-chart-box-median` | Box plot: the whisker and median colours |
| `--data-chart-dumbbell-from`, `--data-chart-dumbbell-to`, `--data-chart-dumbbell-line` | Dumbbell colours |
| `--data-chart-meter-h`, `--data-chart-meter-track`, `--data-chart-meter-bdrs` | Meter: the track's height, colour and radius |
| `--data-chart-spark-w`, `--data-chart-spark-h` | Sparkline size. Default `6em` by `1.25em` |
| `--data-chart-waffle-empty`, `--data-chart-waffle-gap` | Waffle: the colour of an empty square, and the gap |
| `--data-chart-gauge-track`, `--data-chart-gauge-fs`, `--data-chart-gauge-fw` | Gauge: the colour of the empty part of the ring, and the number's font size and weight |
| `--data-chart-range-ticks` | Range with `x-grid`: how many parts the grid has. Default 4 |
| `--data-chart-gap-c` | Pie, donut with `gaps`: the colour between the slices. Default `Canvas`; set it to the chart's own background when that is not the page's |
| `--data-chart-hole` | Donut, gauge: the hole as a share of the radius, 0 to 1. Donut default `0.57`, gauge `0.7` |
| `--data-chart-label-min` | Pie, donut: the smallest share, 0 to 1, that shows a label. Default `0.04` |
| `--data-chart-slice-fs` | Pie, donut: font size of the labels in the slices |
| `--data-chart-gap-w` | Pie, donut with `gaps`: the width between the slices. Default `2px` |
| `--data-chart-caption-fs` | Font size for chart caption |
| `--data-chart-caption-fw` | Font weight for chart caption |
| `--data-chart-caption-h` | Height of the chart caption area |
| `--data-chart-ff` | Font family for the chart |
| `--data-chart-label-h` | Height of the x-axis label area |
| `--data-chart-label-h-vertical` | Height of x-axis label area when vertical |
| `--data-chart-label-w` | Width of the names' column in bar charts |
| `--data-chart-value-w` | Room kept after the longest bar for its value (`value-labels-out`) |
| `--data-chart-legend-bdrs` | Border radius for legend color swatch |
| `--data-chart-legend-fs` | Font size for legend |
| `--data-chart-legend-gap` | Gap between legend items |
| `--data-chart-legend-item-bdrs` | Border radius for legend color swatch |
| `--data-chart-legend-item-gap` | Gap inside legend items |
| `--data-chart-legend-item-h` | Height for legend color swatch |
| `--data-chart-legend-item-w` | Width for legend color swatch |
| `--data-chart-legend-jc` | Justify content for legend |
| `--data-chart-legend-m` | Margin for legend |
| `--data-chart-mih` | Minimum height of the chart |
| `--data-chart-mih-vertical` | Minimum height of chart when x-axis labels are vertical |
| `--data-chart-nolabel-bdc` | Border color for unlabeled grid lines |
| `--data-chart-nolabel-bds` | Border style for unlabeled grid lines |
| `--data-chart-nolabel-bdw` | Border width for unlabeled grid lines |
| `--data-chart-p` | Padding for the chart container |
| `--data-chart-x-axis-bdc` | Border color for x-axis |
| `--data-chart-x-axis-bds` | Border style for x-axis |
| `--data-chart-x-axis-bdw` | Border width for x-axis |
| `--data-chart-x-axis-c` | Text color for x-axis labels |
| `--data-chart-x-axis-fs` | Font size for x-axis labels |
| `--data-chart-x-axis-fw` | Font weight for x-axis labels |
| `--data-chart-x-axis-p` | Padding for x-axis labels |
| `--data-chart-x-axis-ws` | `white-space` of x-axis labels (`nowrap`) |
| `--data-chart-y-axis-c` | Text color for y-axis labels |
| `--data-chart-y-axis-fs` | Font size for y-axis labels |
| `--data-chart-y-axis-fw` | Font weight for y-axis labels |
| `--data-chart-y-axis-w` | Width of the y-axis label area |
| `--data-chart-line-h` | Thickness of the line in a line chart |

### Candlestick Chart Properties
| Name | Description |
|------|-------------|
| `--data-chart-candlestick-up` | Color for bullish (up) candles |
| `--data-chart-candlestick-down` | Color for bearish (down) candles |
| `--data-chart-candlestick-wick` | Color for candlestick wicks |
| `--data-chart-candlestick-wick-w` | Width of candlestick wicks |

### Poll Chart Properties
| Name | Description |
|------|-------------|
| `--data-chart-poll-bg` | Background color for poll bars |
| `--data-chart-poll-fw` | Font weight for poll labels |
| `--data-chart-poll-row-gap` | Gap between poll rows |

> Note: Color variables like `--c1`, `--c2`, ... `--c10` are used for series coloring and can be set per chart instance.

## JavaScript API

### Properties

| Property | Type | Description |
|----------|------|-------------|
| `dataset` | Object | Get/set full dataset object (triggers re-render) |
| `settings` | Object | Get settings portion of dataset (read-only) |
| `data` | Array | Get data array portion of dataset (read-only) |

### Methods

| Method | Parameters | Description |
|--------|------------|-------------|
| `load(source)` | `source`: String | Load data from JSON string or URL |
| `render()` | — | Re-render the chart with current dataset |

### Example

```javascript
const chart = document.querySelector('data-chart');

// Load data from URL
chart.load('/api/sales-data.json');

// Or set data directly
chart.dataset = {
  settings: { min: 0, max: 100, caption: 'Sales' },
  data: [
    { label: 'Q1', value: 25 },
    { label: 'Q2', value: 45 },
    { label: 'Q3', value: 35 }
  ]
};

// Access current data
console.log(chart.settings.caption); // "Sales"
console.log(chart.data.length); // 3
```
