# 20. Modules and the editor's experience

The base is the card and layout systems, every preset kind, pages, sites and languages. Five larger features are
**modules**, which a project switches on or leaves out: what an editor sees of them is
[chapter 8](08-modules.md). This chapter is how they are switched, how they plug in, and the parts of the backoffice
a developer shapes for editors: who has which feature, the notes and review stages, the help, and the words.

## The five modules

| Module | Adds | Needs | NuGet | npm |
|---|---|---|---|---|
| **AI** | The writing assistant, Studio, pictures that describe themselves, translation as drafts, the AI features per user group | an OpenAI key | `UnifiedContentModel.Umbraco.Starter.AI` | `@unified-content-model/umbraco-starter-ai` |
| **Search** | Search by meaning, the search page and boxes, Ask | AI | `….Starter.Search` | `…/umbraco-starter-search` |
| **Apps** | The App block, the basket, WebMCP | | `….Starter.Apps` | `…/umbraco-starter-apps` |
| **Dashboard** | A Welcome dashboard per user group | AI | `….Starter.Dashboard` | `…/umbraco-starter-dashboard` |
| **Listings** | The Cards from pages block, the Listing page, a page's Topics | | `….Starter.Listings` | `…/umbraco-starter-listings` |

Like the base, a module is two packages: its code (server, views, backoffice editors) is the NuGet package, its files
(models, words, scripts, docs) the npm package, copied into `modules/<id>/` by `npm install`.

## Switching a module

The one switch is the module's `PackageReference` in `umbraco/<name>.csproj`. Everything reads it: the build, the
models, the words, `catch-up.py` and the tests.

```sh
npm install @unified-content-model/umbraco-starter-search@<the starter's version>
python3 scripts/modules.py --on search      # the reference; refused while a module it needs is off
python3 scripts/restart-site.py && python3 scripts/catch-up.py
```

```sh
python3 scripts/modules.py                  # every module, on or off, and what each needs
python3 scripts/modules.py --off apps       # refused while an on module needs it
python3 scripts/modules.py --check          # exit 1 when a module lacks one it needs, or a patch fails
```

`npm uninstall` takes the files away again, except the ones the project changed. Switching a module off does not
delete what it made in Umbraco: its types, its blocks on pages and its content stay until someone removes them.

## How a module plugs in

**The base names no module.** A module adds to the base in three ways, so the base works the same with none of them:

| Way | What |
|---|---|
| Its own models | `modules/<id>/models/`: Listings' `listing` page type and `cards-from-pages` block |
| Patches to the base's models | `modules/<id>/models/patches/<base file>`: a JSON Patch that adds a block to a list or a field to a tab. A `test` step in it stops the build if the base moved |
| Seams in the code | Interfaces the base asks and answers "nothing" to by default: is there a search box, a basket, extra stylesheets for these components. A module registers its own answer |

`python3 scripts/modules.py --models` puts the base's models and each on module's together, patches applied, in
`build/models/`, which is what is synced ([chapter 16](16-content-model.md#check-read-and-sync)). Listings' patch to
`page.schema.json`, for example, starts:

```json
{
  "patch": [
    { "op": "add", "path": "/properties/components/options/allowedTypes/-", "value": "cards-from-pages" },
    { "op": "add", "path": "/properties/components/platforms/umbraco/blocks/cards-from-pages",
      "value": { "label": "Cards from pages", "backgroundColor": "#e0f4f8", "iconColor": "#0891b2" } }
  ]
}
```

A project's own additions need none of this: its models, views and words are its own files
([chapters 16](16-content-model.md) and [17](17-card-types-and-page-types.md)).

## Adding an app

An **app** is an interactive component with its own script and state: a calculator, a finder, a form that answers. An
editor places one with the Apps module's **App** block and picks it in a dropdown ([chapter 8](08-modules.md#apps)). A
developer adds one by writing **one view**: the dropdown is the list of views in one folder, so there is no model to
change and nothing to sync.

| File, in the project | What it is | Needed |
|---|---|---|
| `umbraco/Views/Partials/Apps/<id>.cshtml` | The app: its markup, and on its first line its name in the dropdown | yes |
| `umbraco/wwwroot/css/apps/<id>.css` | Its stylesheet, linked only on the pages that hold the app | no |
| `umbraco/wwwroot/js/apps/<id>.js` | Its script, loaded by the view | no |
| any `.cs` file in `umbraco/` | A controller or service of its own, for what the server works out | no |

`<id>` is the file's name, and the block stores it: a renamed file is another app, and the pages that held the old one
draw nothing until an editor picks the new one.

1. A project made with `--apps` has an **Example app** in those three places (`example-app`): copy its files under the
   new name.
2. Name it on the view's first line:

   ```cshtml
   @attribute [App("Trip planner", "Finds the next bus", Stylesheet = "/css/apps/trip-planner.css")]
   @model IBlockReference<IPublishedElement, IPublishedElement>

   <section class="trip-planner">
     …
   </section>
   <script type="module" src="/js/apps/trip-planner.js" asp-append-version="true"></script>
   ```

3. **Restart** (`python3 scripts/restart-site.py`): it compiles the view, and the app is in the dropdown.
4. Place it: a page › Components › **App**, pick it, publish.

| In `[App(…)]` | Means | Left out |
|---|---|---|
| first value | The name in the dropdown and on the block's row | The file's name: `trip-planner` reads "Trip planner" |
| second value | What it does, under the dropdown and on the row | Nothing shown |
| `Stylesheet = "/css/apps/….css"` | Linked in the head of a page that holds the app | No stylesheet |
| `Card = true` | It reads a Library card the editor picks, as the Recipe app does | It takes no card |
| `CardType = "recipe"` | Offered only while the project offers that card type | Always offered |

A file whose name starts with `_` is no app: it is a part several apps share (`<partial name="Apps/_part" />`). An app
that takes a card also needs its id in the two `visibleWhen` lists of `modules/apps/models/app.schema.json` (`card` and
`preset`), so the editor sees those rows for it, and a `catch-up.py`.

- **A page is cached, the same for every visitor.** What depends on the visitor, the time or an answer belongs in the
  script, or in a controller the script asks. A change to the view or C# needs a restart; a change to the CSS or the
  script needs none, but open the page with a new query (`?1`, `?2`) to see it before the cache turns over.
- **No script inside the view.** The Content-Security-Policy runs files from the site only: an inline `<script>` or an
  `onclick` is blocked. Another host's script or API goes in the policy's `script-src` or `connect-src` on
  Home › **Headers**.
- **One of each app per page.** Its script may use fixed ids.
- **Keep its CSS under its own class**, with the theme's custom properties (`var(--color-surface-alt)`,
  `var(--spacing-md)`): the theme's editor shows each property's name under its row
  ([chapter 13](13-theme-and-site-presets.md)).
- **Words in more than one language** are dictionary words: `@Labels.T("ui.trip.title")` ([Words the site prints](#words-the-site-prints)).

| What you see | Why |
|---|---|
| It is not in the dropdown | No restart yet, the name starts with `_`, it is in a folder below `Apps/`, or its `CardType` is not offered |
| The old look after a change to its CSS or script | The page is cached: a new query, or publish |
| The build stops on CS0246, `App` or `IBlockReference` not found | `umbraco/Views/Partials/Apps/_ViewImports.cshtml` is missing: a project made before 0.1.0-next.13 creates it with `@using BrowserStyle.Cms.Rendering` and `@using Umbraco.Cms.Core.Models.Blocks` |
| The page holds an HTML comment, "a page holds one of each app" | The app is on the page twice |
| The script does nothing, and the console names the Content-Security-Policy | An inline script, or another host's |

## Who has which feature

Some features are switched per **user group**: Notes, Review stages, Who else is here, Schedule and Releases from UCM,
and with the AI module each of its thirteen AI features. Two files say it:

| File | Says |
|---|---|
| `models/collaboration.groups.json` | The site's groups (Editors, Writers, Translators, Administrators), and what each is called in each CMS |
| `models/features.json` | Which groups have each feature. A feature left out is on for every group; `{ "on": false }` takes it off the site |

```json
{
  "notes":    { "groups": ["editors", "writers", "translators", "administrators"] },
  "releases": { "groups": ["editors", "administrators"] }
}
```

`ucm sync` applies a feature when its entry changes. An administrator can change the ticks in the backoffice, under
**Settings › Features** ([chapter 6](06-working-together.md)); `ucm features pull` writes them back to the file, and
`ucm features lint` checks it.

## Notes, review stages and presence

Each model says what working together means for its items, in `collaboration`:

```json
"collaboration": {
  "notes": ["comment", "todo"],
  "beforePublish": "todos-marked",
  "dueSoon": "P2D",
  "reviewers": ["editors"],
  "workflow": {
    "stages": [
      { "id": "draft", "title": "Draft" },
      { "id": "review", "title": "In review", "move": ["writers", "editors"] },
      { "id": "approved", "title": "Approved", "move": ["editors"] }
    ],
    "publishFrom": "approved"
  },
  "presence": true
}
```

| Key | Does |
|---|---|
| `notes` | What editors can add: comments, to-dos, both, or `[]` for none |
| `beforePublish` | Which open to-dos stop a publish: `none`, those marked "before publish", or `todos-all` |
| `dueSoon` | When a to-do counts as due soon (an ISO 8601 duration: `P2D`, `PT12H`) |
| `reviewers` | The groups offered first when a to-do is assigned |
| `workflow` | Review stages: the stages an item moves through (Draft, In review, Approved), who may move it, and the stage it is published from |
| `presence` | Who else has the item open, and a warning before a save replaces someone's newer one |

That is the starter's Page and Card: a writer can send a page for review, only an editor can approve it, and it is
published from Approved. A page type inherits its page's ([chapter 17](17-card-types-and-page-types.md)).

## Help where the editor needs it

Most of a backoffice that explains itself comes from the model:

- a model's `title` and `description` are the name and the line under it in every **Add** list;
- a field's `title` and `description` are its label and the help under it;
- a group's name, and `collapse: true` for the ones most editors never open;
- `visibleWhen`, so a field shows only when it applies ([chapter 16](16-content-model.md#fields-that-show-only-when-they-apply)).

The starter's own editors also have a **?** beside a widget's heading, opening a short guide
([chapter 2](02-the-backoffice.md)). The guides are one English file in the package, and a module adds its own
through the same file's `addGuides()`. Write a description as you would explain the field to a new colleague: what it
does on the page, not what it is in the database.

## Words the site prints

A word the renderer writes (a button's default text, an aria-label, a unit) is a **dictionary item**, translated in
the backoffice under **Translation** ([chapter 7](07-languages-menus-and-sites.md#words-the-site-prints)). The file is
`content/dictionary.json`: the languages, then groups of items, each item with a value per language:

```json
"action": {
  "label": "Standard button text (per card type)",
  "items": {
    "action.vehicle": { "en": "Book a test drive", "da": "Book en prøvetur" }
  }
}
```

A view prints one with `Labels.T("action.vehicle")`, in the page's language. `push-dictionary.py` adds what Umbraco
is missing and never overwrites a translator's change; `pull-dictionary.py` writes the backoffice's words back to the
file. A word an editor **writes** (a headline, a summary) is translated with the page; a word an editor **picks** (a
dietary tag, a badge) or the renderer **prints** is looked up in the dictionary.

Next: [Going live and keeping up →](21-going-live.md)
