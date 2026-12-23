# The UCM and Umbraco guide

This guide explains a site whose content model is code: the **Unified Content Model (UCM)**, the **Umbraco starter**
built on it, and browser-style's [card](../../ui/card/docs/README.md) and [layout](../../layout/docs/README.md) systems
as its look. It is written for three readers, each with their own part. Read your part's chapters in order the first
time; after that, each one stands on its own.

## For everyone

1. [What is UCM?](01-introduction.md): one content model in JSON, every CMS made from it, and the four ideas the
   backoffice follows.

## For editors

2. [The backoffice](02-the-backoffice.md): signing in, the sections, the Welcome dashboard, the tree and the **?**
   guides.
3. [Pages](03-pages.md): kinds of page, components, layouts and sections, previews, saving and publishing.
4. [Cards and the Library](04-cards-and-the-library.md): a card's tabs, its type and details, media, links, and
   changes for one card only.
5. [Text, pictures and files](05-text-pictures-and-files.md): rich text and its effects, tables, Media, labels, video
   and audio.
6. [Working together, scheduling and releases](06-working-together.md): notes, review stages, dates on pages and
   blocks, releases, and features per group.
7. [Languages, menus and more than one site](07-languages-menus-and-sites.md): translating, the dictionary, menus,
   the footer's address and social links, *On this page*, Home's settings, several sites.
8. [Search, lists of pages, apps and AI](08-modules.md): what the modules add for an editor.

## Presets: making the look in Umbraco

9. [How presets work](09-how-presets-work.md): the eleven kinds, the Presets tree, the Preset tab, widths, and making
   a preset of your own.
10. [Card presets](10-card-presets.md): a card preset step by step, and the `variant=` token every control writes.
11. [Media, text style and carousel presets](11-media-text-style-and-carousel-presets.md): the frame, the text and the
    scroller, with their `media=` and `content=` tokens.
12. [Layout and motion presets](12-layout-and-motion-presets.md): a layout at every width, its band, scroller, motion
    and header.
13. [Theme and site presets](13-theme-and-site-presets.md): colours, the palette, fonts, corners and space, shared
    between sites.
14. [Accordion, table and On this page presets](14-accordion-table-and-toc-presets.md): the three smaller kinds.

## For developers

15. [Getting started](15-getting-started.md): from `dotnet new ucm-umbraco` to a running site.
16. [The content model](16-content-model.md): `models/*.schema.json`, the field types, tabs and groups, blocks, and
    `ucm sync`.
17. [Card types and page types](17-card-types-and-page-types.md): one card with typed details, and pages with fixed
    sections.
18. [Content as files](18-content-as-files.md): UCF, pushing and pulling content and presets, importing another site,
    and moving content between models.
19. [Rendering](19-rendering.md): Razor in the markup the card renderer emits, a project's own stylesheet, slots and
    views, sites, caching, the layout CSS build.
20. [Modules and the editor's experience](20-modules-and-the-editors-experience.md): the five modules, adding an app,
    features per group, notes, the **?** guides and translations.
21. [Going live and keeping up](21-going-live.md): Azure, environments, and updating the packages.

## The packages

Everything in this guide installs from public registries:

| Package | Registry | What it is |
|---|---|---|
| `@unified-content-model/core` | npm | The `ucm` command: validate, lint, sync, content push and pull, the model studio |
| `@unified-content-model/umbraco` | npm | The Umbraco adapter for the `ucm` command |
| `UnifiedContentModel.Umbraco` | NuGet | UCM's side inside Umbraco: the importer, notes, review stages, scheduling, features per group |
| `UnifiedContentModel.Umbraco.Starter.Templates` | NuGet | `dotnet new ucm-umbraco` |
| `UnifiedContentModel.Umbraco.Starter` (and `.AI`, `.Search`, `.Apps`, `.Dashboard`, `.Listings`) | NuGet | The site's code, views and backoffice editors, and one package per module |
| `@unified-content-model/umbraco-starter` (and `-ai`, `-search`, `-apps`, `-dashboard`, `-listings`) | npm | A project's own files: models, scripts, starter content, docs |
| `@browser.style/card`, `@browser.style/layout`, `@browser.style/base` … | npm | The look |

> **About the screenshots.** They come from a new project made with
> `dotnet new ucm-umbraco --ai --site-search --apps --dashboard --listings --demo` (Umbraco 18.2), with pictures from
> browser-style's demo images added to ten of its demo cards (four on the holiday rental), the presets the examples in
> chapters 9, 10 and 13 make, the Quote block, Vehicle card type and Article page type that chapters 16 and 17 add, and
> a footer menu with the site preset's contact lines (chapter 7). Most were taken on starter `0.1.0-next.6`; the ones
> of what changed since (pages, the footer, the theme's rows, the Quote and Article examples) on `0.1.0-next.14`. All
> are Chromium at 1440px wide. Your site has its own pages, cards and colours, but the screens are the same.
