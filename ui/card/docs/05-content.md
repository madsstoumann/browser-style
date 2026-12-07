# 5. The text area

`<ui-content>` holds the text of a card: the eyebrow, headline, summary, byline, tags and
buttons. Each child names its role with `data-part`:

```html
<ui-content>
  <small data-part="eyebrow">Recipe · Rome</small>
  <h3 data-part="headline">Carbonara, the Roman way</h3>
  <p data-part="summary">Guanciale, pecorino, egg yolks and pepper.</p>
  <address data-part="byline"><img src="sarah.jpg" alt=""> Sarah Chen</address>
  <ul data-part="tags"><li><a href="/pasta">Pasta</a></li><li><a href="/quick">Quick</a></li></ul>
  <nav data-part="actions"><a class="ui-button" data-variant="accent" href="/carbonara">Cook it</a></nav>
</ui-content>
```

![The text area with each part outlined and numbered, and the four type groups it belongs to](assets/card-layers/C02-text-area.webp)

## Parts, not tags

The styling follows `data-part`, so the tag is free to be the right one for the page. A card
in a "Latest" section has an `<h3>` headline; the same card as the lead story can have an
`<h2>`, and both look the same. Bare `h2` to `h6` are styled as headlines too, so plain
markup works.

| Part | Use it for |
|---|---|
| `eyebrow` | The kicker above the headline: a section, a category |
| `label` | A flag between the eyebrow and the headline: "Live", "Breaking". `data-live` adds a pulsing dot |
| `headline` | The title |
| `subheadline` | A second, quieter title line |
| `summary` | The teaser paragraph |
| `body` | The full text, in a full-page view |
| `meta`, `caption`, `footer` | Small, muted lines: dates, read time, credits |
| `byline` | The author row. An `<img>` inside becomes a round avatar |
| `tags` | A row of tags, as plain links or `<ui-chip>`s |
| `actions` | A row of buttons. Put the main button last |
| `price` | A large price, with `<del>` for the old price |
| `stat` | A big number with a unit |
| `rating` | A star row and a count |
| `list` | A list; `data-variant="checked"`, `"crossed"` or `"menu"` changes the markers |
| `timeline`, `address`, `quote`, `options` | Dated entries, a postal address, a quotation, poll or quiz options |

The full list, with the parts structured data uses, is in
[content.md § Parts](content.md#parts-data-part).

## Four type groups

The parts belong to four groups, and one token styles a whole group:

| Group | Parts | Token |
|---|---|---|
| Eyebrow | `eyebrow` | `eb()` |
| Headings | `headline` (and bare `h2` to `h6`), `subheadline` | `hl()` |
| Body | `summary`, `quote`, `list`, `address`, `timeline`, `price`, `stat` | `tx()` |
| Meta | `meta`, `caption`, `byline`, `footer`, `tags`, `rating`, `options` | `mt()` |

The [next chapter](06-typography.md) covers what these tokens do.

## The `content=` attribute

`content=` configures the text area. It works on `<ui-content>`, on the card, or on anything
above them, a `<lay-out>` or a `<section>` included: `content="scl(sm)"` on a section gives
every card in it the small type scale.

### Padding and gap

| Token | Sets |
|---|---|
| `pad()` | Padding on all sides |
| `pb()`, `pi()` | Block (top and bottom) or inline (start and end) padding |
| `pbs()`, `pbe()`, `pis()`, `pie()` | One side: block-start, block-end, inline-start, inline-end |
| `gap()` | The space between parts |

Padding sizes are `none xs sm md lg xl 2xl`, and `gap()` takes `none xs sm md lg`. A side
beats an axis, and an axis beats all sides, whatever order you write them in:
`content="pad(lg) pbs(none)"` pads everything except the top.

### Placement, width and alignment

| Token | Values | Does |
|---|---|---|
| `plc()` | `ts tc te cs cc ce bs bc be` | Places the rows inside the text area, when it is taller than its text, such as beside a square image |
| `wid()` | `sm md lg xl 2xl` | Caps the line length: 35, 50, 65 and 80 characters, or no cap. The default is 65 |
| `tal()` | `start ctr end` | Text alignment |

```html
<ui-content content="plc(cc) tal(ctr) wid(sm)">
```

### A panel behind the text

`pnl(sld)` gives the text area its own solid background. On a [hero card](09-overlay-and-themes.md)
the panel shrinks to the text and sits where the overlay places it.

### Scrolling and fading

- **`scr`** (or `scr(y)`) caps the height of the text area and lets it scroll, with a fade at
  the edge. `scr(x)` scrolls a single row sideways, such as a long row of tags.
- **`gate`** fades the text out towards the bottom, the look of a paywalled preview.

### Corners and fonts

- **`rds()`** rounds a standalone `<ui-content>`. Inside a card, the card owns the corners.
- **`fnt()`** sets the font family of the whole text area: `body`, `head`, `serif`, `mono` or
  `form`.

## A text area on its own

`<ui-content>` works without a card, for a text block in a section. To use the card's width
tiers (`md:`, `lg:`) on it, give a wrapper the card's container name:

```html
<div style="container: bs-card / inline-size">
  <ui-content content="scl(lg) md:pad(lg)">…</ui-content>
</div>
```

Demos: [content.html](https://v4.browser.style/ui/card/demo/content.html) shows every part,
and [options.html](https://v4.browser.style/ui/card/demo/options.html) the text options.

Next: [The type scale →](06-typography.md)
