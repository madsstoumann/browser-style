# 3. The media area

`<ui-media>` is a frame. It holds an image, a video, an iframe, a map or a whole carousel,
and everything else in this chapter is configured with its `media=` attribute.

```html
<ui-media media="asr(4/3) obp(tc)">
  <img src="portrait.jpg" alt="Sarah Chen in her kitchen">
</ui-media>
```

The frame decides its own size, through its aspect ratio, a minimum height of 12.5rem, or
the row it sits in. The image fills the frame and is cropped to fit, so a tall photo and a
wide photo give the same card height.

![The media frame exploded into six layers: the image, a tint, a scrim, a band, the furniture grid and the carousel controls](assets/media-layers/01-anatomy.webp)

Each layer in the image above is switched on by one token. This chapter covers the image,
the tint, the scrim and the shape. [Furniture](04-furniture.md) and
[carousels](10-carousels.md) have chapters of their own.

## On the frame or on the card

`media=` works on `<ui-media>` itself or on the `<ui-card>` around it. These two cards are the
same:

```html
<ui-card media="asr(16/9)"> … <ui-media> … </ui-media> … </ui-card>
<ui-card> … <ui-media media="asr(16/9)"> … </ui-media> … </ui-card>
```

Putting it on the card keeps all of a card's configuration in one place, which is what the
renderer does. The attribute reaches the nearest frame and stops at the card, so a `media=`
on a section never changes the cards inside it.

## Aspect ratio: `asr()`

| Token | Ratio |
|---|---|
| `asr(1/1)` | Square |
| `asr(4/3)`, `asr(3/4)` | Landscape and portrait photo |
| `asr(3/2)`, `asr(2/3)` | Camera ratio |
| `asr(16/9)` | Video |
| `asr(2/1)` | Wide strip, a good match for `rds(pill)` |
| `asr(21/9)` | Wide banner |
| `asr(1/2)`, `asr(6/7)` | Tall formats |

`asr()` is the one `media=` token that takes the card's `md:` and `lg:` prefixes, so the frame
can change shape as the card grows: `media="asr(16/9) md:asr(1/1)"`. More in
[Responsive cards](08-responsive.md).

Any other ratio is a custom property away: `style="--ui-media-ar: 5 / 4"`.

## Fit, focal point and flip

| Token | Values | Does |
|---|---|---|
| `obf()` | `cover` (default) `contain` `fill` `none` | How the image fills the frame |
| `obp()` | `ts tc te cs cc ce bs bc be` | Which part of the image stays in view when it is cropped |
| `flp()` | `h` `v` `hv` | Mirrors the image horizontally, vertically or both |

`obp()` uses the nine-cell grid that the whole system shares: `t`, `c` and `b` for top,
centre and bottom, `s`, `c` and `e` for start, centre and end. `obp(tc)` keeps the top of a
portrait in view. Start and end are logical, so `obp(ts)` follows the reading direction and
becomes top-right on a right-to-left page. For a focal point in the picture itself, which
should stay put in every direction, set `--ui-media-op` instead: `style="--ui-media-op: 30% 20%"`.

## Corners: `rds()`

Inside a card, the card owns the corners (see [The card](07-card.md#corners-shadow-and-border)).
A frame on its own takes `rds()`:

```html
<ui-media media="asr(21/9) rds(lg)">…</ui-media>
```

Sizes are `non sm md lg xl 2xl full pill`, and `sm-sq` to `2xl-sq` are squircles.
On a square frame `pill` looks the same as `full`, so give a pill a wide ratio:
`media="asr(2/1) rds(pill)"`.

## Hover effects: `hov()`

`hov()` animates the image when the pointer is over the card:

| Group | Values |
|---|---|
| Scale and move | `zoom` `pan` |
| Follows the cursor | `track` `drift` `tilt` (these three need [`hover.js`](02-getting-started.md#add-the-javascript-optional)) |
| 3D and rotate | `tilt-out` `tilt-in` `rot-r` `rot-l` |
| Shape | `shape` `shape-rev` (morphs a [shape](#shapes)) |
| Filter | `gray` `blur` `bright` `sat` `dim` |
| Colour | `tint` (fades a [tint](#tints) out) |

```html
<ui-card media="asr(4/3) hov(zoom)">…</ui-card>
```

Demo: [media.hover.html](https://v4.browser.style/ui/card/demo/media.hover.html).

## Tints

`tnt()` lays a solid colour over the image, blended so the detail stays. It takes any
palette colour:

```html
<ui-card media="asr(4/3) tnt(blue-500) hov(tint)">…</ui-card>
```

Bare `tnt` uses `--ui-media-tint-color`, which takes any colour or gradient, for a brand
colour outside the palette. Add `hov(tint)` to show the true colours on hover. Tints live in
the opt-in sheet `media.tint.css`.

Demo: [media.tint.html](https://v4.browser.style/ui/card/demo/media.tint.html).

## The scrim

A scrim is a gradient between the image and whatever sits on top of it, so text and
furniture stay readable on any photo. `scm` takes three kinds of argument, each its own
token:

| Axis | Values | Does |
|---|---|---|
| Direction | `ts tc te cs cc ce bs bc be` | The cell the gradient darkens towards |
| Extent | `sm md lg xl` | How far the gradient reaches |
| Tone | `shr lgt med drk sld` | How dark it gets, from sheer to solid |

```html
<ui-card media="asr(16/9) scm(bc) scm(lg) scm(drk)">…</ui-card>
```

![Nine frames, each with the scrim darkening towards a different cell of the grid](assets/media-layers/12-scrim.webp)

Bare `scm` darkens towards the bottom, or towards wherever a card's overlaid text sits. See
[Text over media](09-overlay-and-themes.md).

## Shapes

`shp()` clips the image to a shape:

```html
<ui-media media="asr(1/1) shp(hex)">…</ui-media>
```

![Six frames clipped to a hexagon, a star, a chevron, a speech bubble, a curve and a circle](assets/media-layers/13-shapes.webp)

The shapes: `pt-d pt-u pt-l pt-r cut-r cut-l skew-r skew-l para rhomb inset hex chev-l chev-r
arr-l arr-r star plus minus close bolt msg frame frame-in blinds-h blinds-v curve-d curve-u
curve-r curve-l circle circ-45`. They are the same shapes the layout system's reveal
animations use. Add `hov(shape)` to morph the shape to the full frame on hover, or
`hov(shape-rev)` to go the other way. The shapes live in the opt-in sheet `media.shapes.css`.

Demo: [media.shape.html](https://v4.browser.style/ui/card/demo/media.shape.html).

## Two more flags

- **`hug`** keeps the frame at its own aspect ratio in a row card. Without it, the frame
  stretches to the height of the text beside it.
- **`clip`** clips a frame with `clip-path` to its corner radius, which holds while a
  carousel scrolls. Put it on the `<ui-media>` itself; on the card it does nothing.

## Maps and embeds

The frame styles an `<iframe>` like an image, so an embedded map or video takes `asr()`,
`rds()`, shapes, furniture and the lightbox with nothing added:

```html
<ui-media media="asr(16/9)">
  <iframe src="https://www.openstreetmap.org/export/embed.html?bbox=…&amp;marker=55.7076,12.5993"
          title="Map of Nordhavn Studio" loading="lazy"></iframe>
</ui-media>
```

From data, a media item `{ "mediaType": "map" }` makes the renderer build the map from the
card's coordinates. For many points on one map, with clusters, use `<ui-map>` from
[`@browser.style/map`](../../map/readme.md) inside the frame instead. Details:
[media.md § Map](media.md#map--the-frame-as-an-embedded-map).

## Images: loading and srcset

Images in a frame are lazy by default. `load(eager)` loads the first image straight away
with a high fetch priority, for a card above the fold. It is applied by
`ui-media-srcset.js`, which also builds responsive `srcset`s through Cloudflare Image
Resizing. The renderer can write the same `srcset`s on the server; see
[Cards from data](12-data.md).

Demo: [media.html](https://v4.browser.style/ui/card/demo/media.html) has every token in this
chapter.

Next: [Furniture →](04-furniture.md)
