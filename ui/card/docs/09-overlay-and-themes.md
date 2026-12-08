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

### A countdown hero

When the deadline is the message, the [countdown](05-content.md#a-countdown) becomes the
hero. There is no extra token to put it on the picture: `ovr()` already puts the whole text
area there, and [`cd()`](05-content.md#where-it-goes-and-how-big-cd) sizes it.

```html
<ui-card variant="ovr(cc) rds(non) shd(non)"
  media="asr(3/4) md:asr(21/9) scm(cc) scm(xl) scm(drk)"
  content="hl(lg) eb(inv) mt(inv) cd(head) cd(3xl) cd(bare)">
```

![A conference hero: the eyebrow and headline, "Starts in", then 162 days, 00 hours, 50 minutes and 15 seconds in very large white digits over a city skyline, with the date and a Get tickets button below](assets/guide/countdown-hero.jpg)

*Screenshot: [`countdown.html`](https://v4.browser.style/ui/card/demo/countdown.html), the
first hero, 1024px wide.*

`ovr(cc)` centres the text, and the countdown follows it with no `tal()`. `cd(head)` puts it
under the headline, `cd(3xl)` makes the digits grow with the card, and `cd(bare)` drops the
tiles, which look heavy on a photo. Keep a hero to the eyebrow, headline, date and one
button. With `cd(top)` the countdown comes first, above the headline.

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

### Your own colours

Change a step of the palette by setting its two custom properties, the colour and the text
colour that goes on it. Every theme, chip and tint that uses the step follows:

```css
:root {
  --color-green-300: light-dark(oklch(85% 0.17 150), oklch(50% 0.15 150));
  --color-green-300-text: light-dark(#000, #fff);
}
```

Point `accent` at another hue the same way, step by step:
`--color-accent-300: var(--color-violet-300)`.

To add a brand hue, such as `brand-300`, add it to `ui/base/palette.json` and run
`node scripts/build-palette.js`. The build writes the colours and every rule that makes the
new name work in `theme=`, in the furniture tokens and in `tnt()`, and prints a contrast
report. See [theme.md § Change or add a hue](../../base/theme.md#change-or-add-a-hue).

### Site-wide card defaults

A few custom properties set the house style of every card, from `:root`:

| Property | Sets |
|---|---|
| `--ui-card-radius-base` | Card corners |
| `--ui-card-shadow-base` | Card shadow |
| `--ui-card-bg-base` | Card surface |
| `--ui-card-gap` | Gap between the media and the text |
| `--ui-content-heading-transform` | Headline case, such as `uppercase` |
| `--ui-content-heading-tracking` | Headline letter spacing |
| `--ui-content-headline-hover` | The headline's decoration when the card link is hovered, such as `underline` |
| `--ui-content-label-ink` | The colour of the `label` part |

A token on the card, such as `rds()` or `hl(caps)`, still wins. The full lists are in
[ui-card-tokens.md § Site defaults](ui-card-tokens.md#site-defaults) and
[content.md § Site defaults](content.md#site-defaults--hooks-a-theme-sets-on-root).

Demos: the [card gallery](https://v4.browser.style/ui/card/demo/cards.html) has text over
media, glass and dark cards, and
[options-media.html](https://v4.browser.style/ui/card/demo/options-media.html) every theme.

Next: [Carousels, collages, lightboxes and video →](10-carousels.md)
