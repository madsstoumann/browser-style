# @browser.style/image-compare

A before/after image slider. Two images share one frame, and a range input moves the split between them. The thumb is a vertical line with an arrow circle, drawn in CSS with layered gradients.

## Features

- Native `<input type="range">`: drag, click, touch and arrow keys work out of the box
- Arrow-circle thumb drawn in CSS, so it follows your colour tokens and dark mode
- The line sits exactly on the split from 0% to 100%
- Light DOM, `@layer bs-component`, zero-specificity `:where()` selectors
- A small optional element (`index.js`) that maps the range value to the split

## Install

```bash
npm install @browser.style/image-compare @browser.style/base
```

`@browser.style/base` is a required peer: it supplies the global tokens.

## Usage

### Web component

```html
<link rel="stylesheet" href="node_modules/@browser.style/base/index.css">
<link rel="stylesheet" href="node_modules/@browser.style/image-compare/index.css">
<script type="module" src="node_modules/@browser.style/image-compare/index.js"></script>

<ui-image-compare>
  <img src="before.jpg" alt="Before">
  <img src="after.jpg" alt="After">
  <input type="range" value="50" aria-label="Compare before and after">
</ui-image-compare>
```

The first image shows on the start side of the split, the second on the end side. `index.js` listens to the range input and sets `--ui-image-compare-value` on the element, taking `min` and `max` into account.

### Start position

`value` on the element sets where the split starts, read with typed `attr()`. Put the same number on the range input so the thumb starts there too:

```html
<ui-image-compare value="30">
  <img src="before.jpg" alt="Before">
  <img src="after.jpg" alt="After">
  <input type="range" value="30" aria-label="Compare before and after">
</ui-image-compare>
```

The split renders at 30% before `index.js` loads. When the script runs, it moves the range input to the element's `value` and takes over from there. In Safari, which has no typed `attr()`, the split starts at 50% until `index.js` runs; load `/ui/base/polyfills/attr-fallback.js` to have the attribute work there too.

### Without the script

`attr()` reads the attribute, and dragging changes only the input's live value, so following the drag needs `index.js` or a line of your own:

```html
<input type="range" value="50" aria-label="Compare before and after"
  oninput="this.parentNode.style.setProperty('--ui-image-compare-value', this.value + '%')">
```

### Importing from another component

```js
import '@browser.style/image-compare';           // registers <ui-image-compare>
import '@browser.style/image-compare/style';     // the CSS, where your bundler supports it
```

```css
@import '@browser.style/image-compare';
```

### React

```jsx
import '@browser.style/image-compare';
import '@browser.style/image-compare/style';

export const Compare = ({ before, after }) => (
  <ui-image-compare>
    <img src={before} alt="Before" />
    <img src={after} alt="After" />
    <input type="range" defaultValue="50" aria-label="Compare before and after" />
  </ui-image-compare>
);
```

### Vue / Svelte / Astro

Use the same markup in the template. For SSR, render the markup on the server and load `index.js` on the client; before it runs, the split sits at the default 50%.

## Events

| Event | Detail | When |
|---|---|---|
| `ui-image-compare:change` | `{ value }`, the split in percent | On every input, and once on connect |

## Attributes

| Attribute | On | What it does |
|---|---|---|
| `value` | `ui-image-compare` | Start position of the split, 0–100 (default 50) |

## Customization

| Token | Default | What it sets |
|---|---|---|
| `--ui-image-compare-value` | `value` attribute as a percentage | Position of the split |
| `--ui-image-compare-circle-size` | `min(12cqi, 3em)` | Diameter of the arrow circle, also the thumb's hit area |
| `--ui-image-compare-line-width` | `min(1cqi, .25em)` | Width of the vertical line |
| `--ui-image-compare-thumb-color` | `var(--color-border)` | Line and circle colour; `var(--color-accent)` on hover and keyboard focus |
| `--ui-image-compare-arrow-color` | `var(--color-surface)` | Arrow colour |
| `--ui-image-compare-radius` | `var(--radius-md)` | Corner radius of the frame |

```css
ui-image-compare {
  --ui-image-compare-circle-size: 4em;
  --ui-image-compare-thumb-color: var(--color-accent);
  --ui-image-compare-arrow-color: var(--color-accent-text);
}
```

The range input reaches half a circle past each edge, so the thumb's centre lines up with the split at every value. At 0% and 100%, half of the circle is clipped by the frame.

## Accessibility

- Give the range input an `aria-label` that names what is compared, and give each image a real `alt`.
- The thumb turns `--color-accent` on keyboard focus.
- The default arrow colour is `--color-surface` on `--color-border`. If you change either, keep the pair at 3:1 or more.

## Browser support

Chrome 150+ and Safari 26.5+ (the browser.style baseline). The thumb is styled through `::-webkit-slider-thumb`, with a matching `::-moz-range-thumb` rule.
