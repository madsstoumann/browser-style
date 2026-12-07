# 12. Cards from data

So far every card was written by hand. In a CMS, the content and the look are stored apart,
and a renderer joins them. The card system ships all three parts:

| Part | Where | Holds |
|---|---|---|
| **Content** | One JSON file per card, such as [`data/recipe.json`](../data/recipe.json) | What the card says: headline, summary, images, and the details of its type |
| **Preset** | [`data/card.presets.json`](../data/card.presets.json) | How the card looks: the element and its `variant=`, `media=` and `content=` strings |
| **Renderer** | [`render.js`](../render.js) | Turns content plus preset into card markup, with schema.org structured data |

The content model and the preset model are JSON schemas in
[`cms/baseline/models/`](../../../cms/baseline/models/): `card.schema.json` and
`card-preset.schema.json`.

## Content

A card's content has shared fields, a `schemaType` that says what kind of thing it describes,
and a `details` object with the fields of that type:

```json
{
  "id": "recipe-1",
  "model": "card",
  "fields": {
    "schemaType": "recipe",
    "preset": { "$ref": "card-preset/stack-accordion" },
    "eyebrow": "Pasta",
    "headline": "Classic Spaghetti Carbonara",
    "summary": "The Roman original: guanciale, pecorino, eggs and pepper.",
    "media": [{ "mediaType": "image", "src": "/assets/images/carbonara.png", "alt": "Plate of spaghetti carbonara" }],
    "details": {
      "prepTime": "PT15M",
      "cookTime": "PT20M",
      "servings": 4,
      "ingredients": ["400 g spaghetti", "150 g guanciale", "4 egg yolks", "80 g pecorino romano"]
    },
    "tags": ["Pasta", "Italian", "Quick"],
    "actions": [{ "link": { "text": "Start cooking", "url": "recipes/recipe.html?id=recipe-1" }, "style": "primary" }]
  }
}
```

The shared fields cover most cards: `eyebrow`, `label`, `headline`, `subheadline`,
`summary`, `body`, `published`, `media` (more than one item makes a carousel), `authors`,
`tags`, `actions`, `links`, `furniture` (chip, beacon, sticker, save, play) and `cover`,
which makes the whole card a link. The [card model](card.model.md) lists every field and
every type's `details`.

The [next chapter](13-schema-types.md) lists all 57 values of `schemaType`.

## Presets

A preset is a named look:

```json
"hero": {
  "element": "ui-card",
  "variant": "ovr(bs)",
  "media": "asr(4/3) scm",
  "content": "scl(lg)"
}
```

A card points at a preset with `"preset": { "$ref": "card-preset/hero" }`. Change the
reference and the card changes its look; the content stays the same.

`element` can be `ui-card`, `ui-reveal` (with a `reveal` object for the animation),
`ui-media` for a bare frame or `ui-content` for a bare text block. Presets also set the
headline tag (`headingTag`, `h2` to `h5`), whether the card shows the summary or the full
body (`text`), and the looks of sub-components such as accordions and quotes (`parts`).

The package ships 39 presets. A few of them:

| Preset | Look |
|---|---|
| `stack` | Media above text, 16:9 |
| `showcase` | Media above text, 4:3 |
| `split` | Media beside text, one third to two thirds |
| `panel` | Text only |
| `hero` | Text over a 4:3 image, with a scrim |
| `poster` | Text over a 3:4 image |
| `carousel` | A carousel with dots |
| `flip` | A `<ui-reveal>` that flips |
| `prose` | A bare text column for a full article |

[card.md § Shipped presets](card.md#shipped-presets-datacardpresetsjson) has the full list.

## The renderer

`render.js` has no dependencies and builds HTML strings, so it runs the same in a browser and
in Node:

```js
import { renderCard, loadPresets } from '@browser.style/card/render.js';

const presets = await loadPresets('/node_modules/@browser.style/card/data/card.presets.json');
const recipe = await (await fetch('/content/recipe.json')).json();

grid.insertAdjacentHTML('beforeend', renderCard(recipe, presets));
```

`renderCard(content, presets, cards, options)` takes:

| Argument | Is |
|---|---|
| `content` | One card's JSON, or its `fields` object |
| `presets` | The map from `loadPresets()` |
| `cards` | Optional: other cards by id, for references such as a reveal card's back side or shared FAQ items |
| `options` | Optional: `images` for Cloudflare `srcset`s, `schema` for the structured data mode, `typeChip` to label each card with its type |

Every value from the content is escaped, so the output is safe to insert into the page.

## From teaser to article page

The same content renders as a teaser card and as the full article: swap the preset. The
`prose-article` preset shows the `body` text instead of the summary and lifts the byline
above it, and `prose-article-gate` adds a paywall fade (`content="gate"`) for a subscriber
article.

The card CSS turns on cross-document view transitions, so a teaser can morph into its
article page and back. Give the teaser and the article page the same names with
`data-view`, one for the card and one for its image:

```html
<!-- the teaser, on the list page -->
<ui-card data-view="card-news-1">…<img data-view="hero-news-1" …>…</ui-card>

<!-- the article page -->
<article data-view="card-news-1">…<img data-view="hero-news-1" …>…</article>
```

`data-view` becomes the element's `view-transition-name`. Set the timing with
`--ui-card-vt-duration` and `--ui-card-vt-easing`. With `prefers-reduced-motion`, pages
change without the morph. The
[view transition demo](https://v4.browser.style/ui/card/demo/article.render.html) links three
teasers to their pages, all rendered by `demo/articles/build.js`.

## Structured data

By default the renderer writes schema.org **microdata** into the markup: `itemscope`,
`itemtype` and `itemprop`, plus hidden `<meta>` tags for values the card doesn't show. The
`schema` option changes that:

| `schema` | Markup | Structured data |
|---|---|---|
| `"micro"` (default) | With microdata | In the markup |
| `""` | Clean | None |
| `"jsonld"` | Clean | One JSON-LD block for the page |

For JSON-LD, render the cards in micro mode for `jsonld.js` to read, and the clean markup for
the page:

```js
import { renderCard } from '@browser.style/card/render.js';
import { jsonLdScript } from '@browser.style/card/jsonld.js';

const html = cards.map(c => renderCard(c, presets, {}, { schema: 'jsonld' })).join('');
const ld = jsonLdScript(cards.map(c => renderCard(c, presets)).join(''));
```

`jsonLdScript()` returns a `<script type="application/ld+json">` with one `@graph` for every
item on the page.

Demos: [render.html](https://v4.browser.style/ui/card/demo/render.html) renders every card in
`data/` from JSON, and
[schema.jsonld.html](https://v4.browser.style/ui/card/demo/schema.jsonld.html) shows the
JSON-LD mode.

Next: [Schema.org types →](13-schema-types.md)
