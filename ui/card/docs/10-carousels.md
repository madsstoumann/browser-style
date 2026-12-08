# 10. Carousels, collages, lightboxes and video

Everything so far still applies when the frame holds more than one image. A carousel is a
frame with a token, a collage is a frame with a layout inside, and a lightbox is the same
frame shown full screen.

## Carousels

Put several images in the frame and add `nav`:

```html
<ui-card media="asr(4/3) nav">
  <cq-box>
    <ui-media>
      <img src="villa-1.jpg" alt="The villa from the garden">
      <img src="villa-2.jpg" alt="The pool terrace">
      <img src="villa-3.jpg" alt="The kitchen">
    </ui-media>
    <ui-content>…</ui-content>
  </cq-box>
</ui-card>
```

The frame becomes a scroll-snap scroller, and every child that isn't furniture becomes a
slide: an image, a video, a nested `<ui-media>` or a `<lay-out>`. The arrows and dots are the
browser's own `::scroll-button()` and `::scroll-marker`, styled from the same tokens. In
Safari, the [carousel polyfill](02-getting-started.md#load-the-polyfills) adds real buttons
that look the same. Without either, the carousel is still a swipeable row.

![A carousel exploded: the slides in a row, the frame as the scrollport, and the arrows and markers on top](assets/media-layers/03-carousel-layers.webp)

### Choosing the controls

| Token | Controls |
|---|---|
| `nav` | Arrows and dots, over the image |
| `nav(mrk)` | Dots only |
| `nav(arw)` | Arrows only |
| `nav(blw)`, `nav(abv)` | Arrows and dots in a band below or above the image |
| `nav(non)` | No controls: a plain swipe row |
| `nav(fine)` | Add to any of the above: arrows show only for a mouse or trackpad. On touch screens people swipe, and the dots stay |

Then style them, each axis its own token:

| Token | Values | Does |
|---|---|---|
| `arw()` | `arr` (full arrow) `bare` (no disc) `sqr` `sft` (square, soft square) `lgt` `drk` | Arrow look |
| | `sm lg xl` | Arrow size |
| | `set` plus a cell such as `bs` | Both arrows together, in one cell |
| | `hid`, `rev` | Hide the arrow at the end; show arrows only on hover |
| | `out` | Arrows outside the card, on both sides |
| `mrk()` | `pll` (pills) `hyb` `stp` (step bar) `bar` `tmb` (thumbnails) `lbl` (text labels) `tml` (timeline) `rail` `dyn` (shrinking dots) | Marker style |
| | `sm md lg xl`, a cell such as `bc`, `blw`, `abv` | Marker size and place |
| `tmb()` | `1/1 4/3 3/4 16/9 3/2 2/3` | Thumbnail ratio for `mrk(tmb)` |
| `axis(y)` | | A vertical carousel |

![Nine carousel control styles on the same frame: dots and arrows, timer pills, an arrow pair, a control band, a filmstrip, text labels, a styled scrollbar, bare arrows and a band above](assets/media-layers/04-carousel-controls.webp)

The labels on the controls describe what they do, "previous" and "next", so they read
correctly in a right-to-left page too.

### A step bar

For slides that are read in order, such as a quiz, `mrk(stp)` draws one segment per slide
and fills them up to the current one. Put it in the band above the slides with `nav(abv)`
and a cell such as `mrk(te)`, and add `nav(fine)` so phones get the bar without arrows.

```html
<lay-out md="columns(1)" overflow
  media="nav(abv) nav(fine) mrk(stp) mrk(te) gate">
  …one card per question…
</lay-out>
```

![A three-question sport quiz with a step bar at the top end, two of three segments filled](assets/guide/step-bar.jpg)

The segments show progress; people move with the arrows, by swiping or with the keyboard.
`gate` keeps the next slide hidden until a question is answered, and the bar still counts
every question.

### Autoplay, loop and stagger

- **`auto`** plays the carousel, five seconds a slide; `auto(4s)` sets the time. Pointing at
  the carousel or focusing it pauses it. With a `<ui-play>` in the frame, that button is the
  play and pause control instead.
- **`loop`** makes the last slide continue into the first.
- **`stagger`** animates each slide's text in as the slide snaps into view; `ani()` picks the
  effect (`rise fall lft rgt zom blr fde`).

`auto` and `loop` need `carousel.js` (part of `index.js`). `stagger` is CSS only.

### Several cards on one slide

Every direct child of the frame is a slide, so a wrapper makes a group of cards one slide.
A `<lay-out>` is the easiest wrapper, because it arranges the cards too:

```html
<ui-media media="nav stagger crd(rise) ani(fall) pages">
  <lay-out md="columns(3)" stagger> …three cards… </lay-out>
  <lay-out md="columns(3)" stagger> …three cards… </lay-out>
</ui-media>
```

- **`pages`** handles phones. Below 540px, where `columns(3)` would stack three cards into one
  tall slide, each page opens up and every card becomes its own slide, with its own dot.
- **`crd()`** brings the cards of a slide in one after the other, and **`ani()`** the text
  inside each card, continuing from the card's position. Both take the stagger words above,
  and an `ani()` on one card gives its text its own effect.
- **`--ui-media-gap`** on the frame puts space between the slides.

A `<lay-out>` page is a CSS-only slide: `auto` and `loop` skip it. For those, wrap each group
in a `<ui-slide>` or a `<div>` with a layout of its own.

Demos: [media.carousel.html](https://v4.browser.style/ui/card/demo/media.carousel.html) and
the [carousel builder](https://v4.browser.style/ui/card/demo/media.carousel.builder.html),
which writes the `media=` string for you.

## Furniture that stays

Furniture on a carousel frame scrolls away with the first slide. Add `fixed` and it stays in
place over every slide. For furniture that belongs to one slide, make that slide a nested
`<ui-media>` with its own furniture:

```html
<ui-media media="nav fixed chip(ts)">
  <ui-chip>New</ui-chip>                              <!-- on every slide -->
  <img src="dress-1.jpg" alt="…">
  <ui-media media="sticker(te)">                      <!-- slide 2 only -->
    <img src="dress-2.jpg" alt="…">
    <ui-sticker>−15%</ui-sticker>
  </ui-media>
</ui-media>
```

![Left: without fixed, the frame furniture scrolls away with slide 1. Right: with fixed, it stays over every slide](assets/media-layers/06-fixed-furniture.webp)

## Collages

Give the frame a [`<lay-out>`](../../../layout/docs/README.md) child, and fill it with
smaller frames:

```html
<ui-media media="chip(ts)">
  <lay-out xs="cg(3xs) rg(3xs)" md="grid(3c)">
    <ui-media media="asr(1/1)"><img src="bag-1.jpg" alt="…"></ui-media>
    <ui-media media="asr(1/1)"><img src="bag-2.jpg" alt="…"></ui-media>
    <ui-media media="asr(1/1)"><img src="bag-3.jpg" alt="…"></ui-media>
  </lay-out>
  <ui-chip>Deal</ui-chip>
</ui-media>
```

![A collage: the outer frame, the lay-out grid with thin gutters, the tiles, and the outer furniture on top](assets/media-layers/07-collage.webp)

The collage uses the layout system's attributes for the grid and ordinary `media=` on the
tiles. The outer frame sizes itself to the grid and keeps its own furniture. The gutter
colour comes from the layout: give the `<lay-out>` a `theme=`.

Add `nav` to the outer frame and give it several `<lay-out>` children, and each one becomes a
slide:

![A collage carousel: three collage grids side by side as slides](assets/media-layers/08-collage-carousel.webp)

A collage carousel is CSS only: `loop`, `auto` and the Safari controls skip `<lay-out>`
slides. Wrap each grid in a `<div>` when you need them.

Demo: [media.collage.html](https://v4.browser.style/ui/card/demo/media.collage.html).

## The lightbox

The lightbox shows the frame you already have, full screen. Make the frame a popover and add
a `<ui-lightbox>` button that toggles it:

```html
<ui-media id="gallery" popover media="nav lightbox(bs)">
  <ui-lightbox>
    <button type="button" command="toggle-popover" commandfor="gallery" aria-label="View gallery">
      <ui-icon type="grid"></ui-icon>
    </button>
  </ui-lightbox>
  <img src="villa-1.jpg" alt="…">
  <img src="villa-2.jpg" alt="…">
</ui-media>
```

![The page with a placeholder where the card was, the backdrop, and the same frame lifted into the top layer](assets/media-layers/09-lightbox.webp)

The browser moves the frame into the top layer and back again; the card keeps its place on
the page. In a carousel, put `<ui-lightbox>` before the slides.

While the lightbox is open:

- **`open:grid(2c)`**, `open:grid(3c)` or `open:grid(4c)` shows the images as a grid instead
  of a carousel.
- **`open:furniture`** keeps the frame's furniture visible. By default it hides.
- **`media-open="…"`**, an attribute beside `media=`, switches to other carousel controls,
  such as thumbnails, and back on close. It needs `lightbox.js`.

Demo: [media.lightbox.html](https://v4.browser.style/ui/card/demo/media.lightbox.html).

## Video

A `<video>`, an `<iframe>` or a YouTube or Vimeo embed goes in the frame like an image.
Furniture works as usual, and `vid()` adds player tools on top:

| Token | Adds |
|---|---|
| `vid(cc)` | A captions toggle |
| `vid(pip)` | Picture-in-picture, shown once the video plays |
| `vid(fls)` | Full screen |
| `vid(sm)` to `vid(xl)` | The size of the tool buttons |

![A video frame: the player, a preview image on top until playback starts, a play button and live beacon, and the player tools](assets/media-layers/10-video.webp)

A `<ui-play>` button starts and pauses the video through the `--play-pause` command:

```html
<ui-media media="play(lg) vid(pip) vid(fls)">
  <video id="trailer" src="trailer.mp4" poster="trailer.jpg" preload="none"></video>
  <ui-play><button type="button" command="--play-pause" commandfor="trailer" aria-label="Play trailer">
    <ui-icon type="play"></ui-icon>
  </button></ui-play>
</ui-media>
```

The player tools, the play command and the YouTube and Vimeo preview facades come from
`video.js` (part of `index.js`). [video.md](video.md) covers providers, posters and tracking.

Demo: [media.video.html](https://v4.browser.style/ui/card/demo/media.video.html).

Next: [Cards that open →](11-reveal.md)
