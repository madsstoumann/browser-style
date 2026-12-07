# 8. Animations

Layouts can animate into view as the page scrolls. The animations are pure CSS and driven by
scroll position, and most of them only change `transform` and `opacity`, which browsers can
animate without re-running layout. The engine
lives in `@browser.style/base`, which works on any element, not just `<lay-out>`.

There are two attributes:

| Attribute | Animates |
|---|---|
| `animate-self="…"` | The layout itself, as one block |
| `animate="…"` | Each child, one after another |

## Animating the items

```html
<lay-out animate="fade-up() trigger-both" lg="columns(3)">
```

![Three items fading in and moving up, each a little further along than the next](assets/animate-items.png)

*Screenshot: [`animate.html`](https://v4.browser.style/layout/dist/animate.html) at 1000px, taken while the section scrolls into view. Each
item is at a different stage, which is the stagger.*

Each child animates as its own row arrives, and siblings are offset slightly, so a row
ripples in instead of appearing all at once.

![The same row at four points of the scroll, from hidden to in place, each item a step behind the one before it](assets/layout-layers/L05-animate.webp)

![The stagger timeline: one bar per item, each starting a little later, beside a bento grid caught mid-stagger](assets/layout-layers/L06-stagger.webp)

## Animating the whole section

```html
<lay-out animate-self="fade-up()" lg="grid(3a)">
<lay-out animate-self="fade-right()" animate="fade-up()" lg="grid(3a)">  <!-- both -->
```

![Three moments of the same scroll. Top row: animate-self moves the section as one block. Bottom row: animate moves each child](assets/layout-layers/L07-self-vs-items.webp)

## The animations

| Group | Names |
|---|---|
| Fade | `fade-in()` `fade-out()` `fade-up()` `fade-down()` `fade-left()` `fade-right()` and the diagonals, such as `fade-up-left()` |
| Zoom | `zoom-in()` `zoom-out()` `zoom-in-rotate()` `zoom-out-rotate()` |
| Flip | `flip-up()` `flip-down()` `flip-left()` `flip-right()` `flip-diagonal()` |
| Slide | `slide-up()` `slide-down()` `slide-in()` `slide-out()` |
| Bounce | `bounce()` `bounce-in-up()` `bounce-in-down()` `bounce-in-left()` `bounce-in-right()` |
| Reveal | `reveal(circle)` `reveal(inset)` and 31 shape reveals, such as `reveal(hex)` and `reveal(star)` |

A number in the brackets makes the effect stronger: `fade-up(2)`, `zoom-in(3)`.

Every reveal, including all 31 shapes, is on the demo page
[`Animate-self: Reveal`](https://v4.browser.style/layout/dist/reveal.html).

### Shapes in reverse

Add `reverse` to a shape reveal, and the items start as the full frame and morph into the
shape. The shape stays when the animation ends:

```html
<lay-out animate="reveal(hex) reverse trigger-both" lg="columns(3)">
```

![Three photos clipped to hexagons after scrolling into view](assets/animate-reverse.png)

*Screenshot: [`animate-shapes-reverse.html`](https://v4.browser.style/layout/dist/animate-shapes-reverse.html) at 1000px, with Images on, after the animation has ended.*

`reverse` works on all 31 shape reveals, with `animate` and `animate-self`. Each item ends
on the shape that `media="shp(<shape>)"` draws, and `reveal(circ)` ends on a circle that fits
the item. With `trigger-both`, the items morph back to the full frame as they leave the
screen. When the visitor prefers reduced motion, the items stay full frame.

## Demo pages

The `animate` demos are split over six pages, linked from the top of each:

| Page | Shows |
|---|---|
| [Effects](https://v4.browser.style/layout/dist/animate.html) | Fade, slide, zoom, bounce, flip and `opacity()` |
| [Shapes](https://v4.browser.style/layout/dist/animate-shapes.html) | The 31 `reveal(<shape>)` animations on the items |
| [Shapes reverse](https://v4.browser.style/layout/dist/animate-shapes-reverse.html) | The 31 shapes with `reverse`, so the items morph into the shape |
| [Triggers](https://v4.browser.style/layout/dist/animate-triggers.html) | The `trigger` words and `deep` |
| [Easing and intensity](https://v4.browser.style/layout/dist/animate-easing.html) | The `easing` attribute and the multipliers |
| [Stagger and layouts](https://v4.browser.style/layout/dist/animate-stagger.html) | The `stagger` shorthand, and item animations in a bento layout |

![The top of the Shapes page: the page title, a row of links to the six pages, and a line linking the animate-self demos](assets/animate-pages.png)

*Screenshot: [`animate-shapes.html`](https://v4.browser.style/layout/dist/animate-shapes.html) at 1000px.*

The `animate-self` demos are on two pages, linked the same way:
[Effects](https://v4.browser.style/layout/dist/animate-self.html) and
[Reveal](https://v4.browser.style/layout/dist/reveal.html). They show the animations on the
section itself.

## Speed, exit and trigger words

Add plain words to the same attribute:

| Word | Effect |
|---|---|
| `very-slow` `slow` `fast` `very-fast` | How much scrolling the animation takes |
| `exit` `exit-fast` `exit-slow` | Also animate out as the section leaves the screen |
| `trigger` | Start the animation when the section scrolls in, then let it play at its own speed instead of following the scroll |
| `trigger-both` `trigger-exit` `trigger-down` `trigger-up` | Variations of `trigger` for leaving, or for one scroll direction |
| `deep` | Animate the grandchildren too, with a two-level stagger |
| `reverse` | Run a shape reveal backwards, from the full frame into the shape |
| `clip` | Clip the section so items sliding in don't cause overflow |

```html
<lay-out animate="fade-up() slow exit" lg="columns(3)">
```

The speed words set how far you scroll while the animation plays, measured against the
viewport height. By default an animation finishes when the section's top edge is about a third of the way
up the screen, and `very-slow` finishes when the section is centred.
The `trigger` words need `timeline-trigger`, which Safari does not have yet, so Safari plays
them on scroll at these speeds instead. The ranges are listed in
[the animation reference](../core/animations.md#pace).

To start the animations further up the screen, set where they start on the layout. The
Shapes pages use this, so the items are well inside the viewport when the shape plays:

```css
lay-out[animate] {
  --animate-trigger-start: cover 30%; /* trigger words: when the animation fires */
  --animate-range-start: cover 10%;   /* scroll-driven: where it starts … */
  --animate-range-end: cover 45%;     /* … and ends */
}
```

`cover 0%` is the moment the item's top edge enters at the bottom of the screen, and `cover 50%`
is when the item is centred.

The last section on a page needs room below it to finish. A section can only scroll as far
as the page allows, so if it sits at the bottom, an entry animation stops part-way, and
`exit`, `trigger-exit` and `trigger-up` never play. Leave about half a viewport of space
after the last animated section, and a full viewport when it animates on exit:

```html
<footer style="min-block-size: 100dvh">…</footer>
```

The demo pages end with a spacer for this: `50dvh`, or `100dvh` on the pages with exit
animations.

### Intensity and distance

A number in the brackets makes an effect stronger: `fade-up(2)` travels twice as far as
`fade-up()`, and `fade-up(3)` three times. The distances themselves are custom properties, so
you can tune one section:

```html
<lay-out animate="fade-up(2)" style="--animate-ty: 60px">  <!-- 2 × 60px = 120px -->
```

| Property | Default | Used by |
|---|---|---|
| `--animate-ty` | `110px` | Up and down effects |
| `--animate-tx` | `55px` | Left and right effects |
| `--animate-dg` | `100deg` | Flips |
| `--animate-zi` / `--animate-zo` | `0.6` / `1.2` | Zoom in and zoom out start scale |

The `easing` attribute picks a curve from base's easing tokens:
`easing="ease-spring-1"`. Both are on the
[Easing and intensity](https://v4.browser.style/layout/dist/animate-easing.html) demo page.

## Reveal layers with `stack(reveal)`

`stack(reveal)` combines the [stack layout](04-layouts.md#stack) with a reveal animation.
The section becomes sticky and full height, and as you scroll, the top layer is clipped away
to show the layer beneath:

```html
<lay-out bleed="0" xs="stack(reveal)" animate-self="reveal(inset)">
  <section>…the layer underneath…</section>
  <section>…the layer on top…</section>
</lay-out>
```

![A light panel contracting from all edges to reveal a purple gradient underneath](assets/animate-reveal.jpg)

![stack(reveal) exploded: the layer underneath stays pinned while the top layer is clipped from all edges by reveal(inset)](assets/layout-layers/L09-reveal.webp)

*Screenshot: [`reveal-stack.html`](https://v4.browser.style/layout/dist/reveal-stack.html) at 1000px, partway through `reveal(inset)`.*

The reveal starts at the breakpoint that carries `stack(reveal)`. The shipped build has
`stack()` at `xs` only; add `"stack"` to `lg` in `layout.config.json`, and
`md="columns(2)" lg="stack(reveal)"` puts the two children side by side below `lg` and
pins and reveals them from `lg`. To pin layers and run your own scroll-driven animation, use
`stack(pin)` and the `--stack-run` timeline. The product scene on the [Stack: reveal and pin](https://v4.browser.style/layout/dist/reveal-stack.html) page
works that way. The other scroll stacks (`seq`, `deck`, `pan`, `depth`) are in
[The layouts](04-layouts.md#scroll-stacks).

## Accessibility and support

- **Reduced motion.** When the visitor has asked for reduced motion, every animation is
  removed and elements show in their final state.
- **Progressive enhancement.** Scroll-driven animation works in Chrome and Safari 26+.
  The `trigger` words need scroll-triggered animations (Chrome 145+). Where a feature is
  missing, the content simply appears without animating.
- **Carousels.** On an `overflow` row, stick to `fade-up()`, `fade-down()` and `fade-in()`.
  Sideways effects move the slides' snap points.

The full engine reference, with every option, is in
[`core/animations.md`](../core/animations.md).

Next: [Carousels →](09-carousels.md)
