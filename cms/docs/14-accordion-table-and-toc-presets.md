# 14. Accordion, table and On this page presets

Three smaller kinds, each the look of one component:

| Preset | The look of | Picked by | browser-style |
|---|---|---|---|
| **Accordion** | Rows that open and close, or a set of tabs | An **Accordion or tabs** block; a card preset's **More › Parts › Accordion** (a FAQ or recipe card's rows) | [`<ui-accordion>`](../../ui/accordion/readme.md), [`<ui-tabs>`](../../ui/tabs/readme.md) |
| **Table** | A table in rich text | The **Table…** panel in rich text ([chapter 5](05-text-pictures-and-files.md#tables)); the site's default on Home › Theme or a site preset | [`<ui-table>`](../../ui/table/readme.md) |
| **On this page** | A page's list of its own sections | A page's **Navigation** tab ([chapter 7](07-languages-menus-and-sites.md#on-this-page)) | [`<ui-scroll-spy>`](../../ui/scroll-spy/readme.md) |

## Accordion presets

On the **Preset** tab, **Show as** decides the component, and with it the tabs that follow:

| Show as | Draws | Tabs |
|---|---|---|
| **Accordion** | `<ui-accordion>`: rows that open in place | Accordion, Motion, Preview |
| **Tabs** | `<ui-tabs>`: one panel at a time, picked by a row of tabs | Tabs, Motion, Preview |
| **Tabs when wide** | An accordion on a narrow screen that turns into tabs where there is room | Accordion, Tabs, Motion, Preview |

![The accordion preset Plain: Layout, Border and shape, and the icons](assets/presets-accordion.webp)

**Accordion** tab:

| Group | Rows |
|---|---|
| **Layout** | **Layout**: **Stacked** · **Blinds** · **Split** · **Slide** · **Tree**; **Split** for Split (1/1, 3/2 …); **Open rows**: **In place** · **In a popover** |
| **Border and shape** | **Show border**, **Dividers**; **Corners**: **Square** · **Rounded** · **Pill**; **Rows**: **Together** · **Apart** (with a **Shadow**); **Fill**: **None** · **Filled** · **Tint** (a palette colour, and **Graduated**) |
| **Icon** | One pick across three rows: **Chevrons**, **Arrows** and **Other** (plus–minus, plus–cross, menu, kebab …, **None**); then **Size**, **Stroke**, **Ring**, and a **Plate** behind it with its fill and shape |
| **Open rows** | **Open row**: **Stays** · **Steps out** · **Hides its label**; **One open at a time**; **Keep one open**; **Indent nested** |

**Tabs** tab: **Shape** (Square, Rounded, Pill, Ellipse), **Tab width** (Equal or Natural), **Header bar**, **Frame**,
**Panel** (Flat or Lifted), **Full width**, **Active tab** (None, Line below, Line above, Accent fill, Surface fill,
Outline), **Inset**, **Label colour**, **Label weight**, **Keep one open** and **Nested rows**.

**Motion** tab: **Panel content**, how an opened row's content comes in: **None**, **Rise**, **Fall**, **From the
left**, **From the right**, **Zoom**, **Blur**, **Fade**, **Shimmer**, **Shimmer sweep**.

**Preview** draws the FAQ rows at 400px, 700px and wide, so **Tabs when wide** shows both of its looks.

The rows themselves are content: an Accordion block's rows come from **Library › Accordion items**, a FAQ card's from
its own Details.

## Table presets

The starter has one, **Lines**: lines between the rows, and the row under the pointer lit.

![The table preset Lines: borders, border style, corners, gaps and fills, each drawn as browser-style's table icon](assets/presets-table.webp)

| Tab | Rows | Writes |
|---|---|---|
| **Table** | **Borders** (All · Rows · None), **Border style** (Solid · Dotted · Dashed), **Corners** (Square · Rounded), **Gaps** (None · Between columns · Between rows) | `block-border`, `no-border`, `td-dotted`, `rounded`, `split-cols` … in `data-variant` |
| | **Stripe rows**, **Stripe columns** (None · Odd · Even), **Tint** and **Tint to** (palette colours), **Tint runs** (Down · Across · Both) | `zebrarow-even`, `data-tint="green-100"`, `tinted` |
| | **Density** (Small · Medium · Large), **Column widths** (As content · Equal), **Wrap text** | `data-size`, `fixed`, `no-wrap` |
| **Header** | **Header** (Plain · Light · Dark), **Line under header** and its style, **Caption** (Above · Below) | `th-light`, `th-divide-lg`, `caption-bottom` |
| **Hover** | What lights up under the pointer: **Row**, **Column**, **Cell**, **Header cell**, each None, Fill or Outline | `data-hover="tr col-outline"` |
| **Scroll** | **Too wide**: **Scroll** · **Framed**; with Framed, **Max height** and **Pin columns** (None · First · First two) | `<ui-table frame>`, `sticky="c0"` |
| **Preview** | A sample table at 400px, 700px and full width | — |

A table stores its preset's key, so changing a table preset changes every table wearing it, in every page and
language. A table with no preset of its own wears the site's default.

## On this page presets

A page can list its sections in a corner of the screen and light up the one being read. The starter has five looks:
**Rail** (browser-style's own: a line that fills as you read, and a dot per section), **Line** (no dots), **Text
only** (no line, the current section in the accent colour), **Bold** (as Text only, larger, the current section bold)
and **Grey line** (only the current section's part of the line filled, in grey).

![The On this page preset Rail: its Look tab with colours, line and dots, and text](assets/presets-toc.webp)

**Look** tab:

| Group | Rows |
|---|---|
| **Colours** | **Text**, **Current entry**, **Accent** (what fills the line and the dots) and **Line**, each a palette colour |
| **Line and dots** | **Line width** (None · Thin · Medium · Heavy · Thick), **Dots** (None · Small · Medium · Large), **Line fill** (**As it's read** · **Current only**) |
| **Text** | **Text size**, **Current weight**, **Spacing** between the sections |
| **Size** | How wide the list may be (and its column, inside the page), how big the round button on a small screen is, and how far from the edge it stands |

A sample page under the rows scrolls to show the current section move. **Preview** draws the list beside a page,
inside a page and on a phone. **Used by**, on the Preset tab, lists the pages that use it; a page with no preset wears
Rail's look.

---

That is every kind of preset. The next part is for developers: how the model, the content and the rendering behind
these screens are made.

Next: [Getting started →](15-getting-started.md)
