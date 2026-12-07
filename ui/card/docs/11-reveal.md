# 11. Cards that open

`<ui-reveal>` is a card with a second side. The front is the card you have seen so far; a
click or a key press reveals a panel with more text. It is built on the native `<details>`
element, so it works with the keyboard and without JavaScript.

```html
<ui-reveal variant="flp(rgt) ovr(bs) rds(lg)" media="asr(4/3) scm">
  <details>
    <summary>
      <ui-face>
        <ui-media><img src="lure.jpg" alt=""></ui-media>
        <ui-content>
          <small data-part="eyebrow">Gothic</small>
          <strong data-part="headline">The Lure</strong>
        </ui-content>
      </ui-face>
      <ui-icon type="plus-cross" aria-hidden="true"></ui-icon>
    </summary>
    <ui-content>
      <small data-part="eyebrow">Gothic</small>
      <h3 data-part="headline">The Lure</h3>
      <p data-part="summary">Darkwave from the old quarter: reverb, dread and a baritone.</p>
    </ui-content>
  </details>
</ui-reveal>
```

![Two reveal cards: on the left a flipped card showing its dark back panel with the feature text and a close icon, on the right a closed card with a photo, headline and open icon](assets/guide/reveal.jpg)

*Screenshot: [ui/reveal](https://v4.browser.style/ui/reveal/), Features, at 1200px, with the first card open.*

## The structure

| Element | Role |
|---|---|
| `<ui-reveal>` | The host. It takes `variant=`, `media=`, `content=` and `theme=`, like `<ui-card>` |
| `<details>` | The open and closed state. Its `name` attribute makes a group where one card is open at a time |
| `<summary>` | The front face. It takes the place of `<cq-box>` |
| `<ui-face>` | Wraps the front face for the flip, slide and grow animations |
| `<ui-icon>` | The open and close icon |
| One element after `</summary>` | The panel, usually a `<ui-content>` |

Two rules come from `<summary>`:

- **Phrasing content only on the front.** Use `<strong>`, `<span>` and `<small>` with their
  `data-part` there, and real headings and paragraphs in the panel. The parts look the same
  either way.
- **Markers, not controls, on the front.** A chip, sticker or beacon works on the front face.
  A save heart or play button doesn't, because a click inside `<summary>` opens the card.

## The animations

| Token | Animation |
|---|---|
| No token | A plain disclosure: the panel shows and hides |
| `exp` | The panel expands open below the front face |
| `flp(top)` `flp(btm)` `flp(lft)` `flp(rgt)` | The card flips over to its back, from that side. Bare `flp` is from the right |
| `sld(top)` `sld(btm)` `sld(lft)` `sld(rgt)` | The panel slides in over the front from that edge |
| `grw(ts)` `grw(te)` `grw(bs)` `grw(be)` | The panel grows out of that corner to fill the card. Bare `grw` grows from the icon's corner |
| `lg:grw` | Grow instead, once the card is 44rem wide |

## More options

| Token | Does |
|---|---|
| `pop` | With `exp`: opens the card as a popup over the page, with a backdrop. The card keeps its place in the grid |
| `trg(card)` | The whole card is the button, and there is no icon |
| `scr` | Keeps a long panel inside the card's frame and scrolls it, with a fade at the edge |
| `ico()` | The icon: a corner (`ts te bs be`), a tone (`drk`, `sem`) and a size (`sm`, `lg`) |
| `icc()` | The same, for the icon while the card is open |

## Loading it

`<ui-reveal>` builds on the card's CSS and adds its own bundle, plus the icon package for
the toggle icon:

```html
<link rel="stylesheet" href="/node_modules/@browser.style/card/dist/card.min.css">
<link rel="stylesheet" href="/node_modules/@browser.style/icon/index.css">
<link rel="stylesheet" href="/node_modules/@browser.style/reveal/dist/reveal.min.css">
```

The [reveal readme](../../reveal/readme.md) covers every token and custom property.

Demos: [ui/reveal](https://v4.browser.style/ui/reveal/), and
[options-furniture.html](https://v4.browser.style/ui/card/demo/options-furniture.html), which
shows each reveal option on a card.

Next: [Cards from data →](12-data.md)
