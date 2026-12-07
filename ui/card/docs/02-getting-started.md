# 2. Getting started

## Install

The v4 packages are published under the `next` tag:

```bash
npm install @browser.style/base@next @browser.style/card@next
```

Add the packages for what you use:

```bash
npm install @browser.style/carousel@next   # carousel arrows, dots and the Safari polyfill
npm install @browser.style/reveal@next     # <ui-reveal>, cards that open
npm install @browser.style/chip@next       # <ui-chip>, and likewise sticker, save, play, beacon …
```

## Load the CSS

The four core packages each ship one bundle in `dist/`, holding only that package's CSS.
Load them in dependency order, each with its own `<link>`, so the browser fetches them in
parallel:

```html
<link rel="stylesheet" href="/node_modules/@browser.style/base/dist/base.min.css">
<link rel="stylesheet" href="/node_modules/@browser.style/carousel/dist/carousel.min.css">
<link rel="stylesheet" href="/node_modules/@browser.style/card/dist/card.min.css">
<link rel="stylesheet" href="/node_modules/@browser.style/reveal/dist/reveal.min.css">
```

Leave out `carousel` and `reveal` if a page has no carousels and no `<ui-reveal>` cards. The
furniture elements (chip, sticker, save and the rest) each load their own `index.css`:

```html
<link rel="stylesheet" href="/node_modules/@browser.style/chip/index.css">
```

With a bundler, import the same files in the same order:

```js
import '@browser.style/base/dist/base.css'
import '@browser.style/card/dist/card.css'
```

Three sheets are opt-in and stay out of the bundle: `media.shapes.css` for
[shapes](03-media.md#shapes), `media.tint.css` for [tints](03-media.md#tints) and the icon
font from `@browser.style/icon` for icon markers in lists. Link them on the pages that use
them.

## Load the polyfills

Safari doesn't support typed `attr()` or the native carousel controls yet. Two small
scripts fill the gaps, and both do nothing in browsers that don't need them:

```html
<script type="module" src="/node_modules/@browser.style/base/polyfills/attr-fallback.js"></script>
<script type="module">
  if (!CSS.supports('scroll-marker-group: after'))
    import('/node_modules/@browser.style/carousel/polyfill/carousel.js');
</script>
```

A page that also uses `<lay-out>` needs the layout system's own polyfill too
(`@browser.style/layout/polyfills/attr-fallback.js`). The two cover different attributes.

## Your first card

```html
<ui-card media="asr(16/9)">
  <cq-box>
    <ui-media>
      <img src="carbonara.jpg" alt="A plate of spaghetti carbonara">
    </ui-media>
    <ui-content>
      <small data-part="eyebrow">Recipe · Rome</small>
      <h3 data-part="headline">Carbonara, the Roman way</h3>
      <p data-part="summary">Guanciale, pecorino, egg yolks and pepper.</p>
    </ui-content>
  </cq-box>
</ui-card>
```

- The card stacks the image above the text. That is the default arrangement, `col`.
- `media="asr(16/9)"` gives the frame a 16:9 aspect ratio, and the image fills it.
- The `data-part` attributes style the text. The tag is yours to choose: use the heading
  level that fits the page outline.

### Why `<cq-box>`?

`<ui-card>` is a size container, so the card can react to its own width. A container can't
query itself, so the rules that rearrange the card target a child inside it: `<cq-box>`.
Write it by hand in every card. It is the one wrapper the system needs.

## Add the JavaScript (optional)

Every card renders with CSS alone. One optional module adds the extras:

```html
<script type="module" src="/node_modules/@browser.style/card/index.min.js"></script>
```

| Feature | Without JavaScript | With `index.js` |
|---|---|---|
| Carousel | Swipe, snap, arrows and dots | Plus `loop` and autoplay with `auto()` |
| Hover effects | Every effect except three | Plus the cursor-tracked `hov(track)`, `hov(drift)` and `hov(tilt)` |
| Video | Native player | Plus preview facades, `vid()` player tools and the `<ui-play>` button |
| Lightbox | Opens and closes | Plus back-button close and jumping from a grid tile to its slide |

Each part is also available on its own: `carousel.js`, `hover.js`, `video.js` and
`lightbox.js`.

## The demo pages

Every feature in this guide has a demo page. Start at the index:
[v4.browser.style/ui/card](https://v4.browser.style/ui/card/). The
[card gallery](https://v4.browser.style/ui/card/demo/cards.html) shows finished cards for
editorial, commerce, galleries, video and people.

Next: [The media area →](03-media.md)
