# 6. The type scale

A headline that looks right in a wide hero card is too loud in a narrow sidebar card, and
the viewport is the same width for both. So the card's font sizes follow the **card's**
width. Every size is a `clamp()` in `cqi`, the container's inline unit:

```css
--ui-content-headline-fluid-md: clamp(1.20rem, 1.00rem + 1.6cqi, 1.75rem);
--ui-content-headline-fluid-xl: clamp(1.90rem, 1.10rem + 5.5cqi, 4.50rem);
```

The larger steps grow faster than the small ones, so a big card gets a strong contrast
between headline and text, and a small card stays calm. With no tokens at all, every part is
already in proportion.

## `scl()`: one token for the whole column

`scl()` moves the whole text area up or down the scale: body text, headline, and every part
sized from them.

```html
<ui-card content="scl(lg)">…</ui-card>
```

![The same card four times, at scl(sm), scl(md), scl(lg) and scl(xl), with every part growing together](assets/card-layers/C03-type-scale.webp)

`scl(md)` is the default. `scl(sm)` suits a dense sidebar list, `scl(lg)` a feature card, and
`scl(xl)` a hero.

## Sizing one group

The group tokens from the [previous chapter](05-content.md#four-type-groups) take a size:

| Token | Sizes | Sizes the |
|---|---|---|
| `hl()` | `xs sm md lg xl 2xl 3xl` | Headline, without the body text |
| `tx()` | `sm md lg xl` | Body group |
| `eb()` | `sm md lg xl` | Eyebrow |
| `mt()` | `sm md lg xl` | Meta group |

```html
<ui-card content="hl(2xl)">…</ui-card>   <!-- a display headline, body text unchanged -->
```

These sizes are **relative to `scl()`**. `hl(lg)` means "one step above the current scale",
so under `scl(sm)` it lands on `md` and under `scl(lg)` on `xl`. Change the card's scale and
every part that asked for a size moves with it:

| You write | under `scl(sm)` | no `scl()` | under `scl(lg)` | under `scl(xl)` |
|---|---|---|---|---|
| `hl(md)` | sm | md | lg | xl |
| `hl(lg)` | md | lg | xl | 2xl |
| `hl(xl)` | lg | xl | 2xl | 3xl |

A group size always wins over the scale, whatever order the tokens are in.

## Tone, weight and flags

The same group tokens also take a tone, a weight and a few flags. Each kind of argument is
its own token, so they combine freely: `content="hl(3xl) hl(accent) hl(900)"`.

| Kind | Values | Does |
|---|---|---|
| Tone | `shr lgt med drk sld` | Mixes the text colour from 30% to 100% of the ink |
| | `accent` | The accent colour |
| | `inv` | White, for text on a dark image |
| Weight | `200` to `900` | Font weight |
| Flags | `shd` | A soft text shadow, for text over images |
| | `caps`, `wide`, `tight` (`hl()` only) | Uppercase, wide or tight letter spacing |
| | `flat` (`eb()` only) | Turns off the eyebrow's uppercase |
| Font | `body head serif mono form` (`hl()` only) | The headline's font family |

The tones mix from the current text colour, so a muted byline is muted on a white card and
on a dark card alike.

## Fixed or fluid

`scl(fluid)` is the default: sizes follow the card's width. `scl(fix)` pins every step to a
fixed `rem` size, for a design system that wants exactly the same size everywhere. Combine
it with a step: `content="scl(fix) scl(lg)"`.

## At different card widths

`scl()` and `hl()` take the card's `md:` and `lg:` prefixes, so a card can step up when it
gets wide: `content="scl(sm) lg:scl(lg)"`. See [Responsive cards](08-responsive.md).

The [typography guide](typography.md) walks through thirteen use cases, and
[content.typography.html](https://v4.browser.style/ui/card/demo/content.typography.html) is a
playground for the whole scale.

Next: [The card →](07-card.md)
