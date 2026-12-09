# 9. How presets work

An editor fills in what a card or a page *says*. How it *looks* is a preset: a saved set of browser-style's tokens with
a name, such as "Stack", "Three columns" or "Rise". A card wears a card preset, a layout block wears a layout preset,
a site wears a theme. Change the preset, and everything wearing it changes with it.

This part of the guide is for whoever designs the site in the backoffice: an administrator, a designer, a developer
on a styling day. Writers and editors pick presets, but do not see the Presets folder and cannot change one
([The backoffice](02-the-backoffice.md)).

## The eleven kinds

Presets live in the **Content** section under **Presets**, a root beside the sites, with a folder per kind:

| Kind | Folder | Decides | Becomes, in browser-style | Picked by |
|---|---|---|---|---|
| **Card** | Cards | How a card is arranged, its scrim, frame and colours | `variant=` and `theme=` on [`<ui-card>`](../../ui/card/docs/07-card.md) | Every card, on its Presentation tab |
| **Media** | Media | The picture's ratio, focus, corners, hover, furniture, carousel | `media=` on [`<ui-media>`](../../ui/card/docs/03-media.md) | A card preset; one card on its own |
| **Text style** | Text | Text size, type, spacing, text on the picture | `content=` on [`<ui-content>`](../../ui/card/docs/05-content.md) | A card preset, a reveal's back, a layout's header |
| **Carousel** | Carousels | Dots, arrows, autoplay, wrap-around | `media=` scroller tokens ([carousels](../../ui/card/docs/10-carousels.md)) | A media preset, a layout's scroller, a deck |
| **Layout** | Layouts | How a layout arranges its items at every screen width, its band, scroller and header | Attributes on [`<lay-out>`](../../layout/docs/04-layouts.md) | A Layout block |
| **Motion** | Motion | How a layout's items move as they scroll into view | `stagger=`, `animate=`, `animate-self=` ([animations](../../layout/docs/08-animations.md)) | A layout preset; one layout block |
| **Theme** | Themes | The site's colours, palette, fonts, space, corners, motion | CSS custom properties over browser-style's [tokens](../../DESIGN.md) | Home › Theme, a site preset |
| **Site** | Sites | What several sites share: theme, icons, contact lines, search, files, headers | Settings, not tokens | Home |
| **Accordion** | Accordions | How accordions and tabs look | `<ui-accordion>` and `<ui-tabs>` attributes | An Accordion block; a card preset |
| **Table** | Tables | How a table in rich text looks | `<ui-table>` and `data-variant` | A table's **Table…** panel; Home › Theme |
| **On this page** | On this page | The look of a page's list of its own sections | The list's custom properties | A page's Navigation tab |

A new project starts with 19 presets: **Stack** (card), **16:9** (media), **Dots and arrows below** (carousel), six
layouts (**Full-width band**, **Two columns**, **Three columns**, **Grid 1-1-2**, **Shelf, scrolling**, **Stack**),
**Rise** (motion), **browser.style** (theme and site), **Plain** (accordion), **Lines** (table) and five *On this
page* looks (**Rail**, **Line**, **Text only**, **Bold**, **Grey line**). The Text folder is empty: the example below
makes the first text style.

## Opening a preset

Every preset opens on its **Preset** tab:

![A card preset's Preset tab: Name, Description, the element, the presets it uses, Used by, and the card it draws](assets/presets-card-preset-tab.webp)

*The card preset "Side by side", made in [chapter 10](10-card-presets.md), drawn on a recipe card.*

| Row | What it is |
|---|---|
| **Name**, **Description** | What it is and when to use it. The description is what a writer reads in the preset picker, so say when to pick it |
| The presets it uses | A card preset uses a media preset and a text style; a layout preset uses a carousel, a motion and a text style. Each is a row with **Used by** (how many presets share it), **Open** (opens it in a sidebar; the card behind follows its unsaved changes) and **Make a copy** |
| **Used by** | Every card, page, block and preset wearing it, each a link. Read it before you change anything |
| **More** | Rows that most presets leave alone, folded away. A fold opens by itself when the preset stores something in it |
| The sample on the right | A real card, layout or page in this preset, drawn as you change it. **A card that uses this preset** picks which card; **Show the back** turns a reveal over |

The tabs after Preset hold the settings, one tab per part (a card preset: Layout, Scrim, Chrome, Theme). Then come
**Preview**, the sample at every width; **Notes**, **Schedule** and **Info**, as on a page.

## Reading a tab

![A text style's Text tab: pictures and buttons for each setting, and the "saves" line under each group](assets/presets-text-style.webp)

- **A picture or a button is a choice.** Point at a picture to read its name. A ringed picture, or a dark button, is
  your pick.
- **Light blue is what you get without a pick**: the value the preset inherits from a narrower width, or what
  browser-style does by itself. Clicking it stores nothing.
- **"saves …"** under each group is exactly what the group writes: browser-style's tokens, such as `scl(lg)` or
  `pad(lg) wid(sm)`. "saves nothing" means browser-style's own look. The card and layout guides explain every token,
  and the chapters that follow link each control to its page there.
- **More** at the end of a group holds its rarer choices.
- **A number on a tab** counts the settings it changes.

## Widths

Many tabs start with a strip of widths. A setting under **Every width** applies at every size; one under a width
applies from that width up, until a wider width says otherwise.

| Preset | Widths | Measured against |
|---|---|---|
| Card, media, text style | **Every width**, **From 400px**, **From 700px** | The card's own width, so a card is laid out by the room it gets, not by the screen ([responsive cards](../../ui/card/docs/08-responsive.md)) |
| Layout | **Every width**, **From 380px**, **From 540px**, **From 720px**, **From 920px**, **From 1140px** | The screen ([breakpoints](../../layout/docs/03-breakpoints.md)) |

So a card in a three-column layout on a wide screen can still be "narrow": each column is a third of the page.

## Making a preset

There are three ways, and every one makes a preset you then name and change.

**Create one from nothing.** Hover any folder under **Presets**, click **+** (or **…** › **Create…**) and pick the
kind. Every kind can be made in every folder, but keep each in its own folder: the pickers open there.

![Create an item under Text: one entry for each kind of preset, and Folder](assets/presets-create.webp)

**Copy one in the tree.** **…** › **Duplicate to…** on a preset, then pick its folder and **Copy**. The copy is named
after the original with " (1)": rename it at the top and in **Name**.

![Duplicate to: the Cards folder picked, ready to copy Stack](assets/presets-duplicate.webp)

**Make a copy from a row.** A row that shows a picked preset (a card preset's Media and Text style, a layout preset's
Carousel and header text style, the theme a site picks) has **Make a copy**: it copies the preset, puts the copy in
the same row and opens it. A theme you may not change, such as **browser.style**, has **Make a copy** at the top of
every tab. This is the quick way to make a variation of what you are looking at.

### Example: a text style from nothing

The Text folder starts empty, so this makes the first text style, **Roomy**: large text, a serif headline, more room
around the text and a shorter line.

1. Hover **Presets › Text**, click **+**, pick **Text style…**.
2. Type **Roomy** at the top and in **Name**. As the **Description**: *Large text with room around it, for a card that
   has space to breathe.*
3. Open the **Text** tab. Under **Scale**, pick **Large** (saves `scl(lg)`).
4. Under **Type groups**, pick **Serif** on the **Headline** row (`hl(serif)`).
5. Under **Spacing**, type **4** in all four **Padding** boxes (`pad(lg)`), and pick **Narrow** under **Measure**
   (`wid(sm)`).
6. **Save and publish**. In the sample, pick a card to see it.

Nothing wears Roomy yet. [Chapter 10](10-card-presets.md) picks it on a card preset.

## Changing a preset safely

- **Changing a preset changes everything wearing it.** **Used by** lists it all. For a different look on one page,
  make a copy, change the copy and pick it there. For one card, use [Only on this
  card](04-cards-and-the-library.md#only-on-this-card) instead.
- **Save** keeps a draft; the site wears what is published. **Save and preview** shows the draft on a page first.
- **A preset is moved, never made again.** Every card, block and picker holds the preset's key, not its name, so
  renaming and moving (**…** › **Move to…**) are safe, and deleting a preset and making "the same one" again breaks
  everything that wore it. Trash a preset only when **Used by** is empty.
- **The backoffice owns a preset once it is edited there.** A developer may keep the presets as files too (chapter
  [18](18-content-as-files.md)); a push from those files keeps every preset changed in the backoffice and says so, and
  a pull writes the backoffice's presets back into the files.

Next: [Card presets →](10-card-presets.md)
