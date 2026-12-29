# Icons

The layout package ships two sets of SVG icons for editors and pickers. Both use a 100×100
viewBox and 4-unit corners. Previews: the layout icons on [dist/icons.html](https://v4.browser.style/layout/dist/icons.html),
the motion icons on [dist/icons-motion.html](https://v4.browser.style/layout/dist/icons-motion.html), both under Icons on the
[layout index](https://v4.browser.style/layout/).

| Source | Built to | What |
|---|---|---|
| `layouts/*.json`, each layout's `icon` | `dist/icons/<token>.svg` | one icon per layout token, `grid(3a).svg` |
| `icons/motion/*.json` | `dist/icons/motion/<name>.svg` | one icon per animation in `animate=` and `animate-self=` |
| `icons/overflow.json` | `dist/icons/overflow(<word>).svg` | one icon per `overflow` word that changes the look, `overflow(tilt).svg` |
| `icons/attributes.json` | `dist/icons/<attribute>.svg` | one icon per layout attribute that has no token, `morph.svg` |

`npm run build:icons` in `layout` builds both (`src/icons.js`, which calls `src/motion-icons.js`);
`npm run build:demo` and `build:all` run it too. The build is idempotent and fails on two
motion icons with the same file name. Import a file as `@browser.style/layout/icons/motion/items-fade-up.svg`.

## Layout icons

A layout's `icon` is a list of boxes, `{ "x": 0, "y": 0, "w": 50, "h": 50 }`, drawn in that order
and numbered like the items they stand for. The builder takes a 2-unit gap off each box's width
and height. A box is a rounded rect by default (`rx`, 4); `"shape": "hex"` draws a pointy-top
hexagon that fills the box instead, with 2-unit corners, as in `mosaic(hex)`. `"shape": "corner"` with `"corner": "ts" | "te" | "bs" | "be"` draws a right triangle
with its right angle in that corner of the box (no gap taken off), the direction arrow in the
`conveyor()` icons. `"shape": "trap"` with `"narrow": "s" | "e"` draws a turned panel, a trapezoid whose start or end edge is a fifth shorter, as in `overflow(tilt)`. `"label": false`
leaves the number out, and `"class": "light"` or `"mid"` draws a rect in a lighter grey.

## Motion icons

126 icons in three sets. The engine they stand for is `@browser.style/base`'s
(`ui/base/animate.css`, `ui/base/animations.css`).

| Set | File | Names | Stands for |
|---|---|---|---|
| None | `none.json` | `none.svg` | no motion, in either picker |
| Items | `items.json` | `items-<id>.svg` (61) | `animate="<id>()"` on a layout: each item moves on its own; `items-blur.svg` is `stagger="blr"` |
| The layout | `layout.json` | `layout-<id>.svg` (64) | `animate-self="<id>()"`: the layout moves as one |

A reveal's id is `reveal-<shape>` and its token `reveal(<shape>)`: `items-reveal-hex.svg` is
`animate="reveal(hex)"`. Each icon's `token` field holds the exact value, so a CMS reads the
spelling from the JSON instead of building it.

### Drawing rules

Everything is `currentColor`; lighter parts are the same colour at a lower opacity, so the
icons follow the text colour in light and dark themes.

| Family | Items: three tiles at three moments, arrived (solid), halfway (50%), starting (25%) | The layout: one band |
|---|---|---|
| Fade | the tiles step back toward where they start; columns for a vertical move, rows for a sideways one | a light ghost where it starts, the band where it ends, an arrow in the ghost |
| Fade in, Opacity | the tiles in place, fading | the band in three strips, clear to solid |
| Slide | longer steps, from outside the frame, with a trail | a longer move |
| Zoom | the halfway and starting tiles smaller (in) or framed larger (out); turning tilts them | a small band in a light one (in), a frame around (out) |
| Flip | the halfway and starting tiles turned away (trapezoids) | the ghost as a trapezoid |
| Bounce | the halfway tile overshoots the rest line | the rest line and the arrow |
| Reveal | the halfway and starting tiles cut to the shape | the shape cut from a light band |
| Reveal, a wipe | the halfway and starting tiles part-way through the wipe, at 55% and 25%; rows for `pt-l` and `pt-r` | the band halfway through the wipe |
| Blur | a soft halo | a soft halo |

The reveal shapes come from the clip-paths in `ui/base/shapes.css`: when a shape changes
there, update its polygon here too. Thirteen reveals are edge wipes (`pt-d|u|l|r`, `cut-r|l`,
`skew-r|l`, `msg`, `curve-d|u|r|l`, layout/core/animations.md § Reveal): their icons draw the
`--shp-*-wipe` pair part-way, cut to the tile or band, with the box's own corners rounded.

`stagger=` on a layout has no icons of its own: each word draws as its `animate` twin, `rise`
as `items-fade-up.svg`, `fall` `items-fade-down`, `lft` `items-fade-left`, `rgt`
`items-fade-right`, `zom` `items-zoom-in`, `fde` `items-fade-in`, and `blr` as `items-blur.svg`.
`shimmer` and `sweep` are text effects for `<details>` hosts, not layout motion.

The words that tune a motion have no icons: strength `(2)` `(3)`, pace (`very-slow` … `very-fast`),
`exit`, the `trigger` family, `clip`, `deep`, `reverse` and `easing=`.

### Demo headlines

The motion demo pages (`animate*.html` and `reveal.html` in `src/pages/`) get their headlines
at build time, as the layout pages do: `npm run build:demo` reads each section's first
`animate=`, `animate-self=` or `stagger=` and writes the icon and its `label` into the `<h3>`
(`motionHeadlines()` in `src/demo.js`, `motionIconsFor()` in `src/motion-icons.js`). Two effects
in one value give two icons, `Reveal: Diamond (keyframes) + Fade: Up`. On a page that shows one
motion more than once (triggers, easing, pace), the rest of the hand-written headline follows
in a `<small>`, `Fade: Up trigger-exit`; elsewhere the code line under it carries the tuning
words. A section whose value has no icon keeps its headline, and the build warns.

The hand-written family pages (`circle.html`, `conveyor.html`, `stack.html` and `tilt.html`)
keep their own headline text and get the layout icon in front of it (`layoutHeadlines()` and
`ICON_PAGES` in `src/demo.js`). The icon comes from a family token in the headline itself
(`stack(seq)`), or else from the first `<lay-out>` in the section: its breakpoint attributes,
or `overflow=` for tilt. Each token gets its own icon, so `conveyor(tl-br) conveyor(flow)` shows
two, and a name without an icon of its own uses the family's (`circle(ring)` → `circle.svg`).
A new hand-written family page goes into `ICON_PAGES`.

### JSON format

A set: `name`, `desc`, `order` (the order on the preview page), `prefix` (the file-name
prefix), `attr` (the attribute its tokens go in) and `icons`. An icon: `id`, `label`, `token`,
an optional `attr` that overrides the set's, and `icon`, the shapes, drawn in order:

```json
{ "x": 37, "y": 41, "w": 26, "h": 46, "opacity": 0.5 }
{ "x": 30, "y": 38, "w": 40, "h": 24, "rotate": -28 }
{ "x": 36, "y": 26, "w": 28, "h": 48, "rx": 0 }
{ "type": "outline", "x": 2, "y": 14, "w": 96, "h": 72, "opacity": 0.5 }
{ "type": "arrow", "from": [50, 80], "to": [50, 58] }
{ "type": "polygon", "points": "50,28 72,39 72,61 50,72 28,61 28,39", "rule": "evenodd" }
{ "type": "circle", "cx": 50, "cy": 50, "r": 22 }
{ "type": "ellipse", "cx": 50, "cy": 50, "rx": 30, "ry": 20 }
{ "type": "path", "d": "M8 74V40A34 34 0 0 1 42 74Z" }
{ "type": "path", "d": "M29 71L71 29", "stroke": 7 }
```

A rect is the default shape, with 4-unit corners unless `rx` says otherwise; `rotate` turns
it about its own centre. `opacity` is the fill's, or the stroke's on an outline, an arrow or a
stroked shape. An `outline` is a rect drawn as a 4-unit stroke; an `arrow` is a 7-unit stroke
with its head drawn by the renderer.

The set was drawn first by rule in cms-browser-style (`scripts/build-motion-icons.mjs`, from
the CSS). These files are that drawing, pixel-identical to it, except the 13 wipes, which came
after it.
