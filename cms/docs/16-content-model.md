# 16. The content model

In most Umbraco projects the document types are made by clicking in Settings, and they live in the database. Here
they are files. Every content type is a JSON file in `models/`, written in the Unified Content Model (UCM), and
Umbraco's document types, element types and data types are what `ucm sync` makes from those files. The same file can
be synced into another CMS by that CMS's UCM package.

So you never build a content type in the backoffice. A type made there is overwritten by the next sync, or worse, left
as a difference nobody can see. You change the file, and sync.

## The files

| File | What |
|---|---|
| `models/<id>.schema.json` | A content type: a page type, an element type a page's components can hold, a Library item |
| `models/<id>.fieldset.json` | A field set: fields several models include, such as the SEO fields every page has |
| `models/card.details/<type>.json` | One card type's own fields ([chapter 17](17-card-types-and-page-types.md)) |
| `models/card.offer.json` | The card types this project offers. No file: every type |
| `models/preset.kinds.json` | The fields of each kind of preset |
| `models/taxonomies/<id>.json` | A controlled list: Topics, a picture's labels |
| `models/asset.asset.json` | What every media item carries besides its file |
| `models/collaboration.groups.json`, `models/features.json` | The user groups, and which of them has each feature ([chapter 20](20-modules-and-the-editors-experience.md)) |
| `build/models/` | The models as the site gets them: the base's with each module's added. Written by `python3 scripts/modules.py --models`; never edit it |

## A model file

The smallest real model in the starter is the row of an accordion, `models/accordion-item.schema.json`, shortened:

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "id": "accordion-item",
  "title": "Accordion / tab item",
  "description": "One row of an accordion or a tab set. The label is what you click; the content is what opens.",
  "metadata": { "version": "3.0.0", "icon": "icon-navigation-vertical", "displayField": "label",
                "isElement": true, "allowedInLibrary": true, "localized": true },
  "structure": {
    "layout": [
      { "area": "main", "type": "group", "name": "Item", "fields": ["label", "content", "open"] },
      { "area": "main", "type": "group", "name": "Advanced", "fields": ["media"] }
    ]
  },
  "type": "object",
  "properties": {
    "label":   { "type": "string", "title": "Label", "description": "The clickable header. Plain text only.", "localized": true },
    "content": { "type": "blocks", "title": "Content",
                 "options": { "allowedTypes": ["rich-text", "linked-card", "accordion", "layout"], "flow": "rich-text" } },
    "open":    { "type": "boolean", "title": "Open by default", "localized": false },
    "media":   { "type": "media", "title": "Split media", "localized": false, "options": { "accept": ["image/*", "video/*"] } }
  },
  "required": ["label"]
}
```

| Key | What |
|---|---|
| `id` | The type's id, the same as the file name. Umbraco's alias is its camel case (`accordionItem`) |
| `title`, `description` | What an editor reads: the type's name in every "Add" list, and the text under it |
| `metadata` | What kind of type it is (below) |
| `structure.layout` | The tabs and groups the editor sees, and which fields each holds |
| `properties` | The fields, by key |
| `required` | The fields an editor must fill in |
| `include` | Field sets this model takes in, after its own fields: `"include": ["seo"]` |
| `extends`, `replaces` | A page type built on `page` ([chapter 17](17-card-types-and-page-types.md)) |
| `shapes` | Named shapes: what an object field, or each row of a list, holds |
| `conditions` | Named conditions a `visibleWhen` can use |
| `collaboration` | Which notes this type takes, its review stages, who sees who else is editing |
| `schedule` | Whether an entry, or a block of this type, can have a publish and unpublish date |
| `platforms` | Per-CMS lines: how one CMS stores or draws a field, never what the content is (below) |

| `metadata` | Means |
|---|---|
| `isPage: true` | A page with its own address |
| `isElement: true` | An element: lives inside a page's blocks, not in the tree |
| `allowedInLibrary: true` | An element an editor can also make in the Library, and pick by reference |
| `localized: true` | The type varies by language. Then every field says `localized` itself; `validate-models.py` checks it |
| `displayField` | The field that names an item in lists |
| `icon` | Umbraco's icon name |
| `pruneProperties: true` | A sync removes a property the model no longer has |

## Field types

| `type` | Is | Umbraco draws it as |
|---|---|---|
| `string` | One line of text | Textstring |
| `text` | Several lines | Textarea |
| `richtext` | Formatted text | Rich Text Editor |
| `markdown` | Markdown | Markdown Editor |
| `number` | A number | Numeric |
| `boolean` | Yes or no | True/false toggle |
| `date`, `datetime` | A date, with or without the time | Date Picker |
| `url`, `slug` | An address, a URL-safe name | Textstring |
| `select` | One of a list (`options.choices`) | Dropdown |
| `tags` | Words; `options.taxonomy` takes them from a list | Tags |
| `color` | A colour | Approved Color |
| `media` | A picture, video or file (`options.accept`) | Media Picker |
| `reference` | Another item (`options.referenceType`, `options.where`, `options.multiple`) | Content Picker, or Multinode Treepicker for several |
| `element` | A Library element | Element Picker |
| `blocks` | A list of blocks of the types in `options.allowedTypes` | Block List, or Block Grid when the Umbraco line gives it a `grid` (below) |
| `link` | A link: a page, a media item or an address | Multi URL Picker |
| `object`, `array` | Structured data with a `shape`, or a list of scalars | Textarea holding JSON |
| `geopoint` | A latitude and longitude | Textstring |

Use `blocks` for a list of things that have fields, never `array`: an array of objects is stored as one JSON string.

The options that matter most:

| Option | On | Does |
|---|---|---|
| `allowedTypes` | `blocks` | The block types the list takes, by model id |
| `flow` | `blocks` | The list is text with blocks in it: this block type carries the text |
| `referenceType`, `where` | `reference` | What can be picked: `{ "referenceType": "preset", "where": { "kind": "card" } }` picks card presets only |
| `implied` | `reference` | The item an empty pick stands for (the default preset), read by the renderer, never saved |
| `minItems`, `maxItems` | lists | How many |
| `choices` | `select` | The values, each `{ "value": …, "label": "…" }` |
| `taxonomy` | `tags` | Take the values from `models/taxonomies/<id>.json` |

## Tabs and groups

`structure.layout` is a list of sections. A **tab** has fields, and may hold **groups** of its own; a **group** at
the top level is a box. Every field must be in a tab or a group.

```json
"layout": [
  { "type": "tab", "name": "Content", "fields": ["headline", "items"] },
  { "type": "tab", "name": "Meta", "groups": [
    { "name": "Dates", "fields": ["published", "modified"] },
    { "name": "People", "fields": ["authors"], "collapse": true }
  ] }
]
```

- `collapse: true` on a group starts it closed, its header naming what it holds. Umbraco has no folding group; the
  UCM package adds one.
- **Never mix tabs and top-level groups in one model.** In Umbraco a group outside a tab lands in a tab called
  "Generic", shown first.

## Fields that show only when they apply

`visibleWhen` on a field (or a group) shows it only while a condition holds. It reads another field of the same
model. A page's On this page list (`toc`) offers its Placement and Style only once a corner is picked for it:

```json
"tocPlacement": { "type": "select", "title": "Placement", "visibleWhen": { "field": "toc", "empty": false } }
```

| Test | True when the field |
|---|---|
| `"is": value` | holds this value |
| `"in": [...]`, `"notIn": [...]` | holds one of these, or none of them |
| `"empty": true` or `false` | is empty, or has something |
| `"gt"`, `"gte"`, `"lt"`, `"lte"` | is a number above or below |
| `"contains"`, `"startsWith"`, `"endsWith"` | is text that holds this |
| `{ "feature": "…" }` | (no field) whoever is editing has this feature |
| `{ "all": [...] }`, `{ "any": [...] }`, `{ "not": … }` | combines conditions |

A condition used in several places gets a name in the model's `conditions`, and `visibleWhen` says the name. This is
how the card editor shows only the media fields for the media type picked ([chapter 4](04-cards-and-the-library.md)): the rules are in
the model, so every CMS that reads it shows the same fields.

## Platform lines

What one CMS needs to know that is not content, such as which custom editor draws a field or the colour of a block's
row, goes in the field's (or the model's) `platforms.<cms>` line. A line never adds, drops or retypes a field, and
`ucm lint` fails a model whose line does. Umbraco's:

| `platforms.umbraco` | Does |
|---|---|
| `editor` | The property editor that draws the field (a starter editor such as `Card.TokenSelect`) |
| `blocks` | Per block type: its row's `label` (Umbraco Flavored Markdown: `{=headline}` prints a field), and its colours |
| `startNode`, `ignoreUserStartNodes` | Where a picker opens (`"Presets/On this page"`), and whether it ignores the user's start node |
| `documentTypes` | Per Umbraco type the model is kept as, what that type changes. Under the model's own id it changes the model's type: `page`'s puts Components on a 12-column Block Grid (`"fields": { "components": { "grid": { "columns": 12 } } }`), where a layout holds its items in its own area. Under another name it makes a second type |
| `alias` | Umbraco's alias for the field, when it must differ from its key |

## Check, read and sync

```sh
python3 scripts/modules.py --models   # put the project's models together in build/models/
python3 scripts/validate-models.py    # the starter's own checks, as Umbraco will get the models
npx ucm validate                      # every file against UCM's meta-schemas
MODELS_PATH=build/models npx ucm lint # platform lines, value kinds
MODELS_PATH=build/models npx ucm view # the model studio, in a browser on 127.0.0.1
```

`ucm view` opens the **model studio**: every model, read as UCM has it, as Umbraco gets it or as Contentful would,
with the editor each field gets. It can edit a model and make a new one, and it only ever writes model files.

![The UCM model studio reading the accordion row as Umbraco gets it: each field with its editor, the block labels with their colours, and what a sync does.](assets/model-studio-umbraco.webp)
*The model studio, "Read it as Umbraco": the accordion row's fields, the editor each gets, and its block labels.*

Then sync, from the project's folder. `catch-up.py` does all of this for you; by hand it is:

```sh
export CMS_PLATFORM=umbraco MODELS_PATH=build/models UMBRACO_URL=https://localhost:44390
export UMBRACO_API_KEY="$(dotnet user-secrets list --project umbraco | sed -n 's/^UnifiedSchema:ApiKey = //p')"
for i in 1 2 3; do NODE_TLS_REJECT_UNAUTHORIZED=0 npx ucm sync; done
```

- **Three passes.** The first makes the types, the second connects the references to types that did not exist yet,
  the third must change nothing. A sync reports every type as "Updated" each time; read it for "failed".
- **From the project's folder.** UCM looks for the starter's editor list (`widget-registry.json`) in the folder it
  runs in. Run it from anywhere else and every custom editor is replaced by one that does not exist, with no error.
- `NODE_TLS_REJECT_UNAUTHORIZED=0` is for the development site's own certificate. Never use it against another host.
- A data type whose editor the model changed (an element picker that became a block list, a block list that became a
  block grid) cannot be changed by a sync: `catch-up.py --delete-stale` deletes it and syncs again.

## A worked example: a Quote block

A block an editor can add to any page or layout: the words, who said them, and a link to where.

**1. The model**, `models/quote.schema.json`:

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "id": "quote",
  "title": "Quote",
  "description": "A pull quote: the words, who said them, and where they were said.",
  "metadata": { "version": "1.0.0", "icon": "icon-quote", "displayField": "text", "isElement": true, "localized": true },
  "structure": {
    "layout": [ { "area": "main", "type": "group", "name": "Quote", "fields": ["text", "author", "source"] } ]
  },
  "type": "object",
  "properties": {
    "text":   { "type": "text", "title": "Quote", "description": "The words, without quotation marks.",
                "localized": true, "validation": { "maxLength": 280 } },
    "author": { "type": "string", "title": "Who said it", "localized": true },
    "source": { "type": "url", "title": "Where", "description": "A link to where it was said. Optional.", "localized": false }
  },
  "required": ["text"]
}
```

**2. Where it can go.** A layout can hold anything a page can, so add `"quote"` to the `allowedTypes` of three lists:
`components` in `models/page.schema.json` and `models/homepage.schema.json`, and `items` in `models/layout.schema.json`.
Give it a row label beside the others in each list's `platforms.umbraco.blocks`:

```json
"quote": { "label": "{=text}" }
```

The label also titles the block's dialog ("Add …"); a fixed noun (`"Quote"`) reads better there, the quote itself
reads better in the list. Pick one.

**3. The view.** A block renders through `Views/Partials/BrowserStyle/Components/<alias>.cshtml`. A block with no
view renders as an HTML comment saying so, so nothing breaks before the view exists. Make
`umbraco/Views/Partials/BrowserStyle/Components/quote.cshtml`:

```cshtml
@using Umbraco.Cms.Core.Models.Blocks
@model IBlockReference<IPublishedElement, IPublishedElement>
@{
    var quote = Model.Content;
    var text = quote.Value<string>("text");
    var author = quote.Value<string>("author");
    var source = quote.Value<string>("source");
}
<figure class="quote">
    <blockquote cite="@(string.IsNullOrEmpty(source) ? null : source)">@text</blockquote>
    @if (!string.IsNullOrWhiteSpace(author))
    {
        <figcaption>@author</figcaption>
    }
</figure>
```

**4. Check and sync:** the commands above. `validate-models.py` stops a localized model whose fields do not each say
`localized`. Then restart (`python3 scripts/restart-site.py`): the site compiles its views when it builds, so a new or
changed view shows after a restart.

**5. Use it.** Quote is now in every Add content list. An editor fills it in, and the page shows it once published:

![The Add content dialog behind, and the new Quote block's form in front: Quote, Who said it, Where.](assets/model-quote-edit.webp)
*The Quote block, made from the model file: its group, its three fields, their help texts and the required star.*

![A page's components with the new Quote row inside a layout, labelled with the quote's first words.](assets/model-quote-row.webp)
*The new block in a layout, its row labelled by `{=text}`.*

The model came first, the backoffice followed, and the page renders it. To give the quote a look of its own an editor
can change, it would take a preset kind ([chapter 9](09-how-presets-work.md)); to put a quote on a card instead, see
the `quote` card type ([chapter 17](17-card-types-and-page-types.md)).

Next: [Card types and page types →](17-card-types-and-page-types.md)
