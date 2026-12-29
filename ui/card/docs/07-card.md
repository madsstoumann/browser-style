# 7. The card

`<ui-card>` is the host. It draws the surface, with a background, corners and a shadow, and
it arranges the media area and the text area inside `<cq-box>`. Its own attribute is
`variant=`.

```html
<ui-card variant="row spl(1/2) rds(lg) shd(sm)" media="asr(1/1)">
  <cq-box>
    <ui-media>…</ui-media>
    <ui-content>…</ui-content>
  </cq-box>
</ui-card>
```

## Arrangements

| Token | Arrangement |
|---|---|
| `col` | Media above the text. The default |
| `col-r` | Media below the text |
| `row` | Media at the start, text at the end |
| `row-r` | Text at the start, media at the end |
| `ovr()` | Text over the media. See [Text over media](09-overlay-and-themes.md) |
| `off()` | Media and text staggered and overlapping. See [Offset](#offset) |
| `vis(media)`, `vis(content)` | Only one of the two areas: a picture card, or a text-only card |

![The same card in six arrangements: media above, media below, media at the start, media at the end, text over media, and text only](assets/card-layers/C05-arrangements.webp)

The reversed arrangements move the text visually and keep the reading order in step with
it, so keyboard focus and screen readers follow what you see. Start and end follow the
reading direction: on a right-to-left page, `row` puts the media on the right.

### Splits

A row card shares its width equally. `spl()` changes the split:

| Token | Media : text |
|---|---|
| `spl(1/1)` | 1 : 1 |
| `spl(1/2)` | 1 : 2 |
| `spl(2/1)` | 2 : 1 |
| `spl(1/3)` | 1 : 3 |
| `spl(3/1)` | 3 : 1 |

The first number is the column at the start, so in `row-r` it is the text.

In a row card the frame stretches to the height of the text. Add `hug` to `media=` when the
frame should keep its own aspect ratio instead.

### Offset

`off()` staggers the media and the text so they overlap. On a narrow card the image sits
above and the text panel below, pulled toward the end; in a row the second part moves down.
Add it to any arrangement:

```html
<ui-card variant="col md:row-r off(md)" theme="blue-950 dark" media="asr(4/3)">
```

| Token | Effect |
|---|---|
| `off(sm)` `off(md)` `off(lg)` | How far the parts shift and overlap |
| `off(txt)` | The text panel sits on top of the media, lifted a little off its edge |

The text area gets the card's background, so `theme=` colours the panel, and the media sits
on top unless you add `off(txt)`.

![A quiz card with the offset arrangement: the question panel at the start and a stadium photo lower at the end, overlapping it](assets/guide/offset.jpg)

![The same quiz card on a phone: the photo above, the question panel below and shifted to the end](assets/guide/offset-mobile.jpg)

## Corners, shadow and border

| Token | Values | Does |
|---|---|---|
| `rds()` | `non sm md lg xl 2xl full pill`, and the squircles `sm-sq` to `2xl-sq` | Corner radius |
| `shd()` | `non sm md lg xl` | Shadow. The default is `xl`; `shd(non)` for a card used as a flat surface |
| `bdr` | Bare `bdr`, or a width `bdr(sm)` `bdr(md)` `bdr(lg)` and a tone `bdr(lgt)` `bdr(drk)` | A hairline border |

The card clips its children to its corners, so the frame inside a card has square corners
of its own and the card's rounding shows on the outside.

## Where each attribute goes

All three attributes can sit on the card. They reach different distances:

| Attribute | Lives on | Reaches |
|---|---|---|
| `variant=` | The card only | The card |
| `media=` | The frame, or the card around it | The nearest frame, and stops at the card |
| `content=` | Anything | Every text area below it |
| `theme=` | The card, or any element | That element and what is inside it |

![One media= string on the card, reaching the frame, the scrim and the furniture inside it](assets/media-layers/11-config-inheritance.webp)

Writing the configuration on the card keeps the inner elements clean:

```html
<ui-card variant="col" theme="gray-50" media="asr(4/3) chip(ts) scm(bc)" content="scl(lg) pad(md)">
```

## Cards in a subgrid

When cards sit side by side, their headlines and buttons rarely line up, because each card's
text has a different length. Give the `<lay-out>` the `subgrid` token and each card the `sub`
token, and the cards share rows. `subgrid="N"` is the number of rows each card spans: one
for the image and one per text part:

```html
<lay-out lg="columns(3) subgrid" subgrid="4">
  <ui-card variant="col sub">…</ui-card>   <!-- image, eyebrow, headline, actions -->
  <ui-card variant="col sub">…</ui-card>
  <ui-card variant="col sub">…</ui-card>
</lay-out>
```

`sub` follows whichever breakpoint the layout turns `subgrid` on at, so the card needs no
breakpoint of its own. While the rows are shared, the card keeps its padding and `gap()`, and
its `md:` and `lg:` tokens pause. Rows are counted, so a part only some cards have goes last:
a countdown on the one product on sale takes [`cd(end)`](05-content.md#where-it-goes-and-how-big-cd),
as in [countdown.html](https://v4.browser.style/ui/card/demo/countdown.html). The layout guide shows
it step by step: [Lining up the rows inside cards](../../../layout/docs/04-layouts.md#lining-up-the-rows-inside-cards-subgrid).

### Filling the row: `items(fill)`

In a row of cards with different image ratios, `items(fill)` on the layout lets the first card
set the row height. The cards after it drop their image ratio, and their images fill what the
row leaves after the text:

```html
<lay-out lg="ratio(50:25:25) items(fill)">
  <ui-card media="asr(3/2)">…</ui-card>
  <ui-card media="asr(3/4)">…</ui-card>
  <ui-card media="asr(3/4)">…</ui-card>
</lay-out>
```

It expects the media above the text (`col`). See
[Aligning items in a row](../../../layout/docs/04-layouts.md#aligning-items-in-a-row-items).

Demos: [options.html](https://v4.browser.style/ui/card/demo/options.html) shows the layout
and text options, and
[options-media.html](https://v4.browser.style/ui/card/demo/options-media.html) the media and
surface options, each headed by its editor icon.

Next: [Responsive cards →](08-responsive.md)
