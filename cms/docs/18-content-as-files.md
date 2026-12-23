# 18. Content as files

The models are files ([chapter 16](16-content-model.md)), and so is the content a project starts with: the presets,
the folders, Home, the first pages and Library cards. They are JSON files in `content/`, in the Unified Content Format
(UCF), and a script pushes them into Umbraco. That is what makes a fresh clone install itself, and what lets a
developer design presets on their own machine and send them to a server.

## What is in `content/`

| Path | What | Pushed by |
|---|---|---|
| `preset/<kind>.<id>.json` | The presets, one file each: `preset/card.stack.json` | `push-content.py` |
| `folder/<id>.json` | The folders the presets sit in (Presets › Cards, Presets › Layouts, …) | `push-content.py` |
| `homepage/<id>.json` | Each site's Home | `push-content.py` |
| `page/<id>.json` | Pages | `push-content.py` |
| `library/<id>.json` | Library cards and other Library elements | `push-content.py` (through `push-library.mjs`) |
| `library-folders.json` | The Library's folders: the only place the tree is written | `push-content.py` |
| `releases/<id>.json` | Releases: pages and cards that go live together | `push-content.py` |
| `dictionary.json` | The languages and the words the site prints ([chapter 7](07-languages-menus-and-sites.md)) | `push-dictionary.py` |
| `domains.json` | Each site's host names and language | `push-domains.py` (and the site, as it starts) |
| `presets-retired.json` | Presets and pages that go: binned after the push, their addresses redirected | `push-content.py` |
| `redirects.json` | An old site's addresses and where each goes now ([below](#importing-another-site)) | read by the site, every ten seconds |
| `demo.json` | Asks for the demo: a Library card of each offered type and a Demo page | `build-demo.py`, from `catch-up.py` |
| `manifest.json` | Which node each file became on **this machine**. Never commit it | written by every push |
| `presets-pushed.json` | What each preset was when last pushed, to tell a backoffice edit from a file edit | written by every push |

## A content file

A page, `content/page/weeknight-dinners.json`, shortened:

```json
{
  "id": "weeknight-dinners",
  "model": "page",
  "meta": {
    "locale": "en",
    "status": "published",
    "parent": "homepage/home"
  },
  "name": "Weeknight dinners",
  "fields": {
    "title": "Weeknight dinners",
    "slug": "weeknight-dinners",
    "components": [
      {
        "$block": "layout",
        "fields": {
          "preset": { "$ref": "preset/layout.columns-3" },
          "headline": "Dinner in thirty minutes",
          "items": [
            { "$block": "linked-card", "fields": { "card": [ { "$ref": "library/demo-recipe" } ] } }
          ]
        }
      }
    ]
  }
}
```

| Part | Means |
|---|---|
| `id`, `model` | The file's own name, and the model it is an item of. Together they are its address in other files: `page/weeknight-dinners` |
| `meta.parent` | Where it sits in the tree, by that address, never by an id |
| `meta.status`, `meta.locale` | Published or draft, and its language. A translation is a second file beside it: `weeknight-dinners.da.json` |
| `meta.umbraco.documentType` | The Umbraco type, when a model is kept as more than one and the file is not the model's own. A page needs none |
| `meta.publishDate`, `meta.unpublishDate` | Its dates ([chapter 6](06-working-together.md)), on the item or on any block |
| `{ "$ref": "preset/layout.columns-3" }` | A pick of another item, by its address |
| `{ "$block": "layout", "fields": { … } }` | A block in a blocks field, with its own fields. A layout keeps its cards in `items`, though Umbraco holds them in the layout's area on the page's Block Grid: the push puts them there, a pull takes them back |
| `{ "$asset": "media/<file>" }` | A media item, by its file |

The format is described in full, with every marker, in [UCF](../baseline/pages/UCF.md).

A file never holds a node id. Ids belong to one database: the push resolves every address to this machine's node, and
writes what it made in `content/manifest.json`. That is why the manifest is not committed, and why the same files push
cleanly into a fresh database, a colleague's or a server's.

## Pushing

```sh
python3 scripts/push-content.py              # everything: presets, folders, sites, pages, the Library, releases
python3 scripts/push-content.py --presets    # the presets and their folders only
python3 scripts/push-content.py --root homepage/newsroom   # one site: its Home and the pages under it
python3 scripts/push-content.py --dry-run    # show the plan, change nothing
python3 scripts/push-dictionary.py           # the words: only what Umbraco is missing
python3 scripts/push-domains.py              # the host names
```

The push goes in waves, so a parent always exists before its children and a preset before the presets and cards that
pick it, and then makes a second pass to fill in the references the first could not. It takes a few minutes and
prints little until it ends.

- **One push or sync at a time, and the backoffice closed.** SQLite has one writer.
- **A push sends what a file says, and never clears what it leaves out.** Removing a field's line from a file does
  not empty the field in Umbraco; empty it there.
- **A page pushed again is the file's again.** A push overwrites every page and Library card it has a file for, with
  what the file says, so an editor's changes to that page are gone. On a machine that is the point: the files are the
  demo. On a server, push the pages once, to seed it, and presets after that (`--presets`).
- **Umbraco parents a node only when it makes it.** The push moves a preset or page that sits under another parent
  than its `meta.parent` says, its key kept, so every pick of it still holds.

## Presets travel both ways

A preset is designed in the backoffice ([part 3](09-how-presets-work.md)), on a developer's machine or a server. Once
a preset has been edited there, **Umbraco owns it**: the next push sees that the database changed since the last push
and leaves it alone, and says so. To bring it into the files:

```sh
python3 scripts/pull-presets.py            # write every preset that differs from Umbraco into content/preset/
python3 scripts/pull-presets.py --check    # only say which differ; exit 1 when one does
```

A preset made in the backoffice gets a file named after it (`content/preset/card.side-by-side.json`) and a manifest
entry, so the next push updates it instead of making a second one. The worked examples of
[chapters 10](10-card-presets.md), [11](11-media-text-style-and-carousel-presets.md) and [13](13-theme-and-site-presets.md) came into the files this way:

```json
{
  "$schema": "../../models/preset.schema.json",
  "id": "card.side-by-side",
  "model": "preset",
  "name": "Side by side",
  "meta": { "locale": "en", "status": "published", "parent": "folder/cards" },
  "fields": {
    "name": "Side by side",
    "description": "The picture beside the text from 700px wide, in the Roomy text style. For a card that is the only one in its row.",
    "kind": "card",
    "design": {
      "element": "ui-card",
      "media": { "$ref": "preset/media.frame-16-9-2" },
      "content": { "$ref": "preset/content.roomy" },
      "text": "summary",
      "headingTag": "h3",
      "byline": "tail",
      "cardCorners": "md",
      "responsive": { "xs": { "arrange": "col" }, "lg": { "arrange": "row", "split": "1/2" } }
    }
  }
}
```

Its tokens are under `design`, by the names the preset editor saves, and the presets it picks (its media preset, its
text style) are `$ref`s, so the file pushes anywhere.

> **Check a new file for `umb://document/`.** In starter 0.1.0-next.7 and earlier, a preset that picks another preset
> made in the same pull (Side by side picks Roomy) can be written with Umbraco's raw id instead of a `$ref`, and
> `--check` does not see it. Delete that file and pull again: the second time it is written with the `$ref`.

The round trip, then: design in a backoffice, `pull-presets.py`, commit, and on the next machine or server
`push-content.py --presets`. `push-content.py --force-presets` overwrites the backoffice's copy with the file's, when
the file is the one to keep.

A preset that goes is listed in `content/presets-retired.json`: the push bins it once nothing uses it, and a page
listed there with a `redirects` entry sends its old addresses on.

## Importing another site

A site that replaces another brings its pages, its documents, the links between them and its old addresses. A
developer's own importer writes them as files, and the push and the site do the rest.

| What | Where it goes | What happens |
|---|---|---|
| Documents (PDF, Word, Excel, PowerPoint, OpenDocument, zip, text, CSV, RTF) | `umbraco/wwwroot/assets/files/<folder>/<file>`, its Media folder named in `corpus/media/folders.json` as for a picture | Each becomes a Media **File**, as an upload in Umbraco would. A content file picks it as `{ "$asset": "media/<file>" }` |
| A link in rich text to a page | `<a data-ref="page/<id>" href="/old/address/">` | The push points it at the page, as Umbraco's link picker does, so it follows the page wherever it moves |
| A link in rich text to a document | `<a data-asset="media/<file>" href="/old/file.pdf">` | The same, to the media item |
| The old site's addresses | `content/redirects.json`: `{ "redirects": { "/old/address/": "/new/address/#part" } }` | Each answers a **301** to its new address |
| Its own addresses | A page's **Slug** (`"slug": "weeknight"`) | The page answers at it instead of at its name |

- **A link to a page made later in the push** keeps its old address in the first pass and is pointed at the page in the
  second. One that still has no page after that is named in the push's last warning: the files point at a page they do
  not hold. The content file itself keeps `data-ref` and the old `href`; only what the push sends is rewritten.
- **A redirect** is matched in any case, with or without the last slash, and keeps the request's query unless the
  target has its own. The target is a path or an `https` address; one that leads to itself, an empty one and anything
  under `/umbraco` are refused. The site rereads the file every ten seconds, so a push or a deploy needs no restart.
  It is for addresses the old site had: a page moved in Umbraco gets Umbraco's own redirect (Content › Redirect URL
  Management).
- **A Slug** of one segment (letters of any alphabet, digits, `-`, `_`, `.`) is the address as written, in lower case;
  anything else is cleaned as Umbraco cleans a name. Empty, the page's name makes its address. A changed Slug takes
  effect when the page is published again.

## Moving content between models

When a model changes shape (two card types folded into one, a field renamed), the content moves with a **map**:

```sh
npx ucm map recipe card                     # the model studio's Map: pick which field goes where, save the map
npx ucm content map --map migrations/recipe-to-card.map.json -o ./content-mapped --dry-run
```

The map file is saved in `migrations/`, `ucm lint` checks it, and `ucm content map` writes the moved files to a
folder of their own, to read before they replace anything. The same files then push like any other.

`ucm content pull` and `ucm content push` move content between a CMS and files for a whole model (`-m page`) or one
item (`-I weeknight-dinners`), with its editors' notes (`--with-notes`) and in every language (`-A`). The starter's
scripts are built on them; reach for them to back up content or to copy it to another CMS that UCM supports.

Next: [Rendering →](19-rendering.md)
