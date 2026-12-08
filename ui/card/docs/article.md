# One card to rule them all: building a content system from a picture and a paragraph

> **Draft.** Long-form article on the browser.style card system, written in the "start from
> the basics, then layer on" format. Images are the layers-only renders in
> [`assets/media-layers/layers-only/`](assets/media-layers/layers-only/) and
> [`assets/card-layers/layers-only/`](assets/card-layers/layers-only/), with captioned
> versions one folder up. Demo links point at the live v4 site.

---

Open any website and count the cards. A news teaser. A product tile. A recipe. An event with a
date. A testimonial. A podcast episode. A job opening. On a typical front page, I counted
*eleven* different card components — and every one of them was a picture and a paragraph.

That's the thing that kept nagging me for years: they're all the same. Some have the image on
top, some on the left, some have the text *over* the image. Some have a heart in the corner,
some a "NEW!" sticker, some a play button. But underneath, it's always two things: a **media
area** and a **content area**, arranged inside a **host**.

So instead of eleven components, I built one card — and three small attribute languages to
configure it:

```html
<ui-card variant="col md:row" media="asr(16/9) chip(ts)" content="scl(lg) pad(md)">
  <cq-box>
    <ui-media>…</ui-media>
    <ui-content>…</ui-content>
  </cq-box>
</ui-card>
```

*"Media on top, side by side once the card is wide enough; a 16:9 frame with a chip in the top
start corner; a large type scale with medium padding."*

In this article we'll build it from the bottom up: first the media frame on its own, then the
text column on its own, then the host that arranges them — and then we'll make it respond to
its *own* width, put it in a grid, lay text over the image, give it a theme, turn the frame
into a carousel, a collage and a lightbox, and finally open it up with a second host.

It's long. Ready? Let's get started.

---

## Part 1: The media frame

### A box for a picture

Let's start with the smallest piece: a frame that holds an image.

```html
<ui-media>
  <img src="lake.jpg" alt="A lake at dawn">
</ui-media>
```

```css
ui-media {
  aspect-ratio: var(--ui-media-ar, auto);
  border-radius: var(--ui-media-radius, 0);
  display: grid;
  min-block-size: var(--ui-media-min, 12.5rem);
  overflow: hidden;
  position: relative;

  & :is(iframe, img, picture, video, ui-map) {
    block-size: 100%;
    inline-size: 100%;
    inset: 0;
    object-fit: var(--ui-media-fit, cover);
    object-position: var(--ui-media-op, center);
    position: absolute;
  }
}
```

Not much to see yet — a picture, cropped to fill its box. But notice the pattern, because it's
the pattern for the *entire* card system: the element never hard-codes a value. It reads a
custom property — `--ui-media-ar`, `--ui-media-fit`, `--ui-media-op` — with a sensible
default.

Why is the image `position: absolute`? Because then the image never decides the frame's
height. The *frame* decides — through its aspect ratio, its minimum height, or the row it
sits in — and the image fills it. That will matter a lot when we put the frame side by side
with text later.

### Layers

A media frame is more than an image. Pull one apart:

![The anatomy of a media frame, exploded into layers: the image at the back, then a scrim, then the furniture grid, then the overlay elements on top](assets/media-layers/layers-only/01-anatomy.webp)

1. **The image** (or video, or map, or a whole carousel).
2. **A scrim** — a gradient that keeps overlaid text readable.
3. **A positioning grid** for the things on top.
4. **The furniture** — chips, stickers, a heart, a play button.

Everything in that stack is configured with *one attribute*.

### A language on an attribute

Here's how I wanted to configure a frame:

```html
<ui-media media="asr(16/9) obp(ts) chip(ts) save(be)">
```

Each token is a short function: `asr()` is the aspect ratio, `obp()` the object position,
`chip()` and `save()` place furniture. And each token writes *one or two custom properties*:

```css
:where([media~="asr(16/9)"]) { --ui-media-ar: 16 / 9; }
:where([media~="asr(4/3)"])  { --ui-media-ar: 4 / 3; }
```

So what's going on? The attribute selector doesn't style the frame — it sets a custom
property, and the frame reads it. That indirection gives us three things for free:

- **Zero specificity.** Everything is wrapped in `:where()`, so your own CSS always wins.
- **Inheritance.** Custom properties inherit, so the *same* rule works whether `media=` sits
  on the frame or on a parent. We'll use that in Part 3.
- **Mix and match.** Tokens don't know about each other. `asr(16/9)` and `chip(ts)` write
  different properties, so any combination just works.

There are 30 media token families: ratio, object position, radius, object fit, flip, shapes,
hover effects, tints, scrims, eight kinds of furniture, carousel controls and a few more.

Why `~=` (whole word) and not `*=` (substring)? Because `asr(16/9)` must *not* match
`md:asr(16/9)` — that one only applies at a certain card width, as we'll see. Every token
has a recorded matching mode, and a lint checks them, so a substring can never cross-fire
with a cousin.

### Furniture, on a nine-cell grid

Now for the things on top. A chip ("Sale"), a beacon (a pulsing "Live" dot), a sticker
("New!"), a save heart, a play button, a lightbox button, an AI mark and an EU energy label.

Each furniture element carries *only its text or glyph*:

```html
<ui-media media="chip(ts) sticker(te) save(be)">
  <img src="shoe.jpg" alt="">
  <ui-chip>Sale</ui-chip>
  <ui-sticker>New!</ui-sticker>
  <ui-save></ui-save>
</ui-media>
```

Where it goes is decided by the frame — on a grid of nine logical cells:

![A media frame with its nine furniture cells exploded above it: ts tc te, cs cc ce, bs bc be](assets/media-layers/layers-only/02-furniture.webp)

`t`/`c`/`b` is top, centre, bottom. `s`/`c`/`e` is *start*, centre, *end* — logical, not
left and right. Under `dir="rtl"`, `ts` is the top *right* corner, without a single extra
rule:

```css
:where([media*="chip(te)"]) ui-chip {
  inset-block: var(--_g) auto;
  inset-inline: auto var(--_g);
}
```

Every furniture element has a default cell (chip at top-start, save at bottom-end, play in
the centre), so most of the time you write `chip` and `save` and nothing else.

![The eight furniture elements, each on its own plane above the frame](assets/media-layers/layers-only/05-furniture-elements.webp)

It's the same nine cells *everywhere* in the system — furniture, overlaid text, carousel
arrows, carousel dots, object position, the reveal icon. One grid to learn.

> **A note on the one place logical doesn't work.** `object-position` and
> `linear-gradient` directions have no logical form. So the inline letter resolves through one
> shared pair, `--_dir-s`/`--_dir-e`, set once in `@browser.style/base` — and flipped once
> under `:dir(rtl)`. Every family reads that pair. Adding a per-family `:dir(rtl)` arm would be
> the regression.

### The scrim

Text on a photo needs help. The `scm()` token draws a gradient *from* a cell — so
`scm(bs)` darkens towards the bottom start corner:

![A frame with its scrim exploded on a plane of its own, fading from the bottom](assets/media-layers/layers-only/12-scrim.webp)

When we put text over the image in Part 6, the card picks the scrim cell *automatically*,
from where the text goes.

### Shapes

And because the frame is just a box with `overflow: hidden`, clip paths are a token away:

![The same image clipped into a grid of shapes: circle, hexagon, star, arrow, chevron and more](assets/media-layers/layers-only/13-shapes.webp)

`media="shp(hex)"`. The shapes come from a shared catalog in `@browser.style/base` — the same
pairs the scroll-reveal animations use in the layout system.

---

## Part 2: The content area

### Parts, not tags

Now the other half. A content area holds text — and here's the first decision that turned out
to matter a lot: **parts are styled by `data-part`, never by tag.**

```html
<ui-content>
  <small data-part="eyebrow">Science</small>
  <h3 data-part="headline">Quantum computing reaches a practical milestone</h3>
  <p data-part="summary">Researchers demonstrate error-corrected logical qubits…</p>
  <div data-part="byline">…</div>
  <nav data-part="actions">…</nav>
</ui-content>
```

But why? Because the *right* heading level depends on the page, not the card. A card in a
"Latest news" section is an `<h3>`; the same card as the page's lead story might be an `<h2>`.
If the CSS styled `h3`, the card would change size every time the outline changed. With
`data-part="headline"`, the tag is free to be correct.

![A text area with every part numbered: eyebrow, headline, subheadline, summary, byline, tags and actions](assets/card-layers/layers-only/C02-text-area.webp)

Each part reads its own properties — `--ui-content-headline`, `--ui-content-eyebrow-*` and so
on — and a few clever rules handle the rhythm between them. An eyebrow directly above a
headline sits *tight*:

```css
& :is([data-part="eyebrow"], [data-part="label"]) + [data-part="headline"] {
  margin-block-start: var(--ui-content-eyebrow-rhythm, 0);
}
```

Every text line gets `text-box: cap alphabetic`, so the space above a line is measured from
the top of the *capital letters*, not from an invisible half-leading. The padding finally
looks like the padding in the design file. Nice!

### Parts that do more

A few parts turned out to need more than type.

**Icons on list rows.** `<li data-icon="bathtub">2 bathrooms</li>` swaps the bullet for an
icon. My first idea was a `::before` with a mask — but generated content lands in the
element's *accessible name*, so a screen reader announced a private-use character in front of
every row. A `::marker` is never announced, so the icon became the marker:

```css
li[data-icon] { list-style-type: var(--icon); }
```

`--icon` is a *string* — the icon's codepoint in an icon font — and a string is a valid
`list-style-type`. So what's the catch? `::marker` accepts almost nothing: `mask`,
`vertical-align`, `transform` and `translate` are all dropped. There's no way to nudge the
glyph into place from CSS, so the icons are shifted up by about 0.17em *inside the font*, at
build time. Phew!

**A number that counts up.** A fact card's big number counts from zero when the card scrolls
into view — in CSS. The trick is an `@property` registered as an `<integer>`, which CSS can
animate, and `counter()`, which can print it:

```css
@property --ui-content-count { syntax: "<integer>"; inherits: false; initial-value: 0; }

data[data-count] {
  counter-reset: ui-count-i var(--ui-content-count);
  -webkit-text-fill-color: transparent;  /* the real "3,200" stays in the text */
  &::before { content: counter(ui-count-i) / ""; }
}
@keyframes ui-count { from { --ui-content-count: 0; } }
```

The real number stays in the text, transparent, so a screen reader and a search engine get
"3,200", never a frame of the count. The animated counter is painted on top, with empty
alt text. The real version also splits thousands and decimals with `mod()` and pads the digits,
so the number never changes width while it counts.

**A countdown.** Same idea, counting *down*, in seconds: one integer, split into days, hours,
minutes and seconds with `round()` and `mod()`. CSS has no clock, though, so a tiny script
(0.5 kB) reads the `<time datetime>` once and writes the seconds left. After that, nothing
touches the page — the words "Starts in", "On now" and "Ended" swap with `visibility`
animations, delayed by the same number of seconds.

**Where it goes.** On most cards the countdown is one line among many. Where the deadline is
the message, one token moves it: `cd(top)` puts it first, `cd(head)` right under the
headline. That's flex `order`, so the HTML, and what a screen reader reads, stay put.
`cd(lg)` to `cd(3xl)` make it bigger (the hero sizes grow with the card's width, in `cqi`),
and `cd(bare)` drops the tiles for thin lines. A countdown *hero* needs no new placement code
at all: `ovr(cc)` already puts the whole text area on the picture.

### The second language: `content=`

```html
<ui-content content="scl(lg) pad(md) hl(xl) eb(drk)">
```

23 token families: padding (`pad`, `pb`, `pi`…), `gap`, the type scale `scl()`, per-group
sizes `hl()` (headline), `eb()` (eyebrow), `tx()` (text), `mt()` (meta), plus alignment,
width, radius, clamping, a "paywall" fade (`gate`), the countdown's `cd()` and a few more.

`content=` is different from `media=` in one important way: it's *pure* custom-property
inheritance, and it flows through **anything**. Put `content="scl(sm)"` on a section, and every
card in it gets the small scale.

### A type scale that measures the card

Here's the problem with font sizes in a card system: a headline that looks right in a wide
hero card is shouting in a narrow sidebar card. `vw` units don't help — the *viewport* is the
same width for both.

So every size is a `clamp()` in **`cqi`** — container query inline units, measured against
the *card's* width:

```css
--ui-content-headline-fluid-md: clamp(1.20rem, 1.00rem + 1.6cqi, 1.75rem);
--ui-content-headline-fluid-lg: clamp(1.45rem, 1.05rem + 3.0cqi, 2.50rem);
--ui-content-headline-fluid-xl: clamp(1.90rem, 1.10rem + 5.5cqi, 4.50rem);
```

Let's break this down: `1.00rem + 1.6cqi` grows by 1.6% of the card width, and `clamp()`
keeps it between a readable floor and a sane ceiling. Larger steps grow *faster* — `xl`
gains 5.5% per container width, `md` only 1.6% — so a big card gets dramatic contrast between
headline and body text, and a small card stays calm.

### `scl()` — one token, two ladders

There are two scales: body text (`--ui-content-fs-*`) and headlines
(`--ui-content-headline-*`). `scl()` shifts *both*, and — this is the clever bit — it also
shifts two *relational ladders*:

```css
:where([content~="scl(sm)"]) {
  --ui-content-fs: var(--ui-content-fs-sm);
  --ui-content-headline: var(--ui-content-headline-sm);
  --ui-content-tx-lg: var(--ui-content-fs-md);   /* "large text" is one step down */
  --ui-content-hl-lg: var(--ui-content-headline-md);
  /* … */
}
```

So `hl(lg)` doesn't mean "the large headline size". It means "*one step above whatever the
scale is now*". Change the card's scale, and every part that asked for a relative size moves
with it.

![The same card four times, at scl(sm), scl(md), scl(lg) and scl(xl): every part grows together](assets/card-layers/layers-only/C03-type-scale.webp)

The order of these rules is load-bearing — they all tie at `:where()` specificity, so it's
`base scl() < md:scl() < lg:scl() < base hl() < md:hl() < lg:hl()`. An explicit headline size
always beats the scale, and a wider tier always beats a narrower one.

There are two modes too: `scl(fluid)` (the default, the `cqi` clamps) and `scl(fix)`, which
pins every step to a fixed `rem` — for a design system that wants exactly 18px, always.

---

## Part 3: The host

### Putting them together

Now let's combine the two halves:

```html
<ui-card>
  <cq-box>
    <ui-media media="asr(16/9)"><img src="lake.jpg" alt=""></ui-media>
    <ui-content>…</ui-content>
  </cq-box>
</ui-card>
```

Wait — what's `<cq-box>`? Let's see what each layer does:

![The card exploded into four planes: the surface with its shadow, the grid, the media area and the content area](assets/card-layers/layers-only/C01-anatomy.webp)

```css
ui-card {
  background: var(--ui-card-bg);
  border-radius: var(--ui-card-radius);
  box-shadow: var(--ui-card-shadow);
  container-name: bs-card;
  container-type: inline-size;
  display: grid;
  overflow: hidden;

  > cq-box {
    display: grid;
    gap: var(--ui-card-gap, 0);
    grid-template-columns: var(--ui-card-cols, 1fr);
    min-inline-size: 0;
  }
}
```

1. **`<ui-card>`** is the *surface* — background, radius, shadow — and a **size container**
   named `bs-card`.
2. **`<cq-box>`** is the *grid* that arranges the two areas.
3. **`<ui-media>`** and **`<ui-content>`** are the areas.

So why the extra element? Because **a container can't query itself.** `container-type:
inline-size` makes `<ui-card>` measurable — but the rules that react to its width have to sit on
a *descendant*. `<cq-box>` is that descendant: the grid that changes shape when the card grows.
It's the one wrapper in the system, and it's there for exactly one reason.

And `min-inline-size: 0`? A grid item's automatic minimum is its content — so a wide table or a
horizontal scroller inside a card would push the card *wider than its column*. Same fix as
`minmax(0, 1fr)` in the layout system.

### The third language: `variant=`

`media=` configures the frame, `content=` configures the text, and `variant=` configures the
*host*: arrangement, corners, shadow, border, overlay — 12 families.

The `media=` attribute can sit on the host too, and it inherits down to the frame:

```html
<ui-card variant="col" media="asr(16/9) chip(ts)">
```

![The same media configuration written on the card host, flowing down to the frame](assets/media-layers/layers-only/11-config-inheritance.webp)

But — and this is deliberate — `media=` inheritance **stops at the card**. A `media=` on a
`<lay-out>` configures that layout's own carousel and never leaks into the frames of the cards
inside it. The three languages have three different scopes:

| Attribute | Lives on | Reaches |
|---|---|---|
| `variant=` | the host only | the host |
| `media=` | the frame, or its host | the nearest frame, stops at the host |
| `content=` | anything | everything below it |

### Arrangements

The arrangement is one custom property — `--ui-card-cols` — on `<cq-box>`:

```css
:where([variant~="row"], [variant~="row-r"]) {
  --ui-card-cols: var(--ui-card-split, 1fr 1fr);
}
:where([variant~="spl(1/2)"]) { --ui-card-split: 1fr 2fr; }
:where([variant~="spl(2/1)"]) { --ui-card-split: 2fr 1fr; }
```

`col` (the default) stacks media above content. `row` puts them side by side. `spl()` sets the
split. And the `-r` variants reverse them:

```css
:where([variant~="col-r"], [variant~="row-r"]) ui-content {
  order: -1;
  reading-order: 1;
}
```

![The arrangements side by side: col, col-r, row, row-r and two splits](assets/card-layers/layers-only/C05-arrangements.webp)

That second line is the important one. `order: -1` moves the text *visually* before the
image. On its own, that would desync the tab order from what you see — the classic `order`
accessibility trap. `reading-order: 1` puts the reading and focus order back in line with the
visual order. Cool!

One more detail I got wrong in the first version: corners. The card has `overflow: hidden` and
its own radius, so the media frame gets `border-radius: 0` *inside* a card. Media on top? Its
bottom corners are square. Media at the start? Its end corners are square. The card's
rounding clips the outer corners, and that's all you need.

---

## Part 4: A card that knows its own width

### Container queries, two arms

Here's the problem with media queries for cards: the same card can be in a 300px sidebar and in
a 900px hero *on the same page, at the same viewport width*. The card needs to respond to
**its own width**.

So responsive tokens get a prefix — `md:` and `lg:` — and they're **container queries** against
the `bs-card` container:

```html
<ui-card variant="col md:row md:spl(1/1) lg:spl(2/1)"
         media="asr(16/9) md:asr(1/1) lg:asr(4/3)"
         content="lg:scl(lg) lg:pad(lg)">
```

```css
@container bs-card (inline-size >= 25rem) {
  :where([variant~="md:row"]) :is(cq-box, summary) {
    --ui-card-cols: var(--ui-card-split, 1fr 1fr);
  }
}
@container bs-card (inline-size >= 44rem) {
  :where([variant~="lg:spl(2/1)"]) :is(cq-box, summary) {
    --ui-card-split: 2fr 1fr;
  }
}
```

`md:` is 25rem (400px) of the *card's* width, `lg:` is 44rem (704px).

![The same card at three widths: media on top at 320px, side by side 1:1 at 520px, a 2:1 split at 760px](assets/card-layers/layers-only/C04-morph.webp)

1. **320px** — `col`: image above text, 16:9.
2. **520px** — `md:row md:spl(1/1)`: side by side, the frame goes square.
3. **760px** — `lg:spl(2/1)`: the image takes two thirds, the type scale goes up a step.

Same markup. The *card* decided.

Notice the selector: `:where([variant~="md:row"]) :is(cq-box, summary)`. The token is on the
host, but the rule targets a descendant — that's the **host arm**, and it's why `<cq-box>`
exists. (`summary` is there for `<ui-reveal>`, where the grid lives in a `<details>`.)

Some tokens also have a **self arm**: a `<ui-media>` or `<ui-content>` with its own `md:` token,
standing *outside* a card, still works — it queries the nearest `bs-card` container above it.
And that's why the container is *named*. An unnamed query resolves against the nearest size
container of any kind — and a frame in some unrelated wrapper would switch tiers off the wrong
width.

> **Two responsive axes.** The layout system's `md=` and `lg=` attributes are *viewport*
> breakpoints. The card's `md:` and `lg:` prefixes are *container* tiers. They look alike and
> they're never the same thing. The layout decides how many columns a *section* has; the card
> decides what to do with the space it got.

### In a layout

Which brings us to the best part. Put cards in a grid and they adapt to *the cell they're in*:

```html
<lay-out lg="ratio(66:33) cg(md)">
  <ui-card variant="col md:row" …>…</ui-card>
  <ui-card variant="col md:row" …>…</ui-card>
</lay-out>
```

![A 66:33 layout with the same card in both cells: side by side in the wide cell, stacked in the narrow one](assets/card-layers/layers-only/C06-in-a-layout.webp)

The left card is wide enough for `md:row`. The right card isn't, so it stays a column. Same
markup, same tokens, no `.card--sidebar` modifier — the cell width *is* the modifier.

Since `<lay-out>` is deliberately *not* a container, the card's queries always measure the card
itself, never the grid around it.

### Lining up the rows — subgrid, in two hops

Three cards in a row, three titles of different lengths, and the buttons below them end up at
three different heights. The layout system can make its children share its rows from a
breakpoint up, with `subgrid` — but subgrid only reaches the *direct* children, and a card keeps
its title two wrappers deep, in `<cq-box>` and `<ui-content>`. So the card has a `sub` variant:

```html
<lay-out lg="columns(3) subgrid" subgrid="4">
  <ui-card variant="col sub" media="asr(16/9)">…</ui-card>
  …
</lay-out>
```

While the layout's flag is on, `sub` turns both wrappers into subgrids of the card's rows: the
image takes the first row, and the text area spans the rest, one part per row. The text area
stays a box, so it keeps its padding and its gap. The flag is a
non-inheriting registered property on the `<lay-out>`, and a style query asks the *parent* of
the element it styles. `<cq-box>`'s parent is the card, which doesn't have the flag. So it takes
two hops:

```css
/* hop 1 — the card asks its parent, the <lay-out> */
@container style(--_subgrid: on) {
  :where(lay-out) > :where(ui-card):where([variant~="sub"]) { --_sub: 1; }
}
/* hop 2 — --_sub inherits, so the wrappers can ask the card */
@container style(--_sub: 1) {
  :where(ui-card[variant~="sub"]) > cq-box { grid-row: 1 / -1; grid-template-rows: subgrid; }
  :where(ui-card[variant~="sub"]) > cq-box > ui-content {
    display: grid; grid-row: 2 / -1; grid-template-rows: subgrid;
  }
}
```

The nice part: `sub` names no breakpoint. Move the layout's `subgrid` from `lg` to `xl`, and the
cards follow.

The catch: rows are counted, not named. A part that only one card has, like the countdown on
the one product that's on sale, pushes every row after it. So it goes last, with `cd(end)`, and
the others simply leave the last row empty.

Its sibling is `items(fill)`. In `lg="ratio(50:25:25) items(fill)"`, the first card sets the row
height, and the others drop their image ratio and let the image fill what's left after their
text — so three different ratios end on one line.

---

## Part 5: Text over the image

### `ovr()` — one cell, two areas

A hero card puts the text *on* the image. In most systems, that's a separate component. Here,
it's one token:

```html
<ui-card variant="ovr(bs)" media="asr(16/9)">
```

```css
:where([variant]) :is(ui-media, ui-content) {
  grid-area: var(--ui-card-stack, auto);
}
:where([variant*="ovr("]) {
  --ui-card-stack: 1 / 1;
  --ui-content-ov-ink: var(--ui-card-overlay-ink, #fff);
  --ui-content-ov-z: 1;
}
```

`--ui-card-stack: 1 / 1` puts both areas in the *same* grid cell — a grid stack. No
`position: absolute`, so the card still gets its height from whichever area is taller.

![The overlay card exploded: the image at the back, then the scrim, the nine-cell placement grid, and the text on top](assets/card-layers/layers-only/C07-overlay.webp)

The cell in `ovr(bs)` is the same nine-cell grid as the furniture. Each cell writes three
alignment properties *and* picks the matching scrim:

```css
:where([variant*="ovr(bs)"]) {
  --ui-content-ov-justify: end;
  --ui-content-ov-align: start;
  --ui-content-ov-text: start;
  --ui-media-scrim-default: var(--ui-media-scrim-bs);
}
```

So the text goes bottom-start, and the gradient darkens bottom-start. Change it to `ovr(tc)`,
and both move together. And an overlaid headline gets a soft `text-shadow` on top of the scrim
— belt *and* braces, for the photo with a white sky.

What if the text is taller than the 16:9 frame? The frame stretches to the stacked row
(`min-block-size: 100%`), and `inline-size: 100%` pins it to the track, so the aspect ratio
can't widen the card. That one took a while.

---

## Part 6: Colour

### `theme=` — one axis for everything

```html
<ui-card theme="accent-100">
<ui-card theme="gray-900 dark">
```

![The same card in six themes: none, orange-50, accent-100, gray-200, gray-900 dark and accent-800 dark](assets/card-layers/layers-only/C08-themes.webp)

`theme=` is shared with every component in the system — sections, chips, stickers, buttons. It
takes a `<hue>-<step>` palette name (ten hues plus `accent`, steps 50 to 950, Tailwind's
scale), plus *looks*: `dark`, `ink`, `glass`, `border`, `outline`, `light`.

A theme sets a resolved pair — `--_theme-bg` and `--_theme-ink` — and the card reads them:

```css
:where(ui-card[theme]) {
  --ui-card-bg: var(--_theme-bg, light-dark(var(--color-surface), #1f2937));
  color: var(--_theme-c, var(--_theme-ink, var(--color-text)));
}
```

Text inside then derives its tones from `currentColor`:

```css
--ui-content-muted: color-mix(in oklab, currentColor 65%, transparent);
--ui-content-soft:  color-mix(in oklab, currentColor 45%, transparent);
```

So a muted byline is muted on a light card *and* on a dark card, without a single dark-mode
rule. The palette itself is generated from one JSON file, and every colour pair is checked for
WCAG AA contrast.

That JSON file is also how a brand gets its own colours. Add a `brand` hue with eleven steps,
run the build, and `theme="brand-300"`, `chip(brand-700)` and `tnt(brand-500)` all work — the
build writes the colour variables, every rule that needs them, and a contrast report. To nudge
one existing step, set its two custom properties, the colour and the text colour on it, on
`:root`. And a handful of `-base` hooks — `--ui-card-radius-base`, `--ui-card-shadow-base`,
`--ui-card-bg-base` — set the house style of every card, while a token on a card still wins.

> **A trap: muted compounding.** A `color-mix()` of `currentColor` inside an element whose
> `currentColor` is *already* muted lands at 0.65 × 0.65 ≈ 0.42 of the original. It looks fine
> on a white card and fails contrast on a tinted one. Mix from the *ink*, not from an
> already-mixed colour.

---

## Part 7: The frame, levelled up

Back to the media frame, because now it gets interesting. Everything we've built so far still
applies — a carousel is just a frame with more than one slide.

### Carousels, in CSS

```html
<ui-card media="asr(4/3) nav arw(bare) mrk(pll)">
  <cq-box>
    <ui-media>
      <img src="1.jpg" alt="…">
      <img src="2.jpg" alt="…">
      <img src="3.jpg" alt="…">
    </ui-media>
    <ui-content>…</ui-content>
  </cq-box>
</ui-card>
```

`nav` turns the frame into a scroll-snap carousel, and the controls are *native* CSS:
`::scroll-button()` for the arrows, `::scroll-marker` for the dots.

![A carousel exploded: the slides in a row behind the frame, the frame as the scrollport, and the control layer on top](assets/media-layers/layers-only/03-carousel-layers.webp)

```css
ui-media:where([media*="nav"]) {
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  > :not(ui-chip, ui-save, ui-sticker, …) { scroll-snap-align: start; }
}
```

The `:not()` list is how furniture stays furniture: a chip is a child of the frame, but it's
not a slide. That list is mirrored in JavaScript for the parts that need it, and a lint fails
the build if the two drift.

`arw()` styles and places the arrows, `mrk()` the markers — on the same nine cells, of course —
and there are pills, thumbnails, bars, labels and a vertical rail:

![Nine carousel control styles: arrows and markers in different shapes and positions](assets/media-layers/layers-only/04-carousel-controls.webp)

> **The `::scroll-button()` keyword names the action, not the location.** `inline-end` means
> "next" in both directions. My first version used physical `left`/`right` — and for months,
> in Arabic, the back button was labelled "Next". Now the labels are correct by construction.

Safari doesn't have `::scroll-marker` or `::scroll-button()` yet. A small polyfill injects real
`<button>` controls and styles them from the *same* tokens, so the two engines look the same.
Without it, the carousel is still a perfectly good swipeable scroller.

`loop` and `auto(4s)` (autoplay) are progressive enhancement — a few lines of JavaScript that
do nothing if they're not loaded.

**Staggered slides.** Add `stagger`, and each slide's text cascades in as the slide snaps into
view. Every slide is a `scroll-state` container, and its children wait in their start state
until `@container scroll-state(snapped: inline)` says the slide has arrived. It's a transition,
not a scroll-linked animation, so it plays the same on a swipe, an arrow click or autoplay.
`ani(lft)`, `ani(zom)`, `ani(blr)` and friends pick the effect.

A slide can hold a whole grid of cards, too — a `<lay-out>` per page. Then `crd()` cascades the
*cards*, and `ani()` the text inside each card, continuing from the card's position. And
`pages` handles phones: below 540px, where three columns would stack into one tall slide, each
page dissolves with `display: contents`, and every card becomes its own slide, with its own dot.

### Fixed furniture

On a carousel, a "Sale" chip belongs to the *product*, not to one slide. The `fixed` token pins
frame-level furniture over the scrolling slides with anchor positioning:

![A carousel with its slides scrolling underneath, and the chip, sticker and heart pinned on a fixed plane above](assets/media-layers/layers-only/06-fixed-furniture.webp)

Per-slide furniture? Nest a `<ui-media>` as the slide. Frames nest.

### The collage — a layout inside a frame

Here's a fun one. What happens if the child of a frame is a `<lay-out>`?

```html
<ui-media>
  <lay-out xs="grid(3a) cg(2xs) rg(2xs)">
    <ui-media media="asr(1/1)"><img …></ui-media>
    <ui-media media="asr(1/1)"><img …></ui-media>
    <ui-media media="asr(2/1)"><img …></ui-media>
  </lay-out>
</ui-media>
```

![A collage: an outer frame holding a lay-out grid of smaller frames](assets/media-layers/layers-only/07-collage.webp)

A collage. There are *no new tokens* for it — it's the layout system's breakpoint attributes
(with hairline `2xs` gaps) and ordinary `media=` on the tiles. Two properties make it work:

```css
:where(ui-media:has(> lay-out)) { min-block-size: 0; }
```

The frame drops its 12.5rem floor so it sizes to the grid. And `--layout-w` is registered with
`inherits: false`, so a nested layout never picks up a `bleed` ancestor's full-viewport width.

Add `nav` to the outer frame, and each `<lay-out>` becomes a slide — a collage carousel, in
pure CSS:

![A collage carousel: three collage grids side by side as slides behind the frame](assets/media-layers/layers-only/08-collage-carousel.webp)

### The lightbox — the same frame, promoted

Every lightbox I've built before *copied* the images into a modal. This one doesn't:

```html
<ui-media popover id="gallery" media="nav mrk(tmb)">
  …slides…
  <ui-lightbox commandfor="gallery" command="toggle-popover"></ui-lightbox>
</ui-media>
```

![The same gallery frame lifted out of the card into the top layer, full-screen, with thumbnails](assets/media-layers/layers-only/09-lightbox.webp)

So what happens? The frame *is* a popover. The button toggles it, and the browser moves the
*existing* frame into the top layer, full-screen. No DOM changes, no duplicated images, no
`z-index` wars, no containment traps.

But wait — a popover is hidden by default. How is the frame visible in the card? Author
styles beat the UA popover sheet, so the frame's own `display: grid` keeps it on the page while
closed. Never "restore" `display` in a reset!

Open-state tokens (`open:grid(3c)`, a thumbnail grid) and a `media-open=` attribute, which
switches the carousel controls to a different style while open, complete the picture. A small,
optional script adds the rest: `inert` on the page, back-button close, and jumping from a
grid tile to its slide.

### Video

Drop a `<video>` in the frame and `vid()` adds the controls — play, mute, picture-in-picture —
as furniture, on the same grid:

![A video frame with its control furniture exploded above it](assets/media-layers/layers-only/10-video.webp)

---

## Part 8: `<ui-reveal>` — the second host

One more host, built on the same engine: a card that *opens*.

```html
<ui-reveal variant="flp(rgt)">
  <details>
    <summary><!-- the card face: ui-media + ui-content --></summary>
    <!-- the back -->
  </details>
</ui-reveal>
```

It's a native `<details>` — so it's keyboard-accessible and works without JavaScript — and the
`<summary>` takes the place of `<cq-box>` as the grid. That's the `:is(cq-box, summary)` in every
host-arm selector we've seen. All three languages work as-is; `<ui-reveal>` adds four reveal
animations (`exp`, `flp()`, `sld()`, `grw()`), a full-card trigger and an expand-to-popup mode.

---

## Part 9: The boring-but-important bits

**Direction.** Every position is logical: the nine cells, the arrangements, the overlay, the
carousel controls. There's a demo page that puts `dir="ltr"` and `dir="rtl"` side by side, and
an `s` cell must swap edges between them. Before it existed, the carousel arrows were physical
for months — nothing else caught it.

**Accessibility.** `reading-order` keeps reversed arrangements in sync with focus order. Icon
markers carry an empty alt text (`content: var(--icon) / ""`) so a private-use glyph is never
announced. Overlaid text gets a scrim *and* a shadow. Every colour pair is checked for WCAG AA,
and every demo page ships at Lighthouse accessibility 100.

**Zero specificity.** Everything is `:where()`, in `@layer bs-component`. Your CSS wins.

**Browser support.** Chrome 150+ and Safari 26.5+. Safari lacks typed `attr()` (polyfilled)
and the native carousel controls (polyfilled); the card works without JavaScript in both.

**Tokens are data.** Every token in the three languages lives in one manifest,
`tokens.json`. The reference docs and the CMS editor's dropdowns
are generated from it — and a lint checks the manifest against the CSS in both directions, so a
token can't exist in one and not the other.

---

## Conclusion

We started with a picture in a box. We ended up with:

- a media frame configured by one attribute, with furniture on a nine-cell logical grid,
- a content area with parts instead of tags and a type scale that measures the card,
- a host whose arrangement is a single custom property, with `reading-order` keeping it honest,
- container-query tiers so a card responds to *its own* width,
- overlays, themes, carousels, collages, a lightbox that moves the real frame, and video,
- and a second host, `<ui-reveal>`, that opens on the same engine.

One card. Three attributes. Every card on that front page.

## Demos

Every part has a demo page. Start at the index:
[v4.browser.style/ui/card](https://v4.browser.style/ui/card/). The reference docs live in
[`ui/card/docs/`](./).

<!-- TODO: CodePen embed — one card with variant="col md:row lg:spl(2/1)" in a resizable container -->

---

Thanks for reading!
