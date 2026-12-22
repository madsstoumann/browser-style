# 9. Carousels

Add `overflow` to any `<lay-out>` and it becomes a horizontal scroller: the items stay in a
single row, and you swipe or scroll through them. The breakpoint layout still decides how
many items fill the view, so `md="columns(2)" lg="columns(4)"` shows two items at a time on
tablets and four on desktops.

```html
<lay-out md="columns(2)" lg="columns(4)" overflow="preview">
```

![Four items in a row, with part of a fifth showing at the edge](assets/carousel-preview.png)

*Screenshot: [`overflow.html`](https://v4.browser.style/layout/dist/overflow.html) at 1000px.*

## Shaping the scroller: `overflow` tokens

| Token | Effect |
|---|---|
| `preview`, `preview-xs` … `preview-xl` | Leave room to show part of the next item, which tells people there's more. Sizes run from 40px to 200px |
| `preview-2xl` | A peek of 25% of the carousel width |
| `center` | Centre the current item, with a peek on both sides |
| `frame` | Like `center`, but works with two or more items in view |
| `gaps` | Add a gap before the first item and after the last |
| `fade`, `fade-start`, `fade-end` | Fade the edges as you scroll |
| `stop` | Stop at every item, one at a time |
| `tilt` | Stand the items at an angle in 3D; the one in the middle faces you |
| `none` | Clip instead of scroll |
| `until(lg)` | Scroll below `lg`, show the `lg` layout from `lg` up (also `md`, `xl`, `xxl`) |

A centred "cinematic" carousel with a peek on each side:

```html
<lay-out md="columns(1)" overflow="preview-2xl center">
```

![A centred item with the previous and next items peeking in at both sides](assets/carousel-center.png)

*Screenshot: [`overflow.html`](https://v4.browser.style/layout/dist/overflow.html) at 1200px, scrolled to the second slide.*

## A 3D scroller: `tilt`

`tilt` stands the items close together at an angle, like a row of records in a crate. The item
in the middle faces you, larger and on top. As you scroll, each item turns to face you on its way
through the middle, then turns away again.

```html
<lay-out overflow="tilt" media="nav(arw) nav(fine)">
  <img src="cover-1.jpg" alt="…">
  <img src="cover-2.jpg" alt="…">
  …
</lay-out>
```

![A tilt scroller with arrows: the middle item faces you, the others stand at an angle on both sides](assets/carousel-tilt.jpg)

*Screenshot: [`tilt.html`](https://v4.browser.style/layout/dist/tilt.html), the With controls section.*

Items snap to the middle, and the `media=` controls work as on any scroller. On a touch screen the row only pans sideways (`touch-action: pan-x`), so a swipe can't move the items up or down. The items take
their width from `--layout-tilt-size`, not from a `columns()` token. Change the look with
these custom properties:

| Property | Default | What it sets |
|---|---|---|
| `--layout-tilt-size` | `16rem` | Width of each item. Use a length, not a percentage |
| `--layout-tilt-angle` | `60deg` | How far the items on the sides are turned |
| `--layout-tilt-pitch` | `0.35` | The distance between neighbours, as a share of the item width |
| `--layout-tilt-gap` | `0.4` | How far the items on the sides move away from the middle one, as a share of the item width |
| `--layout-tilt-lift` | `4rem` | How far the middle item comes towards you |
| `--layout-tilt-depth` | `4` | The depth of the 3D view, as a multiple of the item width. Lower is more dramatic |
| `--layout-tilt-room` | `2rem` | Space above and below for the turned items |

When the visitor asks for reduced motion, `tilt` is a plain row of items that snap to the
middle. The turn follows the left-to-right direction, so use it on left-to-right pages.

## Carousel on small screens, grid on large: `until()`

Add `until(<breakpoint>)` to the `overflow` tokens and the layout scrolls only below that
breakpoint. From the breakpoint up, the items sit in the layout that breakpoint sets, all
visible. Eight items as a carousel on phones and tablets, and as a grid on desktops:

```html
<lay-out md="columns(2)" lg="grid(4a)" overflow="preview until(lg)" media="nav(arw)">
```

Below `md`, one item and a preview fill the view:

![One item and part of the next, with arrows to scroll](assets/carousel-until-xs.jpg)

From `md`, two items and a preview:

![Two items and part of a third, with arrows to scroll](assets/carousel-until-md.jpg)

From `lg`, the `grid(4a)` layout shows every item: one large tile and three small ones, and the next four repeat the pattern below:

![The first four items in grid(4a): one large tile and three small ones](assets/carousel-until-lg.jpg)

*Screenshots: [`overflow.html`](https://v4.browser.style/layout/dist/overflow.html) with `media="nav(arw)"` added, at 375px, 600px
and 1000px.*

`until()` takes `md`, `lg`, `xl` or `xxl`. At and above it, the
other `overflow` tokens (`preview`, `fade`, `center`, `gaps` …) and the `media` controls switch off
with the scrolling, and the layout's own spacing tokens apply.

## Sizing the peek and the fade

The `preview` sizes are custom properties, so you can change them for a whole site or for one
carousel:

```css
lay-out[overflow] {
  --layout-preview-size: 80px;      /* preview */
  --layout-preview-xs-size: 32px;   /* preview-xs; also -sm, -lg, -xl and -2xl (default 25%) */
}
```

`fade` uses the preview size as its edge width. Set `--ui-scroll-fade-size-s` and
`--ui-scroll-fade-size-e` on the `<lay-out>` itself to give the start and end edges their own
width.

## Dragging with a mouse

Touch screens and trackpads scroll a carousel sideways out of the box. For mouse users, add
the small drag script, and the carousel follows the pointer when it is dragged. Clicks on
links, arrows and dots still work, because a drag starts only after the pointer has moved
6px:

```html
<script src="@browser.style/layout/polyfills/overflow-drag.js"></script>
```

It works for every `<lay-out overflow>` on the page, including ones added later.

## Controls: arrows and dots

Controls are set with the `media` attribute, using the same tokens as image carousels in
`@browser.style/card`. Load `@browser.style/carousel` for these.

```html
<lay-out md="columns(1)" overflow media="nav(abv)">
```

![Arrows and dots in their own band above the slide](assets/carousel-controls.png)

*Screenshot: [`carousel.html`](https://v4.browser.style/layout/dist/carousel.html) at 1000px.*

| Token | Effect |
|---|---|
| `nav` | Arrows and dots |
| `nav(arw)` / `nav(mrk)` | Arrows only, or dots only |
| `nav(blw)` / `nav(abv)` | Put the controls in their own band below or above the scroller |
| `nav(fine)` | Show the arrows only for a mouse or trackpad (see below) |
| `arw(…)` | Arrow style, size and position, such as `arw(bare)`, `arw(lg)` or `arw(bc)` |
| `mrk(…)` | Dot style, such as pills `mrk(pll)`, thumbnails `mrk(tmb)` or step bars `mrk(stp)` for slides read in order |
| `mrk(lgt)` / `mrk(drk)` | Light or dark dots, pills and step bars, for slides that set their own text colour |
| `pages` | One dot per page of items instead of one per item |
| `auto` / `auto(4s)` | Autoplay |
| `loop` | Loop endlessly |

```html
<lay-out bleed md="columns(1)" overflow="preview-2xl center"
         media="nav(blw) arw(bare) mrk(pll) pages auto(4s) loop">
```

### Arrows for mouse users only: `nav(fine)`

On a phone or tablet, people swipe a carousel, so the arrows only cover the items. Add
`nav(fine)` next to the other `nav` token, and the arrows show only when a mouse or trackpad
is available. Dots and thumbnails stay on every device, because they also show where you are.

```html
<lay-out overflow="tilt" media="nav(arw) nav(fine)">
```

![The same tilt scroller twice: with arrows for a mouse, without arrows on a touch screen](assets/carousel-fine.png)

*Screenshot: [`tilt.html`](https://v4.browser.style/layout/dist/tilt.html), the With controls section, with a mouse (left) and on a touch screen (right).*

A tablet with a mouse or trackpad attached keeps its arrows. Without `nav(fine)`, the arrows
show on every device.

[`carousel.html`](https://v4.browser.style/layout/dist/carousel.html) shows every control style. The full token reference is in
[`ui/card/docs/carousel.md`](../../ui/card/docs/carousel.md).

## Browser support

- **Chrome** draws the arrows and dots natively with `::scroll-button()` and
  `::scroll-marker`.
- **Safari** doesn't support those yet. Load the carousel polyfill
  (`/ui/carousel/polyfill/`), which adds real buttons styled from the same tokens. Without
  it, Safari visitors still get a working swipeable scroller, just without controls.
- **`auto` and `loop`** need the small carousel script from `@browser.style/card`. Without
  it, the carousel is an ordinary scroller.

Next: [Configuration and custom builds →](10-configuration.md)
