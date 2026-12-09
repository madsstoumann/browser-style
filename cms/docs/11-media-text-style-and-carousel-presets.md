# 11. Media, text style and carousel presets

A card preset is the arrangement. Inside it are two areas, and each wears a preset of its own:

- the **media preset** dresses the picture or video: its frame, hover effect, the small things on it, its carousel;
- the **text style** dresses the text: its size, type, spacing, and how it sits on a picture.

A **carousel preset** is the scroller: dots, arrows and motion, for a card with several pictures, a deck of cards or a
scrolling layout. Several card presets can share one media preset and one text style, and several media presets and
layouts can share one carousel.

| Preset | browser-style attribute | Read more |
|---|---|---|
| Media | `media=` on the card or `<ui-media>` | [The media area](../../ui/card/docs/03-media.md), [furniture](../../ui/card/docs/04-furniture.md) |
| Text style | `content=` on the card or `<ui-content>` | [The text area](../../ui/card/docs/05-content.md), [the type scale](../../ui/card/docs/06-typography.md) |
| Carousel | `media=` scroller tokens | [Carousels](../../ui/card/docs/10-carousels.md) |

## Media presets

A media preset has four tabs after Preset: **Media**, **AI label**, **Carousel** and **Collage**. Its **Used by**
counts card presets, Library cards, media blocks and collages.

![A media preset's Media tab: Frame and Media effects, on a recipe card](assets/presets-media.webp)

### Media

| Group | Row | Choices | Writes |
|---|---|---|---|
| **Frame** | **Ratio** (with a width strip) | **1:2** · **2:3** · **3:4** · **6:7** · **1:1** · **4:3** · **3:2** · **16:9** · **21:9** | `asr(16/9)`, `md:asr()`, `lg:asr()` ([aspect ratio](../../ui/card/docs/03-media.md#aspect-ratio-asr)) |
| | **Focus** | A pad of nine cells: the part of the picture that stays in view | `obp(<cell>)` ([fit and focal point](../../ui/card/docs/03-media.md#fit-focal-point-and-flip)) |
| | **Fit** | **Cover** · **Contain** | `obf(cover)` · `obf(contain)` |
| | **Corners** | **None** · **Small** · **Medium** · **Large** · **Round** | `rds(non)` … `rds(full)` ([corners](../../ui/card/docs/03-media.md#corners-rds)) |
| | **More** | Stretch and actual size; flip; corners that grow; video controls | `obf()`, `flp()`, `rds(prg)` … |
| **Media effects** | **On hover** | **None** · **Zoom** · **Pan** · **Tilt** | `hov(zoom)` · `hov(pan)` · `hov(tilt)` ([hover effects](../../ui/card/docs/03-media.md#hover-effects-hov)) |
| | **Filter on hover** | **None** · **Grey** · **Blur** · **Brighten** · **Saturate** · **Dim** | `hov(gray)` · `hov(blur)` · `hov(bright)` · `hov(sat)` · `hov(dim)` |
| | **More** | Follow, drift, tilt in and out, turn; a tint and its colour; a shape | `hov(track)`, `tnt()`, `shp()` ([tints](../../ui/card/docs/03-media.md#tints), [shapes](../../ui/card/docs/03-media.md#shapes)) |
| **Furniture** | **+ Chip** · **+ Sticker** · **+ Beacon** · **+ Save** · **+ Enlarge** · **+ Play button** · **+ Marquee** | Each adds a panel: **Position** (nine cells), **Hue**, **Size**, **Corners**, and the element's own rows; **Remove** takes it off | `chip()`, `sticker()`, `beacon()`, `save()`, `lightbox()`, `play()`, `marquee()` ([furniture](../../ui/card/docs/04-furniture.md)) |

Furniture is the small things on a picture: a chip with the card's category, a sticker with a price or "New", a
beacon that says "Live", a heart to save, a button that opens the pictures full screen, a play button, a running line
of text. The preset says where each sits and how it looks; the card supplies the words.

### AI label, Carousel and Collage

| Tab | Rows | Writes |
|---|---|---|
| **AI label** | **Position**, **Hue**, **Size**: the label a picture made or changed by AI wears | `ai(<cell>)`, `ai(<hue>-<step>)`, `ai(lg xl)` |
| **Carousel** | **Carousel preset**: pick one for a card with several pictures; its settings are shown read-only, and clicking one opens the carousel preset | The carousel preset's tokens |
| **Collage** | **Layout** (a layout preset), one media preset per **shot**, **Shots per collage** | Several pictures side by side in one frame, a `<lay-out>` inside the media ([collages](../../ui/card/docs/10-carousels.md#collages)) |

## Text styles

A text style has one tab after Preset, **Text**. [Chapter 9](09-how-presets-work.md#example-a-text-style-from-nothing)
made **Roomy** step by step.

![A text style's Text tab: Scale, Type groups and Spacing, on a recipe card](assets/presets-text-style.webp)

| Group | Row | Choices | Writes |
|---|---|---|---|
| **Scale** | **Size** | **Small** · **Medium** · **Large** · **XL** | `scl(sm)` … `scl(xl)` ([one token for the whole column](../../ui/card/docs/06-typography.md)) |
| | **Align** | **Start** · **Centre** · **End** | `tal(start)` · `tal(ctr)` · `tal(end)` |
| | **More** | Fluid or fixed; the headline's own size; a size from 400px and 700px | `scl(fix)`, `hl(xs)` … `hl(3xl)`, `md:scl()` |
| **Type groups** | **Eyebrow**, **Headline**, **Body** | **Typeface** Sans · Serif · Mono; **Weight** Regular · Bold; **Case** As typed · Capitals | `hl(serif)`, `fnt(mono)`, `hl(700)`, `tx(400)`, `eb(700)`, `hl(caps)` ([four type groups](../../ui/card/docs/05-content.md#four-type-groups)) |
| | **Headline letter spacing** | **Tighter** · **Wide** | `hl(tight)` · `hl(wide)` |
| | **More** | The meta row; size and ink per group; more weights | `mt()`, `eb()`, `tx()` … |
| **Spacing** | **Padding** | Four boxes, **Top**, **Bottom**, **Start**, **End**: 0 none, 1 xs, 2 sm, 3 md, 4 lg, 5 xl, 6 2xl | The shortest form: `pad(lg)`, `pb() pi()`, or one per side ([padding and gap](../../ui/card/docs/05-content.md#padding-and-gap)) |
| | **Gap** | **0** to **4** | `gap(sm)` … |
| | **Measure** | **Narrow** · **Normal** · **Wide** | `wid(sm)` · `wid(lg)` · `wid(2xl)`: the longest line |
| **On the media** | **Text sits** | Nine cells | `plc(<cell>)` ([placement](../../ui/card/docs/05-content.md#placement-width-and-alignment)) |
| | **Panel** | **None** · **Solid** | `pnl(sld)`: a panel behind the text ([a panel behind the text](../../ui/card/docs/05-content.md#a-panel-behind-the-text)) |
| | **Ink** | **Sheer** · **Light** · **Medium** · **Dark** · **Solid** · **Accent** · **Inverted** | The ink of all four groups |
| | **Shadow behind** | Switches per group | `hl(shd)` … |
| | **Fade out** | Switch, then **No scroll** · **Scroll down** · **Scroll across** | `gate`, `scr`, `scr(x)` ([scrolling and fading](../../ui/card/docs/05-content.md#scrolling-and-fading)) |

**On the media** matters only on a card whose text sits on the picture (**On media** in the card preset's Layout tab).

## Carousel presets

A carousel preset has one tab after Preset, **Carousel**. Its **Used by** counts media presets, decks and layouts.

![The carousel preset "Dots and arrows below" on a holiday rental card with four pictures](assets/presets-carousel.webp)

| Group | Row | Choices | Writes |
|---|---|---|---|
| | **Direction** | **Across** · **Down** | `axis(y)` for Down |
| | **Controls** | **Dots and arrows** · **Dots only** · **Arrows only** · **Swipe only** (and **In the content** for a deck) | `nav`, `nav(mrk)`, `nav(arw)`, `nav(non)` ([choosing the controls](../../ui/card/docs/10-carousels.md#choosing-the-controls)) |
| | **One dot per page** | Switch | `pages` |
| **Dots** | **Look** | **Dots** · **Pills** · **Hybrid** · **Dynamic** · **Bar** · **Thumbs** · **Timeline** · **Scrollbar** · **Labels** | `mrk(pll)` … |
| | **Position**, **Band** | Nine cells; **On the media** · **Below** · **Above** | `mrk(<cell>)`, `mrk(blw)` · `mrk(abv)` |
| | **Ink**, **Size** | **Auto** · **Light** · **Dark**; **Small** to **XL** | `mrk(lgt drk)`, `mrk(sm … xl)` |
| **Arrows** | **Glyph**, **Shape** | **Chevron** · **Full arrow**; **Round** · **No disc** · **Square** · **Soft** | `arw(arr)`, `arw(bare sqr sft)` |
| | **Ink**, **Show** | **Auto** · **Light** · **Dark**; **Always** · **Hide at the ends** · **On hover** | `arw(lgt drk)`, `arw(hid rev)` |
| | **Pair the arrows**, **Position**, **Band**, **Size** | Switch; cells; **On the media** · **Below** · **Above** · **Outside**; sizes | `arw(set)`, `arw(<cell>)`, `arw(blw abv out)` |
| **Motion** | **Advance** | **Off** · **3s** to **10s** | `auto(5s)` ([autoplay, loop and stagger](../../ui/card/docs/10-carousels.md#autoplay-loop-and-stagger)) |
| | **Wrap around**, **Pause button** | Switches | `loop`; a pause button in the media preset's Play spot |
| | **Reveal the text**, **Reveal the cards** | **None** · **Rise** · **Fall** · **From the left** · **From the right** · **Zoom** · **Blur** · **Fade** | `stagger ani(rise)`, `crd(rise)` |

A carousel needs something to scroll: a card with more than one picture, a deck, or a layout whose **Scroller** says
**Scroll sideways** ([chapter 12](12-layout-and-motion-presets.md#scroller)).

Next: [Layout and motion presets →](12-layout-and-motion-presets.md)
