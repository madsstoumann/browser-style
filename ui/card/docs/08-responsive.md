# 8. Responsive cards

The same card can be in a 300px sidebar and in a 900px hero on the same page, at the same
viewport width. So a card responds to **its own width**, with two prefixes:

| Prefix | Applies when the card is at least |
|---|---|
| `md:` | 25rem (400px) wide |
| `lg:` | 44rem (704px) wide |

A token without a prefix applies at every width. A prefixed token takes over from its width
upward.

```html
<ui-card variant="col md:row md:spl(1/1) lg:spl(2/1)"
         media="asr(16/9) md:asr(1/1) lg:asr(4/3)"
         content="lg:scl(lg)">
```

![The same card at three widths: media on top at 320px, side by side at 520px, and a two-thirds image at 760px](assets/card-layers/C04-morph.webp)

1. **At 320px** the card is narrower than 25rem: media above the text, in 16:9.
2. **At 520px** `md:row md:spl(1/1)` puts them side by side, and the frame goes square.
3. **At 760px** `lg:spl(2/1)` gives the image two thirds, the frame goes 4:3, and the type
   steps up with `lg:scl(lg)`.

The markup is the same in all three. The card decides.

## Which tokens take a prefix

| Attribute | Tokens with `md:` and `lg:` |
|---|---|
| `variant=` | The arrangements `col` `col-r` `row` `row-r`, `spl()` and `vis()` |
| `media=` | `asr()` |
| `content=` | The padding tokens, `gap()`, `scl()` and `hl()` sizes |

The rest describe how something looks rather than how much room it has, so they apply at
every width.

## Cards in a layout

Put cards in a [`<lay-out>`](../../../layout/docs/README.md) and each one adapts to the cell it
gets:

```html
<lay-out lg="ratio(66:33)">
  <ui-card variant="col md:row" …>…</ui-card>
  <ui-card variant="col md:row" …>…</ui-card>
</lay-out>
```

![A 66:33 layout with the same card in both cells: side by side in the wide cell, stacked in the narrow one](assets/card-layers/C06-in-a-layout.webp)

The first cell is wider than 25rem, so that card becomes a row. The second cell isn't, so
that card stays a column. Both cards have the same markup and the same tokens.

## Two kinds of breakpoint

The layout system and the card both use the names `md` and `lg`, for two different things:

| | Layout | Card |
|---|---|---|
| Written as | Attributes: `md="columns(2)"` | Token prefixes: `variant="md:row"` |
| Measures | The **viewport** | The **card** |
| `md` starts at | 540px | 25rem (400px) |
| `lg` starts at | 720px | 44rem (704px) |
| Decides | How many cells a section has | What the card does with its cell |

`<lay-out>` is not a size container, so a card's prefixes always measure the card itself,
never the grid around it.

## A frame or text area on its own

`<ui-media>` and `<ui-content>` take their prefixed tokens outside a card too. They measure
the nearest container named `bs-card`, so give a wrapper that name:

```html
<div style="container: bs-card / inline-size">
  <ui-media media="asr(16/9) md:asr(21/9)">…</ui-media>
</div>
```

Demo: the [card gallery](https://v4.browser.style/ui/card/demo/cards.html). Resize the
window and watch the cards in different cells change at different moments.

Next: [Text over media, and themes →](09-overlay-and-themes.md)
