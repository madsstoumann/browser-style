# Layouts from scratch: one element, sixty arrangements, and a grid that morphs

> **Draft.** Long-form article on the browser.style layout system, written in the
> "start from the basics, then layer on" format. Images are the layers-only renders in
> [`assets/layout-layers/layers-only/`](assets/layout-layers/layers-only/), with captioned
> versions one folder up. Demo links point at the live v4 site.

---

Most websites are built from the same building block, over and over: a **section** with a
handful of **items** in a grid. Three news stories. A product row. A hero with two teasers
next to it. A gallery.

I've built that block more times than I can count — first with floats, then with flexbox,
then with a `.grid--3-col` class, then with a `.grid--3-col.grid--md-2-col.grid--featured`
class soup that nobody on the team dared to touch.

And every time, the same thing nagged me: *the arrangement is the interesting part*, and
it was the part that was hardest to express. Going from two columns on a tablet to a bento
box on a desktop meant a new class, a new set of `:nth-child` rules, and a prayer that the
mobile version didn't inherit a stray `grid-column: span 2`.

So I built something else. One element, `<lay-out>`, where the arrangement is described
with attributes — one per breakpoint — and where each breakpoint can hold a *completely
different design*:

```html
<lay-out md="columns(2)" lg="bento(8a)" xl="mosaic(scatter)">
  <!-- eight items -->
</lay-out>
```

*"From medium screens, two columns; from large, the bento pattern called 8a; from extra
large, a scattered mosaic."*

In this article we'll build it up from nothing: a plain CSS grid, then a custom element,
then breakpoint attributes, named layouts, patterns, spacing, full-bleed bands, a build
step — and finally we'll make the whole thing *move*, with scroll-driven animations,
staggered items and pinned scroll scenes. No JavaScript is needed for any of the layout or
animation — just one tiny polyfill for Safari.

It's a long one. Grab a coffee. Ready? Let's get started.

---

## Part 1: The building block

### A section, a grid, its items

Before we write any CSS, let's agree on what a "section" actually *is*. Pull it apart, and
there are four layers:

![The anatomy of a lay-out: a section band at the back, then a padding box, then grid tracks and gaps, then six image items on top](assets/layout-layers/layers-only/L01-anatomy.webp)

1. **The section** — the band itself. It can be full-width, have a colour, or be boxed in.
2. **Spacing** — padding inside the band, margins around it.
3. **Grid tracks and gaps** — the columns and rows, and the space between them.
4. **The items** — cards, images, text, or another layout.

Every one of those layers will end up as an *attribute* on one element. But first, the
simplest possible version.

### A plain grid

```html
<section class="grid">
  <article>One</article>
  <article>Two</article>
  <article>Three</article>
</section>
```

```css
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}
```

Not much to see yet — three equal columns. But there's already a bug hiding in there:
`1fr` is really `minmax(auto, 1fr)`, so one item with a long, unbreakable word (a URL, a
German compound noun) pushes *its* column wider than the others. Let's fix that first,
because we'll want it everywhere:

```css
.grid {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}
```

Now the columns are *truly* equal. Every `columns(N)` layout we build later uses
`minmax(0, 1fr)`, for exactly this reason.

### From a class to an element

Classes describe *what something looks like*. I wanted an element that describes *what it
is*: a layout. Custom elements don't have to be registered to be styled — the browser
treats an unknown element with a hyphen as a perfectly valid, unstyled inline element. So:

```html
<lay-out>
  <article>One</article>
  <article>Two</article>
  <article>Three</article>
</lay-out>
```

```css
lay-out {
  display: grid;
  grid-template-columns: var(--layout-gtc, 1fr);
  grid-template-rows: var(--layout-gtr, auto);
}
lay-out > * {
  grid-area: var(--layout-ga, auto);
}
```

So what's going on? The element itself never hard-codes a column count. It *reads* two
custom properties — `--layout-gtc` (grid-template-columns) and `--layout-gtr`
(grid-template-rows) — and each child reads `--layout-ga` (its grid-area). Without anything
setting them, a `<lay-out>` is a one-column grid, which is exactly what we want on a phone.

That indirection is the whole trick. Everything from here on is about *setting three custom
properties* in clever ways.

---

## Part 2: Breakpoints as attributes

### One attribute per breakpoint

Here's the shape I wanted to write:

```html
<lay-out md="columns(2)" lg="columns(3)">
```

Six breakpoint attributes, named like the T-shirt sizes everybody already uses:

| Attribute | From | Typical device |
|---|---|---|
| `xs` | 0 (always) | Every phone |
| `sm` | 380px | Larger phones |
| `md` | 540px | Small tablets, phones in landscape |
| `lg` | 720px | Tablets, small laptops |
| `xl` | 920px | Laptops |
| `xxl` | 1140px | Desktops |

And the CSS is — surprisingly — just attribute selectors inside media queries:

```css
@media (min-width: 540px) {
  lay-out[md*="columns(2)"] {
    --layout-gtc: minmax(0, 1fr) minmax(0, 1fr);
  }
}
@media (min-width: 720px) {
  lay-out[lg*="columns(3)"] {
    --layout-gtc: minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1fr);
  }
}
```

Cool! That's mobile-first and cumulative for free: `md="columns(2)"` alone means two
columns at 540px *and every width above it*, until a larger breakpoint names something
else.

Why `*=` (substring) and not `~=` (whole word)? Because the attribute will soon hold more
than one token — `lg="columns(3) cg(2) pb(3)"` — and the layout token can sit anywhere in
that string.

### Cascade layers, so the bigger breakpoint always wins

There's a subtle problem with the CSS above. Both rules have the same specificity, so
"later wins" decides — and later is a fragile thing to depend on once you have hundreds of
rules. Cascade layers solve it once and for all:

```css
@layer layout.base, layout.reset, layout.animations,
       layout.xs, layout.sm, layout.md, layout.lg, layout.xl, layout.xxl;
```

Every breakpoint's rules live in their own layer, declared in order, so `layout.lg`
*always* beats `layout.md` — whatever order the rules end up in the file. And because it's
all layered, *your* unlayered CSS beats all of it, without a single `!important`.

### A different design at every breakpoint

Here's where it gets interesting. Most responsive grids change one thing as the screen
grows: the number of columns. That works for a list of equal items. It works less well for
a front page.

So each breakpoint attribute can hold a *completely different layout*, and the same
children flow into it:

```html
<lay-out md="grid(3a)" lg="bento(6a)">
  <!-- six items -->
</lay-out>
```

![The same six children three times: one column with no attribute, grid(3a) at md, bento(6a) at lg](assets/layout-layers/layers-only/L02-breakpoints.webp)

1. **No attribute** — one readable column.
2. **`md="grid(3a)"`** — two small items, then one wide.
3. **`lg="bento(6a)"`** — a bento box with a clear lead item.

Nothing in the markup changed between those three. The phone gets a phone design, the
tablet gets a tablet design, the desktop gets a desktop design — and the *reading order*
(the HTML order, which is also the screen-reader order) stays the same in all three.

---

## Part 3: Named layouts

### Columns

`columns(1)` to `columns(6)` are the simplest family. Each one sets the template *and* a
small private property:

```css
lay-out[lg*="columns(3)"] {
  --layout-gtc: minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1fr);
  --_ci: 3;
}
```

`--_ci` is the "column items" count. The grid doesn't need it, but the *carousel* does —
we'll get to that. Remember it.

### Patterns: placing individual children

A pattern is a layout where some children are bigger than others. `grid(3a)` is "two small
items, one wide item below" — and that's *one* rule:

```css
lay-out[lg*="grid(3a)"] {
  --layout-gtc: 1fr 1fr;
}
lay-out[lg*="grid(3a)"] > *:nth-child(3n+3) {
  --layout-ga: auto / span 2;
}
```

Every third child spans both columns. Because it's `3n+3`, the pattern *repeats*: six items
give two rounds, nine give three. Patterns that make sense to repeat are marked
`repeatable` — more on that when we get to the config.

A bento box is the same idea with more cells. `bento(6a)` uses a 10×5 grid and gives every
child its own span:

```css
lay-out[lg*="bento(6a)"] {
  --layout-gtc: repeat(10, 1fr);
  --layout-gtr: repeat(5, 1fr);
}
lay-out[lg*="bento(6a)"] > *:nth-child(6n+1) { --layout-ga: span 2 / span 3; }
lay-out[lg*="bento(6a)"] > *:nth-child(6n+2) { --layout-ga: span 4 / span 4; }
lay-out[lg*="bento(6a)"] > *:nth-child(6n+3) { --layout-ga: span 3 / span 3; }
lay-out[lg*="bento(6a)"] > *:nth-child(6n+4) { --layout-ga: span 3 / span 3; }
lay-out[lg*="bento(6a)"] > *:nth-child(6n+5) { --layout-ga: span 2 / span 3; }
lay-out[lg*="bento(6a)"] > *:nth-child(6n+6) { --layout-ga: span 1 / span 4; }
lay-out[lg*="bento(6a)"] > *:nth-child(n+7)  { display: none; }
```

So what happened here? A bento box is *designed* for exactly six items — the 10×5 grid has
no room for a seventh. Rather than letting extra items fall into a broken row, they're
hidden. That's a deliberate trade-off: bento layouts are for curated slots (a front page,
a feature row), and `columns()`/`grid()` are for lists of any length.

The base grid adds one more line that makes all of these work: `grid-auto-flow: dense`.
Spans leave holes, and `dense` lets later items backfill them.

### The reset — the bug I didn't see coming

Now combine two patterns:

```html
<lay-out md="grid(3a)" lg="columns(3)">
```

At `md`, child 3 gets `--layout-ga: auto / span 2`. At `lg`, `columns(3)` doesn't *say*
anything about child 3 — so it keeps the span. Hmm, not good. Child 3 is now two columns
wide in a three-column grid.

The fix is a small reset at the top of each breakpoint layer, which only fires when that
breakpoint names a *new* layout:

```css
@layer layout.lg {
  lay-out:is([lg*="bento("], [lg*="columns("], [lg*="grid("], …) > * {
    --layout-ga: auto;
  }
}
```

Two details made this work properly:

- **It's scoped to layout families.** `lg="cg(2)"` (spacing only) keeps the `md` layout
  *and* its placements. The reset only happens when the larger breakpoint names a new
  layout.
- **It's `auto`, not `initial`.** The child's `grid-area` reads
  `var(--layout-ga, auto)`, so either would work — but `auto` reads better in DevTools.

### Morphing: from columns to bento to mosaic

Now we have all the pieces for the thing I really wanted: a section that *changes
character* as the screen grows. Eight items, three designs:

```html
<lay-out md="columns(2)" lg="bento(8a)" xl="mosaic(scatter)">
  <!-- eight items -->
</lay-out>
```

![The same eight items as columns(2), bento(8a) and mosaic(scatter), with dotted lines tracing items 1, 4 and 7 from one board to the next](assets/layout-layers/layers-only/L03-morph.webp)

The dotted lines follow items 1, 4 and 7 through the three layouts. Item 1 goes from
top-left, to a small cell, to the biggest tile in the mosaic. Item 7 goes from the bottom
row to a corner.

`mosaic(scatter)` is the most fun of the bunch. It's a 12×12 grid where items are placed
with *explicit* line numbers — and they're allowed to overlap:

```css
lay-out[xl*="mosaic(scatter)"] {
  --layout-gtc: repeat(12, 1fr);
  --layout-gtr: repeat(12, 1fr);
}
lay-out[xl*="mosaic(scatter)"] > *:nth-child(8n+1) { --layout-ga: 1 / 1 / 7 / 7; }
lay-out[xl*="mosaic(scatter)"] > *:nth-child(8n+2) { --layout-ga: 5 / 5 / 11 / 11; }
lay-out[xl*="mosaic(scatter)"] > *:nth-child(8n+3) { --layout-ga: 9 / 3 / 13 / 7; }
/* … five more */
```

Item 2 (`5 / 5 / 11 / 11`) overlaps item 1 (`1 / 1 / 7 / 7`) by two rows and two
columns. That's the "scatter". Grid areas are allowed to overlap — later children are
simply painted on top.

Mosaics only ship at `xl`. At smaller widths, the overlap eats too much of each image, so
the build doesn't generate them there — and the configuration decides that, as we'll see
later.

> **What about animating the morph itself?** Today the switch is instant, at the
> breakpoint. CSS can only transition grid tracks when the *number* of tracks stays the
> same, so `1fr 1fr` → `repeat(12, 1fr)` can't animate on its own. The View Transitions
> API *can* morph between two arbitrary layouts — capture, swap, animate — and
> [`grid.animations.proposal.md`](grid.animations.proposal.md) sketches how that could
> work with `view-transition-name` per item and a tiny `matchMedia` listener. It's a
> proposal, not something that ships yet. Resizing a browser window is mostly a developer
> pastime, after all — rotating a tablet is the real-world case.

### Twelve families

Columns, patterns and mosaics are three of twelve families. Every layout token has the form
`family(variant)`:

![One variant of each of the twelve layout families: columns, ratio, grid, asymmetrical, bento, lanes, mosaic, stack, conveyor, tilt, circle and auto](assets/layout-layers/layers-only/L04-families.webp)

| Family | Variants | Use it for |
|---|---|---|
| `columns()` | `1`–`6` | Equal columns |
| `ratio()` | `25:75` `33:66` `66:33` `25:50:25` … | Fixed proportions, like a sidebar and main column |
| `grid()` | 19 (`3a`–`6b`) | Small patterns with one or two wide or tall items |
| `asym()` | `l-r` `tl-br` `bl-tr` … | Two or three items offset against each other |
| `bento()` | 10 (`4a`–`9b`) | Fixed patterns with a lead item |
| `lanes()` | `auto` `2`–`6` | Masonry |
| `mosaic()` | `photo` `scatter` `hex` `pinwheel` `cornerstone` | Editorial and gallery arrangements |
| `stack()` | `layers` `pin` `reveal` `seq` `deck` `pan` `depth` | Layers on top of each other, and scroll scenes |
| `circle()` | `ring` `hub` | Items around a circle, like a clock face |
| `conveyor()` | `tl-br` `br-tl` `bl-tr` `tr-bl`, plus `flow` | Items gliding along a diagonal while you scroll |
| `auto()` | `fit` `fill` | As many columns as fit — no breakpoints needed |

A few of them deserve a closer look, because they each needed a different trick.

**`lanes()` — masonry in two engines.** Safari 26 ships native masonry as
`display: grid-lanes`. Chromium has no masonry syntax at all yet. So there are two
`@supports` arms, and they *must* agree on the number of lanes:

```css
@supports (display: grid-lanes) {
  lay-out:where([lg*="lanes("]) {
    display: grid-lanes;
    grid-template-columns: var(--layout-gtc, repeat(var(--_ci, 4), 1fr));
    & > * { min-inline-size: 0; }
  }
}
@supports not (display: grid-lanes) {
  lay-out:where([lg*="lanes("]) {
    column-count: var(--_ci, 4);
    display: block;
    & > * { break-inside: avoid; display: block; }
  }
}
```

There's our friend `--_ci` again — the column count, shared by both arms. And
`min-inline-size: 0`? Without it, an item with an `aspect-ratio` transfers its minimum
*height* into a minimum *width* and overflows its lane. Plain `display: grid` does the
same, so this isn't a masonry quirk — it's grid hygiene I'd simply never needed before.

`lanes(auto)` was trickier: `repeat(auto-fill, minmax(10rem, 1fr))` in Safari, and a
`column-count` that has to *calculate* the same number in Chrome:

```css
column-count: round(down,
  (min(var(--layout-bleed-mw), 100cqi - 2 * var(--layout-mi)) + var(--_gap))
  / (var(--layout-lanes-min, 10rem) + var(--_gap)), 1);
```

That's *n = ⌊(W + gap) / (min + gap)⌋* — the same maths `auto-fill` does internally,
because `auto-fill` counts *n − 1* gaps. My first version forgot the gaps, and gave four
lanes where Safari gave five. Phew!

**`circle()` — trigonometry in a grid.** Items sit around a circle like the numbers on a
clock: item 1 at 12 o'clock, the rest clockwise. Each item's angle is
*360° / n × (i − 1)*, and its position is *(sin θ, −cos θ)* scaled to the radius. CSS has
`sin()`, `cos()` and — the new bit — `sibling-index()` and `sibling-count()`, so every
child can calculate its own angle without a single `:nth-child`. The item size comes from
the chord between two neighbours, *2r · sin(π / n)*, so neighbours never overlap — more
items, smaller items.

**`auto()` — the one with no breakpoints.** `auto(fit)` and `auto(fill)` are CSS grid's own
`repeat(auto-fit, minmax(min(7.5rem, 100%), 1fr))` and `auto-fill`. They only differ when
there are fewer items than columns: `fit` collapses the empty tracks, `fill` keeps them.

Every family has a demo page with all its variants:
[columns](https://v4.browser.style/layout/dist/columns.html) ·
[ratio](https://v4.browser.style/layout/dist/ratios.html) ·
[grid](https://v4.browser.style/layout/dist/grid.html) ·
[asym](https://v4.browser.style/layout/dist/asymmetrical.html) ·
[bento](https://v4.browser.style/layout/dist/bento.html) ·
[lanes](https://v4.browser.style/layout/dist/lanes.html) ·
[mosaic](https://v4.browser.style/layout/dist/mosaic.html) ·
[stack](https://v4.browser.style/layout/dist/stack.html) ·
[circle](https://v4.browser.style/layout/dist/circle.html) ·
[auto](https://v4.browser.style/layout/dist/autofit.html).

### Subgrid — lining up the rows *inside* the items

Here's a problem every card grid has. Three cards, each with an image, a title and a meta
line. One title wraps onto three lines, and its meta line drops lower than its neighbours':

![Three cards; the middle card's meta line sits lower than the others](assets/subgrid-off.jpg)

The cards are grid items, but their *insides* aren't. Each card is its own little stack, and
doesn't know how tall the title next door is. CSS has the answer: `grid-template-rows:
subgrid` lets an item borrow its parent's rows. So I made it a breakpoint token:

```html
<lay-out md="columns(3) subgrid" subgrid="3">
```

Why a token *and* an attribute? Because they answer two different questions. The token says
*from which breakpoint* — subgrid only makes sense when the cards sit side by side, so on a
phone, where they stack, there's nothing to line up. The `subgrid="3"` attribute says *how
many rows* each card spans: image, title, meta. That number doesn't change with the
viewport, so it's one value:

```css
@layer layout.md {
  lay-out[md~="subgrid"] {
    --_subgrid: on;
    --_sg: attr(subgrid type(<integer>), 1);
    grid-template-rows: repeat(var(--_sg), auto);
  }
}
@container style(--_subgrid: on) {
  lay-out > :not(lay-out) {
    container-type: normal;
    display: grid;
    grid-row: span var(--_sg, 1);
    grid-template-rows: subgrid;
  }
}
```

The breakpoint layer only flips a flag. The rule that does the work is written *once*, behind
a container style query, so it costs nothing per breakpoint. And now every title shares one
row, as tall as the longest title:

![The same three cards; all meta lines line up](assets/subgrid-cards.jpg)

There's a catch with real cards, though. Subgrid only reaches the *direct* children of the
grid, and a `<ui-card>` keeps its title two wrappers deep, inside `<cq-box>` and
`<ui-content>`. Every wrapper breaks the chain. So the card has a `sub` variant that dissolves
the wrappers with `display: contents` — but only while the layout's flag is on:

```html
<ui-card variant="col sub" media="asr(16/9)">
```

`sub` names no breakpoint. It *follows* the layout: move the token from `md` to `xl`, and
the cards follow without a single change. Nice!

Like every breakpoint token, subgrid is a one-way street: once a breakpoint turns it on, the
larger ones keep it.

**`items(fill)` — the first card sets the height.** A related problem: a wide card next to
two narrow ones, all with different image ratios. `lg="ratio(50:25:25) items(fill)"` lets the
first card set the row height, and the cards after it drop their image ratio and let the
image fill whatever the row leaves after their text:

![A wide card next to two narrow ones; all three images end on the same line](assets/items-fill.jpg)

The other `items()` values — `start`, `center`, `end`, `stretch` — are plain `align-items`,
and can change at every breakpoint.

---

## Part 4: Spacing, bands and widths

### Spacing on the same attributes

Spacing changes with the screen too, so it lives in the *same* breakpoint attributes:

```html
<lay-out xs="p(1)" lg="columns(4) p(4) cg(2) rg(3)">
```

*"One unit of padding everywhere; from 720px, four columns, four units of padding, a
two-unit column gap and a three-unit row gap."*

| Token | Sets |
|---|---|
| `p()` `pi()` `pb()` `pbs()` `pbe()` | Padding: all sides, inline, block, block-start, block-end |
| `mbs()` `mbe()` | Margin above and below |
| `cg()` `rg()` | Column gap and row gap |

Every value is a *multiplier* of one unit:

```css
lay-out {
  --layout-space-unit: 1rem;
  --layout-colmg: 1;
  --layout-rg: 1;
  column-gap: calc(var(--layout-colmg) * var(--layout-space-unit));
  row-gap: calc(var(--layout-rg) * var(--layout-space-unit));
}
lay-out[lg*="cg(2)"] { --layout-colmg: 2; }
```

Why multipliers? Because then *one* property — `--layout-space-unit` — scales all of a
section's spacing at once. A compact sidebar? Set the unit to `0.5rem`.

The scale has two spellings of one vocabulary: whole numbers (`0`, `0.75`, `1`–`4`) and
words for the small end that numbers can't reach nicely — `3xs` (1px), `2xs` (2px), `xs`
(4px), `sm` (8px), up to `2xl` (48px). They mix freely: `cg(2xs) pb(3)`.

And all of it is *logical*: `pi()` is padding-inline, `pbs()` is padding-block-start, so a
right-to-left page needs no extra rules.

**Hairlines** are a nice side effect. Close the gaps to `2xs` and give the section a dark
background — the background shows through as 2px dividing lines. For *real* lines, there's
`gap-decorations="cols rows"`, built on CSS gap decorations (`column-rule` for grids, and
the new `row-rule`), with a fallback sheet for Safari.

### Bleed: full-width bands — the `border-image` trick

The layout system centres the page in a content column (1024px by default). But some
sections want their *background* to run edge to edge while the content stays aligned.
That's `bleed`:

```html
<lay-out bleed md="columns(2)" style="--layout-bg: #ebeffa">
```

The obvious way is a negative margin and matching padding. The less obvious way — and the
one I ended up with — paints the background *outside the box*:

```css
lay-out[bleed] {
  --_pi: calc((100dvi - var(--layout-bleed-mw)) / 2);
  background-color: transparent;
  border-image: conic-gradient(var(--layout-bg) 0 0) fill 0 // 0 100dvi;
  margin-inline: min(-1 * var(--layout-mi), var(--layout-bleed-mw) / 2 - 50dvi);
}
```

Let's break this down:

- `conic-gradient(color 0 0)` is a solid colour as an *image*.
- `fill` paints it in the middle of the border-image, behind the content.
- `0 // 0 100dvi` — the *outset* — extends the image 100dvi to each side, way past the
  element.

The section's box stays where it is; only its *painting* leaks out to the viewport edges.

`bleed="0"` drops the inner alignment so the *items* run edge to edge too (heroes, scroll
scenes), and `bleed="25"` pushes the content 25% off-centre — a positive number adds to the
start side and takes from the end side:

```css
lay-out[bleed]:not([bleed="0"]) {
  --_s: calc(1 + (var(--layout-bleed) / 100));
  --_e: calc(1 - (var(--layout-bleed) / 100));
  padding-inline:
    max(calc(var(--layout-pi) * var(--layout-space-unit)), var(--_pi) * var(--_s))
    max(calc(var(--layout-pi) * var(--layout-space-unit)), var(--_pi) * var(--_e));
}
```

And `--layout-bleed`? That's read straight from the attribute with **typed `attr()`**:

```css
lay-out {
  --layout-bleed: attr(bleed type(<number>), 0);
}
```

Nice! Except — and this is the first of a few Safari stories — Safari 26.5 doesn't support
typed `attr()`. It's not a wrong value, it's a *missing* one: a custom property happily
stores the literal text `attr(bleed type(<number>), 0)`, so the `var()` fallback never
fires, and the *consuming* property dies at computed-value time. The fix is a tiny
polyfill that feature-detects on a real computed value and writes the attributes into
custom properties instead:

```html
<script type="module" src="/layout/polyfills/attr-fallback.js"></script>
```

It does nothing in Chrome.

> **One sharp edge.** The page column centres on `50cqw` (container units, which exclude a
> space-taking scrollbar), and bleed uses `100dvi` (viewport units, which include it). Under
> overlay scrollbars they agree. Under "Show scroll bars: Always" they differ by the
> scrollbar width, and a 15px horizontal scrollbar appears. The fix is
> `html:has(lay-out[bleed]) { overflow-x: clip }` — `clip`, *not* `hidden`, because
> `hidden` creates a scroll container and silently breaks `position: sticky` and every
> scroll-driven timeline further down this article.

### Width

`width="sm"` (or `xs` … `xxl`) caps the content width and centres it. With `bleed`, it sets
the content width *inside* the band, which can be wider than the page column — handy for a
gallery that needs more room than the text around it.

### Themes and section headers

`theme="green-100"` colours a section from the shared palette (ten hues plus `accent`,
steps 50–950), and looks like `dark`, `border`, `glass` change how it's applied. It's the
same `theme=` attribute that cards and chips use, so a dark section can hold light cards.

And `<lay-out-group>` wraps a header — an eyebrow, a headline, an intro, a "see all" link —
together with the grid, so every layout pattern keeps its item placement:

```html
<lay-out-group bleed theme="green-100" xs="pb(3)">
  <ui-content>
    <small data-part="eyebrow">Trusted to grow responsibly</small>
    <h2 data-part="headline">Sustainability across the business</h2>
  </ui-content>
  <lay-out md="columns(2)" lg="grid(3a)">…</lay-out>
</lay-out-group>
```

The header has two other arrangements: `content="hdr(ctr)"` stacks and centres it, and
`content="hdr(spl)"` puts the title in the first half and the text and link in the second.

---

## Part 5: Generating the CSS

### Layouts as JSON

Sixty-plus layouts × six breakpoints × a spacing scale is a *lot* of CSS. Nobody should
write that by hand — so nobody does. Each family is a JSON file:

```json
{
  "id": "3a",
  "description": "2 small items in top row and 1 large item spanning horizontally at bottom",
  "columns": "1fr 1fr",
  "items": 3,
  "repeatable": true,
  "srcset": "50%,50%,100%",
  "rules": [
    { "selector": "*:nth-child(3n+3)", "properties": { "--layout-ga": "auto / span 2" } }
  ]
}
```

A small builder turns these into the rules you saw above, at the breakpoints a config file
asks for:

```json
"breakpoints": {
  "xs": { "type": "@media", "srcsetMin": "240px", "layouts": ["stack"] },
  "md": { "type": "@media", "min": "540px", "layouts": ["columns", { "grid": ["grid(3a)"] }] },
  "lg": { "type": "@media", "min": "720px", "layouts": [{ "bento": ["bento(6a)"] }] }
}
```

The same JSON drives three more things:

- **Icons.** Each variant has an `icon` array of boxes, and the builder draws the little
  SVG pictograms you see on the demo pages and in the CMS editors.
- **Responsive images.** `"srcset": "50%,50%,100%"` says how wide each child is. From the
  breakpoint attributes, `generateSrcsets()` writes a compact `srcsets="540:50%;720:50%,50%,100%@1024"`,
  and `calculateSizes()` turns that into the `sizes` attribute for each child's `<img>` —
  `(min-width: 720px) min(50vw, 512px), …` — on the server, so the browser picks the right
  file before it has laid out a single box.
- **The demo pages** themselves.

### Trimming — and catching typos

The default build includes everything, which is right for the demos and wrong for a real
site. A config that lists only what a site uses is about a third of the size (17 KB
instead of 49 KB minified on a 30-section test page) and renders no slower.

The catch: a token that isn't in your build isn't an error. `lg="cg(2)"` on a build without
`lg` spacing simply *does nothing*. So the builder has a `--check` mode that reads your
pages (or a JSON export from a CMS) and lists every token the build has no rule for:

```
⚠ xl="grid(3c)" is used 1× but not in this build: it does nothing in the browser
    ./pages/index.html
```

It exits with code 1, so it runs in CI.

---

## Part 6: Making it move

So far everything has been static. Now for the fun part. Every animation in this section is
pure CSS — scroll-driven animations, with one optional JavaScript-free upgrade to
scroll-*triggered* ones.

### Two attributes

```html
<lay-out animate-self="fade-up()" lg="grid(3a)">       <!-- the section, as one block -->
<lay-out animate="fade-up()" lg="columns(3)">          <!-- each child -->
```

The animation engine lives in `@browser.style/base`, not in the layout package, so it works
on *any* element. The keyframes are ordinary:

```css
@keyframes fade-up {
  0%   { opacity: 0; translate: 0 var(--_ty); }
  100% { opacity: 1; translate: 0; }
}
```

`--_ty` is `110px × --animate-mult`, and the number in the brackets is that multiplier:
`fade-up(2)` travels twice as far. Every effect only touches `opacity` and `transform`
properties (`translate`, `scale`, `rotate`), which the browser can composite without
re-running layout.

The attribute picks the keyframe by setting a custom property:

```css
[animate-self*="fade-up("], [animate*="fade-up("] > * { --_animn: fade-up; }
```

### Scroll progress, frame by frame

Here's the core of `animate`:

```css
[animate] > * {
  animation-name: var(--_animn);
  animation-fill-mode: backwards;
  animation-timeline: view();
  animation-range: entry 0% cover 30%;
}
```

`animation-timeline: view()` ties the animation to the element's *own* journey through the
viewport, instead of to time. The range says where it plays: from the moment the item's top
edge *enters* at the bottom of the screen (`entry 0%`), until the item has covered 30% of
its trip (`cover 30%`) — roughly when its top edge is a third of the way up.

Freeze a row at four points of the scroll, and this is what you see:

![The same row of three items at four points of the scroll: invisible at the start, fading in and rising, almost there, and in place](assets/layout-layers/layers-only/L05-animate.webp)

1. **`cover 0%`** — the row has just entered. Everything is at the first keyframe.
2. **Entering** — item 1 is ahead of items 2 and 3.
3. **Rising** — item 3 is still catching up.
4. **In place** — every item has reached its last keyframe.

Because it's scrubbed, scrolling *back* plays it backwards. And because it's not on a
clock, there's no `IntersectionObserver`, no class toggling and no layout thrashing — the
browser does all of it.

The speed words change the end of the range: `slow` ends at `cover 40%`, `very-slow` at
`cover 50%` (the item is centred), `fast` at `cover 20%`.

### Stagger: one offset per item

Wait — why is item 1 ahead of item 2 in the frames above? They're in the same row, so they
enter the viewport at the same moment, and their `view()` timelines should be identical.

That's the stagger. Each item gets its own view timeline, with an *inset* that grows with
its position:

```css
[animate] > * {
  --_anim-n: 0;
  --_anim-o: calc(var(--_anim-n) * var(--animate-step)); /* step: 6% */
  animation-timeline: view(block var(--_anim-o) var(--_anim-o));
}
[animate] > :nth-child(2)   { --_anim-n: 1; }
[animate] > :nth-child(n+3) { --_anim-n: 2; }
```

`view(block 6% 6%)` shrinks the "viewport" the timeline measures against by 6% at the top
and bottom — so for that item, the animation starts a little *later* in the scroll. Item 2
is 6% behind item 1, item 3 is 12% behind.

![A stagger timeline with six offset bars on the left, and a bento grid caught mid-stagger on the right: items 1–3 in place, 4 arriving, 5 and 6 still faint](assets/layout-layers/layers-only/L06-stagger.webp)

So what happened to items 4, 5 and 6? The cascade index is *capped at the third*. Items
further down the page are in later rows, so their own `view()` already starts later — the
row position *is* the stagger. Adding more offset on top would make the last items in a
long grid crawl in after you've scrolled past them.

That's also why the stagger works in *any* layout. In a bento box, the lead item and its
neighbours start a hair apart, and the cells lower down follow naturally, so the whole
pattern ripples in reading order.

### Triggered, not scrubbed

Scrubbing is lovely for subtle fades. For a bounce, it's wrong — you want the bounce to
*play*, at its own speed, once the item is in view. That's what the `trigger` words do,
using **scroll-triggered animations** (Chrome 145+):

```css
@supports (timeline-trigger-name: --t) {
  [animate~="trigger"] > * {
    timeline-trigger: --animate-trigger view() var(--animate-trigger-start, entry 25%) exit 0%;
    trigger-scope: --animate-trigger;
    animation-timeline: auto;
    animation-duration: var(--animate-dur);
    animation-delay: calc(var(--_anim-n) * var(--animate-stagger) * var(--animate-delay));
    animation-trigger: --animate-trigger play-forwards;
  }
}
```

The timeline is back to plain time (`auto`), the stagger becomes an `animation-delay`, and
the *trigger* is the view timeline. `trigger-both` plays forwards on the way in and
backwards on the way out. Safari doesn't have `timeline-trigger` yet, so it falls back to
the scrubbed version — which still looks fine.

### The whole section, or each item

`animate-self` and `animate` are separate on purpose, and they combine:

![Three moments of the same scroll. Top row: animate-self, the section and all its items fade in together. Bottom row: animate, each child fades in on its own](assets/layout-layers/layers-only/L07-self-vs-items.webp)

The top row (1–3) is `animate-self="fade-up()"`: the section moves as one block, items
locked together. The bottom row (4–6) is `animate="fade-up()"`: the section stays put,
and each child arrives on its own.

```html
<lay-out animate-self="fade-right()" animate="fade-up()" lg="grid(3a)">
```

Both at once? The section slides in from the side while its items rise. It's a lot — use
it on a hero, not on every section.

Reveals are clip-path animations, and there are 31 shapes: `reveal(hex)`, `reveal(star)`,
`reveal(circ)` and so on. Add `reverse` and the item starts as the full frame and morphs
*into* the shape — and stays that way. All 31 are on
[the Shapes demo page](https://v4.browser.style/layout/dist/animate-shapes.html).

---

## Part 7: Scroll scenes

Remember `stack()`? It puts every child in the *same* grid cell:

```css
lay-out[xs*="stack(layers)"] > * { grid-area: 1 / 1; }
```

Later children paint on top; the tallest child sets the height. On its own that's just
layering. But combine a stack with `position: sticky` and a named view timeline, and the
layers can *perform* while the page scrolls. There are six of these scroll stacks. Let's
look at two, and then at their cousin, the conveyor.

### `stack(deck)` — cards that stack as you scroll

```html
<lay-out xs="stack(deck) rg(md)">
  <ui-card>…</ui-card>
  <ui-card>…</ui-card>
  <ui-card>…</ui-card>
  <ui-card>…</ui-card>
</lay-out>
```

![Four cards stacked: the newest one on top, and each covered card a step higher, narrower, darker and tilted back](assets/layout-layers/layers-only/L08-deck.webp)

Each card is sticky, and sticks a little lower than the one before:

```css
lay-out[xs*="stack(deck)"] > * {
  position: sticky;
  inset-block-start: calc(var(--layout-stack-top, 0px)
    + (sibling-index() - 1) * var(--layout-stack-offset, 1rem));
}
```

`sibling-index()` is 1 for the first card, 2 for the second and so on — no `:nth-child`
list needed, and it works for any number of cards.

Then every covered card *recedes*: it gets narrower, darker and tilts back a little further
each time a new card lands on top. One keyframe does all of it, and the amount depends on
how many cards are in front:

```css
@keyframes stack-recede {
  to {
    filter: brightness(max(0.3, 1 - (sibling-count() - sibling-index()) * var(--layout-stack-dim-step, 0.2)));
    scale: max(0.8, 1 - (sibling-count() - sibling-index()) * var(--layout-stack-scale-step, 0.05));
    transform: perspective(var(--layout-stack-perspective, 80rem))
               rotateX(calc(-1 * min(12deg, (sibling-count() - sibling-index()) * var(--layout-stack-tilt, 3deg))));
  }
}
```

The *last* card is in front of nobody, so `sibling-count() - sibling-index()` is 0 and it
doesn't recede at all. The first card is behind everybody, so it goes furthest back.

When each card recedes is decided by its own slice of the scroll:

```css
animation-timeline: --stack-run;
animation-range:
  contain calc((sibling-index() - 1) / (sibling-count() - 1) * (100% - var(--layout-stack-hold, 50dvh)))
  contain calc(100% - var(--layout-stack-hold, 50dvh));
```

Two small war stories from building this:

- **The tilt goes *backwards*.** My first version tilted covered cards forward. Chrome was
  happy. WebKit paints 3D-transformed siblings *by depth*, so a forward-tilted covered card
  drew in front of the card on top. Tilting the bottom edge back fixed it in both engines.
- **The hold.** When the last card landed, the deck immediately scrolled away. A `::after`
  spacer of `--layout-stack-hold` (50dvh) keeps the finished deck on screen for a moment —
  and the recede ranges end *before* that runway starts.

### `stack(reveal)` — the top layer clips away

```html
<lay-out bleed="0" xs="stack(reveal)" animate-self="reveal(inset)">
  <section>…the layer underneath…</section>
  <section>…the layer on top…</section>
</lay-out>
```

![Two layers: a purple gradient underneath, and a photo on top whose clip shrinks inwards from all four edges](assets/layout-layers/layers-only/L09-reveal.webp)

The section becomes a "cage" one viewport plus a runway tall, the layers become sticky, and
the top layer's `clip-path: inset()` shrinks as you scroll — from `inset(0)` down to
`inset(50% 20%)` — until the layer underneath has taken over.

```css
lay-out[xs*="stack(reveal)"] {
  grid-template-rows: 1fr;
  min-block-size: calc(100dvh + var(--_spad));
  view-timeline: --stack-run;
  & > * { align-self: start; inset-block-start: 0; position: sticky; }
}
```

One trap I fell into: an animation whose *named* timeline doesn't exist is **not** inert
in Chromium. It's held at time 0 with its fill applied — so when `stack(reveal)` wasn't
active at a breakpoint, the top layer was stuck at its *first* keyframe: invisible. The fix
is that the keyframe *name* is the switch: the stack layout sets the animation name, and
without the layout there's no animation at all.

The other four scroll stacks: `stack(pin)` pins the layers and hands you the `--stack-run`
timeline to drive your own animation, `stack(seq)` wipes each layer in over its own screen
of scroll, `stack(pan)` slides full-width panels sideways while you scroll down, and
`stack(depth)` is parallax. They're all on
[the stack demo page](https://v4.browser.style/layout/dist/stack.html).

### `conveyor()` — a band that sticks while it runs

```html
<lay-out xs="conveyor(tl-br)">
  <img src="cover-1.jpg" alt="…">
  <img src="cover-2.jpg" alt="…">
  …
</lay-out>
```

![A conveyor arriving, stuck to the top of the screen halfway through its run, and scrolling away with the last item](assets/family-conveyor-pin.jpg)

A band sticks to the top of the screen, and while it's stuck the items glide along a
diagonal, one after another: the one in the middle full size, three on either side smaller,
on their way in and on their way out. When the last item has reached the middle, the band
scrolls away. The token names the start and the end corner.

Every item gets its own share of the scroll from `sibling-index()`, so the number of items
doesn't matter:

```css
animation-range:
  exit-crossing calc((sibling-index() - 4) * var(--_cvs) - var(--layout-conveyor-top, 0px))
  exit-crossing calc((sibling-index() + 2) * var(--_cvs) - var(--layout-conveyor-top, 0px));
```

`exit-crossing 0` is the moment the layout's top reaches the top of the screen, which is
exactly when the band sticks. `--_cvs` is `--layout-conveyor-step`, the scroll per item.

Two war stories again:

- **The band can't be `position: sticky`.** A sticky item lets go when its *bottom* meets the
  bottom of its grid area — so where it lets go depends on its height, which CSS doesn't
  know. Instead, the band (a `::before`) and every item are *translated* down by exactly the
  distance you've scrolled, on the same timeline. No height involved.
- **The flicker.** My first version folded that counter-scroll into the items' main
  keyframes. Chromium didn't run that part on the compositor, so while you scrolled, the
  band (on the compositor) and the items (on the main thread) were a frame apart, and the
  items jumped 20 pixels up and down like an old television. The fix was a second,
  translate-only animation for the pin, which *does* run on the compositor:

```css
@keyframes conveyor-pin {
  to { translate: 0 calc((sibling-count() - 1) * var(--_cvs)); }
}
```

The path itself is `transform: translate(…) scale(…)`. `translate` is applied *outside*
`transform`, so the item's scale doesn't shrink the pin.

If you'd rather have the band scroll with the page and run its items while it crosses the
screen, add `conveyor(flow)`.

### Carousels, while we're at it

Add `overflow` to any `<lay-out>` and it becomes a horizontal scroller. And there's
`--_ci` again — the column count from the breakpoint layout becomes the number of items in
view:

```css
lay-out[overflow] {
  display: flex;
  overflow-x: scroll;
  scroll-snap-type: x mandatory;
  & > * {
    flex: 0 0 calc((100% - (var(--_ci, 1) - 1) * var(--_gap)) / var(--_ci, 1));
    scroll-snap-align: start;
  }
}
```

So `md="columns(2)" lg="columns(4)" overflow` shows two items at a time on a tablet and four
on a desktop. `overflow="preview"` leaves room for a peek of the next item, and
`media="nav"` adds native `::scroll-button()` arrows and `::scroll-marker` dots.

**A 3D scroller: `tilt`.** One more `overflow` word stands the items close together at an
angle, with the one in the middle facing you, larger and on top:

```html
<lay-out overflow="tilt" media="nav(arw) nav(fine)">…</lay-out>
```

![A tilt scroller with arrows: the middle item faces you, the others stand at an angle on both sides](assets/carousel-tilt.jpg)

Each item runs one animation on its own `view(inline)` timeline: `translateX` toward its
side, `perspective()` and `rotateY()` — flat in the middle, turned at the sides. Easy. Then I
clicked the arrows, and sometimes it took two clicks to reach the next slide: the first one
stopped in the air *between* two slides.

It turns out a snap area is the *transformed* border box. Every turned item reported a box
that was shifted sideways — by the `translateX`, and a bit more, because perspective makes
the near edge of a turned panel wider than the far edge. So every slide had a second, wrong
snap point a few pixels from the right one. The fix is to animate `scroll-margin-inline` in
the same keyframes, by exactly twice that shift, so the snap area is centred on the item
again:

```css
@keyframes layout-tilt {
  0% {
    transform: translateX(calc(var(--_ts) * 0.4)) perspective(…) rotateY(-60deg);
    scroll-margin-inline: var(--_tm) 0px;
  }
  45%, 55% {
    transform: translateX(0) perspective(…) rotateY(0deg) translateZ(4rem);
    scroll-margin-inline: 0px;
  }
  100% { /* the mirror of 0% */ }
}
```

The perspective bulge is `(size / 2) × cos(angle) × r / (1 − r²)`, with
`r = sin(angle) / (2 × depth)` — which is why the depth is a multiple of the item width and
not a length: dividing one length by another needs typed arithmetic, and I didn't want to
depend on it. Now every arrow click and every arrow key lands on the next slide.

**A carousel *until* a breakpoint.** A row of eight cards is a fine carousel on a phone, but
on a desktop I'd rather see all eight at once. That's the one exception to the one-way rule —
and it lives on the `overflow` attribute, not on a breakpoint:

```html
<lay-out md="columns(2)" lg="grid(4a)" overflow="preview until(lg)" media="nav(arw)">
```

Below `lg` it scrolls — one item and a peek on a phone, two from `md`. From `lg` up, it's a
plain `grid(4a)` with every item visible:

![Phone: one item and a peek, with arrows to scroll](assets/carousel-until-xs.jpg)

![Tablet: two items and a peek, with arrows to scroll](assets/carousel-until-md.jpg)

![Desktop: grid(4a), one large item and three small ones (the other four repeat the pattern below)](assets/carousel-until-lg.jpg)

The build emits one reset per breakpoint, in that breakpoint's layer, which undoes
everything `[overflow]` added:

```css
@layer layout.lg {
  lay-out[overflow*="until(lg)"] {
    animation: none;          /* the fade's scroll timeline */
    display: grid;
    mask: none;
    overflow: visible;
    scroll-snap-type: none;
    /* … and the control band's padding */
  }
  lay-out[overflow*="until(lg)"]::scroll-button(*) {
    display: none;
  }
}
```

So what's with that last rule? Chromium keeps generating `::scroll-button()` arrows on a box
that no longer scrolls, so arrows would sit next to a grid with nowhere to go. The scroll markers disappear on their
own. `until()` takes `md`, `lg`, `xl` or `xxl`.

---

## Part 8: The boring-but-important bits

**Reduced motion.** Every scroll-driven and triggered animation is wrapped in
`prefers-reduced-motion: no-preference`. With reduced motion, elements simply show in their
final state. The scroll stacks degrade per type: `seq` swaps each layer at once halfway
through its share of the scroll (`steps(2, jump-none)`), `pan` jumps panel to panel, and
`deck`/`depth` keep their layout without the movement.

**Reading order.** Every layout moves items *visually*. The HTML order is the phone order
and the screen-reader order, in every layout — so write the markup in the order the
content should be read.

**Zero specificity.** The base rules use `:where()`, and everything is in `@layer layout.*`.
Your own CSS wins without a fight.

**Browser support.** Chrome 150+ and Safari 26.5+. The two engines differ in three places
this article touched — typed `attr()` (Chrome only, polyfilled), `::scroll-button`/
`::scroll-marker` (Chrome only, polyfilled with real buttons in Safari), and
`display: grid-lanes` (Safari only, with a `column-count` fallback in Chrome).

**Performance.** Animations touch `opacity` and `transform` only. There's no `will-change`
anywhere — measured, and not needed. And a trimmed build is a third of the size of the full
one.

---

## Conclusion

We started with three equal columns and a `minmax(0, 1fr)` bug. We ended up with:

- one element whose arrangement is three custom properties,
- one attribute per breakpoint, each able to hold a completely different design,
- sixty-plus named layouts generated from JSON — columns, bentos, masonry, mosaics, circles,
- spacing that scales from one unit,
- full-bleed bands painted with `border-image`,
- scroll-driven animations and a stagger that follows the reading order,
- pinned scroll scenes and a sticky conveyor built on `sibling-index()`,
- and a 3D scroller whose snap points survive its own transforms.

All of it is CSS. The only JavaScript is a polyfill for one missing Safari feature.

## Demos

Every family, every animation, every scroll stack, the conveyor and the tilt scroller have a demo page. Start at the index:
[v4.browser.style/layout](https://v4.browser.style/layout/). The full guide, chapter by
chapter, is in [`layout/docs/`](README.md).

<!-- TODO: CodePen embed — a single pen with md="columns(2)" lg="bento(8a)" xl="mosaic(scatter)" animate="fade-up() trigger" -->

---

Thanks for reading!
