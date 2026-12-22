# 13. Theme and site presets

Every other preset dresses one thing: a card, a picture, a layout. A **theme** dresses the whole site: the accent and
surface colours, the palette every colour picker offers, the fonts and type sizes, the page's width and spacing, the
corners, borders and the pace of motion. In browser-style these are the global custom properties of
[`tokens.css`](../../DESIGN.md); a theme stores only the ones it changes, and the site loads them over browser-style's
own.

A **site preset** is what several sites share: a theme, icons, contact lines, search, the files at the site's root
and the response headers. A Home picks one, and anything the Home leaves empty comes from it.

| Picked on | Theme | Site preset |
|---|---|---|
| A Home's **Theme** tab | The site's theme, and the default table preset ([chapter 7](07-languages-menus-and-sites.md#site-settings-on-home)) | — |
| A Home's **Site** tab | — | The site preset |
| A site preset's **Theme** tab | The theme for every site that picks this preset and leaves its own empty | — |

With no theme anywhere, a site wears browser-style's own look.

## The theme's tabs

| Tab | What it holds |
|---|---|
| **Preset** | Name, Description, **Used by** (sites and site presets), and **Files**: **Export** saves the theme as a file, **Import** reads one in |
| **Colours** | **Colour scheme** (**Light and dark** · **Light only** · **Dark only**), then each colour for light and for dark, with its contrast: **Accent** (Accent, Text on accent, Accent as text, Focus ring), **Surfaces** (Surface, Alternate surface, Form field), **Text** (Text, Muted text, Link …) |
| **Palette** | The hues every colour picker offers, eleven steps each from 50 to 950. Change a hue, add one of your own, or let the accent follow a hue ([palette](../../ui/base/theme.md)) |
| **Type** | **Web fonts**, the **Typefaces** (Body, Headings, Forms, Code, Serif) and the type **Sizes** |
| **Space** | **Page** (Page width, Side margin, Page gap, and the gap on phones), the **Spacing** steps XS to 2XL, and sizes |
| **Components** | Values the card and the text use: the space from media to text, a card's corners, shadow and surface, the gaps in the text, the headline's line height |
| **Shape** | **Borders** (Thin to 2XL) and **Corners** (SM to 2XL) |
| **Motion** | **Durations** (Fast to Slower), **Easing** curves, and the delay between items that come in **One by one** |
| **Preview** | A sample page in **Light**, **Dark** or **Side by side** |

Each row shows browser-style's value in light blue until you change it; **Reset** takes a change back. Under each
row's name, in gray, is the CSS custom property it sets (`--color-accent`), the name a developer uses in
`project.css` or a view. A colour row shows its contrast against the surface it sits on: aim for 4.5 or more for text.

### The starter's theme is locked

**browser.style** is browser-style's `tokens.css` as it is, so its rows cannot be changed. Every settings tab says
so, with **Make a copy** beside it.

![The browser.style theme's Type tab: the rows drawn but locked, and Make a copy at the top](assets/presets-theme-locked.webp)

## Example: a green accent

This makes **Forest**, the starter's theme with a green accent.

1. Open **Presets › Themes › browser.style**, any tab, and click **Make a copy**. The copy, **browser.style (copy)**,
   opens.
2. Name it **Forest** at the top and in **Name**, and describe it: *A green accent. Made as a copy of browser.style,
   with the accent changed on the Colours tab.*
3. Open **Colours**. Click the **Light** colour on the **Accent** row. The popover offers the **Palette** and **Any
   colour**; under Palette, click **green**, **700**.
4. Both columns now say `green-700`: a palette name has a light and a dark shade, so the dark accent is the lighter
   green that reads on black. **Accent as text** and **Focus ring** follow the accent, and the contrast column says
   4.95 on light and 10.33 on dark.
5. **Save and publish**.

![The Forest theme's Colours tab: the accent green-700, its contrast, and the sample in light and dark](assets/presets-theme-colours.webp)

![The Preview tab, side by side: the green accent in light and dark](assets/presets-theme-preview.webp)

Nothing wears Forest yet. To use it, pick it on a Home's **Theme** tab, or on the site preset's **Theme** tab for every
site that has none of its own.

## Site presets

A site preset has six tabs after Preset. Each row says what it does, and every row a Home fills in itself wins.

![A site preset's Theme tab: the theme gallery, the picked theme, and the default table preset](assets/presets-site.webp)

| Tab | Rows |
|---|---|
| **Theme** | The theme, picked from a gallery that draws each one in light and dark (**New theme** makes one); under **Picked**, **Open** and **Make a copy**. **Tables**: the table preset every table wears that has none of its own |
| **Icons** | **Favicon** (`.ico`), **Favicon (SVG)**, **Apple touch icon**, and the app icons a phone uses |
| **Contact** | **Legal name**, **Contact email**, **Contact phone**, **Address**: drawn in the site's footer |
| **Search** | **Search in the header**: On or Off. **Assistant**, with the AI module: an assistant that answers visitors from site search, brand knowledge or both |
| **Files** | The files served from the site's root: `/robots.txt`, `/sitemap.xml`, `/.well-known/security.txt`, `/manifest.json`, `/humans.txt`, `/opensearch.xml`. `[SITE_URL]`, `[SITE_NAME]` and `[SITE_DESCRIPTION]` in them become each site's own words. **Add Root file** adds another |
| **Headers** | The response headers every page is sent with: `Content-Security-Policy`, `Permissions-Policy`, `Referrer-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options`, `X-Frame-Options`. A Home's own block for the same header replaces the one here |

A site preset is where a group of sites keeps what they agree on; a Home keeps what makes it different. A new site
then needs a Home, a domain and a site preset, and looks right at once.

Next: [Accordion, table and On this page presets →](14-accordion-table-and-toc-presets.md)
