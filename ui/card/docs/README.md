# The card system guide

This guide explains `@browser.style/card` from the beginning, using the demo pages in
[v4.browser.style/ui/card](https://v4.browser.style/ui/card/). Read the chapters in order the
first time; after that, each one stands on its own.

1. [What is the card system?](01-introduction.md): a media area, a text area and the host
   that arranges them.
2. [Getting started](02-getting-started.md): install it, load it and build your first card.
3. [The media area](03-media.md): the frame, its aspect ratio, focal point, hover effects,
   tints, scrims, shapes, and maps and other embeds.
4. [Furniture](04-furniture.md): chips, stickers, save hearts, play buttons and the other
   elements that sit on top of the image.
5. [The text area](05-content.md): parts, icons on lists and buttons, numbers that count up,
   countdowns, spacing, alignment and the `content=` attribute.
6. [The type scale](06-typography.md): font sizes that follow the card's width, and the
   tokens that change them.
7. [The card](07-card.md): arrangements, splits, corners, shadows and borders with
   `variant=`, and lining cards up with `subgrid` and `items(fill)`.
8. [Responsive cards](08-responsive.md): a card that changes its arrangement at its own
   width, and cards inside a `<lay-out>`.
9. [Text over media, and themes](09-overlay-and-themes.md): hero cards with `ovr()`, a
   countdown hero, and colour with `theme=`, your own colours and site-wide defaults.
10. [Carousels, collages, lightboxes and video](10-carousels.md): the frame with more than
    one image, including several cards on one slide.
11. [Cards that open](11-reveal.md): `<ui-reveal>`, the flip, slide, grow and expand card.
12. [Cards from data](12-data.md): presets, the renderer, teaser-to-article view transitions
    and structured data modes.
13. [Schema.org types](13-schema-types.md): every content type the renderer knows, with its
    schema.org itemtype.

The reference documentation sits next to the guide: [`../readme.md`](../readme.md) covers the
package, [media.md](media.md) the media area, [content.md](content.md) the text area,
[ui-card-tokens.md](ui-card-tokens.md) the card tokens, [carousel.md](carousel.md) the
carousel, [schema.md](schema.md) the type-by-type schema.org notes, and
[tokens.md](tokens.md) every token in one table, generated from `data/tokens.json`.

> **About the images.** The 3D layer images in [`assets/card-layers/`](assets/card-layers/)
> and [`assets/media-layers/`](assets/media-layers/) are rendered from real `<ui-card>` and
> `<ui-media>` markup with the demo stylesheet, in Chromium. The screenshots in
> [`assets/guide/`](assets/guide/) are taken from the demo pages, at the widths given under
> each one.
