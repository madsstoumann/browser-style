# @browser.style/scroll-spy

CSS-first **scroll-spy navigation** — "on this page" links whose active state follows the section in view, driven by scroll timelines. No JavaScript, no observers, no Shadow DOM. A sticky bar by default, a side rail with `variant="rail"`, the page's own margin with `variant="aside(ts)"` / `"aside(te)"`, and a per-section progress fill that measures how far through *that* section the reader is.

**Status: a package under `next`** (`@browser.style/scroll-spy`, CSS only). Demos: `index.html` (the bar and the rail on one set of targets), `aside.html` (the margin placement) and `nested.html` (a second level of entries, indented).

## Features

- Pure CSS: each target publishes a `view-timeline`, each link reads it through `timeline-scope` — the active state, the crossfade and the progress fill are all scroll-linked
- One attribute binds both sides: `data-spy="n"` on the target and on the link that tracks it
- Two looks from one markup: the sticky **bar** (an inline scroller with the shared scroll-edge fade) and the side **rail** (track, dots, and a segment that fills as its section is read)
- A third placement, **aside**: the rail in the page's side margin while the margin has room for it, a round button in the same top corner that opens the list (Popover API) when it has not — measured by a container query on the margin, never a breakpoint
- **Nested**: a list inside an entry is a second level on the same line, indented, and a section stays current while its sub-sections are read
- **Inset**, a word beside aside: the rail in a column **inside** the parent instead, which narrows the content beside it — from 60rem wide, where the margin of a full-width page is too narrow for the rail
- Correct for sections taller than the viewport — bound to `exit-crossing`, not `exit` (see *How it works*)
- Tokens ride the design system (`--color-accent`, `--color-text-muted`, `--color-border`), logical properties only, zero-specificity `:where()` throughout
- Works in both baseline engines (Chrome 150+, Safari 26.5+) with nothing to polyfill

---

## Install

```bash
npm install @browser.style/scroll-spy@next
```

Link the sheet after `@browser.style/base`:

```html
<link rel="stylesheet" href="/node_modules/@browser.style/base/index.css">
<link rel="stylesheet" href="/node_modules/@browser.style/scroll-spy/ui-scroll-spy.css">
```

> `@browser.style/base` is a required peer — it provides the design token system (colors, spacing, borders, etc.) and the `--_dir-s`/`--_dir-e` direction resolver the progress fill uses. Load it first.

---

## Usage

```html
<link rel="stylesheet" href="/ui/base/index.css">
<link rel="stylesheet" href="/ui/scroll-spy/ui-scroll-spy.css">

<nav data-scroll-spy aria-label="On this page">
	<ol>
		<li data-spy="1"><a href="#intro">Introduction</a></li>
		<li data-spy="2"><a href="#method">Method</a></li>
		<li data-spy="3"><a href="#results">Results</a></li>
	</ol>
</nav>

<section id="intro"   data-spy="1">…</section>
<section id="method"  data-spy="2">…</section>
<section id="results" data-spy="3">…</section>
```

Or via CSS `@import`:

```css
@import '/ui/base/index.css';
@import '/ui/scroll-spy/index.css';
```

### The binding contract

- **Number the targets in reading order** with `data-spy="1"` … `data-spy="24"`, parents before their children. A target is any element at any depth — a `<section>`, a `<lay-out>` band, a `<ui-card>`. It needs an `id` for the link and `data-spy` for the timeline.
- **Put the same `data-spy="n"` on the nav item** (the `<li>`) that tracks target *n*. Order in the list does not matter; the number does.
- **Up to 24 targets.** Timeline names are idents and `sibling-index()` is a number — no shipped engine turns one into the other (the spec's `ident()` is not in Chrome 152 or Safari 26.5), so the binding is twenty-four one-line arms in the sheet. Need more? Add a `[data-spy="25"]` arm and the name to the `timeline-scope` list.
- **One spy per page.** Every page declares one scope; two navs may *read* the same targets (the demo shows a bar and a rail side by side), but two sets of targets would declare duplicate names.
- **Separate targets with padding, not margin.** The state hands over when one target's end edge crosses the line and the next one's start edge does; a margin between them is a gap where nothing is current.

### The two spellings

`<nav data-scroll-spy>` keeps the navigation landmark and is the recommended form. `<ui-scroll-spy>` takes the same tokens and `variant=` without the `data-` prefix — wrap a `<nav>` in it when the landmark matters:

```html
<ui-scroll-spy variant="rail">
	<nav aria-label="On this page"><ol>…</ol></nav>
</ui-scroll-spy>
```

> Safari drops list semantics from an `<ol>` with `list-style: none` unless it sits inside a `<nav>` — one more reason to use the native spelling.

---

## Variants

### Bar (default)

A sticky strip; the list is an inline scroller with the base scroll-edge fade, and each item's accent underline fills as its section is read. Two page-level knobs make the bar work with anchor jumps — set them on `:root` (they are read on the *targets*, not on the nav):

```css
:root {
	--ui-scroll-spy-offset: 4rem;  /* the bar's height → scroll-margin-block-start on every target */
	--ui-scroll-spy-line: 30%;     /* the reference line, as a viewport inset from the top; keep it ≥ the offset */
}
```

### Rail — `variant="rail"` / `data-variant="rail"`

A vertical side list: a track at inline-start, a dot per entry that fills with its state, and a segment per entry that fills down the track as its section is read. Sticky at `--ui-scroll-spy-sticky` (default `--spacing-lg`) — place it in a grid cell that is **start-aligned**, so the sticky element has room to travel:

```html
<lay-out lg="ratio(75:25) items(start)">
	<article>…targets…</article>
	<nav data-scroll-spy data-variant="rail" aria-label="On this page">…</nav>
</lay-out>
```

The page decides where and when the rail shows (a `<lay-out>` cell, a media query); the component never sets a breakpoint.

The words stand `--spacing-md` from the track. With no track and no dot (`--ui-scroll-spy-track-size` and `--ui-scroll-spy-dot-size` both `0`, a text-only look) that space goes too, so the words sit at the list's edge, and a corner list has the same padding on both sides.

### Aside — `variant="aside(ts)"` / `"aside(te)"`

For a page whose content is one centred column (a site page, an article): the nav sits **first in that column's
parent** and stands in the side margin — `ts` the start side, `te` the end side, from the shared position grid, so
both mirror under `dir="rtl"`. It takes no room on the page and adds no gap to a grid parent.

```html
<main>
	<nav data-scroll-spy data-variant="aside(ts)" aria-label="On this page">
		<div>
			<button type="button" popovertarget="on-this-page">On this page</button>
			<ol id="on-this-page" popover>
				<li data-spy="1"><a href="#intro">Introduction</a></li>
				<li data-spy="2"><a href="#method">Method</a></li>
			</ol>
		</div>
	</nav>
	<section id="intro" data-spy="1">…</section>
	<section id="method" data-spy="2">…</section>
</main>
```

- **Room for the rail** (the margin, less `--ui-scroll-spy-margin` on each side, at least 12rem): the list shows as the
  rail beside the column, sticky at `--ui-scroll-spy-sticky`, and the button is hidden.
- **No room** (a laptop beside a wide column, a phone): the button shows in the same top corner, and opens the list as a
  popover anchored below it, wearing the rail. The list is a real `popover`, so Esc and a click outside close it; a
  jump inside it leaves it open (CSS cannot close a popover).
- The button's text is its accessible name and is not drawn; the icon is CSS. With the `<ui-scroll-spy>` spelling the
  inner box is the `<nav>`: `<ui-scroll-spy variant="aside(te)"><nav aria-label="…"><button …>…</button><ol popover>…</ol></nav></ui-scroll-spy>`.
- The nav's parent is made `position: relative` (zero specificity) so the nav can cover it; the sticky box then
  travels the parent's whole height and scrolls away with it.
- One aside per page: the button's anchor name, `--ui-scroll-spy-button`, is page-wide (as the timelines are).
- `te` mirrors the rail: the track and its dots on the outer edge, the text aligned against them. Either side, the
  nearest text is `--ui-scroll-spy-margin` from the column and the track is on the side away from it.

### Inset — `variant="aside(ts) inset"` / `"aside(te) inset"`

Aside stands in the margin, so a page whose column fills the window has no room for the rail and shows the button.
`inset` moves the rail **inside** the parent: from 60rem wide the parent gives up a column on that side and the content
beside it narrows; narrower than that it is aside again (the button in the corner).

```html
<main>
	<nav data-scroll-spy data-variant="aside(ts) inset" aria-label="On this page">…</nav>
	…
</main>
```

- The column is the parent's `padding-inline-start` (`ts`) or `-end` (`te`): `--ui-scroll-spy-inset`, `16rem`, read on
  the **parent**, so set it there or on `:root`. The rail stands in it at the column's outer edge (the parent's edge, on
  either side), at least `--ui-scroll-spy-margin` from the content.
- It replaces the parent's own padding on that side. A parent with unlayered padding keeps its own; put that padding in
  a layer below `bs-component` (the demo does).
- A `bleed` band inside the parent still reaches both edges (its colour is a `border-image` outset); its content lines
  up with the narrowed column.
- 60rem is a media query: a custom property cannot set one. Below it nothing is reserved.

### Nested — a list inside an entry

A sub-section is a target inside a target, and its entry is a list inside the section's entry. Number them in reading
order, parents first.

```html
<li data-spy="4"><a href="#placement">Placement</a>
	<ol>
		<li data-spy="5"><a href="#beside">Beside the page</a></li>
		<li data-spy="6"><a href="#inside">Inside the page</a></li>
	</ol>
</li>
…
<section id="placement" data-spy="4">
	<h3>Placement</h3>
	<section id="beside" data-spy="5">…</section>
	<section id="inside" data-spy="6">…</section>
</section>
```

- The rail, aside and inset draw the second level on the **same line**, its words indented by `--ui-scroll-spy-indent`
  (away from the line on either side, so `aside(te)` mirrors it too). Each entry's part of the line, its fill and its
  dot stay on its own row: an entry with a list is a two-row grid, and its `::before` and `::after` sit in row 1.
- The section's target holds its sub-sections, so the section is current from its first line to its last, and its
  entry lights up **with** the sub-section's. Its fill measures the whole section, drawn on its own row.
- Only the very last entry of the list never ramps out; the last entry of a nested list ramps out like any other.
- The **bar** lists the top level only: a nested list is hidden there.
- The corner button's list carries the nested entries too.

---

## Customization

| Token | Default | Description |
|---|---|---|
| `--ui-scroll-spy-accent` | `var(--color-accent)` | Progress fill and the active dot |
| `--ui-scroll-spy-aside-max` | `16rem` | Aside: the widest the rail (and the popover's list) grows |
| `--ui-scroll-spy-bg` | `var(--color-surface)` (rail: `transparent`) | Bar background |
| `--ui-scroll-spy-button` | `2.75rem` | Aside: the corner button's size |
| `--ui-scroll-spy-c` | `var(--color-text-muted)` | Link ink at rest |
| `--ui-scroll-spy-c-active` | `var(--color-text)` | Link ink while current |
| `--ui-scroll-spy-dot-size` | `0.5rem` | Rail dot diameter; `0` leaves the line whole (no dot, no ring cut into it) |
| `--ui-scroll-spy-fill-current` | `0` | `0`: an entry's fill grows as its section is read. `1`: the fill covers the current entry's whole segment, and fades with its state |
| `--ui-scroll-spy-fs` | `var(--font-size-sm)` | Font size |
| `--ui-scroll-spy-fw` | `var(--font-weight-normal)` | Link weight at rest |
| `--ui-scroll-spy-fw-active` | `var(--ui-scroll-spy-fw)` | Link weight while current; it switches at the middle of the crossfade |
| `--ui-scroll-spy-indent` | `var(--spacing-md)` | Nested: how far a second-level entry's words stand in from its parent's |
| `--ui-scroll-spy-inset` | `16rem` | Inset: the column the parent gives up — read on the **parent**, so set it there or on `:root` |
| `--ui-scroll-spy-gap` | `var(--spacing-sm)` (rail: `--spacing-xs`) | Gap between items / link padding |
| `--ui-scroll-spy-margin` | `var(--spacing-lg)` | Aside: the space between the rail or button and the column, and the viewport's edge |
| `--ui-scroll-spy-line` | `30%` | Reference line — read on the **targets** (`view-timeline-inset`), so set it on `:root` |
| `--ui-scroll-spy-offset` | `0px` | Sticky-bar height — read on the **targets** (`scroll-margin-block-start`), so set it on `:root` |
| `--ui-scroll-spy-ramp` | `3rem` (`0px` under reduced motion) | Scroll distance over which the active state crossfades |
| `--ui-scroll-spy-sticky` | `0px` (rail, aside: `var(--spacing-lg)`) | `inset-block-start` of the sticky nav (aside: of its box) |
| `--ui-scroll-spy-track` | `var(--color-border)` | Track colour (bar underline / rail line) |
| `--ui-scroll-spy-track-size` | `var(--border-width-thick)` | Track thickness |

```html
<nav data-scroll-spy data-variant="rail" style="--ui-scroll-spy-accent: var(--color-success); --ui-scroll-spy-ramp: 1rem">
```

---

## How it works

Every target declares `view-timeline: --spy-n block` with `view-timeline-inset: <line> 0`, and `timeline-scope` on `:root` hoists the twenty-four names so the nav — anywhere in the document — can read them. A nav item runs two tiny animations on target *n*'s timeline: `in` (0→1) over the first `--ui-scroll-spy-ramp` of the target's **`exit-crossing`** range, `out` (1→0) over the same distance past its end. The item is current while `in × out` is 1; the colour is a `color-mix()` of that product, and the fill is one composited `scale` over the full `exit-crossing` range.

**Weight and the current-only fill.** `font-weight` cannot be a crossfade without a layout on every frame of the ramp, so `--ui-scroll-spy-fw-active` applies through `round(in × out)`: the weight switches once, at the ramp's middle, and the colour still fades. Bold is wider, so a bar's items shift and a rail entry may wrap differently at that moment. `--ui-scroll-spy-fill-current: 1` holds the fill's `scale` at 1 and puts the state on its `opacity` instead: both composite, so the current-only look costs what the progress fill costs.

**Why `exit-crossing` and not `exit`.** For a subject taller than the (inset-reduced) scrollport the spec defines `exit 0%` as `contain 100%` — the moment its *bottom* edge reaches the viewport bottom — so a tall section would light up late and the previous one would hold on far too long. `exit-crossing` is 0% when the start edge crosses the scrollport start and 100% when the end edge does, whatever the height.

**Why ramps, not `transition`.** A change caused by an animated custom property does not start a CSS transition, so the crossfade is scroll-linked instead: a fixed length of scroll (`--ui-scroll-spy-ramp`) on both edges. Under `prefers-reduced-motion: reduce` the ramp is `0px` and the state switches instantly; the timeline bindings themselves are state, not motion, and stay on.

**The bar does not size its parent.** The bar carries `contain: inline-size`: its list is one nowrap line, and in a grid parent whose column is sized by content (a `[data-layout-root]` page) it widened the whole column to the list's length.

**How aside measures the margin.** The nav is an absolute overlay of its parent (`inset: 0`). Its first child, the box, is sticky, and its width is the margin on its side — `(100dvi - 100%) / 2`, the parent's width as `100%` — less `--ui-scroll-spy-margin`, never narrower than the button. The box is a size container: a container query on its width (12rem) shows the rail or the button. `100dvi` includes a space-taking scrollbar, which is why the outer edge keeps `--ui-scroll-spy-margin` from the viewport's: the box never reaches it, so it adds no horizontal scroll. The popover is placed with anchor positioning (`position-area`) against the button.

**Why arms.** A timeline name is a `<dashed-ident>`; `sibling-index()` is a number and plain `attr()` a string, and no shipped engine turns either into an ident. The spec's answer is `ident()` — `view-timeline-name: ident("--spy-" attr(data-spy))` on the targets, `animation-timeline: ident("--spy-" sibling-index())` on the nav items — but `CSS.supports('view-timeline-name', 'ident("--spy-" 1)')` is `false` in Chrome 152 and Safari 26.5 (checked 2026-08-28). Until both ship it, `[data-spy="n"] { --_spy: --spy-n }` is written twenty-four times and everything else reads `var(--_spy)`; the sheet marks the arms so they can be deleted the day `ident()` lands.

---

## Accessibility

- Use the native `<nav aria-label="On this page">` spelling — a landmark with a label that does not repeat the role name.
- The links are real anchors: keyboard and screen-reader navigation work with no CSS at all, and the page's `scroll-margin-block-start` (via `--ui-scroll-spy-offset`) keeps a jumped-to heading clear of the sticky bar.
- CSS cannot write `aria-current`; the current item is conveyed visually only. Add it from script if your page needs it announced.
- Colours default to the AA-tuned base tokens; the accent fill is a UI boundary (≥ 3:1). Check contrast if you retint.

## Browser support

Scroll-driven animations (`view-timeline`, `timeline-scope`, `animation-range` with `exit-crossing`), `@property`, `color-mix()` and CSS nesting — Chrome 115+ / Safari 26+. Both baseline engines (Chrome 150+, Safari 26.5+) support everything here, so the sheet ships no `@supports` guard; in an engine without scroll-driven animations the links are plain links with the fills at rest.
