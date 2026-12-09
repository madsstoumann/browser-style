# 10. Card presets

A card preset decides how a card is put together: the picture above, beside or behind the text, the scrim that keeps
text readable on a picture, the corners, shadow and border, the colours, and for a card that turns over, how it opens.
It also picks the card's media preset and text style ([chapter 11](11-media-text-style-and-carousel-presets.md)).

In browser-style these become the `variant=` and `theme=` attributes on the card's host. The [card
guide](../../ui/card/docs/07-card.md) explains every token; this chapter says which control writes which.

## Example: a card with its picture beside the text

The starter has one card preset, **Stack**: the picture on top, the text below, at every width. Every Library card
wears it. This example makes **Side by side**: the same card, but with the picture beside the text once the card is
700px wide, in the **Roomy** text style from [chapter 9](09-how-presets-work.md#example-a-text-style-from-nothing).

1. In **Presets › Cards**, open **…** on **Stack** › **Duplicate to…**, pick **Cards** and **Copy**.
2. Open **Stack (1)**. Name it **Side by side**, at the top and in **Name**, and describe it: *The picture beside the
   text from 700px wide, in the Roomy text style. For a card that is the only one in its row.*
3. On the **Preset** tab, under **Text style**, click **Choose**, pick **Roomy** and **Choose**.
4. Open the **Layout** tab, then **From 700px**. Pick **Left** (the picture on the left) and, under **Split**, **1:2**
   (the picture a third of the card). The group says `saves lg:row lg:spl(1/2) · every width saves col`.
5. Open **Chrome** and pick **Medium** under **Corners** (`rds(md)`).
6. **Save and publish**.

![The Layout tab at From 700px: Left and 1:2 picked, and the card at 704px drawn below](assets/presets-card-layout.webp)

*The Layout tab draws the card at the width you are setting, here 704px. Pick a card in the list to try another.*

![The Preview tab at From 700px: the recipe card with its picture beside the text](assets/presets-card-preview.webp)

*The **Preview** tab draws the card at every width: **Narrow**, **From 400px**, **From 700px**.*

To use it, a writer picks **Side by side** in a card's **Preset** field. No card wears it yet, so nothing on the
site changed when it was published.

## The Preset tab

| Row | Choices | Writes |
|---|---|---|
| **Element** | **Card** · **Reveal** · **Media only** · **Text only** · **Deck** | The host: `<ui-card>`, [`<ui-reveal>`](../../ui/card/docs/11-reveal.md) (a card that opens or turns over), `<ui-media>` alone, `<ui-content>` alone, or a `<lay-out>` of cards that scroll as one carousel |
| **Media** | A media preset (not for Text only) | The card's `media=` |
| **Text style** | A text style (not for Media only) | The card's `content=` |
| **Deck** | A carousel preset (Deck only) | The deck's scroller |
| **Used by** | Library cards and placements | — |
| **More** › **Text** | **Text mode** (Summary, Body, Both), **Heading tag** (h2 to h5), **Byline** | Which text the card shows, and its headline's level |
| **More** › **Parts** | Rows for parts of some card types: the accordion preset of a FAQ or recipe card, a quote's look, a timeline's | The part's own attributes |
| **More** › **Advanced** | **Styles**: custom properties, one row each | CSS custom properties on the card, for what no control offers |

## Layout

| Row | Choices | Writes |
|---|---|---|
| **Layout** | **Above** · **Below** · **Left** · **Right** · **On media** | `col` · `col-r` · `row` · `row-r` ([arrangements](../../ui/card/docs/07-card.md#arrangements)); **On media** puts the text over the picture, `ovr(bs)` ([text over media](../../ui/card/docs/09-overlay-and-themes.md)). Under From 400px and From 700px the token takes `md:` or `lg:` |
| **Split** | **1:1** · **1:2** · **2:1** · **1:3** · **3:1** | `spl(1/2)` … ([splits](../../ui/card/docs/07-card.md#splits)); shown for Left and Right |
| **Text sits** | A pad of nine cells | `ovr(<cell>)`: where the text sits on the picture; shown for On media |
| **Show** | **Media** · **Text** · **Both** | `vis(media)` · `vis(content)`: show only one part at this width |

**On media** has no width form in browser-style yet, so it is set under Every width only.

## Scrim

![The Scrim tab with the scrim switched on: where it comes from, its size and its strength](assets/presets-card-scrim.webp)

| Row | Choices | Writes |
|---|---|---|
| **Scrim** | Switch: a gradient behind the text, so it stays readable on any picture | `scm` ([scrim](../../ui/card/docs/09-overlay-and-themes.md#add-a-scrim)) |
| **Comes from** | A pad of nine cells | `scm(<cell>)` |
| **Size** | **Small** · **Medium** · **Large** · **Extra large** | `scm(sm)` … `scm(xl)` |
| **Intensity** | **Sheer** · **Light** · **Medium** · **Dark** · **Solid** | `scm(shr)` · `scm(lgt)` · `scm(med)` · `scm(drk)` · `scm(sld)` |

A scrim only shows when the text sits on the picture.

## Chrome

![The Chrome tab: corners, shadow, border and the subgrid switch](assets/presets-card-chrome.webp)

| Row | Choices | Writes |
|---|---|---|
| **Corners** | **None** · **Small** · **Medium** · **Large** · **XL** · **2XL** · **Pill** · **Full** | `rds(non)` … `rds(full)` ([corners, shadow and border](../../ui/card/docs/07-card.md#corners-shadow-and-border)) |
| **Corners grow with the card's width** | Switch | `rds(prg)` |
| **Shadow** | **None** · **Small** · **Medium** · **Large** · **XL** | `shd(non)` … `shd(xl)` |
| **Border** | Switch, then **Hairline** · **Thick** · **Heavy** and **As the page** · **Lighter** · **Darker** | `bdr`, `bdr(sm md lg)`, `bdr(lgt drk)` |
| **In a row** | Switch: line up the text with the cards beside it | `sub` ([cards in a subgrid](../../ui/card/docs/07-card.md#cards-in-a-subgrid)) |
| **More** | Squircle corners | `rds(md-sq)` … |

## Theme

![The Theme tab with Teal 600 picked: Fill, Text and Outline weight appear](assets/presets-card-theme.webp)

| Row | Choices | Writes |
|---|---|---|
| **Colour** | The palette: a hue, then its step from 50 to 950; **White**, **Black** | `theme="teal-600"` ([colour](../../ui/card/docs/09-overlay-and-themes.md#colour-theme)) |
| **Fill** | **Solid** · **Frosted** · **Outline only** | `glass` · `outline` |
| **Text** | **Text as is** · **Matching text** · **Light text** · **Dark text** | `ink` · `light` · `dark` |
| **Outline weight** | **Thin** · **Medium** · **Heavy** | `border(sm md lg)`, with Outline only or a border |

The palette is the theme's ([chapter 13](13-theme-and-site-presets.md)): pick a hue, and the card follows the site's
own shade of it.

## Reveal

The Reveal tab appears when **Element** is **Reveal**: a card whose back opens, slides in or turns over.

![The Reveal tab: how it opens, the button's icon and corners, front and back](assets/presets-card-reveal.webp)

| Row | Choices | Writes |
|---|---|---|
| **How it opens** | **Expand** · **Flip** · **Slide** · **Grow** | `exp` · `flp` · `sld` · `grw` ([reveal](../../ui/card/docs/11-reveal.md)) |
| **From which edge** | **Top** · **Bottom** · **Left** · **Right** (Flip and Slide) | `flp(top)` … `sld(rgt)` |
| **From which corner** | A pad of four corners (Grow) | `grw(ts te bs be)` |
| **Opens as** | Switches: **Popup**, **Whole card opens it**, **Scrollable back** | `pop`, `trg(card)`, `scr` |
| **When wide** | Switch: grow instead, from 700px | `lg:grw` |
| **Glyph** | **Plus** · **Arrow** (and five more under More) | The open button's icon |
| **Closed**, **While open** | A corner, **Dark** · **Faded**, **Small** · **Large** | `ico(…)`, `icc(…)` |
| **Front** | Switch: plain front text | — |
| **Back colour**, **Back text style** | The palette; a text style | The back's `theme=` and `content=` |

A card wearing a reveal preset takes its back from its own **Flipside** field (chapter 4).

## One card, one change

A preset is shared. When one card needs to differ, a writer opens that card's **Presentation › Only on this card**:
the preset's tabs drawn over the card, the preset's choices grey, the card's own blue with **Reset**
([chapter 4](04-cards-and-the-library.md#only-on-this-card)). The card keeps every later change to its preset, except
the ones it made itself.

Next: [Media, text style and carousel presets →](11-media-text-style-and-carousel-presets.md)
