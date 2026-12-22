# 3. Pages

A page is a title, an address and a list of **components**: layouts, cards, rich text, pictures. You never write HTML
and never choose a font; you pick components, fill them in, and the presets they wear decide how they look.

## Making a page

1. In the tree, hover over the page the new one should sit under and click **+** (or **…** → **Create**).
2. Pick the kind of page.
3. Give it a name at the top and a **Title**. Its address is made from the name, unless you write a **Slug** on the
   Content tab: then the Slug is its address (`weeknight` gives `/weeknight/` under its parent's address), from the
   next time the page is published.
4. Add components, then **Save**, **Save and preview** or **Save and publish**.

![Create an item under Home: Page and Listing page](assets/pages-create.webp)

| Kind | What it is |
|---|---|
| **Page** | Components one under the other. A layout shows the items it holds inside it, side by side, you can drag a card from one layout into another, and the editor can draw real previews |
| **Listing page** | A page of cards that fills itself, with filters (with the Listings module, see [Lists of pages](08-modules.md#lists-of-pages)) |
| A kind your project made | A page whose sections are already there to fill in (see [Pages with fixed sections](#pages-with-fixed-sections)) |

A page has four tabs:

| Tab | What it holds |
|---|---|
| **Content** | The **Title**, the **Slug** and the **Components** |
| **SEO** | What search engines and social media show: meta description, canonical URL, robots directives, the Open Graph title, description, image and type, and, with the Listings module, **Topics** |
| **Navigation** | Which menus the page shows, whether it is listed in menus, and an *On this page* list |
| **Headers** | Technical settings for browsers, left to whoever runs the site |

![A page with two sections of shared cards](assets/pages-editor.webp)

*The page "Weeknight dinners": two layouts, each holding shared cards from the Library.*

## Components

Click **Add content** to add a component. What a layout holds sits under it on the page, indented, and every layout
ends in an **Add content** of its own, which adds inside it; the last **Add content**, at the bottom, adds to the page.

![Add content: the components a page offers](assets/pages-add-content.webp)

| Component | What it is |
|---|---|
| **Layout** | Arranges what you put inside it with a layout preset. With a headline it becomes a section of the page |
| **Card** | A card written right here, on this page only |
| **Shared card** | A card from the Library. Its row says "Shared — edited in the Library" |
| **Rich text** | Formatted text, links, tables and images |
| **Media frame** | One or more pictures or videos in a frame of their own |
| **Accordion or tabs** | Rows that open and close, or a set of tabs |
| **Cards from pages** | Cards made from this site's pages, kept up to date by themselves (Listings module) |
| **Search** | A search box for the site's pages (Search module) |
| **App** | A small interactive piece, such as a recipe with a timer, the basket, or one your project made (Apps module) |

Drag a row to move it, or drag a card from one layout into another. Hover over a row for its **Edit**, **Copy to
clipboard** and **Delete** buttons. **Paste from clipboard**, beside the last Add content, puts a copied row back,
on this page or another.

## Layouts and sections

Open a **Layout** block to see its tabs:

| Tab | Field | What it does |
|---|---|---|
| **Layout** | **Preset** | How its items are arranged at each screen width: three columns, a bento grid, a carousel. The picker shows each layout's glyph and how many items it makes room for |
| | **Motion** | How the items move as they scroll into view: **None**, **Fade in**, **Rise**, **From the left**, **From the right**, or **More**. Empty moves as the preset says |
| | **Label** | For editors only: a word in front of the preset's name on the layout's row ("Latest news — Three columns"). Nothing on the page shows it |
| **Header** | **Eyebrow**, **Headline**, **Summary**, **Link** | A heading for the layout. A layout with a headline becomes a **section** of the page, with its own heading |
| **Schedule** | **Publish at**, **Unpublish at** | When this layout shows on the page (see [Scheduling](06-working-together.md#scheduling)) |

![A layout block: its preset, its motion, and a sketch of how many items it holds](assets/pages-layout-block.webp)

*The layout's preset is "Three columns". The sketch beside Motion shows the items it makes room for.*

![The layout's Header tab: eyebrow, headline, summary and link](assets/pages-layout-header.webp)

Click the preset itself to open it in a panel on the side: its name, what it is for, every page that uses it and a
drawing of the layout at every width. That panel is the preset's own editor, covered in
[Layout and motion presets](12-layout-and-motion-presets.md). Changing it there changes every layout that wears it.

## Show previews

On a page, and on Home, the **…** beside **Components** has **Show previews**. It draws every card and layout as visitors
will see it, right in the editor; **Show rows** takes you back to the plain rows. It is your own choice, per page, and
never changes the content.

![Show previews: the cards drawn in place, and the Components menu](assets/pages-show-previews.webp)

*Previews on, with the Components menu open: Copy, Replace, Clear, Sort mode, Comment on this field, Preview on a
date, Show rows.*

The same menu has **Sort mode** (drag rows without opening them), **Comment on this field** (see
[Notes](06-working-together.md#notes-comments-and-to-dos)) and **Preview on a date** (see
[Scheduling](06-working-together.md#preview-on-a-date)).

## Pages with fixed sections

A project can add kinds of page that come with their sections already laid out: say, a recipe collection with a
headline, an introduction, the questions people ask and three to six recipe cards. You fill each section in; you
cannot add, move or remove one. A section's look can be the page kind's own, and then it has no Preset field.

A section can take only some cards, such as recipes. Its **Add content** then offers only cards, and publishing stops
with a red message that names a card of another type, written there or picked from the Library. Change it, then
publish again. Everything else (SEO, Navigation, menus, search, translation) works as on any page. A new kind of page is
made by a developer, in the content model ([Card types and page types](17-card-types-and-page-types.md)).

## Saving and publishing

| Button | What it does |
|---|---|
| **Save** | Keeps your changes as a draft. Visitors still see the published page |
| **Save and preview** | Opens the page as it will look, in a new tab |
| **Translate…** | Makes a draft of the page in another language ([Languages](07-languages-menus-and-sites.md)) |
| **Save and publish** | Puts it live. The arrow beside it has **Schedule publish**, unpublish, and publishing the pages under it |

Publishing can be held back, and Umbraco tells you why in a red message:

- an open to-do marked **Resolve before publishing** ([Notes](06-working-together.md#notes-comments-and-to-dos));
- a page that has not been approved yet ([Review stages](06-working-together.md#review-stages));
- a section holding a card it does not take ([Pages with fixed sections](#pages-with-fixed-sections)).

A page shows only **published** Library cards. An unpublished one leaves an empty spot, so publish the card too.

Next: [Cards and the Library →](04-cards-and-the-library.md)
