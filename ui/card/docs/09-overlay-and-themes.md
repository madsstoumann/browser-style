# 9. Text over media, and themes

## Text over the image: `ovr()`

A hero card puts its text on the image. In the card system that is one token on the card:

```html
<ui-card variant="ovr(bs)" media="asr(16/9) scm" content="scl(xl)">
  <cq-box>
    <ui-media><img src="summit.jpg" alt="The stage at Web Innovators Summit"></ui-media>
    <ui-content>
      <small data-part="eyebrow">Featured</small>
      <strong data-part="headline">Web Innovators Summit</strong>
      <p data-part="summary">Two days on the future of the web, 25–26 October.</p>
    </ui-content>
  </cq-box>
</ui-card>
```

`ovr()` places the media area and the text area in the same grid cell, one on top of the
other. The card still gets its height from whichever is taller, so long text makes the frame
grow rather than overflow it.

![The overlay card exploded into four layers: the image, the scrim, the nine-cell placement grid with bs highlighted, and the text](assets/card-layers/C07-overlay.webp)

The argument is a cell of the nine-cell grid: `ovr(bs)` puts the text in the bottom-start
corner, `ovr(cc)` centres it, `ovr(tc)` puts it at the top, centred. The text turns white and
gets a soft shadow.

### Add a scrim

`ovr()` places the text; the scrim keeps it readable. Add `scm` to `media=`, and the bare
token darkens towards the same cell the text is in. Move the text with `ovr(tc)` and the
scrim follows. To set the scrim yourself, use the [scrim tokens](03-media.md#the-scrim):
`scm(bc) scm(lg) scm(drk)`.

### Text in a panel

For a calmer look, put the text on a solid panel instead of straight on the photo:

```html
<ui-card variant="ovr(bs)" content="pnl(sld) wid(sm) pad(md)">
```

The panel shrinks to the text and sits in the overlay cell.

### Headline tag

An overlaid headline is usually a label rather than a section heading, which is why the
example uses `<strong>`. Use a heading element when the card's text belongs in the page
outline.

## Colour: `theme=`

`theme=` colours the card's surface, and the text colour follows:

```html
<ui-card theme="accent-100">…</ui-card>
<ui-card theme="gray-900 dark">…</ui-card>
```

![The same card in six themes: default, orange-50, accent-100, gray-200, gray-900 dark and accent-800 dark](assets/card-layers/C08-themes.webp)

`theme=` is shared with every component in browser.style: sections, chips, buttons and the
layout system's bands all take the same values.

**A colour** is a palette name, `<hue>-<step>`: ten hues (`gray red orange yellow green teal
cyan blue violet pink`) plus `accent`, in steps `50`, `100` to `900`, and `950`. Low steps
are light surfaces, high steps dark ones. `white` and `black` work too.

**A look** changes how the colour is used. Add as many as you need:

| Look | Does |
|---|---|
| `dark` | Renders the card and everything in it in the dark colour scheme |
| `light` | Renders it in the light colour scheme |
| `ink` | Uses the colour's paired text colour |
| `glass` | A translucent, blurred surface. Without a colour it is a neutral frost |
| `border` | Adds a border and keeps the fill |
| `outline` | A border in the colour, with no fill |

Use `dark` with a dark step, as in `theme="gray-900 dark"`: the eyebrow, the tags and the
buttons inside then switch to their dark-scheme colours as well.

The muted parts of a card, such as the byline and the date, are mixed from the current text
colour, so they stay readable on every theme. Each palette pair is checked for WCAG AA
contrast. The full reference is [base/theme.md](../../base/theme.md).

Demos: the [card gallery](https://v4.browser.style/ui/card/demo/cards.html) has text over
media, glass and dark cards, and
[options-media.html](https://v4.browser.style/ui/card/demo/options-media.html) every theme.

Next: [Carousels, collages, lightboxes and video →](10-carousels.md)
