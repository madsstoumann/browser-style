# Base

Base CSS for browser.style components.

## Palette

Colours are `<hue>-<step>` (`green-300`, `gray-800`), plus `white` and `black`: ten hues
(gray red orange yellow green teal cyan blue violet pink) × eleven steps, and an `accent`
ramp of its own (a muted blue). They are `--color-<hue>-<step>` variables in `tokens.css` and
the `theme=` / `data-theme=` values in `theme.css`. The source is
[`palette.json`](palette.json); `node scripts/build-palette.js` regenerates the marked
blocks. Names, text colours, dark pages, looks and adding a hue: [theme.md](theme.md).

## Checkbox / radio modifiers

Classes on the `<input>` itself (`form.css`). The glyph is `--input-check-icon`
(`check.svg` by default), painted by `::after` as a mask — a radio's dot look just
hides it behind `clip-path` + an inset ring.

| Class | Effect |
|---|---|
| `--cross` | swaps the glyph to `cross.svg` |
| `--round` | circular box |
| `--square` | square box (no radius) |
| `--check` | **radio only** — show the glyph instead of the dot |

`:indeterminate` (a checkbox set from script, or a radio whose group has no checked
member) renders a grey minus. On a `--check` radio it renders that radio's own glyph
in the same grey instead, so an unvoted poll previews the checkmark rather than a
minus. Demo: [`ui/check-radio/index.html`](../check-radio/index.html).

## Select

`form.css` styles the plain `<select>`. Where the browser supports
`appearance: base-select` (Chrome 135+, Safari 27), single selects (no `multiple`, no
`size`) switch to the customizable select: the closed select keeps its look, and the
picker gets the form tokens, the same check icon and a size that fits the list. Other
browsers show the native picker.

```html
<select>
  <option>Denmark</option>
  <option>Norway</option>
</select>
```

Options can hold images or icons. Keep the text too, because it is the option's
accessible name. Add `<button><selectedcontent></selectedcontent></button>` as the first
child to show the chosen option's markup in the closed select.

The picker sizing follows Jake Archibald's
[Goldilocks select height](https://jakearchibald.com/2026/goldilocks-select-height/):

| Token | Default | Effect |
|---|---|---|
| `--select-picker-margin` | `1em` | gap to the viewport edge |
| `--select-picker-min-size` | `12em` | minimum height, unless the list is shorter |
| `--select-picker-max-size` | `30em` | maximum height |

The picker opens on the side with more room and flips with its margin. In browsers without
`calc-size()`, lists with fewer than four options and one optgroup drop the
minimum instead.

To keep the native picker on one select, set `appearance: none` on it. Demo:
[`ui/select/index.html`](../select/index.html).

## Polyfills

- [`polyfills/attr-fallback.js`](polyfills/readme.md) — typed `attr()` for
  Safari/Firefox. Components that read `fill=` / `ink=` / `ring=` / `value=` etc.
  lose the value entirely there (it does **not** degrade to the `attr()` fallback);
  each component ships an `@supports` block for the no-JS case, and this restores
  per-element values on top. No-op in Chromium.