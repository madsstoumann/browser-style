# 4. Furniture

Furniture is what sits on top of the image: a "Sale" chip, a pulsing "Live" dot, a "−20%"
sticker, a save heart, a play button. Each element carries only its text or icon. Where it
goes, its colour and its size come from the frame's `media=` attribute.

```html
<ui-card media="asr(4/3) chip(red-700) sticker(te) save(be)">
  <cq-box>
    <ui-media>
      <img src="sneaker.jpg" alt="A white running shoe">
      <ui-chip>Sale</ui-chip>
      <ui-sticker>−20%</ui-sticker>
      <ui-save id="save-shoe">
        <button type="button" command="--save" commandfor="save-shoe" aria-label="Save the shoe">
          <ui-icon type="shape" shape="heart" variant="outline"></ui-icon>
        </button>
      </ui-save>
    </ui-media>
    <ui-content>…</ui-content>
  </cq-box>
</ui-card>
```

## Nine cells

Furniture is placed on the same nine-cell grid as the focal point and the scrim:

```
ts   tc   te        top-start      top-centre      top-end
cs   cc   ce        centre-start   centre          centre-end
bs   bc   be        bottom-start   bottom-centre   bottom-end
```

![A frame with its nine furniture cells exploded above it, with markers and controls placed in them](assets/media-layers/02-furniture.webp)

Start and end follow the reading direction, so on a right-to-left page `ts` is the top-right
corner. Each element has a default cell, so most of the time you write the element and no
position at all. To move one, name its cell: `chip(be)` puts the chip in the bottom-end
corner.

## The elements

![Nine furniture elements, each lifted off its frame: chip, beacon, sticker, save, play, lightbox, AI label, energy label and marquee](assets/media-layers/05-furniture-elements.webp)

| Element | Token | Default cell | What it is |
|---|---|---|---|
| `<ui-chip>` | `chip()` | `ts` | A label: "New", "Sale", "Guest favourite" |
| `<ui-beacon>` | `beacon()` | `ts` | A live status: a pulsing dot, a pill or a ticker |
| `<ui-sticker>` | `sticker()` | `te` | A round callout or burst, one line per child: "−20%" |
| `<ui-save>` | `save()` | `te` | A favourite or wishlist toggle |
| `<ui-play>` | `play()` | `cc` | A play button for a video or audio |
| `<ui-lightbox>` | `lightbox()` | `bs` | Opens the frame as a full-screen [lightbox](10-carousels.md#the-lightbox) |
| `<ui-ai>` | `ai()` | `bc` | The EU AI disclosure mark: "Generated", "Modified" |
| `<ui-energy>` | `energy()` | `bs` | The EU energy class arrow |
| `<ui-marquee>` | `marquee()` | top | A scrolling band of text across the frame |

Each element is its own package (`@browser.style/chip`, `@browser.style/sticker` and so on),
so a page loads only the ones it uses.

**Markers and controls.** Chip, beacon, sticker, AI and energy are markers: they show
something and can't be clicked. Save, play and lightbox are controls, with a real `<button>`
inside (the save heart's state is `aria-pressed`, flipped by the optional `save.js`). The
difference matters in a [card that opens](11-reveal.md): its front face is a
`<summary>`, which can hold markers but not controls.

**The marquee is a band.** It runs the full width of the frame, at the top (`marquee(top)`,
the default) or the bottom (`marquee(bot)`), underneath the other furniture. Put its text in
`aria-label`: `<ui-marquee aria-label="Open house Sunday • "></ui-marquee>`.

## Colour, size and shape

Every axis is its own token, so a chip in the bottom-end cell, in dark grey, at a large size
is three tokens:

```html
media="chip(be) chip(gray-800) chip(lg)"
```

| Axis | Values | Takes it |
|---|---|---|
| Position | `ts tc te cs cc ce bs bc be` | Every element except the marquee (`top`, `bot`) |
| Colour | Any palette colour, such as `red-700`, `green-300` or `accent-800`, plus `white` and `black` | Every element except energy, whose colour is the regulated class colour |
| Size | `sm lg xl 2xl` (chip), up to `3xl` (sticker), `sm md lg xl` (play) | Most elements |
| Disc | `non rnd pll crc sqr`: no background, rounded, pill, circle, square | Most elements |

The colour names are the same palette `theme=` uses: ten hues and `accent`, each in steps
from `50` to `950`. A light step makes a light chip: `chip(red-200)`.

Some elements have more axes of their own. The sticker takes shapes (`sticker(sh:burst)`,
`sh:blob`, `sh:spark`, `sh:sunburst`, `sh:heart`) and speech bubbles (`spl`, `spr`). The
beacon takes faces (`dts`, `pll`, `sld`, `tck`) and animations (`bln`, `pls`, `brt`, `non`).
The marquee takes speed, direction and repeat modes. The full matrix is in
[media.md § Overlay furniture](media.md#overlay-furniture).

## Furniture on a carousel

In a carousel the frame scrolls, and so does its furniture, which then belongs to the first
slide only. Add `fixed` to keep frame furniture in place over every slide. See
[Carousels](10-carousels.md#furniture-that-stays).

Demos: [media.furniture.html](https://v4.browser.style/ui/card/demo/media.furniture.html) has
a section per element, and
[options-furniture.html](https://v4.browser.style/ui/card/demo/options-furniture.html) shows
every furniture option on a card.

Next: [The text area →](05-content.md)
