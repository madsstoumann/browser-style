# 1. What is UCM?

Every CMS asks you to build your content model by clicking: a document type here, a field there, a block list with
its allowed blocks. The model ends up living inside one database, in one CMS's own words. Moving it to another
environment means clicking it again; moving it to another CMS means starting over; and nobody can review a change to
it the way they review code.

The **Unified Content Model (UCM)** turns that around. The content model is a folder of JSON files, kept in git with
the rest of the project, and a command makes the CMS match them:

```json
{
  "id": "accordion",
  "title": "Accordion or tabs",
  "description": "Rows that open, as an accordion or as tabs. The look is the accordion preset it picks.",
  "metadata": { "isElement": true, "icon": "icon-navigation-vertical" },
  "properties": {
    "items": {
      "type": "blocks",
      "title": "Items",
      "options": { "allowedTypes": ["accordion-item"], "minItems": 1 }
    },
    "preset": {
      "type": "reference",
      "title": "Preset",
      "options": { "referenceType": "preset", "where": { "kind": "accordion" } }
    }
  }
}
```

```bash
npx ucm sync
```

Umbraco now has an element type called *Accordion or tabs*, with a block list that takes accordion items and a picker
that offers only accordion presets. The same file makes a content type in Contentful, a component in Storyblok or a
schema in Sanity: the differences live in UCM's adapters, not in your model.

## Three layers

This guide is about a complete site built that way, in three layers:

| Layer | What it is | Where it comes from |
|---|---|---|
| **UCM** | The content model as JSON, the `ucm` command, and the adapters for each CMS | npm `@unified-content-model/core` and `@unified-content-model/<cms>`, NuGet `UnifiedContentModel.Umbraco` |
| **The Umbraco starter** | An Umbraco 18 site on UCM: one card model with 57 schema.org types, eleven kinds of preset with their editors, a Razor renderer, multi-site, scheduling and notes | NuGet `UnifiedContentModel.Umbraco.Starter*` and `dotnet new ucm-umbraco` |
| **browser-style** | The look: the [card system](../../ui/card/docs/README.md) and the [layout system](../../layout/docs/README.md), plain CSS | npm `@browser.style/*` |

You can use UCM on its own with any CMS it supports. The starter is the fastest way to a site where editors never
touch CSS, and that is what most of this guide shows.

## The four ideas

Everything an editor sees follows from four ideas.

1. **A page is built from components.** An editor adds blocks to a page: layouts, cards, rich text, pictures, an
   accordion, a search box. Nobody writes HTML.
2. **A card is a piece of content.** A recipe, a product, an event, a podcast episode, a quote. A card says *what kind
   of thing* it is (its schema.org type), so it asks only for the fields that kind needs, and it tells search engines
   what it is about. A card lives on one page, or in the **Library** so many pages can show it.
3. **A preset is a look.** Nobody styles a card by hand. A card wears a card preset ("Stack", "Poster", "Hero"), and
   every card wearing it changes when the preset changes. A preset stores browser-style's tokens, such as
   `variant="col md:row"` or `media="asr(16/9)"`, chosen with pictures rather than typed.
4. **A layout arranges things.** A layout block wears a layout preset (three columns, a bento grid, a carousel) and
   places what you put inside it. Give it a headline and it becomes a section of the page.

In short: **the preset carries the design, the editor carries the content.**

![A Block Grid page in the backoffice, with real previews of its cards](assets/pages-show-previews.webp)

## The UC family

UCM is the first of a small family of specifications that share the same idea: one description, every CMS.

| Spec | Name | What it covers |
|---|---|---|
| **UCM** | Unified Content Model | Content *types*: the models in `models/` |
| **UCF** | Unified Content Format | Content *entries* as files: one JSON file per page, card or preset in `content/` |
| **UCR** | Unified Content Retrieval | Reading content from any CMS, with references resolved to a set depth |
| **UCN** | Unified Content Notifications | CMS events (published, deleted, …) in one shape, for webhooks |
| **UCC** | Unified Content Collaboration | Editors' notes on content: comments, to-dos, review stages, who else is here |
| **UCS** | Unified Content Submissions | Answers coming back from a site, such as form posts (a package of its own, `@unified-content-model/forms`) |

You meet UCM and UCF as a developer ([The content model](16-content-model.md), [Content as files](18-content-as-files.md)),
and UCC as an editor ([Working together](06-working-together.md)).

## Who does what

| Person | Works in | Reads |
|---|---|---|
| **Editor** | The backoffice: pages, cards, pictures, menus | Chapters 2 to 8 |
| **Designer or administrator** | The backoffice's Presets: the looks every card and layout wears | Chapters 9 to 14 |
| **Developer** | The models, the content files, the views, the deployment | Chapters 15 to 21 |

The chapters for each person stand on their own. A developer who has never opened the backoffice will still find the
editors' chapters the quickest way to see what the models are for.

## What it needs

- **Umbraco 18.2** on **.NET 10**. The starter makes the site for you ([Getting started](15-getting-started.md)).
- **Node 22** for the `ucm` command and the build, and **Python 3** for the starter's scripts.
- **Browsers:** what browser-style supports, Chrome 150+ and Safari 26.5+, for the pages; the backoffice runs in
  any browser Umbraco supports.

Next: [The backoffice →](02-the-backoffice.md)
