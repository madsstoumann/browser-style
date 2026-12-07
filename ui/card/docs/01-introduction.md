# 1. What is the card system?

Count the cards on a typical front page: a news teaser, a product tile, a recipe, an event,
a testimonial, a podcast episode, a job opening. They look different, but every one of them
is a picture and some text. Some put the picture on top, some beside the text, some put the
text over the picture. Some add a "Sale" chip, a heart or a play button.

The card system builds all of them from the same three elements:

```html
<ui-card variant="col md:row" media="asr(16/9) chip(ts)" content="scl(lg) pad(md)">
  <cq-box>
    <ui-media>
      <img src="carbonara.jpg" alt="A plate of spaghetti carbonara">
      <ui-chip>New</ui-chip>
    </ui-media>
    <ui-content>
      <small data-part="eyebrow">Recipe · Rome</small>
      <h3 data-part="headline">Carbonara, the Roman way</h3>
      <p data-part="summary">Guanciale, pecorino, egg yolks and pepper.</p>
    </ui-content>
  </cq-box>
</ui-card>
```

Read the attributes like a sentence: *"media on top, side by side once the card is 25rem
wide; a 16:9 frame with a chip in the top start corner; a large type scale with medium
padding."*

![The card exploded into four layers: the host surface, the arrangement grid, the media area and the text area](assets/card-layers/C01-anatomy.webp)

| Element | Attribute | What it is |
|---|---|---|
| `<ui-card>` | `variant=` | The **host**: background, corners, shadow, and the arrangement of the two areas |
| `<cq-box>` | none | The grid inside the host that places the two areas |
| `<ui-media>` | `media=` | The **media area**: an image, video, map or carousel, plus the furniture on top of it |
| `<ui-content>` | `content=` | The **text area**: eyebrow, headline, summary, byline, tags and actions |

Each attribute is a short language of its own. `variant=` arranges the card, `media=`
configures the frame and `content=` configures the text. A fourth attribute, `theme=`, is
shared with the rest of browser.style and colours the card.

## What you get

**One card for every kind of content.** A teaser, a product, a hero banner and a profile
are the same markup with different tokens. Swap `variant="col"` for `variant="ovr(bs)"` and
the text moves onto the image. See [The card](07-card.md).

**A card that measures itself.** The `md:` and `lg:` prefixes are container queries against
the card's own width, so the same card can be a column in a sidebar and a row in a hero on
the same page. See [Responsive cards](08-responsive.md).

**A type scale that follows the card.** Font sizes grow with the card's width, and one token,
`scl()`, moves every part up or down a step. See [The type scale](06-typography.md).

**A frame that does a lot.** Aspect ratios, focal points, hover effects, tints, scrims,
shapes, furniture on a nine-cell grid, carousels, collages, a lightbox and video, all from
the `media=` attribute. See [The media area](03-media.md) and the chapters after it.

**Cards from data.** A renderer turns JSON content into card markup with schema.org
structured data, for 57 content types. See [Cards from data](12-data.md) and
[Schema.org types](13-schema-types.md).

## How it works, briefly

Every token writes one or two CSS custom properties, and the elements read them:

```css
:where([media~="asr(16/9)"]) { --ui-media-ar: 16 / 9; }
```

Custom properties inherit, so a token works on the element itself or on the card around it.
All the rules use `:where()` and live in the `bs-component` cascade layer, so your own CSS
overrides anything without `!important`.

The elements are custom elements in the light DOM, styled by attribute selectors. The cards
render with CSS alone; JavaScript adds extras such as carousel autoplay, cursor-tracked hover
effects and video controls.

## What it needs

- **[`@browser.style/base`](../../base/)**, loaded first. It provides the design tokens, the
  colour palette, the themes and the animation engines.
- **Browsers:** Chrome 150+ and Safari 26.5+. Safari doesn't support typed `attr()` or the
  native carousel controls yet, so pages load two small polyfills (see
  [Getting started](02-getting-started.md)). Firefox isn't a support target.
- **Optional:** [`@browser.style/carousel`](../../carousel/) for carousel controls,
  [`@browser.style/reveal`](../../reveal/) for cards that open, and
  [`@browser.style/layout`](../../../layout/) to arrange cards in sections.

Next: [Getting started →](02-getting-started.md)
