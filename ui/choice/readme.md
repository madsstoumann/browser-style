# @browser.style/choice

A **choice card**: one question with stacked answers. Pick an answer and the others fold
away, leaving it with a checkmark. *Change* opens the list again. It is a `<fieldset>` of
radio buttons, styled with CSS only.

Demo: https://v4.browser.style/ui/choice/

---

## Features

- **CSS only.** `:has(:checked)` collapses the list; the radio holds the state, so the
  choice posts with a form and works with assistive tech.
- **Change without JavaScript.** A `value=""` radio in the same group un-picks the answer.
- **Keyboard-friendly.** While the arrow keys move through the group, the list stays open.
- **Animated collapse** with `interpolate-size`.
- **Checkmark from `<ui-icon type="check">`**, badges from `<ui-chip>`.
- **The shared colour axis** (`theme=`) and the size ladder shared with `ui/button-group`.
- **Zero specificity** (`:where()`).

---

## Install

```bash
npm install @browser.style/choice @browser.style/icon
```

`@browser.style/base` is a required peer. `@browser.style/icon` draws the checkmark, and
`@browser.style/chip` is a good fit for badges such as "Recommended".

```html
<link rel="stylesheet" href="…/@browser.style/base/dist/base.min.css">
<link rel="stylesheet" href="…/@browser.style/icon/index.css">
<link rel="stylesheet" href="…/@browser.style/choice/index.css">
```

---

## Markup

```html
<ui-choice>
  <fieldset>
    <legend>
      <small>Start a new project</small>
      How do you want to load browser.style?
    </legend>
    <label>
      <input type="radio" name="load" value="npm">
      <strong>npm packages <ui-chip size="sm" variant="light" theme="blue-700">Recommended</ui-chip></strong>
      <span>Install the packages you use.</span>
      <ui-icon type="check"></ui-icon>
    </label>
    <label>
      <input type="radio" name="load" value="cdn">
      <strong>CDN</strong>
      <span>One link per package, no build step.</span>
      <ui-icon type="check"></ui-icon>
    </label>
    <label data-change><input type="radio" name="load" value="">Change</label>
  </fieldset>
</ui-choice>
```

| Part | Element | Notes |
|---|---|---|
| Question | `<legend>` | Labels the group. An optional `<small>` inside it is a muted context line above the question; it can hold a `<ui-icon>`. |
| Option | `<label>` | Holds the radio, then the parts below. The radio is hidden visually by the component, so it needs no `data-sr`. |
| Title | `<strong>` | Badges go inside it, after the text. |
| Description | `<span>` | Muted. Optional. |
| Checkmark | `<ui-icon type="check">` | Shown on the picked option. |
| Change | `<label data-change>` | Optional. See [Change](#change). |

Add `checked` to a radio to start with the list collapsed. `disabled` on a radio dims its
option; `disabled` on the fieldset disables the whole card.

### Hosts

Like `ui/button-group`, the component has two spellings:

```html
<ui-choice theme="gray-800" size="md"><fieldset>…</fieldset></ui-choice>
<fieldset class="ui-choice" data-theme="gray-800" data-size="md">…</fieldset>
```

The host is the card: border, radius and padding. With `<ui-choice>` the inner
`<fieldset>` is unstyled.

---

## Change

*Change* is a radio in the same group with an empty value. Picking it un-picks the answer,
so the list opens with nothing selected. It shows only while the list is collapsed. Leave
it out and the first pick is final for pointer users.

A form that posts the group sends `load=` (empty) after a Change with no new pick. Treat
an empty value as "no answer".

## Keyboard

The arrow keys select as they move, so the list stays open while a radio in the group has
`:focus-visible`. A mouse click on an option does not match `:focus-visible`, so it
collapses straight away; an arrow key does match it, so keyboard users see every option and
the checkmark move. Tabbing out of the group collapses the list. *Change* is hidden while
the list is open, so it never sits in the arrow-key cycle.

## Attributes

| Attribute | Values |
|---|---|
| `theme` / `data-theme` | Any palette colour (`<hue>-<step>`) and looks, see `ui/base/theme.md`. The card fills with the colour; the frame and hairlines follow the text colour. |
| `size` / `data-size` | `xs`, `sm`, `md`, `lg` (1em), `xl`, `2xl`. Every metric is in `em`. |
| `variant` / `data-variant` | `plain`: no border or padding, for use inside a card or dialog that has its own. |

## Custom properties

| Property | Default | |
|---|---|---|
| `--ui-choice-border-color` | `var(--color-border)` | Card border |
| `--ui-choice-border-width` | `1px` | |
| `--ui-choice-check-color` | `currentColor` | Checkmark |
| `--ui-choice-check-size` | `1.25em` | |
| `--ui-choice-duration` | `var(--duration-normal)` | Collapse and checkmark |
| `--ui-choice-easing` | `var(--ease-default)` | |
| `--ui-choice-gap` | `0.25em` | Between title and description |
| `--ui-choice-hairline` | `var(--color-border)` | Line between options |
| `--ui-choice-hover-bg` | 6% `currentColor` | Option hover tint |
| `--ui-choice-muted` | 62% `currentColor` | Description and context line |
| `--ui-choice-option-bleed` | `0.75em` | How far the hover tint and focus ring reach past the text |
| `--ui-choice-option-padding` | `1em` | Block padding of an option |
| `--ui-choice-padding` | `1.25em` | Card padding |
| `--ui-choice-radius` | `var(--radius-xl)` | Card radius |

## Notes

- The `<legend>` floats, so it never notches the border of a `fieldset.ui-choice` host.
- Browsers without `interpolate-size` close the list instantly.
- `prefers-reduced-motion: reduce` turns the transitions off.
