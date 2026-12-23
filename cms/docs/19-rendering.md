# 19. Rendering

The backoffice stores structured data; the site turns it into the markup browser-style styles. This chapter is how a
page is drawn, what a project can change, and what the site does for speed and safety without being asked.

## How a page is drawn

No document type has a template. Every page type (Page, Home, a Listing page, a page type of the project's own) goes
through one controller and one view, `Views/BrowserStyle/Page.cshtml`, in the starter's package:

1. the head: the theme of the page's site, the stylesheets the page needs, the site's token file, then the project's
   own `project.css` and head lines (below);
2. the header, through `Partials/BrowserStyle/Header.cshtml`;
3. the page's components (or a page type's sections), one at a time, each through
   `Views/Partials/BrowserStyle/Components/<block>.cshtml`; a layout draws the items in its area inside it;
4. the footer, through `Partials/BrowserStyle/Footer.cshtml`, then the project's own body lines, then the scripts the
   page drew something for.

A card is drawn by `Card/Card.cshtml`, its type's details by `Card/Details/<type>.cshtml` (or the generic specs list,
[chapter 17](17-card-types-and-page-types.md)), and a preset is turned into its tokens by the same rules the
browser-style renderer uses.

**The card renderer is the spec.** browser-style's `ui/card/render.js` ([the renderer](../../ui/card/docs/card.md#renderer--renderjs))
turns a card's data into `<ui-card>` markup, and its schema demo ([`ui/card/demo/schema.html`](../../ui/card/demo/schema.html))
shows every card type. The Razor views write the same markup from Umbraco's data, so a card in Umbraco looks like the
same card in browser-style's demos, with the same `variant=`, `media=` and `content=` tokens and the same schema.org
microdata. The starter's tests hold the two together.

## Adding to every page

Most of what a project adds needs no copy of the package's views. Each is a file the project writes, and drawn while
the file is there:

| What | Write | Drawn |
|---|---|---|
| A stylesheet of its own | `umbraco/wwwroot/css/project.css` | Linked last in the head, after the theme and the token file, on every page and in every backoffice preview. No restart |
| Lines at the end of the head: a meta, a font, a third-party script with `integrity` and its host in the CSP block's `script-src` | `umbraco/Views/Partials/Project/Head.cshtml` | Before `</head>`. Its model is the page (`IPublishedContent`) |
| Markup at the end of the body: a consent banner, a widget's element | `umbraco/Views/Partials/Project/Body.cshtml` | After the footer, before the page's scripts. Its model is the page |
| An app an editor picks in the App block | `umbraco/Views/Partials/Apps/<id>.cshtml` ([chapter 20](20-modules-and-the-editors-experience.md#adding-an-app)) | Where the block stands |

These are a developer's files. An editor changes the look through presets and the theme, and never adds a script
([chapter 7](07-languages-menus-and-sites.md#site-settings-on-home)): a script in a slot is one a developer put there,
with its `integrity` hash.

## Changing a view

Out of the box a project has no views of its own, and every page is drawn as the package draws it. To draw a part
another way, write a view at the **same path** in `umbraco/Views/`: the site compiles its own views when it builds, and
its view wins over the package's.

| To change | Write in `umbraco/Views/` | Its model |
|---|---|---|
| A new block type | `Partials/BrowserStyle/Components/<alias>.cshtml` ([chapter 16](16-content-model.md#a-worked-example-a-quote-block)) | `IBlockReference<IPublishedElement, IPublishedElement>` |
| A card type's details | `Partials/BrowserStyle/Card/Details/<type>.cshtml` ([chapter 17](17-card-types-and-page-types.md#a-view-of-its-own)) | `CardModel` |
| The header | `Partials/BrowserStyle/Header.cshtml` | `SiteHeader`: the menu (none, and no header is drawn), Home's address, the logo, the site, the basket link, the search box |
| The footer | `Partials/BrowserStyle/Footer.cshtml` | `SiteFooter`: the menu, the site (its name, legal name, contact lines), the year, Home's address, the logo |
| A card, or a part of one | `Partials/BrowserStyle/Card/Card.cshtml`, or `Avatar`, `Byline`, `Column`, `Deck`, `Details`, `Frame`, `Furniture`, `Reveal` beside it | as the package's file |
| One of the package's blocks | `Partials/BrowserStyle/Components/<alias>.cshtml`: `accordion`, `card`, `layout`, `layoutGrid`, `linkedCard`, `media`, `richText` | `IBlockReference<IPublishedElement, IPublishedElement>` |
| The stylesheets in the head | `Partials/BrowserStyle/Head.cshtml` | `PageAssets` |
| The whole page | `BrowserStyle/Page.cshtml` | `IPublishedContent` |

- **Copy it from the package.** The source of every view is in the package on the machine, at the same path:
  ```sh
  cp ~/.nuget/packages/unifiedcontentmodel.umbraco.starter/<version>/Views/Partials/BrowserStyle/Footer.cshtml \
     umbraco/Views/Partials/BrowserStyle/
  ```
  The template made the two `_ViewImports.cshtml` the package's views need, so a copy compiles as it is.
- **Restart after writing or changing a view** (`python3 scripts/restart-site.py` builds the site). `project.css` needs
  none.
- **Keep the menu.** A footer of the project's own can still draw the package's around its own markup:
  `@Html.Raw(NavMarkup.Footer(Model.Menu, Model.Site, Model.Year))`, and `NavMarkup.Header(…)` the same for the header.
- **Scripts follow.** A browser-style element in the project's header, footer or a slot (`<ui-accordion>`) loads its
  script as the package's do.
- **A copy is the project's.** A newer starter's fix to that view does not reach it: compare the two after an upgrade
  ([chapter 21](21-going-live.md)). Copy the least, the footer rather than the page, and prefer a new block type, a
  card type's own view or a rule in `project.css`.
- **Never write a file at one of the package's own static paths** (`wwwroot/css/site-chrome.css`, anything under
  `/browser-style/` or `/App_Plugins/`): the build stops on "Sequence contains more than one element". A rule over the
  package's goes in `project.css`.

A block type with no view is drawn as an HTML comment saying so, so a page never breaks for a missing view.

### The footer's end row

Under the footer's columns the package draws the site's **address block** and a **follow row** ([chapter 7](07-languages-menus-and-sites.md#the-footer)).
The follow row's marks are round, each in its site's colour, from three custom properties a project can set in
`project.css`:

```css
.site-footer .follow a { --profile-bg: var(--color-accent); --profile-ink: #fff; }
```

`--profile-bg` is the circle, `--profile-ink` the mark and `--profile-mark` its size; `[data-profile="linkedin"]` and
the rest pick one site. `--ui-footer-follow-size` and `--ui-footer-follow-gap` size the circles and the space between
them. The footer knows twelve profile sites; another needs a change to the starter.

## Several sites

A site is a **Home** at the root of the tree ([chapter 7](07-languages-menus-and-sites.md#more-than-one-site)): its
own host names, theme, menus, headers and files. A page under a Home wears that Home's site, on any host, in preview
too. For a developer a new site is three things:

1. `content/homepage/<id>.json`, a Home with its site preset;
2. its host names in `content/domains.json` (a local one names its port: `newsroom.localhost:44390`);
3. `push-content.py`, then `push-domains.py` (the site also applies `domains.json` as it starts).

## Speed

| What | How |
|---|---|
| **Output cache** | A page is cached for an hour. Publishing a page, or anything it picks, evicts it; publishing a preset, a site preset or a Library element evicts every page, because any page may wear it. A page with its own Content-Security-Policy and the not-found page are never cached |
| **Scripts per page** | browser-style's behaviour scripts are small modules, one per component. A page loads only the ones whose markup it drew: no carousel, no carousel script |
| **Compression** | Pages and text files go out Brotli or gzip |
| **Cache lifetimes** | Media and images: a day, and a week served stale while it refreshes. Scripts and styles: an hour, or a year when asked for at their content hash, as the views always do |
| **Prerender** | The next page starts drawing when a link is hovered (speculation rules), in browsers that have them |
| **Layout CSS** | The pages load a layout sheet cut to the layout tokens the site's presets use (below) |

### The layout CSS

browser-style's layout system ([the layout guide](../../layout/docs/README.md)) can generate a rule for every layout at
every width; a site needs only the ones its presets use. `npm install` builds `umbraco/wwwroot/css/layout.min.css`
from the presets in `content/` and `layout.all.min.css`, everything, for the backoffice's pickers. Before going live,
build it from what is **published** in Umbraco, so a layout an editor picked in the backoffice is in the file:

```sh
npm run build:layout -- --from-umbraco
```

## Safety

**Response headers are content.** The Content-Security-Policy, Permissions-Policy, HSTS and the rest are blocks on
Home (or its site preset) under **Headers**, each drawn as a form that explains its settings; files such as
`robots.txt`, `sitemap.xml` and `security.txt` are **Root files** under **Files** ([chapter 7](07-languages-menus-and-sites.md#site-settings-on-home)).
A new header or file is a new block, with no deploy. A body can name the site (`{SITE_URL}`, `{SITE_NAME}`) and the
sitemap lists the published pages by itself (`{PAGES}`).

**No editor adds a script.** No field, block or upload lets an editor put a script on the site, and a file in Media
runs none: Media refuses `.html` and `.js` uploads and answers with a policy of its own. A script the site needs is a
developer's line in a view, either a file the site serves itself or a third-party file with `integrity` (Subresource
Integrity) and its host added to the CSP block's `script-src`. The starter's own three inline scripts are allowed by
their hash, which the site adds to whatever policy the editors set.

**Error pages are pages.** Home › **Status pages** pairs a status code (404, 500, 503, …) with a page from the tree,
translated like any page. In development, `/__status/404` (any code) shows each one.

Next: [Modules and the editor's experience →](20-modules-and-the-editors-experience.md)
