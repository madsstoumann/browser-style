# 19. Rendering

The backoffice stores structured data; the site turns it into the markup browser-style styles. This chapter is how a
page is drawn, what a project can change, and what the site does for speed and safety without being asked.

## How a page is drawn

No document type has a template. Every page type (Page, Page: BlockGrid, Home, a page type of the project's own)
goes through one controller and one view, `Views/BrowserStyle/Page.cshtml`, in the starter's package:

1. the head: the theme of the page's site, the stylesheets the page needs, the site's token file;
2. the header menu;
3. the page's components (or a page type's sections), one at a time, each through
   `Views/Partials/BrowserStyle/Components/<block>.cshtml`;
4. the footer menu, and the scripts the page drew something for.

A card is drawn by `Card/Card.cshtml`, its type's details by `Card/Details/<type>.cshtml` (or the generic specs list,
[chapter 17](17-card-types-and-page-types.md)), and a preset is turned into its tokens by the same rules the
browser-style renderer uses.

**The card renderer is the spec.** browser-style's `ui/card/render.js` ([the renderer](../../ui/card/docs/card.md#renderer--renderjs))
turns a card's data into `<ui-card>` markup, and its schema demo ([`ui/card/demo/schema.html`](../../ui/card/demo/schema.html))
shows every card type. The Razor views write the same markup from Umbraco's data, so a card in Umbraco looks like the
same card in browser-style's demos, with the same `variant=`, `media=` and `content=` tokens and the same schema.org
microdata. The starter's tests hold the two together.

## Changing a view

The views are compiled into the NuGet package. A project changes one by writing a file of the **same path** in its own
`umbraco/Views/`: that file wins.

| To | Write |
|---|---|
| Draw a new block type | `Views/Partials/BrowserStyle/Components/<alias>.cshtml` ([chapter 16](16-content-model.md#a-worked-example-a-quote-block)) |
| Draw a card type your own way | `Views/Partials/BrowserStyle/Card/Details/<type>.cshtml` ([chapter 17](17-card-types-and-page-types.md#a-view-of-its-own)) |
| Change how the package draws something | A copy of that view, at the same path |

A block type with no view is drawn as an HTML comment saying so, so a page never breaks for a missing view. A new
`.cshtml` file needs no restart. A view that replaces one of the package's is the project's from then on: a newer
starter's change to that view does not reach it. Keep those few, and prefer a new block type or a card type's own
view.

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
