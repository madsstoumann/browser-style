# 17. Card types and page types

Two things a project adds more often than any other model: a kind of card (a vehicle, a venue, a menu) and a kind of
page (an article, a product page, a campaign). Neither is a new content type in the usual sense. A card type is a file
the one card model reads; a page type is a page with its own fixed sections.

## Card types

There is one card model. What makes a recipe card a recipe is its **Type** (`schemaType`), picked on the card's
Details tab, and the fields that type brings ([chapter 4](04-cards-and-the-library.md)). The types are files, one
each, in `models/card.details/`:

```
models/card.details/
  shared.json        the picker's groups and the lists every type can look values up in
  recipe.json        a type: its label, group, schema.org itemtype and its fields
  event.json
  …
models/card.offer.json   the types this project offers (no file: all of them)
```

The starter has 57 types, from article to vacation rental. A card always draws its headline, text, media and
buttons the same way; a type adds its own fields under them, and its schema.org markup
([the card guide's schema.org types](../../ui/card/docs/13-schema-types.md)).

### A type file

| Key | Says |
|---|---|
| `label`, `group` | The words in the Type picker, and the group it is listed under (one of `shared.json`'s `groups`) |
| `itemtype` | The schema.org type the card is marked up as (`Car`); `subtypes` the ones it may sharpen to |
| `look` | `"specs"`: with no view of its own (below), the card draws the type's fields as a two-column list, each labelled |
| `fields` | The type's own fields, by schema.org property name |
| `paywalled` | The itemtype is a CreativeWork, an Event or a Place: the card can say it is not free |
| `parts` | The card preset Parts the type draws ([chapter 10](10-card-presets.md)) |

A field is named by its schema.org property on the itemtype (`brand`, `vehicleModelDate`), because the key becomes
the `itemprop` the card writes. It has a `type` (`string`, `text`, `number`, `date`, or an `array` of strings for a
list of short words) and a `label`, which is both the label in the form and the label on the card. A dropdown is
`"type": "select"` with a `lookup`, the name of a list in `shared.json` (`"lookup": "BOOK_FORMATS"`).

### A worked example: Vehicle

A car dealer wants cards for the cars on the lot.

**1. Make the file.** One command writes it, adds the type to `card.offer.json` if the project has one, and adds the
words of the card's first button to the dictionary:

```sh
node scripts/new-card-type.mjs vehicle --label Vehicle --group "Commerce & offers" --itemtype Car \
     --action "Book a test drive" --action-da "Book en prøvetur"
```

**2. Its fields**, in `models/card.details/vehicle.json`:

```json
{
  "types": {
    "vehicle": {
      "label": "Vehicle",
      "group": "Commerce & offers",
      "itemtype": "Car",
      "look": "specs",
      "fields": {
        "brand": { "type": "string", "label": "Make" },
        "model": { "type": "string", "label": "Model" },
        "vehicleModelDate": { "type": "string", "label": "Year" },
        "mileageFromOdometer": { "type": "number", "label": "Mileage (km)" },
        "fuelType": { "type": "string", "label": "Fuel" },
        "vehicleTransmission": { "type": "string", "label": "Gearbox" }
      }
    }
  }
}
```

**3. Build, sync, restart.** The editors read the types from a generated file, and the renderer reads them when the
site starts:

```sh
node scripts/build-card-details.mjs                # the editors' data and corpus/card-details.json
node modules/ai/scripts/build-translate-map.mjs    # with the AI module: which of its words AI translates
# sync three times (chapter 16), then
python3 scripts/restart-site.py
```

`catch-up.py` runs the first two itself, so the type reaches every other machine with a pull.

**4. Use it.** Vehicle is now in the Type picker, under Commerce & offers, and picking it shows its fields:

![A Library card's Details tab with the type Vehicle picked, and its fields: Make, Model, Year, Mileage (km), Fuel and Gearbox.](assets/types-vehicle-details.webp)
*The Details tab of a card whose type is Vehicle: the fields come from the type file, labelled by its `label`s.*

With `look: "specs"` and no view, the card draws them as a list, each value marked up with its schema.org property:

![The card's Preview: the eyebrow, the headline, the summary and a two-column list of make, model, year, mileage, fuel and gearbox.](assets/types-vehicle-preview.webp)
*The same card in its Preview: the generic specs look, with no view written.*

### A view of its own

When the list is not enough, write the type's view:
`umbraco/Views/Partials/BrowserStyle/Card/Details/<type>.cshtml`. The folder is the list of types with a view, and a
view wins over `look`. It gets the card, and its details as JSON:

```cshtml
@using BrowserStyle.Cms.Rendering
@model CardModel
@{
    var d = Model.Details!;
    var km = Schema.Text(d["mileageFromOdometer"]);
}
<dl data-part="specs">
    <dt>Make</dt><dd itemprop="brand">@Schema.Text(d["brand"])</dd>
    <dt>Year</dt><dd itemprop="vehicleModelDate">@Schema.Text(d["vehicleModelDate"])</dd>
    @if (!string.IsNullOrEmpty(km))
    {
        <dt>Mileage</dt><dd itemprop="mileageFromOdometer">@km km</dd>
    }
</dl>
```

Use the card system's own parts (`data-part="specs"`, the [text area's parts](../../ui/card/docs/05-content.md#parts-not-tags)) and the
card looks right in every preset with no CSS of its own. Restart after writing or changing it: the site compiles its
views when it builds.

### Lists on a type

A list of short words (colours, tags) is `{ "type": "array", "items": { "type": "string" } }` and is drawn as chips in
the form. A list of rows with fields (a menu's dishes, a rental's rooms) can be a Block List on the card, shown only
for its type; the field then names its row shape and an Umbraco line:

```json
"features": { "type": "array", "label": "Features", "localized": true, "items": { "shape": "card-feature" },
  "platforms": { "umbraco": { "property": "vehicleFeatures", "blockList": "card-feature",
    "blocks": { "card-feature": { "label": "{=text}" } } } } }
```

Only when a row needs a picker, repeats a shape the card already has, or other cards point at it: every Block List row
is a click and a dialog for the editor. A list of rows draws on the card only in a view of the type's own.

### Which types a project offers

`models/card.offer.json` lists the types this project offers, for every CMS. No file offers every type. A type left
out stays in the folder: its existing cards still draw and still edit (the picker marks it "not offered"), and the
preset Parts only it uses leave the preset editor. `content`, the plain card, is always offered.

## Page types

A **Page** is built from components in any order ([chapter 3](03-pages.md)). A **page type** is a page with its
sections decided in advance: an article always has its introduction, its story and its three related cards, in that
order, and the related cards always sit in three columns.

A page type is one model file that **extends** `page`. It has everything a page has (the title, the SEO, navigation
and headers tabs, its review stages and schedule), and **replaces** the components list with sections of its own. Each
section is a `blocks` field.

### A worked example: Article

`models/article.schema.json`:

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "id": "article",
  "title": "Article",
  "description": "A story: its introduction, its text, and three related cards at the end.",
  "extends": "page",
  "replaces": ["components"],
  "metadata": { "version": "1.0.0", "icon": "icon-article" },
  "type": "object",
  "properties": {
    "intro": {
      "type": "blocks", "title": "Introduction", "description": "One rich text block under the title.",
      "localized": true,
      "options": { "allowedTypes": ["rich-text"], "maxItems": 1 },
      "platforms": { "umbraco": { "blocks": { "rich-text": { "label": "Introduction" } } } }
    },
    "body": {
      "type": "blocks", "title": "Story", "description": "The text, with pictures and quotes in it.",
      "localized": true,
      "options": { "allowedTypes": ["rich-text", "media", "quote"] }
    },
    "related": {
      "type": "blocks", "title": "Read next", "description": "Up to three cards, in three columns.",
      "localized": true,
      "options": { "allowedTypes": ["layout"], "maxItems": 1 },
      "fixed":  { "layout": { "preset": { "$ref": "preset/layout.columns-3" } } },
      "narrow": { "layout": { "items": { "options": { "allowedTypes": ["linked-card"], "maxItems": 3 } } } }
    }
  }
}
```

| Key | Does |
|---|---|
| `extends: "page"` | The model is a page: its fields, field sets, tabs, collaboration and schedule come along |
| `replaces: ["components"]` | Leaves the components list out; the model's own fields take its place on the Content tab |
| `maxItems: 1` | A section of one block |
| `fixed` | Per block type, values the page type sets: the editor neither sees nor changes them. Here the layout's preset: Read next is always three columns, and has no preset field |
| `narrow` | Per block type, a change to that block's fields for this section only: here the layout's items take only shared cards, three at most. It can change a field's `title`, `description`, `options` or `validation` |

A page's Components are a Block Grid, so a layout holds its items in its own area and a card drags from one layout into
another ([chapter 3](03-pages.md)). A page type does not inherit that from `page`'s Umbraco line: a section that takes a
layout says it itself, under the model's own id. Had Article a free section `more` that took layouts, it would end with:

```json
"platforms": { "umbraco": { "documentTypes": { "article": {
  "fields": { "more": { "grid": { "columns": 12 } } } } } } }
```

A section with `fixed` or `narrow`, such as Read next, stays a Block List: Umbraco keeps its blocks as a type of their
own, which has no grid form. Article's Introduction and Story take no layout, so it needs no grid line at all.

Validate and sync three times ([chapter 16](16-content-model.md)), and the type is there. Umbraco gets a document
type for the page type (**Article**), and an element type for each section that fixes or narrows a block
(**Article: Read next**). A page type is offered wherever a page is, so it appears in the Create menu at once:

![Create an item under Home, now offering Page, Article and Listing page.](assets/types-article-create.webp)
*The new page type in the Create menu, with its description.*

![A new Article's Content tab: Title, Slug, then the three sections Introduction, Story and Read next, each with its own Add button.](assets/types-article-editor.webp)
*An Article: the page's own fields, then its three sections where a page has its components.*

It needs no view and no controller. A page type renders through the page's own: its sections are drawn where a page
draws its components, in the model's order, each block with its usual view, and Read next with the preset the page
type fixed.

The Listings module's **Listing page** is a page type built the same way ([chapter 8](08-modules.md#the-listing-page)):
a Cards from pages section, fixed and narrowed, and its own fields for filters and groups.

### When a page type, when a page

| A page type | A page |
|---|---|
| The same sections, in the same order, on every page of its kind | Each page is laid out on its own |
| Some choices are the project's, not the editor's (the related cards' layout) | The editor chooses everything |

The starter lets editors create Page and Listing page. A project's page types join them.

Next: [Content as files →](18-content-as-files.md)
