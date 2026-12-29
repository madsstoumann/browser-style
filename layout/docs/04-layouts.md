# 4. The layouts

Every layout token has the form `family(variant)`, like `columns(3)`, `grid(3a)` or
`bento(6a)`. There are thirteen families. Each section below shows one variant, and the matching
demo page shows all of them, with an icon for each.

![One variant of each of the twelve layout families: columns, ratio, grid, asymmetrical, bento, lanes, mosaic, stack, conveyor, tilt, circle and auto](assets/layout-layers/L04-families.webp)

| Family | Variants | Use it for | Demo |
|---|---|---|---|
| `columns()` | `1`–`6` | Equal columns | [`columns.html`](https://v4.browser.style/layout/dist/columns.html) |
| `ratio()` | `25:75` `33:66` `40:60` `60:40` `66:33` `75:25` `25:25:50` `25:50:25` `50:25:25` | Columns with fixed proportions, such as a sidebar and main content | [`ratios.html`](https://v4.browser.style/layout/dist/ratios.html) |
| `grid()` | 19 (`3a`–`6b`) | Small patterns with one or two wide or tall items | [`grid.html`](https://v4.browser.style/layout/dist/grid.html) |
| `asym()` | `l-r` `r-l` `t-b` `b-t` `tl-br` `bl-tr` | Two or three items, offset against each other | [`asymmetrical.html`](https://v4.browser.style/layout/dist/asymmetrical.html) |
| `bento()` | 10 (`4a`–`9b`) | Fixed patterns with a lead item | [`bento.html`](https://v4.browser.style/layout/dist/bento.html) |
| `lanes()` | `auto` `2`–`6` | Masonry: columns of items with different heights | [`lanes.html`](https://v4.browser.style/layout/dist/lanes.html) |
| `mosaic()` | `photo` `scatter` `hex` `pinwheel` `cornerstone` | Editorial and gallery arrangements, some overlapping | [`mosaic.html`](https://v4.browser.style/layout/dist/mosaic.html) |
| `stack()` | `layers` `pin` `reveal` `seq` `deck` `pan` `depth` | Children layered on top of each other, and scroll-driven scenes | [`stack.html`](https://v4.browser.style/layout/dist/stack.html) |
| `conveyor()` | `tl-br` `br-tl` `bl-tr` `tr-bl`, plus `flow` | Items gliding along a diagonal as the page scrolls, one at a time in the middle | [`conveyor.html`](https://v4.browser.style/layout/dist/conveyor.html) |
| `story()` | `fade` `wipe` `zoom` | Scrollytelling: a sticky stage beside text steps, each step bringing in its own layer | [`story.html`](https://v4.browser.style/layout/dist/story.html) |
| `overflow="tilt"` | | A row that turns in 3D as you scroll sideways, the centred item facing you. It is an `overflow` word, so it sits on the `overflow` attribute: see [Carousels](09-carousels.md#a-3d-scroller-tilt) | [`tilt.html`](https://v4.browser.style/layout/dist/tilt.html) |
| `circle()` | `ring` `hub` `hub-burst` | Items around a circle, like the numbers on a clock | [`circle.html`](https://v4.browser.style/layout/dist/circle.html) |
| `auto()` | `fit` `fill` | As many columns as fit, with no breakpoints needed | [`autofit.html`](https://v4.browser.style/layout/dist/autofit.html) |

The patterned families (`grid`, `bento`, `mosaic`, `asym`) are designed for a certain number
of items, which is the number in their name. Extra items wrap into the next row and repeat
the pattern where that makes sense.

## Columns

Equal-width columns, from one to six. Items fill the columns row by row.

```html
<lay-out md="columns(2)" lg="columns(3)">
```

![columns(3): three equal columns](assets/family-columns.jpg)

The columns are truly equal. One item with long, unbreakable content can't push its column
wider than the others.

## Ratio

Columns with fixed proportions. `ratio(33:66)` is a classic sidebar and main column, and
`ratio(25:50:25)` puts the main content between two sidebars.

```html
<lay-out md="columns(2)" lg="ratio(33:66)">
```

![ratio(33:66): a narrow column next to a wide one](assets/family-ratio.jpg)

## Grid

Small patterns built on a two- or three-column grid, where one or two items span more than
one cell. The number gives the item count, and the letter picks the pattern: `grid(3a)` is
two small items and one wide item below them, and `grid(3c)` is one tall item with two
small ones next to it.

```html
<lay-out md="columns(3)" lg="grid(3a)">
```

![grid(3a): two items side by side, one full-width item below](assets/family-grid.jpg)

## Asymmetrical

Two or three items, deliberately offset against each other. For example, `tl-br` runs from
top-left to bottom-right. This works well for an image and its text, or for a pair of
teasers.

```html
<lay-out md="columns(3)" lg="asym(tl-br)">
```

![asym(tl-br): three items stepping diagonally](assets/family-asym.jpg)

## Bento

Fixed patterns with a clear hierarchy, named after the compartments of a bento box. Bento
layouts work best when you have exactly the number of items in the name.

```html
<lay-out md="columns(3)" lg="bento(7b)">
```

![bento(7b): seven items of mixed sizes with a large lead item](assets/family-bento.jpg)

## Lanes (masonry)

Columns where each item keeps its own height, and the next item goes into whichever lane
is shortest. `lanes(2)` to `lanes(6)` set the number of lanes. `lanes(auto)` fits as many
lanes as there is room for, using the `lanes-min` attribute (default `10rem`) as the minimum
lane width.

```html
<lay-out sm="lanes(2)" lg="lanes(3)">
<lay-out sm="lanes(auto)" lanes-min="12rem">
```

![lanes(3): three columns of items with different heights](assets/family-lanes.jpg)

Safari uses native CSS masonry (`display: grid-lanes`). Chrome uses a CSS columns fallback
that produces the same number of lanes.

## Mosaic

Arrangements that break the grid: `scatter` overlaps items, and `hex` clips items into
hexagons. They're best used at wide breakpoints, with a simpler layout below.

```html
<lay-out md="columns(2)" lg="grid(4d)" xl="mosaic(hex)">
```

![mosaic(hex): eight hexagons in a honeycomb](assets/family-mosaic.jpg)

## Stack

`stack()` puts every child in the same grid cell, so they sit on top of each other. Later
children are painted on top, and the tallest child sets the height. Use `stack(layers)` for
a plain stack. Margins and `place-self` move each layer inside the shared cell.

```html
<lay-out xs="stack(layers)">
  <div>…bottom…</div>
  <div>…middle…</div>
  <div>…top…</div>
</lay-out>
```

![stack(layers): three layers, each inset over the one below](assets/family-stack.png)

For text over an image inside a card, use the card's `variant="ovr(…)"`: it places the text
on the image, adds a scrim and switches the ink. For badges and labels on an image, use
media furniture (`ui-chip`, `ui-sticker`, `ui-beacon`).

## Scroll stacks

Six names turn a stack into a scroll-driven scene. They all scrub with the scroll position,
so scrolling back plays them backwards.

| Token | What it does |
|---|---|
| `stack(pin)` | Pins the layers while the page scrolls on for `--layout-stack-pad` (default `200dvh`). Drive your own animations from the `--stack-run` timeline |
| `stack(reveal)` | Pins the layers, and `animate-self="reveal(…)"` clips the top layer away. See [Animations](08-animations.md#reveal-layers-with-stackreveal) |
| `stack(seq)` | Pins the layers, and each layer after the first wipes in over its own share of the scroll |
| `stack(deck)` | Stacking cards: each card sticks a little lower than the one before and slides over it, and each covered card shrinks, dims and tilts a little further back |
| `stack(pan)` | Pins the panels side by side and slides them sideways while the page scrolls down |
| `stack(depth)` | Parallax: the layers drift at different speeds while the stack crosses the viewport |

The shipped build generates `stack()` at `xs` only, so a stack, plain or scrolling, applies
at every width. To start one at a larger breakpoint, add `"stack"` to that breakpoint's
layouts in `layout.config.json` (see [Configuration](10-configuration.md)). Then
`lg="stack(seq)"` is a pinned scene from `lg`, and below `lg` the children follow the
smaller breakpoint's layout with no pinning and no animation. Like `circle()`, a scroll
stack stays on at larger breakpoints.

### `stack(seq)`

The layers stay pinned for one screen height per layer, and layer 2, 3 and so on wipe in from
the bottom, one after another. Four layers give three wipes over 300dvh of scroll. The
runway counts up to eight layers.

```html
<lay-out bleed="0" xs="stack(seq)">
  <section>…step 1…</section>
  <section>…step 2…</section>
  <section>…step 3…</section>
</lay-out>
```

![stack(seq): the purple layer has wiped in halfway over the blue one, with the pink layer coming next](assets/stack-seq.jpg)

*Screenshot: [`stack.html`](https://v4.browser.style/layout/dist/stack.html) at 900px, partway through the second wipe.*

`--layout-stack-step` sets the scroll per layer (default `100dvh`). To swap the wipe for
another effect, point `--layout-stack-seq` at your own `@keyframes`, which animate from the
hidden layer to the shown one.

### `stack(deck)`

The children keep their own rows and become sticky cards. Card 2 sticks `1rem` below card 1,
card 3 `2rem` below, and so on. Each time a card lands, every card underneath steps further
back: a little narrower, darker and tilted away, so the deck gets depth. Give the cards a height and a row gap.

When the last card lands, the whole deck stays pinned for another `50dvh` of scroll
(`--layout-stack-hold`), so the finished stack gets a moment on screen. Then all the cards
scroll away together, each one still a step below the card behind it.

```html
<lay-out xs="stack(deck) rg(md)">
  <ui-card>…</ui-card>
  <ui-card>…</ui-card>
  <ui-card>…</ui-card>
</lay-out>
```

![stack(deck): four cards stacked with a small step, each covered card narrower and darker than the one in front](assets/stack-deck.jpg)

![stack(deck) exploded: the newest card on top, and each card behind it scaled down, darkened and tilted back one more step](assets/layout-layers/L08-deck.webp)

| Custom property | Default | Sets |
|---|---|---|
| `--layout-stack-top` | `0px` | Where the first card sticks, measured from the top of the viewport |
| `--layout-stack-offset` | `1rem` | The step between stuck cards |
| `--layout-stack-hold` | `50dvh` | How long the finished deck stays pinned before it scrolls away. `0px` lets it leave as soon as the last card lands |
| `--layout-stack-scale-step` | `0.05` | How much narrower each card further back gets (down to 80%) |
| `--layout-stack-dim-step` | `0.2` | How much darker each card further back gets (down to 30%) |
| `--layout-stack-tilt` | `3deg` | How much more each card further back tilts away, its bottom edge leaning back (up to 12°) |
| `--layout-stack-perspective` | `80rem` | The perspective of the tilt |

### `stack(pan)`

The panels sit side by side in a pinned, full-width strip and move one panel width to the
left for every `100dvh` of scroll (`--layout-stack-step`). Use `bleed="0"` so each panel is
as wide as the screen. Under `dir="rtl"` the strip still moves left.

```html
<lay-out bleed="0" xs="stack(pan)">
  <section>…panel 1…</section>
  <section>…panel 2…</section>
  <section>…panel 3…</section>
</lay-out>
```

![stack(pan): panel 2 sliding in from the right while panel 3 waits at the edge](assets/stack-pan.jpg)

Links and buttons in panels that are out of view can still receive keyboard focus, so keep
interactive content on the first panel or in every panel.

### `stack(depth)`

The layers overlap in one cell, and while the stack crosses the viewport, layer 2 moves 3rem,
layer 3 moves 6rem and so on. Later layers move further, so they appear closer.
`--layout-stack-depth` sets the step.

```html
<lay-out bleed="0" xs="stack(depth)">
  <div class="sky"></div>
  <div class="card">…</div>
  <div class="card">…</div>
</lay-out>
```

![stack(depth): white cards over a blue gradient, each at a different height](assets/stack-depth.jpg)

### Reduced motion and support

When the visitor asks for reduced motion, `seq` swaps each layer in at once halfway through
its share of the scroll, and `pan` jumps from panel to panel. `deck` and `depth` keep their
layout and drop the shrink, dim and drift.

The scroll stacks use scroll-driven animations and `sibling-index()`, so they need Chrome or
Safari 26.2+.

## Conveyor

`conveyor()` is a band that sticks to the top of the screen while its items move one after
another along a diagonal, then scrolls away. The item in the middle is full size. Up to three
items on either side are smaller, on their way in and on their way out.

The token names where the items come from and where they go:

| Token | Items move from | to |
|---|---|---|
| `conveyor(tl-br)` | top left | bottom right |
| `conveyor(br-tl)` | bottom right | top left |
| `conveyor(bl-tr)` | bottom left | top right |
| `conveyor(tr-bl)` | top right | bottom left |

```html
<lay-out xs="conveyor(tl-br)">
  <img src="cover-1.jpg" alt="…">
  <img src="cover-2.jpg" alt="…">
  …
</lay-out>
```

![The four conveyors halfway through their run: tl-br, br-tl, bl-tr and tr-bl](assets/family-conveyor.jpg)

*Screenshot: [`conveyor.html`](https://v4.browser.style/layout/dist/conveyor.html), each
conveyor halfway through its run.*

The band is `--layout-conveyor-height` plus one item tall. When its top reaches the top of
the screen it stays there, and each further `--layout-conveyor-step` of scrolling moves the
next item into the middle: the first item is in the middle as the band sticks, the last as
it lets go. Then the band scrolls away with the page. The steps are worked out from
`sibling-index()` and `sibling-count()`, so any number of items works; more items keep the
band on screen longer.

![A conveyor arriving, stuck to the top of the screen halfway through its run, and scrolling away with the last item](assets/family-conveyor-pin.jpg)

*Screenshot: [`conveyor.html`](https://v4.browser.style/layout/dist/conveyor.html), the first
conveyor as it arrives, while it sticks, and as it leaves.*

Paint the band with `--layout-bg` and round it with `--layout-bdrs`. The layout element is
taller than the band, because it holds the scroll for the run, so a `background` set on it
directly would paint that whole height.

Add `conveyor(flow)` to let the band scroll with the page instead. The whole run then plays
while the band crosses the screen: the first item is in the middle as the band comes in at
the bottom, the last as it leaves at the top, and more items pass faster.

```html
<lay-out xs="conveyor(tl-br) conveyor(flow)">
```

Change the look with these custom properties on the element:

| Property | Default | What it sets |
|---|---|---|
| `--layout-conveyor-height` | `40dvh` | How tall the diagonal is. Sets the angle and the band's height in one go: the items travel half of it up and down |
| `--layout-conveyor-step` | `15dvh` | How far you scroll for each item while the band sticks. Has no effect with `flow` |
| `--layout-conveyor-top` | `0px` | Where the band sticks, measured from the top of the screen |
| `--layout-conveyor-size` | `min(60%, 20rem)` | Width of each item |
| `--layout-conveyor-scale` | `0.4` | Size of the items on either side, relative to the middle one |
| `--layout-conveyor-x` | `50cqi` less a fifth of the item size | How far the items travel sideways from the middle. The default keeps them inside the layout, which clips anything outside it |
| `--layout-conveyor-y` | half the height | How far the items travel up and down from the middle |

Lower `--layout-conveyor-height` for a flatter, lower band, raise it for a steeper, taller one.
At the default, items of `20rem`, the band is `40dvh + 20rem`; `22dvh` is nearly flat, and `80dvh` is twice as steep.

```html
<lay-out xs="conveyor(tl-br)" style="--layout-conveyor-height: 22dvh">
```

`--layout-conveyor-y` sets the angle apart from the band's height.

![The same conveyor at three heights: 40dvh (the default), 22dvh and 80dvh. The lower the height, the flatter the diagonal](assets/family-conveyor-height.jpg)

*Screenshot: [`conveyor.html`](https://v4.browser.style/layout/dist/conveyor.html), the default,
Nearly flat and Tall sections, halfway through their run.*

Use `bleed="0"` to let the items travel across the whole width
of the screen.

When the visitor asks for reduced motion, the items don't move: each one takes the middle in
turn, full size, and the next one replaces it. A conveyor stays a
conveyor at larger breakpoints, and it needs Chrome or Safari 26.2+. The directions are
physical, so `tl-br` also runs from top left to bottom right on a right-to-left page.
In Safari the items stick in place with `position: sticky`, so an item that is taller than it
is wide leaves the middle a little early, by the difference. Square items run the same in
every browser.

## Story

`story()` is for scrollytelling. The first child is a stage that sticks to the screen, and
every other child is a text step that scrolls past beside it. The stage holds one layer per
step. When a step reaches the middle of the screen, its layer comes in over the one before
it, and scrolling back up takes it away again.

```html
<lay-out xs="story(fade)">
  <figure>
    <img src="first.jpg" alt="…">
    <img src="second.jpg" alt="…">
    <img src="third.jpg" alt="…">
  </figure>
  <div><h3>First</h3><p>…</p></div>
  <div><h3>Second</h3><p>…</p></div>
  <div><h3>Third</h3><p>…</p></div>
</lay-out>
```

![story(fade): the stage on the left showing the layer of the step in the middle](assets/family-story.jpg)

| Token | How a layer comes in |
|---|---|
| `story(fade)` | Fades in |
| `story(wipe)` | Wipes up from the bottom |
| `story(zoom)` | Fades in from a little larger |

The first layer is there from the start. Up to eight steps are supported. Each step is at
least a screen tall (`--layout-story-step`, `100dvh`) and its text is centred in it. The
stage is a screen tall (`--layout-story-height`) and sticks at `--layout-story-top`.
`--layout-story-cols` sets the two columns (`1fr 1fr`), and `--layout-story-stage: 2` puts
the stage on the other side.

Each layer sits in a `--layout-story-ratio` (`3 / 4`) frame, centred in the sticky column and
never taller than the screen, so a tall monitor shows a framed photo with space above and below.

On a phone held upright (narrower than 540px) the stage fills the whole screen instead, and each
step scrolls over it as a panel, centred in its own screen-tall row. `--layout-story-panel` sets
the panel colour (`Canvas`), `--layout-story-panel-w` its widest size (`32rem`) and
`--layout-story-panel-r` its corners (`0.75rem`).

![story(fade) on a phone: the photo fills the screen and the step text sits on a panel over it](assets/story-portrait.jpg)

In Chrome each change is a scroll-triggered animation of `--layout-story-dur` (`0.6s`).
Safari has no scroll triggers yet, so there the layer follows the scroll over the first
`--layout-story-blend` (`15%`) of its step. With reduced motion, layers swap without an
animation. The shipped build generates `story()` at `xs`, so it runs at every width; a phone
held upright gets the portrait look.

## Circle

`circle()` places the children around a circle, like the numbers on a clock. Item 1 sits at
12 o'clock and the rest follow clockwise, so four items land on 12, 3, 6 and 9. The circle is
as wide as its column, so use `width` to cap its size.

```html
<lay-out width="sm" md="circle(ring)">
  <a href="…">1</a>
  <a href="…">2</a>
  …
</lay-out>
```

![circle(ring): seven items around a circle, item 1 at the top](assets/family-circle.png)

The items size themselves from the number of children, so neighbours never overlap. The
more items, the smaller each one gets. `cg()` sets the gap between neighbours: `xs="cg(0)"`
lets them touch and `xs="cg(xl)"` spreads them out. Padding tokens such as `p()` pull the
ring in from the edge.

### Background, round box and full-bleed band

The layout paints a background only when it has a `theme`, and the themed box is square.
Set `--layout-bdrs: 50%` to make it round. With equal padding on all sides, `p()` then keeps
the same distance between the ring and the edge of the circle. Set it at the breakpoint where
the circle starts, since below it the items sit in a column and the box is taller than wide:

```html
<lay-out width="sm" theme="blue-100" xs="p(2)" md="circle(ring)" class="round">
```

```css
@media (min-width: 540px) {
  .round { --layout-bdrs: 50%; }
}
```

![A round blue box with eight items on a ring inside it](assets/family-circle-round.png)

For a band across the full page with the circle in the middle, add `bleed` and set the
circle's width with `width`. The circle is centred in the band, and `pb()`
adds space above and below it:

```html
<lay-out bleed width="sm" theme="blue-100" xs="pb(2)" md="circle(ring)">
```

![A full-width blue band with a ring of eight items in the centre](assets/family-circle-bleed.png)

`circle(hub)` puts the first child in the centre and the rest on the ring:

```html
<lay-out width="sm" md="circle(hub)">
  <div>Hub</div>
  <div>1</div>
  …
</lay-out>
```

![circle(hub): a hub in the centre with six items around it](assets/family-circle-hub.png)

`circle(hub-burst)` turns the hub into a scroll scene. The circle pins in the middle of the
screen, the ring items start in a pile on the hub, and as you scroll they fly out to their
places one by one, item 1 first:

```html
<lay-out width="sm" md="circle(hub)" lg="circle(hub-burst)">
  <div>Hub</div>
  <div>1</div>
  …
</lay-out>
```

![circle(hub-burst) at four scroll positions: the pile on the hub, item 1 out, four items out, the full ring](assets/family-circle-burst.png)

The circle pins when it reaches the middle of the screen and stays pinned for an extra
`--layout-circle-pad` of scroll (`100dvh`), and each item gets an equal share of it. Keep the
circle shorter than the screen, for example with `width="sm"`, so the whole ring fits while
it is pinned. With reduced motion it is a plain `circle(hub)`. The shipped config builds
`hub-burst` at `lg` only, so start it there and use `circle(hub)` below it, as in the
example. To use it at a smaller breakpoint, list `circle(hub-burst)` for that breakpoint in
your `layout.config.json`. Four more custom properties adjust it:

| Property | What it does | Default |
|---|---|---|
| `--layout-circle-pad` | How much scroll the burst takes | `100dvh` |
| `--layout-circle-hold` | The part of that scroll where the full ring stays pinned at the end | `20dvh` |
| `--layout-circle-tilt` | How much the items in the pile are rotated | `8deg` |
| `--layout-circle-burst` | Your own `@keyframes` for the items; `from` is the pile, the ring is the end | `circle-burst` |

Demo: [Hub burst](https://v4.browser.style/layout/dist/circle.html).

Four custom properties adjust it:

| Property | What it does | Default |
|---|---|---|
| `--layout-circle-start` | Rotates the starting point. `-0.25turn` starts at 9 o'clock | `0turn` |
| `--layout-circle-item` | A fixed item size, such as `6rem` or `20%` | Sized from the item count |
| `--layout-circle-ratio` | The items' aspect ratio. `auto` lets text labels take their own height | `1` |
| `--layout-circle-hub` | The size of the centre item in `circle(hub)` | The space inside the ring |

```html
<lay-out width="sm" md="circle(ring)" style="--layout-circle-start: -0.25turn">
```

On right-to-left pages the order runs counter-clockwise from 12 o'clock, mirroring the way
every other layout swaps sides. A circle stays a circle at larger breakpoints, so put it on
the largest breakpoint where you want it to start, and use another layout below it:
`xs="auto(fit)" md="circle(ring)"`.

## Auto

`auto(fit)` and `auto(fill)` create as many columns as fit, each at least 7.5rem wide, so
they need no breakpoint switching. They are CSS grid's `repeat(auto-fit, …)` and
`repeat(auto-fill, …)`, and they differ only when there are fewer items than columns:
`fit` collapses the empty columns, so the items stretch across the row, and `fill` keeps
the empty columns, so the items keep their column width. With enough items to fill the row,
the two look the same.

```html
<lay-out sm="auto(fit)">
```

![auto(fit): three items stretch across the row](assets/family-auto.jpg)

```html
<lay-out sm="auto(fill)">
```

![auto(fill): three items keep their column width, the rest of the row stays empty](assets/family-auto-fill.jpg)

## Lining up the rows inside cards: `subgrid`

In a row of cards, every card is its own little stack of image, title and meta line. When
one title wraps onto three lines, its meta line drops lower than its neighbours'. Add the
`subgrid` token to a breakpoint attribute, and from that breakpoint up the cards share the
layout's rows, so every image, title and meta line lines up across the row:

```html
<lay-out md="columns(3) subgrid" subgrid="3">
  <article><img src="…" alt=""><h3>Short title</h3><small>Category · 2026</small></article>
  <article><img src="…" alt=""><h3>A considerably longer title …</h3><small>…</small></article>
  <article><img src="…" alt=""><h3>Medium-length title here</h3><small>…</small></article>
</lay-out>
```

Two attributes work together:

- **The `subgrid` token** says *from which breakpoint*. Put it in the attribute where the row
  has more than one column, here `md`. Below that, the cards stack and keep their own rows.
  It is available at `md`, `lg`, `xl` and `xxl`.
- **The `subgrid="N"` attribute** says *how many rows* each child spans: one per part. Image,
  title and meta line make three. It has one value for every breakpoint.

Without `subgrid`, each card's meta line sits right under its own title:

![Three cards; the meta line of the middle card sits lower than the other two](assets/subgrid-off.jpg)

With `md="columns(3) subgrid"`, the titles share one row, as tall as the longest title, and
every meta line sits on the same line:

![The same three cards; all three meta lines line up at the bottom](assets/subgrid-cards.jpg)

*Screenshots: [`section.html`](https://v4.browser.style/layout/dist/section.html) at 1000px.*

Plain children, like the `<article>` above, map their parts onto the shared rows directly. A
`<ui-card>` keeps its parts two wrappers deep, inside `<cq-box>` and `<ui-content>`, so add
`sub` to its `variant`. The card then lets its image, eyebrow, headline and actions take the
shared rows themselves:

```html
<lay-out lg="columns(3) subgrid" subgrid="4">
  <ui-card variant="col sub" media="asr(16/9)"><cq-box>
    <ui-media><img src="…" alt=""></ui-media>
    <ui-content>
      <small data-part="eyebrow">…</small>
      <h3 data-part="headline">…</h3>
      <nav data-part="actions">…</nav>
    </ui-content>
  </cq-box></ui-card>
  …
</lay-out>
```

`sub` has no breakpoint of its own. It follows the layout, so moving the token from `md` to
`lg` or `xl` needs no change to the cards. Good to know:

- **It stays on.** Once a breakpoint turns `subgrid` on, every larger breakpoint keeps it, like
  every other breakpoint token.
- **The card keeps its spacing.** Its text area keeps its padding and `gap()`, so a card in
  shared rows looks like the same card on its own.
- **Rows are counted, not named.** Each part takes the next row. A part that only some cards
  have goes last, or every part after it slips a row: a countdown on the one product on sale
  takes `cd(end)`. Count `subgrid="N"` for the card with the most parts.
- **The card's own `md:` and `lg:` tokens pause** while the rows are shared, and resume below
  the breakpoint. Text that follows the card's width follows the page instead, so it sits at
  the larger end of its range.
- **`<ui-reveal>` keeps its own rows.** A disclosure has to stay in one piece.
- **Safari** reads `subgrid="N"` through the layout polyfill (`polyfills/attr-fallback.js`).

## Aligning items in a row: `items()`

The items in a row stretch to the height of the tallest one. `items()` changes that, per
breakpoint:

| Token | Effect |
|---|---|
| `items(start)` | Each item keeps its own height, aligned to the top of the row |
| `items(center)` / `items(end)` | Aligned to the middle or the bottom |
| `items(stretch)` | Stretched to the row height (what you get without the token) |
| `items(fill)` | The first card sets the row height, and the cards after it fill it |

```html
<lay-out lg="columns(2) items(start)">   <!-- two carousels of different heights -->
```

`items(fill)` is made for a row of cards with media above the text. The first card keeps its
image ratio, and the other cards drop theirs and let their image grow or shrink to fill
whatever the row leaves after their text:

```html
<lay-out md="columns(1)" lg="ratio(50:25:25) items(fill)">
  <ui-card media="asr(3/2)">…</ui-card>   <!-- sets the height -->
  <ui-card media="asr(3/4)">…</ui-card>   <!-- fills it -->
  <ui-card media="asr(3/4)">…</ui-card>   <!-- fills it -->
</lay-out>
```

![A wide card with a landscape photo next to two narrow cards whose photos end level with it](assets/items-fill.jpg)

*Screenshot: [`section.html`](https://v4.browser.style/layout/dist/section.html) at 1000px.*

Unlike `subgrid`, `items()` can change at every breakpoint: `md="items(fill)" xl="items(start)"`
switches the fill off again from `xl`.

## Your own grid and other attributes

When no named layout fits, write the grid yourself. These attributes apply at every width:

| Attribute | What it does |
|---|---|
| `columns="…"` | Any `grid-template-columns` value: `columns="1fr 2fr"`, `columns="repeat(3, 1fr)"` |
| `rows="…"` | Any `grid-template-rows` value: `rows="auto 200px"` |
| `self="…"` | Aligns the layout itself inside its parent: `self="center"` |
| `max-width="…"` | Caps the layout's width: `max-width="60rem"` |
| `size="…"` | Lets the browser skip rendering the section until it nears the screen, with this size as a placeholder: `size="40rem"` |
| `gap-decorations="cols rows"` | Draws lines in the gaps (see [Spacing](05-spacing.md#lines-in-the-gaps)) |

Safari reads these through the layout polyfill, `polyfills/attr-fallback.js`.

You can also add your own layout families. See
[Configuration](10-configuration.md#adding-your-own-layouts).

Next: [Spacing →](05-spacing.md)
