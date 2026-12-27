# Changelog

All notable changes to the Data Chart Component component will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Changed
- `bullet`, `box` and `waffle` moved out of `ui-data-chart.css` into opt-in sheets in `special/` (exported as `./special/*`)

## [2.0.0-next.1] - 2026-12-26

### Added
- `options="gaps"` on pie and donut: a gap between the slices in `--data-chart-gap-c` (default `Canvas`), `--data-chart-gap-w` wide (default `2px`)
- Pie and donut: `value-labels` puts the cell's text in its slice; `percent` shows each slice's share; `--data-chart-label-min` hides labels on small slices; `--data-chart-slice-fs`
- Donut: `hole-sm`, `hole-lg` and `--data-chart-hole` set the size of the hole
- Types `waterfall`, `polar`, `radar` and `heatmap`, with demo pages
- Types `range` and `gauge`, options `stacked-full` (100% stacked) and `combo` (columns with a line), with demo pages
- Types `scatter` (and bubble), `funnel`, `bullet`, `box`, `waffle` and `meter`; options `spark`, `diverging`, `lollipop` and `dumbbell`, with demo pages

### Changed
- The donut's hole is measured against the radius (57%, as before in practice)

## [2.0.0-next.0] - 2026-12-24

### Changed
- `ui-data-chart.css` draws the chart from a plain `<table>`; `index.js` is optional and only writes the table from JSON
- Light DOM instead of a shadow root, `@layer bs-component`, numbers as custom properties (`--v`, `--min`, `--max`) instead of `data-v` and typed `attr()`
- Grouped bars stand under each other from one start line; `stacked` puts them after each other
- The ten colours and the poll's track have a dark variant, so the numbers in them are readable in dark mode (4.5:1)
- `--data-chart-line-h` replaces `--line-chart-line-h`

### Added
- `options="stacked"` and `options="value-labels-out"`, `data-quiet`, `--data-chart-value-w`, `--data-chart-x-axis-ws`

### Fixed
- Columns and candlesticks stood too low against the y-axis when names were shown
- Bar lengths follow the numbers; a line's point stands over its name and steep parts keep their thickness

### Removed
- The Safari polyfill, `items-md`, `items-lg` and `items-xl` (no rule read them)

## [1.0] - 2025-12-01

### Changed
- Added calude.md to analog-clock and data-chart, fixed a minor issue in dev-to

## [1.1] - 2025-10-01

### Changed
- Minor fixes

## [1.2] - 2025-08-01

### Changed
- DataChart fix

## [1.3] - 2025-07-01

### Added
- Add Poll Chart component and update related styles and HTML references
- Enhance DataChart with improved data attribute handling and add CircularRange module documentation

### Changed
- rename column-chart to data-chart and update related documentation
- Remove charts.html and enhance data validation in DataChart component
- Updates to charts
- Updated readme.md for DataChart

## [1.4] - 2025-05-01

### Added
- Add Data Chart component with support for various chart types and custom styles

### Changed
- feat(ui): enhance pie chart with donut type support and improved styling
- feat(ui): add donut chart data and update reference in pie chart component
- Test
- feat(ui): update bar chart component and improve styling; enhance BMI calculator header; add data chart and donut chart components; implement alcohol tester app; refine pie chart and periodic table layouts; introduce word search game
- Add layout and overflow demos with CSS container queries

