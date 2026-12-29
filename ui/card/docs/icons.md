# Editor icons

The card system ships editor icons for picking card options in a CMS. They use the same
style as the [layout icons](https://v4.browser.style/layout/dist/icons.html): a 100×100 viewBox, 4-unit
corners and the same greys. The icons and the options they stand for are split over three page pairs:

| Group | Icons | Options, with a live card each |
|---|---|---|
| Layout and text | [icons.html](https://v4.browser.style/ui/card/demo/icons.html) | [options.html](https://v4.browser.style/ui/card/demo/options.html) |
| Media and surface | [icons-media.html](https://v4.browser.style/ui/card/demo/icons-media.html) | [options-media.html](https://v4.browser.style/ui/card/demo/options-media.html) |
| Furniture and interaction | [icons-furniture.html](https://v4.browser.style/ui/card/demo/icons-furniture.html) | [options-furniture.html](https://v4.browser.style/ui/card/demo/options-furniture.html) |

## Files

| Path | What it is |
|---|---|
| `icons/*.json` | The source, one file per set |
| `icons.build.js` | Renders the JSON to SVG files and the demo pages; `PAGES` lists the page pairs |
| `dist/icons/<token>.svg` | The built icons, one file per token |
| `demo/icons*.html` | The generated icon pages, grouped by set (do not edit) |
| `options.page.js` | Maps each icon to the card it stands for, and renders the options pages |
| `demo/options*.html` | The generated options pages: icon, markup and a live card per option (do not edit) |

Build with `npm run build:icons` in `ui/card`, or `node ui/card/icons.build.js` from the
repo root. `npm run build` runs it as well. The build is idempotent and fails on two icons
with the same file name, and on a set whose `page` is not one of `layout`, `media` or
`furniture`.

The options page links the content-hashed demo bundle, so the build reads the current
`dist/demo.<hash>.min.css` name from the repo root. Without one it skips the options pages
and says so (`npm run build:demo-css` makes one).

## File names are tokens

Each file is named after the token it stands for, so a CMS can go from a token to its icon
without a lookup table: `ovr(bs).svg`, `scm(drk).svg`, `plc(cs).svg`, `rds(lg).svg`.
A file name cannot hold `/`, so ratios use `:` — `asr(16/9)` is `asr(16:9).svg` and
`spl(1/2)` is `spl(1:2).svg`. `fileName(token)` in `icons.build.js` does the conversion.

A few icons stand for a choice that has no single token:

| File | Choice |
|---|---|
| `ovr.svg` | the Text on media layout (pair it with a position from the `ovr()` set) |
| `legibility(none).svg` | Text on media with no scrim or panel |
| `glass.svg` | a glass plate: `theme="<hue> glass"` on the `<ui-content>` |
| `chip.svg`, `sticker.svg`, … | a furniture element, on or off |
| `static.svg` | a plain `<ui-card>` in the Interaction set |
| `mrk.svg`, `arw.svg` | default dots and arrows in the Carousel set |
| `squircle.svg` | the `-sq` form of the picked radius: `rds(lg)` becomes `rds(lg-sq)` |
| `hov(none).svg` | no hover effect |
| `tnt.svg` | a tint on; the colour comes from a palette picker (`tnt(<hue>-<step>)`) |
| `theme(none).svg`, `theme(tint).svg`, `theme(dark).svg`, `theme(glass).svg` | the card surface look; the colour comes from a palette picker (`theme="accent-100"`, `theme="gray-900 dark"`, `theme="glass border"`) |

## The sets

The JSON `order` field sets the order on a page, `page` picks the page pair, and `priority`
marks which sets an editor needs first.

| Set | Token | Shown when |
|---|---|---|
| Layout | `col` `col-r` `row` `row-r` `ovr` `vis()` | always: step 1 |
| Text position on media | `ovr()` | Text on media |
| Text position beside media | `plc()` | Media left, Media right |
| Legibility | `scm` `pnl(sld)` glass | Text on media |
| Fade strength, Fade reach | `scm(shr … sld)`, `scm(sm … xl)` | Legibility is Fade |
| Split | `spl()` | Media left, Media right |
| Offset | `off()` | Stacked, Text first, Media left, Media right |
| Media aspect | `asr()` | Stacked, Text first, Text on media, Media only |
| Text alignment | `tal()` | Stacked, Text first, Text only |
| Text size, Headline motion, Text width | `scl()`, `hl(rise)`, `wid()` | any layout with text |
| Focal point, Shape, Fit/mirror/tint, Hover, Scroll motion | `obp()`, `shp()`, `obf()` `flp()` `tnt()`, `hov()`, `plx` | any layout with media |
| Corners, Card frame, Theme | `rds()`, `shd()` `bdr()`, `theme=` | always |
| Furniture, Interaction, Reveal toggle | `chip()` … `ai()`, reveal tokens, `ico()` | on demand |
| Carousel controls, Lightbox grid | `nav()` `mrk()` `arw()` `axis()`, `open:grid()` | media with several slides; a lightbox |

The CMS should ask for the layout first and show only the sets that apply to it. The fade
direction is never asked: a bare `scm` already fades from the corner the `ovr()` text sits in.

## Drawing rules

- **Media** is a near-black rect (`currentColor`), like the blocks in the layout icons. Where
  the media sits next to text lines (the arrangement, split, `plc()` and alignment icons) or
  stands alone (`vis(media)`), it carries a white image glyph, a mountain and sun, centred.
  The glyph is left out when the block is narrower than 30 units.
- **Text** is three bars, the headline bar first, then two body lines. Next to the media the
  bars are near-black with nothing behind them. On the media they are white (`class="white"`).
- **Fade and legibility icons** use mid-grey media (`class="mid"`, `#999`), because a dark
  fade or panel would not show on near-black. Fades are a dark linear gradient from the text
  corner.
- **Furniture and controls** are drawn in white on the media. Secondary parts are light grey
  (`class="light"`, `#CCC`). A chevron inside a circle sits about 1.2 units off centre, toward
  the way it points, so it looks centred.
- **Hover** icons put a white pointer on the media. **Shadow** icons draw a light grey card
  over stacked low-opacity rects that spread and drop with each step, read as a blur.

Every shape gets its fill as a presentation attribute and as a class. The SVG files show the
right greys on their own, and CSS can restyle them the way the layout demo restyles
`rect.light` and `rect.mid`.

## JSON format

The rect format is the layout one (`x y w h`, optional `class`, `rx`, `opacity`). Card icons
add a few shape types:

```json
{ "type": "text", "x": 8, "y": 66, "w": 46, "align": "start", "class": "white" }
{ "type": "fade", "w": 100, "h": 100, "pos": "bs", "strength": 0.92, "reach": 1 }
{ "type": "circle", "cx": 50, "cy": 50, "r": 18, "class": "white" }
{ "type": "polygon", "points": "45,40 60,50 45,60" }
{ "type": "ellipse", "cx": 50, "cy": 39.88, "rx": 73.6, "ry": 46, "class": "mid", "clip": [4, 4, 92, 92] }
{ "type": "path", "d": "M15 45l-5 5 5 5", "stroke": 2.5 }
{ "type": "label", "x": 50, "y": 34.13, "text": "16:9", "size": 16 }
```

`align` is `start` (default), `center` or `end`. `fade` defaults to strength `0.78` and reach
`0.8`, the defaults of a bare `scm`. An icon taller or wider than the square sets
`"box": [W, H]`, and the renderer scales it to fit and centres it. The Shape set's points
come from the clip-paths in `ui/base/shapes.css` and `media.shapes.css`, so when a shape
changes there, update its polygon here too.

## Right to left

Positions are logical, so in an RTL editor the start/end icons should mirror:
`:dir(rtl) .card-icon { scale: -1 1; }`. Leave out the sets marked `"rtl": "none"`
(Media aspect and Corners): their labels or shapes must not flip.
