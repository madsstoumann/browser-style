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

## Parts with extra powers

Some parts do more than set type. The cards on the
[Schema.org demo page](https://v4.browser.style/ui/card/demo/schema.html) use all of them.

### Icons on list rows and buttons

`data-icon` on a list row replaces its bullet with an icon. The icon is the row's marker, so
it takes the row's colour, and screen readers read the text only:

```html
<ul data-part="list">
  <li data-icon="king-bed">2 × Queen</li>
  <li data-icon="bathtub">2 bathrooms</li>
</ul>
```

Put `data-icon` on the `<ul>` to give every row the same icon. A button takes one too, before
its text, or after it with `data-icon-at="end"`:

```html
<a class="ui-button" data-icon="shopping-cart">Add to cart</a>
<a class="ui-button" data-icon="chevron-right" data-icon-at="end">Read more</a>
```

The icons come from an icon font, which is an opt-in sheet (see
[Getting started](02-getting-started.md)). Without it, list rows keep their normal bullet.
The names are in [`ui/icon/icons.json`](../../icon/icons.json), written in kebab-case.

### Checked, crossed and priced lists

| `data-variant` on the list | Rows |
|---|---|
| `checked` | A ✓ before every row: what is included |
| `crossed` | A ✗ before every row, in a muted colour: what is not included |
| `menu` | Name, an optional label chip and a price on one line, with the prices lined up. A `<small>` adds a description below |

### Key and value

A `<strong data-part="key">` inside a meta line makes a bold label, for runs like credits or
recipe times:

```html
<p data-part="meta">
  <strong data-part="key">Prep:</strong> 15 min ·
  <strong data-part="key">Cook:</strong> 20 min
</p>
```

### A number that counts up

A `<data>` with `data-count` inside a `stat` part counts up from zero when the card scrolls
into view, in CSS alone. The real number stays in the text, so readers, search engines and
screen readers get it as written:

```html
<p data-part="stat">
  <small>About</small>
  <data value="3200" data-count="0" data-digits="4" data-group="," style="--ui-content-count-to: 3200">3,200</data>
</p>
```

![A dark card with the number 3,200 in large type, a label above and a source line below](assets/guide/count.jpg)

*Screenshot: [`schema.html`](https://v4.browser.style/ui/card/demo/schema.html), the fact card,
after the count.*

| Attribute or property | What it is |
|---|---|
| `data-count` | The number of decimals: `0`, `1` or `2` |
| `data-digits` | The number of whole digits, so the count keeps its width |
| `data-sep`, `data-group` | The decimal and thousands signs, as your language writes them |
| `--ui-content-count-to` | The number as a whole number, without its decimal sign: `918` for 91.8 |
| `--ui-content-count-from` | Where the count starts. Higher than `-to` counts down |

With `prefers-reduced-motion`, the number shows straight away. The renderer writes all of
this for a fact card.

### A countdown

An event or an offer can count down to its date. The part holds the date in words, and
`countdown.min.js` adds the days, hours, minutes and seconds:

```html
<div data-part="countdown" data-end="2027-05-20T17:00:00+02:00">
  <time datetime="2027-05-19T09:00:00+02:00">Starts May 19, 2027, 09:00 UTC+2</time>
  <span data-when="before" aria-hidden="true">Starts in</span>
  <span data-when="after">On now</span>
  <span data-when="ended">Ended</span>
  <ol aria-hidden="true"><li data-unit="d">days</li><li data-unit="h">hours</li><li data-unit="m">minutes</li><li data-unit="s">seconds</li></ol>
</div>
<script type="module" src="@browser.style/card/countdown.min.js"></script>
```

![The text of an event card on a dark theme, with "Starts in" above four tiles: days, hours, minutes and seconds](assets/guide/countdown.jpg)

*Screenshot: [`schema.html`](https://v4.browser.style/ui/card/demo/schema.html), the event
countdown card.*

The script reads the dates once. From then on, CSS counts the seconds, and swaps the word
("Starts in", "On now", "Ended") when a date passes. `data-end` is optional. Without the
script, and with `prefers-reduced-motion`, the part shows the date in words.

#### Where it goes, and how big: `cd()`

The countdown sits where it is in the HTML, at the size of the text. When the deadline is
the message, `cd()` on `content=` moves it up and makes it bigger:

```html
<ui-card content="cd(head) cd(lg)">…</ui-card>
```

| Token | What it does |
|---|---|
| `cd(top)` | puts the countdown first, above the eyebrow and headline |
| `cd(head)` | puts it right under the eyebrow and headline |
| `cd(end)` | puts it last, after every part: for a listing whose cards share rows |
| `cd(md)` | the size of the text: the default |
| `cd(lg)` `cd(xl)` | bigger tiles and digits, for a card |
| `cd(2xl)` `cd(3xl)` | digits that grow with the card's width, for a hero |
| `cd(box)` | the default look: tinted tiles |
| `cd(bare)` | no tiles, a thin line between the units |

The three kinds combine, one of each: `cd(head) cd(3xl) cd(bare)`. The move is visual only:
the HTML, and the order a screen reader reads it in, stay as they are. The countdown follows
the text's alignment, from `tal()` or the [`ovr()` cell](09-overlay-and-themes.md#a-countdown-hero),
and `wid()` never squeezes it.

In a listing whose cards share rows (`sub`, see [Cards in a subgrid](07-card.md#cards-in-a-subgrid)),
the rows are counted: a countdown on one card pushes every row after it on that card. Put it
last with `cd(end)`, and the headlines, prices and buttons still line up. Boxed tiles need a
card about 13rem wide at `scl(sm)`, which is why the demo's listing has three columns, not four.

[`countdown.html`](https://v4.browser.style/ui/card/demo/countdown.html) shows every place,
size and face: three heroes, cards, a product beside its buy button, a deal in a listing and
a band.

### Tags as chips

`data-part="tags"` takes plain links, which become grey pills, or `<ui-chip>`s, which take
every chip option, such as `theme="green-200"`:

```html
<span data-part="tags">
  <ui-chip><a href="/pasta">Pasta</a></ui-chip>
  <ui-chip theme="green-200">Vegetarian</ui-chip>
</span>
```

### A quiz that grades itself

In an `options` list of radio buttons, each option can carry a verdict chip with
`data-verdict="correct"` or `"wrong"`. The chips stay hidden until the reader picks an
option, and then only the chosen option shows its verdict, all in CSS. See the
[quiz demo](https://v4.browser.style/ui/card/demo/schema.quiz.html), the step deck in the
[Sport section](https://v4.browser.style/ui/card/demo/schema.html#schema-sport-quiz) and
[content.md § Options](content.md#options--quiz-grading-is-css-only).

A question can also be answered by picking a picture, by dragging a slider, or by several right options, and a quiz
can explain each answer and end with a score. All of it is CSS too:
[every kind of question](https://v4.browser.style/ui/card/demo/schema.quiz.html#earth-quiz) and
[how it works](content.md#quiz-questions-number-answers-and-the-score).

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
