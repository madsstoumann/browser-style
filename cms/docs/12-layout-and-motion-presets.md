# 12. Layout and motion presets

A **Layout** block on a page holds items (cards, text, other layouts) and wears a layout preset. The preset says how
the items are arranged at every screen width, what the band around them looks like, whether they scroll sideways,
how they move as they come into view and how the section's header is drawn. In browser-style it becomes the
attributes of one [`<lay-out>`](../../layout/docs/04-layouts.md) element, and of the `<lay-out-group>` around it when
the block has a headline.

A **motion preset** is the movement on its own, so many layouts can share one: a layout preset picks one, and a single
Layout block may pick another for itself.

## The Preset tab

![A layout preset's Preset tab: its icon, Used by, and the layout drawn at every width](assets/presets-layout-preset-tab.webp)

| Row | What it is |
|---|---|
| **Name**, **Description** | As on every preset |
| **Icon** | The picture a writer sees in the layout picker and on the block's row. Empty, it is the layout at the widest width |
| **Used by** | Layout blocks, and media presets whose collage uses it |
| **More** | **Max width**, **Own columns**, **Own rows**, **Place self**, **Draw when visible**: the `max-width`, `columns`, `rows`, `self` and `size` attributes, for a layout no family offers |
| **The layout at every width** | A small drawing per width, and the attributes the preset composes into |

## Layout

One width at a time: **Every width**, **From 380px**, **From 540px**, **From 720px**, **From 920px**, **From
1140px**. Each is a screen width ([breakpoints](../../layout/docs/03-breakpoints.md)), and a layout set at a width holds
until a wider width sets another.

![The Layout tab at From 720px: Columns, 3 picked, and the spacing rows](assets/presets-layout-layout.webp)

*Three columns: one column on a phone, two from 540px, three from 720px. It saves `lg="columns(3)"`.*

| Row | Choices | Writes |
|---|---|---|
| **Layout** | The families: **Columns** · **Grid** · **Ratio** · **Asymmetric** · **Bento** · **Mosaic** · **Lanes** · **Auto** · **Stack** · **Conveyor** · **Circle**, and **Tilt** | The family's row of icons appears under it ([the layouts](../../layout/docs/04-layouts.md)) |
| (the family's row) | One icon per layout, its token under it | `md="columns(2)"`, `lg="bento(6a)"` … |
| **Align items** | **Start** · **Centre** · **End** · **Stretch** · **Fill** | `items(start)` … ([aligning items](../../layout/docs/04-layouts.md#aligning-items-in-a-row-items)) |
| **Line up the rows** | Switch, from 540px up; then **Rows** 1 to 6 | `subgrid`, `subgrid="3"`: the text of cards side by side lines up ([subgrid](../../layout/docs/04-layouts.md#lining-up-the-rows-inside-cards-subgrid)) |
| **Padding top**, **Padding bottom**, **Padding start and end** | **None**, **1px**, **2px**, **0.25rem** … **4rem** | `pbs()`, `pbe()`, `pi()` ([spacing](../../layout/docs/05-spacing.md)) |
| **Margin top**, **Margin bottom** | The same | `mbs()`, `mbe()` |
| **Column gap**, **Row gap** | The same; 1rem when nothing is picked | `cg()`, `rg()` |

A few layouts are different:

- **Circle**, **Conveyor**, and a **Stack** that moves with the scroll (Pin, Reveal, Seq, Deck, Pan, Depth) hold from
  the width they are set at up: the wider widths show them light and offer nothing else.
- **Conveyor** runs the items along a diagonal while the band stays at the top of the screen; **Scroll with the page**
  lets the band scroll away instead (`conveyor(flow)`).
- **Tilt** puts the items in one row that scrolls sideways, each turning to face you as it passes the middle. It is
  set under Every width, and holds at every width ([a 3D scroller](../../layout/docs/09-carousels.md#a-3d-scroller-tilt)).
- A **Circle** (Ring, Hub, Hub burst) is as tall as it is wide, and its items grow with it. Left alone it fills the
  page column, so picking one sets **Width** on the Band tab to **48rem** when neither Width nor **Max width** caps it
  yet. Change it there: a narrower circle has smaller items, and five cards in 30rem have no room for their text. The
  note under the circle's pictures, and the one under Width on the Band tab, say what caps it. **Edge to edge** ignores
  Width, so give a circle **In the column** or **Band**.

## Band

![The Band tab: width, bleed, colour and rules in the gaps, with the band drawn on a 1280px page](assets/presets-layout-band.webp)

| Row | Choices | Writes |
|---|---|---|
| **Width** | **Column** · **20rem** · **30rem** · **48rem** · **64rem** · **80rem** · **96rem** | `width` ([widths](../../layout/docs/06-bleed-and-widths.md#width-narrower-or-wider-content)) |
| **Bleed** | **In the column** · **Band** · **Edge to edge**; with Band, **Shift** −100 to 100 | `bleed`, `bleed="0"`, `bleed="25"` ([bleed](../../layout/docs/06-bleed-and-widths.md#bleed-full-width-bands)) |
| **Colour** | The palette | `theme="<hue>-<step>"` ([colouring a section](../../layout/docs/07-themes-and-sections.md#colouring-a-section)) |
| **Fill**, **Text** | As the card preset's Theme tab | `glass`, `outline`, `ink`, `light`, `dark` |
| **Outline weight**, **sides**, **style** | With Outline only | `border(lg)`, `border(bs)`, `border(dashed)` |
| **Rules in the gaps** | **None** · **Columns** · **Rows** · **Both** | Lines between the items ([lines in the gaps](../../layout/docs/05-spacing.md#lines-in-the-gaps)) |

## Scroller

![The Scroller tab of "Shelf, scrolling": scroll sideways with a 60px peek, and the carousel it picks](assets/presets-layout-scroller.webp)

| Row | Choices | Writes |
|---|---|---|
| **Items** | **Wrap** · **Scroll sideways** · **Tilt in 3D** · **One row, clipped** | `overflow`, `overflow="tilt"`, `overflow="none"` ([shaping the scroller](../../layout/docs/09-carousels.md#shaping-the-scroller-overflow-tokens)) |
| **Peek** | **None** · **40px** · **60px** · **100px** · **150px** · **200px** · **A quarter**: how much of the next item shows | `preview-xs` … `preview-2xl` |
| **Snap** | **Start** · **Centre** · **Frame** | `center`, `frame` |
| **Fade** | **None** · **Both edges** · **Start** · **End** | `fade`, `fade-start`, `fade-end` |
| **Space at the ends**, **Stop at every item** | Switches | `gaps`, `stop` |
| **Stop scrolling** | **Never** · **From 540px** … **From 1140px**: from that width the Layout tab's layout shows instead | `until(lg)` … ([carousel on small screens](../../layout/docs/09-carousels.md#carousel-on-small-screens-grid-on-large-until)) |
| **Items in view** | Read-only: how many items the Layout tab shows at each width | — |
| **Carousel** | A carousel preset, with its rows: dots, arrows, motion ([chapter 11](11-media-text-style-and-carousel-presets.md#carousel-presets)) | Its tokens on the scroller |

## Motion

The layout preset's **Motion** tab picks a motion preset, or **None**. A writer can still give one Layout block its
own motion on the block's row.

![The motion preset Rise: items rise one by one, and the sample plays it](assets/presets-motion.webp)

A motion preset has one tab after Preset, **Motion**, and a **Preview** that plays it again:

| Row | Choices | Writes |
|---|---|---|
| **Items** › **One by one** | **None** · **Rise** · **Fall** · **From the left** · **From the right** · **Zoom** · **Blur** · **Fade** | `stagger="rise"`: the items come in one after another |
| **Items** › **Effects** | **Fade** · **Slide** · **Zoom** · **Flip** · **Bounce** · **Reveal** · **Opacity** | `animate="fade-up"` …: each item moves as it scrolls ([animating the items](../../layout/docs/08-animations.md#animating-the-items)) |
| **Play once** | Switch, for One by one | `stagger="rise trigger"` |
| **Direction**, **Shape**, **Strength**, **Pace** | The effect's own variants; 1 to 3; Very slow to Very fast | `fade-up(2)`, `slow` ([intensity](../../layout/docs/08-animations.md#intensity-and-distance)) |
| **Play**, **Exit** | **With the scroll** · **Once in** · **Once out** · **Both ways**; **None** · **Normal** · **Fast** · **Slow** | `trigger`, `trigger-exit`, `trigger-both`, `exit` ([speed, exit and trigger](../../layout/docs/08-animations.md#speed-exit-and-trigger-words)) |
| **Inside each item**, **Clip while moving** | Switches | `deep`, `clip` |
| **Layout** | The same effects, for the whole layout | `animate-self="zoom-in"` ([animating the whole section](../../layout/docs/08-animations.md#animating-the-whole-section)) |
| **Easing** | The curves, from Ease to Spring and Bounce | `easing` |

Every movement stops for a reader who asked for reduced motion.

## Header

A Layout block with a **Headline** is a section: its eyebrow, headline, summary and link are drawn above the items.
The **Header** tab decides how:

| Row | Choices | Writes |
|---|---|---|
| **Heading level** | **h2** · **h3** · **h4** | The headline's tag |
| **Header text style** | A text style | `content=` on the header |
| **Arrangement** | **Link at the end** · **Centred** · **Split** | `hdr(ctr)`, `hdr(spl)` ([header arrangements](../../layout/docs/07-themes-and-sections.md#header-arrangements-hdr)) |
| **Header spans the band** | Switch, with Bleed Band | The header as wide as the band |
| **Space below** | **None** to **4rem**; 2rem when nothing is picked | The gap under the header |

## Only the layouts you use

browser-style's layout CSS holds every layout of every family. A site's build can be cut to the layouts its
published layout presets use, so a new layout preset needs that build run again before it shows on the live site
([chapter 19](19-rendering.md)).

Next: [Theme and site presets →](13-theme-and-site-presets.md)
