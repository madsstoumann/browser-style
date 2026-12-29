# `media.carousel.css` — architecture & internals

Implementation notes for the CSS-only `<ui-media>` carousel. **User-facing token
reference + examples live in [carousel.md](./carousel.md)** — this file documents
*how* the stylesheet works (the "why" that used to live in code comments).

The behavior layer (`auto`, `loop`) is in [carousel.js](../carousel.js) — imported by
the package entry [index.js](../index.js), or loadable on its own; see
carousel.md for those tokens.

---

## One entry point, one vocabulary

**`media="…"` tokens are the only configuration surface.** Parens-wrapped, prefixed
tokens (`nav(blw) arw(lg) arw(drk)`). Tokens can't be grouped (CSS substring matching
can't isolate inner values), so each is its own token. The old dedicated `nav=` /
`arrow=` / `dot=` attributes are **removed** — there is no attribute form.

**Inheritance stops at the card.** A `<ui-media>` reads `media=` from **itself or its
nearest `<ui-card>` / `<ui-reveal>` host only** — never from arbitrary ancestors. A
`media=` on a `<lay-out overflow>` configures only the lay-out's **own** scroller (it
uses these same control tokens — `<lay-out overflow media="nav(blw) arw(bare) pages">`)
and never leaks into a descendant `<ui-media>`. Contrast `content=`, which is pure
custom-property inheritance and flows down freely.

### Shared ink scale

Controls + scrim share one shade vocabulary: `lgt` (light/white) · `drk` (dark/black) ·
`med` (scrim only). Arrows + markers use `lgt`/`drk`.

## All tokens (alphabetical)

Every option the carousel recognises. **Layer:** CSS = `media.carousel.css` (with the
generic control chrome in `ui/carousel/carousel.css`, and `stagger` / `ani()` / `crd()` entirely
in `ui/base/stagger.css` — see *Staggered content reveal*), JS = `carousel.js` / `video.js` /
`hover.js` (all bundled by `index.js`), load = `ui-media-srcset.js`. (`nav` is required to
make the scroller; the rest layer on top. `asr()` etc. belong to the base frame — see
media.md.)

| `media=` token | Layer | Effect |
|----------------|-------|--------|
| `ani(<type>)` | CSS | `stagger` **content** reveal type: `rise` (default) · `fall` · `lft` · `rgt` · `zom` · `blr` · `fde` (see "Staggered content reveal") |
| `crd(<type>)` | CSS | `stagger` **card** reveal type (multi-card slides) — same vocabulary, independent of `ani()` |
| `arw(arr)`  | CSS | Full-arrow glyph (default is chevron — no token) |
| `arw(bare)` | CSS | Drop the circle — glyph painted as a recolourable shape (`--ui-carousel-arrow-color`) |
| `arw(bc)`   | CSS | Split arrows, bottom band (block row) |
| `arw(blw)` `arw(abv)` | CSS | Arrows **alone** in a reserved band below / above the media (markers keep their on-media position/ink); arrow ink follows the band ink |
| `arw(out)` | CSS | Arrows **outside** the host (card or frame), flanking both inline sides, vertically centered on the media — the host **shrinks** to make room; gap = `--ui-carousel-outside-gap`. Default disc kept; `<ui-card>`/`<ui-media>` hosts, horizontal only (see § Arrows) |
| `arw(drk)`  | CSS | **Dark theme** preset — dark circle + white glyph + light hover ring (composes on the overlay and in `nav(blw)`/`nav(abv)` bands; on `arw(bare)` it just paints a dark glyph) |
| `arw(hid)`  | CSS | Auto-hide the dead-end arrow (default dims it) |
| `arw(rev)`  | CSS | Reveal arrows on hover / focus-within (+ button `:focus-visible`); gated on `@media (hover: hover)` so touch keeps them visible |
| `arw(lg)`   | CSS | Arrow size 2.75rem |
| `arw(lgt)`  | CSS | **Light theme** preset — light circle + dark glyph (the default look, made explicit) |
| `arw(cc)`   | CSS | Split arrows, vertically centered (**default**) |
| `arw(set)`  | CSS | Cluster both arrows; placeable in any grid cell — `arw(set) arw(<cell>)`, default `ce` (horizontal) / `be` (vertical) |
| `arw(sm)`   | CSS | Arrow size 1.75rem (default is 2.25rem — no token) |
| `arw(sqr)` `arw(sft)` | CSS | **Square** button instead of the default circle — `sqr` = sharp corners, `sft` = slight radius |
| `arw(cs)`   | CSS | `axis(y)`: start-inline cell moves up/down arrows + dots to the inline-start edge |
| `arw(tc)`   | CSS | Split arrows, top band (block row) |
| `arw(xl)`   | CSS | Arrow size 3.25rem |
| `auto` · `auto(4s)` · `auto(800ms)` | JS | Autoplay (default 5s); pauses on hover/focus/drag/hidden-tab/reduced-motion. Add a `<ui-play>` child for an explicit play/pause control (then hover/focus pause is dropped — see `play(<corner>)`) |
| `axis(y)`   | CSS | Vertical carousel (snap on Y; arrows become up/down) |
| `mrk(bc)` `mrk(tc)` | CSS | `nav(blw)`/`nav(abv)`: dots centered in the band (**default**) — `bc` below, `tc` above |
| `mrk(blw)` `mrk(abv)` | CSS | Dots **alone** in a reserved band below / above the media (arrows keep their on-media position/ink); marker/pill ink follows the band ink |
| `mrk(drk)`  | CSS | Dark marker ink |
| `mrk(dyn)`  | CSS | **Dynamic** dots (Instagram) — past 5 slides the strip becomes a 5-slot window: always 3 full-size dots (current ±1, pinned to the leading/trailing 3 at the ends), the rest scaling down toward the edges, and the strip **glides with the swipe** (scroll-driven, no JS). ≤ 5 slides: stock dots. Knobs `--ui-carousel-dyn-min-scale` `-step` `-edge-opacity`. Not with `loop` |
| `mrk(be)` `mrk(te)` | CSS | `nav(blw)`/`nav(abv)`: dots at the inline-end — `be` below, `te` above |
| `mrk(hyb)`  | CSS | **Hybrid** dots — markers stay circles; the active one morphs into a pill and runs the `mrk(pll)` fill timer |
| `mrk(lbl)`  | CSS | **Text-label** markers — each slide's `aria-label` becomes a pill (`content: attr(aria-label)`, mirrors how `mrk(tmb)` reads a per-slide image). Positions with the same 9-grid cells (`mrk(ts/tc/te … bs/bc/be)`). Styled via `--ui-carousel-label-*` custom properties (below), incl. an optional group background/shadow |
| `mrk(lg)`   | CSS | Marker size 0.8rem |
| `mrk(lgt)`  | CSS | Light/white marker ink |
| `mrk(md)`   | CSS | Marker size 0.6rem (**default**) |
| `mrk(pll)`  | CSS | Pill dots; active pill fills L→R over `--ui-carousel-autoplay` (timer hint) |
| `mrk(sm)`   | CSS | Marker size 0.45rem |
| `mrk(bs)` `mrk(ts)` | CSS | `nav(blw)`/`nav(abv)`: dots at the inline-start — `bs` below, `ts` above |
| `mrk(non)`  | CSS | No dots (keeps arrows) — arrows-only band |
| `mrk(tml)`  | CSS | **Timeline** markers — a dot per slide on one continuous rail, labelled with the slide's `data-date` (`content: attr(data-date)`; the slide's `aria-label` stays the accessible name). Dot + rail are two background layers on the marker. Positions with the same 9-grid cells; styled via `--ui-carousel-tml-*`. Pair with `mrk(blw)`/`nav(blw)` for a band (the ink then defaults to `CanvasText`) |
| `mrk(tmb)`| CSS | Image thumbnails; per-slide `--ui-carousel-thumb-url`; active thumb has a bottom timer stripe. Overlay in a corner, or `+ mrk(blw)`/`nav(blw)` for a gallery **filmstrip band** below — band auto-sizes to the thumb; image keeps `asr()` (`box-sizing: content-box`) and is rounded on all 4 corners to `rds()` |
| `mrk(ts)` `mrk(te)` `mrk(bs)` `mrk(be)` | CSS | Corner placement for the overlay marker-group — logical (top-start / top-end / bottom-start / bottom-end). Center row `mrk(cs)` `mrk(cc)` `mrk(ce)` completes the 9-grid. Inset via `--ui-carousel-marker-inset` |
| `mrk(rail)` | CSS | With `axis(y)` + `mrk(tmb)`: vertical thumbnail rail **beside** the media (inline-start; right in RTL). Reserves inline space (`padding-inline-start` + `content-box`) so the image keeps `asr()`; arrows follow `nav` as usual (`nav(mrk)` drops them); thumbs shrink to `--ui-carousel-thumb-min` then the rail scrolls. Width `--ui-carousel-rail` |
| `mrk(sbr)` | CSS | **System bar (WIP)** — styles the scroller's **real** scrollbar as a full-width bottom bar instead of drawing markers, so it is natively draggable with zero JS. One central `--ui-carousel-sbr-*` set (`-track` `-thumb` `-size` `-inset` `-radius` `-track-radius` `-thumb-radius` `-gap`) feeds both the standard (Firefox `scrollbar-color`) and `::-webkit-scrollbar` paths; `content-box` like `mrk(tmb)` so the bar is added outside the `asr()` image |
| `tmb(<ratio>)` | CSS | Thumbnail aspect-ratio (default `4/3`): `1/1 · 4/3 · 3/4 · 16/9 · 3/2 · 2/3` (slash, mirrors `asr()`). Sets `--ui-carousel-thumb-ratio` (+ `-ratio-n`, the numeric form the `mrk(rail)` width calc uses) |
| `mrk(xl)`   | CSS | Marker size 1rem |
| `fixed`     | CSS | Pins the **frame's** furniture (`ui-ai` `ui-beacon` `ui-chip` `ui-marquee` `ui-save` `ui-sticker`) so it stays put across every slide instead of scrolling away with slide 1. Opt-in, `nav` frames only — see *Fixed furniture* below |
| `loop`      | JS | Seamless infinite loop (clones first/last slide) |
| `nav`       | CSS | Carousel **on** — markers + arrows (the trigger) |
| `nav(arw)`  | CSS | Arrows only |
| `nav(blw)`  | CSS | Markers + arrows in a reserved band below the media |
| `nav(abv)`  | CSS | Markers + arrows in a reserved band above the media (mirror of `nav(blw)`) |
| `nav(mrk)`  | CSS | Markers only |
| `pages`     | CSS | **`<lay-out overflow>` only** — one `::scroll-marker` per *page* of `--_ci` items instead of per item, and page-wise snapping. Whole-token matched; implemented in `layout/core/base.css` via `mod(sibling-index() - 1, --_ci)` + `if(style(--_pg: 0))`, degrading to per-item where those are unsupported |
| `stagger`   | CSS | Staggered content reveal — each slide's `<ui-content>` children fade + rise in when it becomes the snapped slide (pure CSS via `scroll-state` queries; see below) |

### `<ui-media>` frame tokens (not carousel — for reference)

These belong to the base `<ui-media>` frame ([media.css](../media.css), docs in
[media.md](./media.md)) and work with or without a carousel. Listed by family
(every `<pos>` here — `obp()`, furniture, `scm()`, `mrk()`, `arw()` — is the one logical grid
`ts tc te · cs cc ce · bs bc be`, mirroring under `dir="rtl"`. `object-position` and
`linear-gradient()` have no logical keywords, so those two resolve the inline letter through
base's `--_dir-s`/`--_dir-e` pair.)

| Token | Layer | Effect |
|-------|-------|--------|
| `asr(1/1 · 1/2 · 6/7 · 3/4 · 4/3 · 3/2 · 2/3 · 16/9 · 2/1 · 21/9)` | CSS | Aspect ratio of the frame — ten ratios, and the one `media=` token that takes `md:`/`lg:` prefixes |
| `obf(cover · contain · fill · none)` | CSS | `object-fit` (default cover) |
| `obp(<pos>)` | CSS | `object-position` on the logical 9-grid. Arbitrary focal point: `--ui-media-op` |
| `rds(non · sm · md · lg · xl · 2xl · full · pill)` | CSS | Corner radius (standalone frame); `-sq` variants add a squircle corner. The old `rds(none)` spelling was removed in v5 |
| `clip` | CSS | `clip-path: inset(0 round …)` at the `rds()` radius — keeps rounded corners while a carousel scrolls (border-radius alone can drop them mid-scroll). Reuses `--ui-media-radius`; no superellipse |
| `flp(h · v · hv)` | CSS | Flip the image horizontally / vertically / both |
| `hov(<17 values>)` | CSS (+JS) | Hover effect. Five families — scale (`zoom` `pan`), cursor (`track` `drift` `tilt`), 3D (`tilt-out` `tilt-in`), rotate (`rot-r` `rot-l`), clip (`shape` `shape-rev`), filter (`gray` `blur` `bright` `dim` `sat`) + `tint`. Only the three **cursor** effects need JS (`hover.js`) — full table in [media.md](./media.md#hov--hover-effect-image-only) |
| `scm` · `scm(<pos>)` · `scm(sm · md · lg · xl)` · `scm(shr · lgt · med · drk · sld)` | CSS | Scrim — direction (logical furniture grid, mirrored under `:dir(rtl)`) + size + intensity. The old `sheer`/`solid` spellings were removed in v5 |
| `load(eager · lazy)` | load | Image/video loading (`ui-media-srcset.js`); `load(eager)` = all slides eager, first slide gets `fetchpriority="high"` (hero); `load(lazy)` = all lazy (the default) |
| `chip(<pos>)` · `chip(<colour>)` | CSS | Position + colour a `<ui-chip>` child. Colours are palette names: `<hue>-<step>` (`red-700`, `green-300`), `white`, `black` — see [theme.md](../../base/theme.md#palette) |
| `sticker(<pos>)` · `sticker(<colour>)` | CSS | Position + colour a `<ui-sticker>` child — same grid + colours as `chip()` |
| `beacon(<pos>)` · `beacon(<colour>)` | CSS | Position + colour a `<ui-beacon>` child — same grid + colours |
| `marquee(top · bot)` · `marquee(rpt · seam · fade)` · `marquee(<colour>)` · `marquee(sm · lg · xl · 2xl)` | CSS | The `<ui-marquee>` **band** — full-width, top/bottom only, `z-index: 1` (below furniture). The old `marquee(loop)` spelling is removed — use `marquee(rpt)` |
| `play(<pos>)` · `play(<size>)` | CSS (+JS on autoplay) | Position **and** size a `<ui-play>` child — one stem, two disjoint vocabularies (`ts…be` vs `sm md lg xl`). On a **scrolling** carousel (`auto`/`loop`) the control is `position:sticky`-pinned to the scrollport (plain furniture would scroll away) and `carousel.js` wires it as the play/pause button — see "Play/pause control" below. (The old `ply(<size>)` stem was removed in v5) |
| `save(<pos>)` · `save(<colour>)` | CSS | Position + colour a `<ui-save>` child |

---

## Foundations

- **Cascade layer:** everything is in `@layer bs-component` (same layer as `media.css`,
  which is imported first — so carousel rules win ties on source order).
- **The `nav` token is the trigger.** `:where([media*="nav"])` turns `<ui-media>` into a
  flex scroll-snap row. Without it, `<ui-media>` is a plain single-image frame.
- **Dual arm, one selector (R-14 step 1).** Carousel tokens set **real** properties on the
  frame, so the same option has to work from `media=` on the card host *or* on the element
  itself — and that pair is exactly the "stops at the card" scoping rule expressed in CSS
  (only `ui-card`/`ui-reveal` qualify as hosts, never arbitrary ancestors). Each rule used
  to be written twice; both arms are now folded into **one** selector anchored on the frame:

  ```css
  ui-media:where([media*="nav"], :is(ui-card, ui-reveal)[media*="nav"] *)
   self arm ──────┘              └────── host arm (media= stops at the card host)
  ```

  **`ui-media` stays OUTSIDE the `:where()`** — that is what keeps every rule at the exact
  specificity both arms had, `(0,0,1)` plus whatever the subject adds; everything inside
  the `:where()` stays zero-specificity. This is a different idiom from the R-14 **step 4**
  inherited-flag pattern used in `media.css` (see [media.md](./media.md#internals-mediacss-mediahovercss-mediatintcss)):
  the carousel bundle cannot use flags at all, because its real properties *are* the
  scroller box — `display`/`overflow`/`box-sizing`/`padding`/`inline-size`/`scrollbar-*`
  all land on `<ui-media>` itself, and a container cannot restyle itself.

- **One asymmetry that is NOT factored.** The `<ui-play>` placement rule keeps its two arms
  written out, because they differ on purpose: the **host** arm excludes nested frames
  (`:not(ui-media ui-media)`), the **self** arm does not. Folding them would silently apply
  that exclusion to the self arm too. Its needles are also **whole-token**
  (`[media~="auto"], [media*="auto("], [media~="loop"]`), mirroring `carousel.js`'s
  `AUTO`/`LOOP`: a bare `[media*="loop"]` would once have fired on `marquee(loop)` and
  turned a single-image frame into a sticky-`<ui-play>` scroller. `auto` needs both
  spellings because it has a parameterized form `auto(4s)`; `loop` has none.
- **`@supports (scroll-marker-group: after)` gate.** Dots (`::scroll-marker`) and arrows
  (`::scroll-button`) are Chromium-only; everything inside that block degrades to a bare
  swipe/scroll-snap row elsewhere.
- **Matching.** `media=` tokens match with `[media*="…"]` (substring); `:not([media*="nav("])`
  distinguishes bare `nav` from the parenthesised `nav(mrk)` / `nav(arw)` / etc. Substring
  matching is also why tokens are atomic — one value per `token(…)`, never grouped.

## Token → control mapping (inside `@supports`)

- **DOTS present** = bare `nav` · `nav(mrk)` · `nav(blw)` / `nav(abv)` / `nav(end)` (drop them with `mrk(non)`)
- **ARROWS present** = bare `nav` · `nav(arw)` · `nav(blw)` / `nav(abv)` / `nav(end)`

## Content end — `nav(end)`

A `<lay-out overflow>` whose slides are cards can put the controls **inside the content
column**, after the last row, instead of in a band outside the card. Two halves:

- **The reserve lives in the slides.** The host sets `--ui-carousel-nav-end: 1`; it inherits
  into every `<ui-content>` in the scroller, whose `padding-block-end` becomes
  `pbe + arrow-size + pbe` (content.css) — the column's own end padding repeats above and
  below the row, and an author `pbe()` still governs both gaps. Any nested `<ui-content>`
  inside a slide reserves too; keep slides to one column.
- **The controls are still the scroller's pseudos**, anchored to the scroller's bottom edge:
  `anchor(bottom) − pbe − arrow-size` for the arrows, the dots centred on that row. The
  `pbe` the row reads (`--_nav-end-pbe`) resolves on the **host**, so author the
  `content=` padding on the lay-out (or an ancestor) — a `pbe()` on one slide moves that
  slide's reserve but not the row. Arrows sit at the content's inline padding, not the
  overlay gap, so they line up with the copy.
- **The scroller keeps shadow room.** A scroll container clips its slides' `box-shadow`; the
  band tokens hide that behind their padding, so `nav(end)` reserves
  `--ui-carousel-nav-end-room` (2.5rem — the card shadow's 20px offset + blur) as
  `padding-block-end` on the `<lay-out>` (layout/core/base.css, beside the band reservations)
  and the control math subtracts it. Set the token to `0` for shadowless slides.

Ink is the band ink (currentColor-derived); `arw(drk)` gives filled discs and
`arw(sqr)`/`arw(sft)` the shape. The polyfill mirrors both halves
(`ui-carousel-controls[data-media*="nav(end)"]`). Demo: media.carousel.html § Controls in
the content, schema.quiz.html.

## Gate — `gate`

A `<lay-out overflow>` whose slides each hold a form control can reveal itself one slide at
a time — a quiz deck where the next arrow stays disabled until the current question is
answered. Whole-token, lay-out only:

```css
:where(lay-out[overflow]):where([media~="gate"]) > :has(:invalid) ~ * { display: none; }
```

Every slide after one holding an `:invalid` control is hidden, so the scroller physically
ends at the current slide: the native next `::scroll-button()` picks up `:disabled` (dimmed
like any dead-end arrow), a swipe cannot overshoot, hidden slides generate no
`::scroll-marker`, and the dot row grows 1 → 2 → 3 as slides unlock. The token needs
something to key on — one `required` radio per question is enough, and the card renderer's
`quiz-carousel` preset writes it. Styling the arrow per *current* slide directly is not
expressible (`scroll-state()` styles only a slide's descendants; `:has()` has no
snapped-slide hook), so the reveal is the gate. The polyfill counts hidden slides (three dots
from load) and re-syncs its next button on scroll/resize. A wrong answer still unlocks — a
correctness gate is `:not(:has(li[itemprop="acceptedAnswer"] :checked)) ~ *` instead.
Demo: schema.html Quiz deck, schema.quiz.html (gated and free side by side).

## Scroller

- `inline-size: round(down, 100%, 1px)` — a fractional width makes the browser round
  `scrollWidth` up and `clientWidth` down, inventing ~1px of phantom scroll the dead-end
  (right) `::scroll-button` can never reach, so it never goes `:disabled`. Integer width
  makes the last slide exactly reachable. `round()` is ignored where unsupported (which
  also lacks `::scroll-button`).
- `background: var(--ui-media-bg, transparent)` — the scroller's own bg shows through the
  gap between multi-item slides, so it defaults transparent (the placeholder grey is only
  for empty single-image frames).
- Slides (`> :is(img, video)`) are `flex: 0 0 100%; scroll-snap-align: start`, reset to
  `position: static` (the base frame absolutely-stacks a single image).
- `scroll-behavior: smooth` only under `prefers-reduced-motion: no-preference`.

## `axis(y)` — vertical

Column scroller, `scroll-snap-type: y mandatory`. Works with or without marker/button
support. Cross-axis buttons are hidden per axis (a vertical scroller still generates dead
left/right buttons, a horizontal one dead up/down).

## Slides — every direct child (tag-agnostic)

**A slide is any direct child of the carousel** — selected with a `:not()` exclusion
list rather than a tag whitelist, so the tag is never hardcoded. It can be:
- an `<img>`/`<video>` (a single-media slide), or
- **any wrapper** holding a group: `<ui-slide>`, a layout-system element (`<lay-out>`),
  or a plain `<div>`. The carousel only makes it a snap child
  (`flex: 0 0 100%; scroll-snap-align: start`) and gives it **one** `::scroll-marker`.

**Excluded — furniture, bands and control groups.** The five overlay elements
(`<ui-chip>` / `<ui-beacon>` / `<ui-sticker>` / `<ui-play>` / `<ui-save>`) and the
`<ui-marquee>` band are direct children too, but stay absolutely positioned over the
frame (media.css). The `:not()` keeps them out of the slide layout *and* out of the
marker set (no phantom markers).

**One exported list.** The exclusion list is defined **once**, as `NOT_SLIDE` in
[`shared.js`](../shared.js), and is what `slidesOf()` filters on — so the loop-clone
count and the autoplay index can never disagree with each other:

```js
export const NOT_SLIDE = /^(UI-BEACON|UI-CHIP|UI-MARQUEE|UI-PLAY|UI-SAVE|UI-STICKER|UI-CAROUSEL-CONTROLS|LAY-OUT)$/;
export const slidesOf = (el) => [...el.children].filter(c => !NOT_SLIDE.test(c.tagName));
```

The CSS `:not()` list in `media.carousel.css` is the visual half of the same rule and
carries a `keep in sync with NOT_SLIDE in shared.js` cross-reference:

```css
ui-media:where(…) > :not(ui-beacon, ui-chip, ui-marquee, ui-play, ui-save, ui-sticker) { … }
```

The two lists are **cross-referenced, not identical** — deliberately. Both exclude the
same six *painted* elements. `NOT_SLIDE` adds two more that only the counting side cares
about: `UI-CAROUSEL-CONTROLS` (generated control chrome — it never appears in hand-authored
markup the CSS rule has to size) and `LAY-OUT`. If you add a new overlay element, add it to
**both**.

**`LAY-OUT` covers two different arrangements, and the asymmetry is load-bearing in both.**
A `<lay-out>` under a `<ui-media>` is either:

1. **The scroller's own layout wrapper** — `media~="pages"` puts a `<lay-out>` between the
   frame and the real slides, which become the snap children (the grandchild arms above and
   in `carousel.css`). The wrapper itself is not a slide; counting it would give one dot for
   a whole page set.
2. **A collage slide** — a `<lay-out>` grid *is* the slide, one per swipe
   ([media.md § Collage](./media.md#collage--a-lay-out-grid-inside-the-frame)). Here the CSS
   deliberately treats it as a slide (it snaps and gets a `::scroll-marker`), and only the JS
   declines to count it.

Case 2 is why the CSS `:not()` must **not** grow a `lay-out` entry to "match" `NOT_SLIDE` —
that would delete the collage carousel. The price of case 2 is that the JS features which
enumerate slides (`loop` clones, `auto()` indexing, per-slide `<ui-play>` binding, and the
Safari controls polyfill, whose local mirror carries the same `LAY-OUT`) find nothing and
no-op on a collage carousel. That is documented as a limit in `carousel.md`, not a bug to
fix here: a `<lay-out overflow>` is a scroller in its own right, and letting `slidesOf()`
return one would make clone counts and marker indices disagree.

**The carousel does NOT lay out the items inside a group** (columns/gap/object-fit) — the
wrapper keeps its own `display`, so the **layout system** (or a `.slide-cols` class with a
`--cols` var) owns that. There is intentionally no `cols()` token. Note: `media.css`
absolutely-stacks any `<img>` descendant of `<ui-media>`, so a layout class for
plain-image groups must reset them to `position: relative; inset: auto`.

## Nesting guard

A `<ui-media>` nested **inside** a layered `<ui-card>` slide is NOT itself a scroller.
The descendant carousel rules would otherwise cascade into it. The **layout reset** lives
in `media.css` as a rendering rule — `ui-media ui-media` (specificity 0,0,2) pins it back
to the base frame (grid, `overflow: hidden`, abspos images), out-specifying the carousel's
descendant rules (0,0,1). The carousel-specific **control suppression** stays here in
`@supports` (`scroll-marker-group: none`, `::scroll-button { display:none }`,
`::scroll-marker { content: none }`).

## `media="pages"` — the wrapper dissolve

On a `<ui-media>` scroller, the `<lay-out>` children are **page wrappers** (e.g.
`md="columns(3)"`). Below the layout system's `md` viewport breakpoint (540px) each page
dissolves — `display: contents` drops the wrapper's box, so every card becomes its own
full-width snap target instead of the page stacking into one tall column.

Same word, same intent as the math-paging `pages` flag on `<lay-out overflow>`
(`layout/core/base.css`): *"this carousel navigates by pages, and adapts on mobile"* — the
mechanism follows from the markup shape.

- The grandchild slide / marker / stagger arms are viewport-scoped to the **same** query
  (markers in `ui/carousel/carousel.css`, stagger in `ui/base/stagger.css`). A boxless wrapper
  generates **no** `::scroll-marker`, so its page dot vanishes for free.
- **CSS-only**: `carousel.js`'s `slidesOf()` still counts the wrapper as one slide, so
  `auto`/`loop` never see through the dissolve.
- **The dissolve rule itself ships UNLAYERED, on purpose** — the same escape-hatch pattern
  as the reveal popup rule. The wrapper's `display: grid` comes from `@layer layout.base`,
  which outranks `bs-component` by layer order, so a layered arm here could never flip it;
  unlayered author styles beat every layer. The grandchild arms stay layered, because they
  set properties the layout layer does not touch. The `OUTSIDE @layer on purpose` marker in
  `media.carousel.css` records this — do not "tidy" that rule into the layer.

## Markers

- `::scroll-marker-group` is `position: absolute; position-anchor: auto`, centered via
  `justify-self: anchor-center`, anchored above the bottom edge with `anchor(bottom)`.
- Default markers are round dots (no token); `mrk(pll)` rounded-rect.
- **Ink:** overlaid dots default to the light pair (white on the image). In a **band**
  (`nav(blw|abv)`, `mrk(blw|abv)`) the marker + pill tokens are re-derived from
  `--ui-carousel-controls-ink`, default `currentColor` — the band is transparent, so
  the ink of the surface showing through (`--color-text`, or `--_theme-c` on a themed
  card) is exactly the right contrast reference, and the dots follow `color-scheme`
  and `theme=` with no media query. `mrk(lgt)` / `mrk(drk)` are declared after the band
  blocks and still force `--ui-carousel-marker-bg` + `--ui-carousel-marker-active` and
  `--ui-carousel-pill-track` + `--ui-carousel-pill-fill` to the light / dark pairs.
  **Gotcha:** the UA gives both control pseudos their own colour — a `::scroll-marker` is
  styled like an anchor (`LinkText`, blue), a `::scroll-button()` like a button
  (`ButtonText`). `currentColor` inside either means *that*, not the card ink, so both the
  base marker rule and the base button rule set `color: inherit`; without it the band ink
  resolves blue/black. (Same reason `mrk(lbl)` sets an explicit colour + `text-decoration`.)
- **Band arrows paint their own glyph.** In a band (and only there, unless `arw(bare)` is
  set) `::scroll-button()` switches to the mask rendering: `--ui-carousel-arrow-color`
  (ink at 80%) paints the shape and the glyph SVG is used for its alpha only, so its baked
  stroke colour stops mattering. This is the *only* way a band arrow can follow the scheme —
  `light-dark()` takes colours, never a `url()`, so a fixed data-URI glyph can't flip.
  `arw(lgt)` / `arw(drk)` are excluded from the arm and keep the image+circle rendering.
- **`mrk(pll)` timer:** the `:target-current` pill fills L→R over `--ui-carousel-autoplay`
  via the `ui-carousel-pill-fill` keyframes (a visual autoplay hint; `carousel.js` advances).
  Under `prefers-reduced-motion: reduce` the fill is shown static (no animation).
- Sizes `mrk(sm|md|lg|xl)` set `--ui-carousel-marker-size` + matching pill width/height **and**
  `--ui-carousel-thumb-size` (`md` = default) — one scale for dots, pills and thumbnails.
- **Per-slide dot colour (colourways).** `--ui-carousel-marker-bg` / `--ui-carousel-marker-active`
  can be set inline on a slide instead of the host: a `::scroll-marker` is a pseudo-element of its
  slide and inherits the slide's custom properties, so each dot takes its own colour — no token,
  no JS (e.g. `style="--ui-carousel-marker-bg: color-mix(in oklab, #f2782a 40%, #0000); --ui-carousel-marker-active: #f2782a"`).
  Same mechanism as `--ui-carousel-thumb-url`; the polyfill copies both vars from the slide's
  inline style onto its `<button>` dot. Demo: media.carousel.html § Colourways.
- **`mrk(tmb)` — image thumbnails.** Each marker becomes a picture set per-slide via
  `--ui-carousel-thumb-url` (on the slide `<img>` or the slide `<ui-card>`); it inherits to that
  slide's `::scroll-marker`. Sized by `--ui-carousel-thumb-size` × `--ui-carousel-thumb-ratio`,
  white `--ui-carousel-thumb-border`. Active vs inactive is signalled by border colour
  (`--ui-carousel-thumb-border-color` → `-color-active`); `--ui-carousel-thumb-opacity` defaults to
  `1`, so thumbs are fully opaque unless you set it lower. The active
  thumb layers a **bottom timer stripe** (2-layer background: `linear-gradient` stripe over
  the image) animated 0→100% width by the `ui-carousel-thumb-timer` keyframes over
  `--ui-carousel-autoplay`. **The timer is OFF by default** (`--ui-carousel-thumb-timer-name: none`) —
  it's autoplay feedback, so `carousel.js` sets the keyframe name only when autoplay (`auto`/
  `loop`) runs (set it manually to preview without JS). URL is a custom property today; swaps
  to `attr(data-thumb type(<image>))` once that resolves (Chrome parses it but doesn't yet paint).
- **`mrk(lbl)` — text-label pills.** Each marker prints its slide's `aria-label` via
  `content: attr(aria-label)` (the label analogue of `mrk(tmb)`'s per-slide image). The
  pill is auto-height (`block/inline-size: auto`, padded), so the default/bottom/center
  placement re-anchors the group by its own edges instead of `--ui-carousel-marker-size`
  (top-row cells already anchor by `anchor(top)`). Styled entirely by **custom properties,
  not tokens** — per pill: `--ui-carousel-label-bg` / `-bg-current`, `-color` / `-color-current`,
  `-border-width` / `-border-color` / `-border-color-current`, `-radius`, `-padding`,
  `-font-size`, `-font-weight`; and on the group itself (optional, off by default):
  `--ui-carousel-label-group-bg`, `-group-backdrop` (e.g. `blur(8px)` — **no-op in Chrome today**:
  `backdrop-filter` is ignored on the `::scroll-marker-group` pseudo, so a "frosted" capsule renders
  translucent-only until browsers paint it), `-group-shadow`, `-group-radius`, `-group-padding`,
  `-group-gap`. Positions with the same 9-grid cells as dots/thumbs.
  **Overflow.** Labels are text, so a long set outgrows any frame. The group therefore caps to
  the frame's inline size and becomes **its own horizontal scroller** — the same treatment (and
  the same mechanism) as the `mrk(tmb)` thumb strip: the scroller declares
  `anchor-name/anchor-scope: --ui-carousel-labels` and the group takes
  `max-inline-size: calc(anchor-size(--ui-carousel-labels inline) - 2 × overlay-gap)` plus
  `overflow-x: auto`. A **named** anchor is required — `max-inline-size: <%>` resolves against the
  group's containing block (the card / `lay-out`, not the frame), a both-edge inset pair does not
  size the pseudo at all, and the implicit `anchor-size(inline)` does not resolve on a
  `::scroll-marker-group`. (`getComputedStyle()` is no witness either way: it reports
  `none`/`auto` for any value holding an anchor function.) `::scroll-marker-group` is a
  **scroll-target-group**, so Chromium keeps the `:target-current` pill scrolled into view on its
  own — no JS. Knobs, all optional: `--ui-carousel-label-group-max-inline-size` (override the cap),
  `-group-scrollbar` (`none` by default — set `thin`/`auto` to show it), `-group-wrap` (`nowrap`
  by default — set `wrap` to get a wrapping block of labels instead of a scroller).
- **`mrk(tml)` — timeline nodes.** A dot per slide sitting on one continuous rail, with the
  slide's `data-date` as the label. The interesting constraint: a `::scroll-marker` is a
  pseudo-element, so it has **no pseudos of its own** — dot and rail cannot be a
  `::before`/`::after` pair the way `ui/timeline/ui-timeline.css` draws them. They are two
  **background layers** on the marker itself: a `radial-gradient` dot (fill + ring in one
  layer, `circle at 50% <half the dot size>`) painted over a `linear-gradient` rail sized
  `100% × --ui-carousel-tml-line-width` and positioned on the dot's centre line. Two things
  make that read as one stroke rather than N dashes:
  **(1) the group runs `gap: 0`** — load-bearing, since any gap opens a hole between two
  segments; **(2) `background-origin: border-box`** — the node's `padding-block-start`
  reserves the band above the text, and the default `padding-box` origin would push both
  layers down off the dot line and shrink the rail's `100%` below the node's width. The rail
  is sized `calc(100% + 1px)` to kill the sub-pixel seam where two segments abut.
  **Crispness costs two tricks, and both are needed.** (a) *Snapping*: `--_tml-c` (the dot
  centre) and the rail's y offset go through `round(…, 1px)`. Unrounded, a 0.7rem dot puts
  the centre at 5.6px and the 2px rail at 4.6px — straddling the pixel grid, which paints a
  blurred grey smear instead of a line. (b) *Feathering*: Chromium does **not** antialias a
  hard gradient colour stop, so a zero-width edge on an 11px circle steps visibly. Each dot
  boundary therefore ramps over ±0.25px. The width is a real trade-off, not a magic number —
  the ring is only `--ui-carousel-tml-line-width` (2px) thick, so ±0.5px ramps at both
  boundaries leave ~1px of solid colour and the dot reads soft; ±0.25px keeps ~1.5px solid
  while still giving the curve its antialiasing. Retune both if you change the dot size
  scale. First and
  last nodes swap only the rail's gradient (`--_tml-rail-img`) for a half-transparent one so
  the stroke starts and ends **at a dot** instead of at the frame edge, using base's
  `--_dir-e` so it flips in RTL; a `:only-child` drops the rail entirely. If furniture (a
  required-first `<ui-lightbox>`) holds `:first-child`, the trim silently doesn't apply and
  the rail is full-bleed — a cosmetic degrade, not a break.
  Nodes are `flex: 1 0 --ui-carousel-tml-col` and, like `mrk(lbl)`, auto-height and text —
  so they reuse the same two mechanisms: the **named anchor** (`--ui-carousel-timeline`) for
  the `anchor-size()` width cap plus `overflow-x: auto`, and the **height-agnostic
  re-anchoring** of the bottom/centre cells. The band is a plain token
  (`--ui-carousel-tml-band`) because auto-height text can't be measured.
  **In a band (`mrk(blw|abv)`/`nav(blw|abv)`) the group is TOP-anchored to the band edge**
  instead — bottom-anchoring would let the dot rail drift per `mrk(sm..xl)` (node height =
  dot + gap + label, so a pinned bottom pushes the dot up as the node grows), and in an
  `abv` band it left the band empty entirely. Top-anchored, the rail holds still across
  sizes and labels grow down into the band — which is also what the polyfill's stretched
  band row already did, so both paths agree by construction. Segments are
  visually seamless like `mrk(bar)`'s, so a focused node gets its own inset ring, and
  `:target-current` repeats the **full** geometry (same Chrome cascade quirk as `mrk(lbl)`)
  while swapping the ring dot for a filled one.
  **Vertical — `axis(y) mrk(tml) mrk(rail)`.** On a vertical scroller the timeline becomes
  a *rail* beside the media (the `mrk(tmb)` rail's slot, label nodes instead of thumbs):
  one vertical stroke through the dots at the inline-start edge, the `data-date` label
  beside each dot — the EventSeries look. The node is the horizontal one rotated: dot
  inline-start + block-centred (`--_dir-s` keeps it logical in RTL), the rail spans the
  node's block size, rows are `--ui-carousel-tml-row` tall (default `--ui-carousel-tml-col
  / 2`, so `mrk(sm..xl)` scales spacing too). The inline reservation is a token —
  `--ui-carousel-tml-rail-size` (4rem; **not** `--ui-carousel-tml-rail`, which is the
  stroke *color*) — and the rail sits on the page bg, so it joins the band ink rule
  (CanvasText defaults). The polyfill mirrors the node with the same `::before`/`::after`
  pair turned vertical, and `mrk(rail)` shifts its `[data-layer]` inline-start by the
  reservation — the same compensation `nav(abv)` does on the block axis (before it, rail
  controls sat offset by the reservation in Safari, thumbs included).
  **Only one string of text per node** — `content:` cannot be styled in parts, so a
  date-plus-note node in two type styles is not possible; put the full sentence in
  `aria-label` and the short form in `data-date`.
  **Where that sentence lives depends on the slide element**, and getting it wrong is an HTML
  validation error, not just a style nit. An `<img>` slide already has `alt` — use it and drop
  the `aria-label` (an `aria-label` would silently override the `alt` anyway). A `<video>`
  slide takes `aria-label` directly. A `<ui-content>` slide is an unknown element, so it maps
  to role `generic`, and ARIA forbids `aria-label` on `generic` — give it `role="group"`
  (also the WAI-ARIA carousel-slide idiom) or the label is both invalid and ignored by AT. The polyfill has it easier: real
  `<button>`s, so there the dot and rail *are* a `::before`/`::after` pair.
  **Sizing** reads the shared `mrk()` size scale as one step — `mrk(tml) mrk(lg)` moves the
  node width, the dot and the label together (`sm` 5.5rem/0.55rem/xs · `md` 7rem/0.7rem/sm ·
  `lg` 9rem/0.9rem/base · `xl` 11rem/1.1rem/lg, `xl` also thickening the rail to `3px`). The
  atoms are 0-0-0, so any single `--ui-carousel-tml-*` still overrides its step.
  Because a themed `<ui-content>` slide paints its own plate, it joins the replaced elements
  in the band's slide-radius rule (`media.carousel.css`) — otherwise the frame's outer clip
  rounds only the frame and the plate keeps square corners inside a `nav(blw)`-style band.
- **Corner placement.** `mrk(ts|te|bs|be)` re-anchor the whole marker-group to a corner
  (overlay), inset by `--ui-carousel-marker-inset` (defaults to the overlay gap; `mrk(tmb)`
  bumps it to `1rem`). The centre row `mrk(cs|cc|ce)` completes the same nine-cell logical
  grid the furniture uses — these are **logical** spellings (start/end, rtl-safe); there are
  no physical `mrk(tl|tr|bl|br)` forms. In `axis(y)` the corner rail stacks vertically.
  Default (no cell token) stays bottom-centered.
- **`mrk(bar)` — segmented thin scrollbar.** The marker-group becomes one full-width
  strip: every marker is an invisible `flex: 1 1 0` segment painted as a centered
  hairline (`linear-gradient` track, `100% × --ui-carousel-bar-track-size`), and
  `:target-current` repaints its stretch thicker (`--ui-carousel-bar-size`) in the
  active-marker ink — the "thumb", 1/N wide, snapping segment-to-segment. Track clicks
  and keyboard focus are native marker behavior; a focused segment shows an inset ring.
  **Sizing** is the subtle part: the `flex: 1 1 0` markers give the group no intrinsic
  width and opposing `left`/`right` anchor insets don't reliably stretch an
  anchor-positioned pseudo, so the scroller declares `anchor-name: --ui-carousel-bar`
  and the group sizes itself with `inline-size: calc(anchor-size(--ui-carousel-bar
  inline) - 2 * --ui-carousel-bar-inset)` (+ `position-anchor` to the same name, so the
  unnamed `anchor()` top/centering rules keep resolving). The scroller's matching
  `anchor-scope: --ui-carousel-bar` is **load-bearing** — without it, multiple bar
  carousels on one page cross-bind to each other's anchors. The hit-strip height
  (`--ui-carousel-bar-hit`) is aliased into `--ui-carousel-marker-size` on the host arm so
  every existing group top/centering calc (overlay + bands) centers the bar without
  bar-specific position rules; the geometry block is declared last inside the gate so
  it wins the corner/in-band alignment rules on source order. Horizontal only; outside
  the `@supports` gate the host arm tints the native thin scrollbar via
  `scrollbar-color` as the fallback. **Width**: with `mrk(bar)` the dot size scale is
  repurposed — the atoms set `--ui-carousel-bar-span` (sm .33 · md .5 · lg .75 =
  default · xl 1), a **fraction** that multiplies the `anchor-size()` term in the
  group's `inline-size` calc (fraction, not percentage: `calc(<length> * <percentage>)`
  is invalid). A partial-span strip stays centered via `justify-self: anchor-center`;
  the cell's inline letter re-pins it (`mrk(bs)`/`mrk(ts)` → `inset-inline-start: anchor(self-start)`,
  `mrk(be)`/`mrk(te)` → `inset-inline-end: anchor(self-end)`) — rules declared after the geometry
  block so they win on source order. (A continuous gliding thumb is possible —
  scroll-driven animation on the scroller + an inherited custom property, since
  `scroll(nearest)` does **not** resolve from the group's own box — but the segmented
  form needs no timeline at all.)

### Dynamic dots — `mrk(dyn)`

Instagram's shrinking dots, CSS-only. Past 5 slides the group becomes a fixed 5-slot
`overflow: clip` window — **not** a scroller — and one number drives everything: the
frame animates the registered `--ui-carousel-dyn-progress` (0 → 1) on its own
`scroll(self inline)` timeline, and the value inherits through the slides into their
`::scroll-marker`s. Per dot: clamped center `c = clamp(1, p·(N−1), N−2)` (the clamp is
what pins the full trio to dots 1–3 / N−2–N at the ends), distance
`d = |sibling-index()−1 − c|` (as `max(x, −x)`), `scale = clamp(min, 1 + step − step·d, 1)`
— current ±1 full, then one step down per slot, plus a matching opacity ramp. The strip
shifts through ONE `margin-inline-start` on the first slide's marker (logical, so RTL is
free). Mid-swipe every value interpolates with the finger; autoplay glides through the
same pipe; no reduced-motion arm is needed because nothing moves unless the carousel does.

Gate: `:has(> :nth-child(6 of …))` with `[data-clone]` excluded — but `sibling-index()`
still counts clones and furniture, so **`loop` is incompatible** and the scroller wants a
clean slide list. Needs `sibling-index()`/`sibling-count()` (Chromium 138+) behind its own
`@supports`. The group is anchored by **name** (`--ui-carousel-dyn`) because
`position-anchor: auto` stopped binding in Chromium 141 — if that reaches stable, every
`position-anchor: auto` control in this sheet needs the same treatment. Native
`::scroll-marker` only: the Safari DOM-controls polyfill draws plain dots. Probe history
and the discrete runner-up that was rejected: `docs/carousel-dyn-investigation.md`.

## Arrows

- A circular `::scroll-button` = themeable circle (`--ui-carousel-arrow-bg`) + a glyph.
  Default is Instagram-style: a frosted semi-transparent-white circle (`rgb(255 255 255 / 0.7)`),
  dark glyph, no border, a soft `--ui-carousel-arrow-shadow`.
- **One base glyph, rotated.** A single RIGHT-pointing SVG (chevron or full arrow, in
  light/dark) is rotated per direction via `--_arw-rot` (left 180°, up −90°, down 90°) —
  no prev/next/up/down SVG duplication.
- **Shape × shade** (independent, composed): shape = chevron (default, no token) · `arw(arr)`;
  theme = light (default / `arw(lgt)`: light circle + dark glyph) · `arw(drk)` (dark circle + white glyph
  + light hover ring, one atom — works on the overlay and in bands). A direct `--ui-carousel-arrow-glyph` / `--ui-carousel-arrow-bg` override wins.
- Sizes `arw(sm|lg|xl)` set `--ui-carousel-arrow-size`. The 2.25rem default is the *absence*
  of a size arg — there is no `arw(md)`.
- **Placement** is the eight-cell vocabulary `arw(ts|tc|te|cs|cc|bs|bc|be)`, which sets
  `--ui-carousel-arrow-top`; for **split** arrows only the block row is read (`tc` top ·
  `cc` centered = `anchor(center)`, the default · `bc` bottom). There is no `arw(ce)` (the
  inline-end column is `arw(set)`'s default) and no `arw(top|mid|bot)`.
- **Row precedence on banded frames.** A dots band (`mrk(blw)`/`mrk(abv)`) re-centers
  on-media arrows on the **visible media** — but only as a *default*: an explicit block
  row beats the recenter, and on the band's own side it anchors to the visible media
  edge, not the padded box (a bottom row on `mrk(blw)` sits just above the band; a top
  row on `mrk(abv)` just below it). An **arrow band** (`nav(blw|abv)` / `arw(blw|abv)`)
  always owns the vertical position — rows are ignored there. Both declared-order chains
  are mirrored in `/ui/carousel/polyfill/carousel.css` (where the row+band arms carry a
  `:not()` band guard, since its selectors are not zero-specificity).
- **`arw(set)`** moves the left button next to the right one (adjacent pair at inline-end).
- **`arw(out)` — arrows outside the host.** Both buttons flank the *host* on the inline
  sides — the card when `media=` sits on the card, the frame when it sits on the frame —
  vertically centered on the media, a `--ui-carousel-outside-gap` (default `--spacing-sm`)
  away from the edge. The room comes from **shrinking the host box** (`inline-size:
  calc(round(down, 100%, 1px) - 2 * (arrow-size + gap))` + `margin-inline: auto` in
  `media.carousel.css`) — never `padding-inline`, which on a horizontal scroller sits on the
  *scroll* axis and lets adjacent slides peek into the reservation (the mirror of the
  `axis(y)` band problem below). A frame host anchors the buttons past its own edges
  (`anchor(self-start) - gap - size`, implicit anchor). A **card host** is different: the
  media is not the card's edge in a `row` card (the text column sits between them), so the
  card carries `anchor-name: --ui-card-out` (+ `anchor-scope`, so nested cards never
  collide) and the *inline* insets read `anchor(--ui-card-out self-start|self-end)` while
  `top` keeps the implicit media anchor — inline edges from the card, block centre from the
  media. Nothing clips them: `container-type: inline-size` no longer implies layout
  containment, so the card is not the buttons' containing block and its `overflow: hidden`
  does not apply to them (verified, Chrome 152). Vertical centering is the
  `--ui-carousel-arrow-top` default, so a dots band (`mrk(blw)`/`mrk(abv)`) still
  re-centers them on the visible media. **Ink:** the disc default is kept; `arw(bare)`
  paints the glyph in the surface ink (`--ui-carousel-controls-ink` at 80%, the band
  recipe — the overlay's white would vanish on a light surface), and `arw(lgt)`/`arw(drk)`
  still win. Kept deliberately narrow: `<ui-card>`/`<ui-media>` hosts (no `<ui-reveal>` or
  `lay-out[overflow]` shrink mirror yet), horizontal only (`:not(axis(y))` on the shrink;
  `axis(y)` hides the inline buttons anyway). Undefined with `nav(blw|abv)` /
  `arw(blw|abv)` (they force arrows *into* the band) and `arw(set)` (it re-clusters the
  inline insets). A *frame-level* `arw(out)` inside a row card opts the frame out of
  `inline-size: 100%` like `mrk(rail)` does — the `ui-card.css` note in § Rail; a card-level
  one shrinks the card, so its frame still stretches.
  **Polyfill degradation:** the DOM controls live *inside* the scroller, and real
  buttons shifted past its border box are clipped by the scroll container (verified —
  native `::scroll-button` boxes escape that clip, elements can't), so
  `/ui/carousel/polyfill/carousel.css` deliberately does not mirror the outside
  insets: Safari/Firefox get the shrunk, centered frame with standard overlay arrows.
- **Disabled (dead-end) arrow** dims to `--ui-carousel-arrow-disabled-opacity` (0.4) by
  default; **`arw(hid)`** sets it to 0 (auto-hide instead of dim).
- **`arw(rev)`** hides the arrows (`opacity: 0`, added to the button transition) and reveals
  them on the scroller's `:hover` / `:focus-within`, plus the button's own `:focus-visible`
  (keyboard). Wrapped in `@media (hover: hover)` — on touch (no hover) the rule never applies,
  so arrows stay visible and reachable.
- **`arw(bare)`** drops the circle: the glyph itself is painted as a recolourable shape
  (`mask-image` of the SVG + `background-color` = the ink), so it can be any colour
  (`--ui-carousel-arrow-color`). A `:disabled` bare arrow **keeps** the mask and just dims
  `opacity` (`--ui-carousel-arrow-disabled-opacity`), so it stays the same ink, faded — a white
  bare arrow stays white on a dark frame (the old glyph-dim swap repainted a fixed dark SVG,
  invisible there).
- **Hover / focus** — the button `transform` carries a `scale()` slot; bare glyphs scale to
  `--ui-carousel-arrow-hover-scale` (1.18) on hover and `:focus-visible`. Focus ring: the
  **circle** variant uses a real `outline` (`--ring-*`); **bare** can't (its `mask` clips the
  outline), so it uses a stacked `drop-shadow` in `--ring-color` that traces the glyph.
- **Scroller focus** — the carousel `<ui-media>` is a keyboard-focusable scroller (arrow-key
  scrolling). On `:focus-visible` it draws a dashed ring (`--ui-media-focus-*`): nested in a
  `ui-card`/`ui-reveal` it rings the **wrapper** (via `:has()`), standalone it rings the
  **media**. A `<ui-media>` nested inside another (a slide's own frame) never rings.

## `nav(blw)` — control band

A non-scrolling bottom band, created by `padding-block-end` on the flex scroller (vertical
padding doesn't scroll in a horizontal scroller; images keep `block-size: 100%` and stay
above it). The absolute controls re-anchor into the band via `anchor(bottom)`. The band
defaults to the (light) card surface, so the marker/arrow ink defaults flip to dark here
(inline `style=` on the holder still wins by specificity).

- **Band size:** `--ui-carousel-band` (2.75rem) + a gap above it, `--ui-carousel-below-gap`
  (`--spacing-sm`), so card-shadow/elevation has room inside the clipped scrollport.
- **Slide radius:** the frame's own clip rounds the frame, which in a band means frame *plus*
  band — so each slide re-applies `--ui-media-radius` itself. The rule covers the replaced
  elements **and `ui-content`**: a slide that paints its own background (a themed
  `<ui-content>` plate) needs it for exactly the same reason an image does. A slide that
  paints nothing doesn't care either way.
- **Marker position:** centered by default; the row cell's inline letter moves them —
  start = after the left arrow, end = before the right arrow (or the `arw(set)` pair).
  In `nav(blw)` use the bottom-row cells `mrk(bs|bc|be)`; in `nav(abv)` the top-row
  `mrk(ts|tc|te)`. `arw(set)` defaults dots to start; offsets account for arrow size/gap
  so they never overlap. The vertical band edge differs by band; the inline math is shared.

### Furniture in a band

`<ui-lightbox>` / `<ui-save>` are pinned over the media, never inside the band, but they
read the band's chrome so they don't read as a foreign chip. The seam is two derived
tokens — `--ui-carousel-arrow-ink` (the ink the glyph draws, which is *not*
`--ui-carousel-arrow-color` outside the masked arm) and `--ui-carousel-arrow-plate` (the
disc the pseudo paints, `transparent` wherever `mask` clips it away) — plus their `-hover`
twins. Setters sit on the host **outside** the `@supports` gate, like every other control
token, so the DOM-control path sees the same values. Full table:
[carousel.md § The furniture discs follow the arrows](./carousel.md#the-furniture-discs-follow-the-arrows).

## Vertical controls (`axis(y)`)

Up/down arrows + a vertical marker column on the inline-end edge by default; a start-inline
cell `arw(cs)` flips both to the inline-start edge; `arw(set)` stacks the pair at the
block-end (a top-row cell `arw(set) arw(te)` stacks it at the block-start instead).
`nav(blw)` / `nav(abv)` give a horizontal control band below / above the vertical media.

**Marker alignment:** the marker column is given `inline-size: var(--ui-carousel-arrow-size)` and
`align-items: center`, so the dots sit centered within the arrow-width band — on the same
vertical axis as the up/down arrows (rather than flush to the edge). Works on either edge:
`arw(cs)` only flips `justify-self`, the centering carries over.

**`nav(blw)` + `axis(y)`** is special: a vertical scroller's `padding-block-end` is on
the SCROLL axis, so it can't carve a fixed cross-axis band (the next slide peeks through).
So the band is a **solid, full-width overlay** (the marker-group itself) pinned to the
bottom of the scrollport — it covers the peek; the rotated up/down arrows sit on it
(`z-index: 4`). The base `padding-block-end` still shrinks each slide to fit above it.

## Thumbnail bands — filmstrip (`mrk(tmb) mrk(blw)`) & rail (`axis(y) mrk(tmb) mrk(rail)`)

`mrk(tmb)` markers can move off the media into a **reserved band** — below/above
(`mrk(blw)`/`mrk(abv)`, block axis) or **beside** (`mrk(rail)`, inline axis, `axis(y)` only).

**Every thumbnail needs a picture.** The marker paints `--ui-carousel-thumb-url` per slide; with
no value it is a bare `--ui-carousel-thumb-bg` placeholder. Hand-authored pages set it inline
(`style="--ui-carousel-thumb-url: url('…')"`); **`render.js` emits it automatically** when the
preset's `media=` contains `mrk(tmb)` — one narrow CDN transform (`width=160`) per slide when the
srcset pipeline is armed, the raw `src` otherwise. The value lands inside `url('…')` in an inline
style, where `esc()` cannot help, so quotes, parens, semicolons and backslashes are **dropped**
rather than escaped. (The JS lightbox path is the exception: its DOM controls derive a missing
thumb from the slide's own image.)

- **Band auto-size.** `mrk(tmb)` bumps `--ui-carousel-band` to `thumb-size + spacing-sm` and
  aliases `--ui-carousel-marker-size` to `--ui-carousel-thumb-size` (same trick as `mrk(bar)`)
  so every existing band/corner centering calc sizes to the real thumb, not the 0.6rem dot.
- **`box-sizing: content-box` (load-bearing).** `aspect-ratio` on the default border-box frame
  makes the band's `padding` steal from the `asr()` image (squished). content-box makes `asr()`
  size the **content box**, so the band is added *outside* the image. For the inline **rail**
  the slide `inline-size` is also shrunk by the rail width, or the border box overflows the
  container horizontally.
- **All-4-corner radius.** The frame `clip`/`rds()` clips the whole border box, so its bottom
  (or inline) radius sits below/beside the band — the image's own edge stays square. In a band
  the slide media elements are rounded directly to `--ui-media-radius` so the image floats as a
  fully-rounded card.

### Rail specifics (`mrk(rail)`)

- **Reservation:** `padding-inline-start` (logical → left in LTR, **right in RTL**) sized to
  `--ui-carousel-rail` (`thumb-size × 4/3` + slack) + gaps; the column is parked in it.
- **`anchor()` positioning is mandatory (collision).** Multiple `::scroll-marker-group`s on a
  page positioned with plain/logical insets (`inset-inline-start`, `inset-block`) collide — the
  insets resolve against a **shared** containing block, so a second rail renders over the first.
  The rail group must use `anchor()` on both axes (per-scroller, like the corner rules).
  Use `anchor(self-start)`/`anchor(self-end)` on `inset-inline-*` — they mirror on their own,
  so the rail's old explicit `:dir(rtl)` flip was deleted. Re-adding one double-flips it.
  **It must be `self-`**: plain `anchor(start)`/`anchor(end)` resolve against the *containing
  block's* writing mode, not the anchored element's, so on an LTR page they stay pinned to the
  left edge while `inset-inline-start` flips to the right — value computed for one edge,
  applied to the other, control lands outside the frame.
- **Arrows dropped.** The rail is the navigation; `::scroll-button(*) { content: none }`
  un-generates the arrows (must be `content: none`, not `display: none`).
- **Overflow:** thumbs `flex: 0 1 auto` with `min-block-size: --ui-carousel-thumb-min` shrink to
  fit the media height, then the group scrolls (`overflow: hidden auto`) — never slivers.
- **`row`/`md:row`/`lg:row` frames opt OUT of the card's `inline-size: 100%`.** Those three
  arrangement rules stretch the frame to its grid column, which is exactly the declaration the
  reservation above needs to win — the frame kept the full column *and* added the rail's padding
  outside it (content-box), sliding under the text column. The three `ui-card.css` rules now carry
  `:where(:not([media*="mrk(rail)"], [media*="hug"]))` on **both** the host and the frame, since
  `media=` may sit on either — and the frame arm alone also carries `[media*="arw(out)"]`: a
  frame-level `arw(out)` shrinks the frame the way the rail reserves space, while a card-level one
  shrinks the card and its frame must still stretch. Zero-specificity `:where()` wrapping is load-bearing:
  a bare `:not([media*=…])` would raise those rules from 0,0,1 to 0,1,1 and reorder the cascade.
  Reference: the product pages (`demo/products/`), the only place rail + row compose.

## Loop clones

`carousel.js` prepends/appends a clone slide for the seamless `loop`. Clones carry
`[data-clone]` and `ui-media > [data-clone]::scroll-marker { content: none }` suppresses
their markers, so only the real slides count.

## Fixed furniture — `fixed`

Furniture is absolutely positioned against `<ui-media>`, and in a `nav` frame `<ui-media>`
**is the scroller** — so the chip, sticker, heart and AI label live in the scrolled content
and slide off with slide 1 (see *Pinning* below). `fixed` opts the frame out:

```html
<ui-card media="asr(3/4) nav fixed chip(ts) sticker(te) ai(bs) save(be)"><cq-box>
  <ui-media>
    <img …><img …><img …>
    <ui-chip>Nyhed!</ui-chip><ui-sticker>…</ui-sticker><ui-ai>…</ui-ai><ui-save>…</ui-save>
  </ui-media>
  …
</cq-box></ui-card>
```

**Two scopes, one rule of thumb.** Furniture on the **frame** belongs to the carousel;
furniture on a **slide** belongs to that slide. For per-slide furniture make the slide a
nested `<ui-media>` with its own `media=` — the `ui-media ui-media` guard keeps it a plain
frame, and its furniture scrolls with it, `fixed` or not:

```html
<ui-media media="sticker(bs) sticker(green-800)"><img …><ui-sticker>…</ui-sticker></ui-media>
```

Without `fixed`, frame furniture keeps today's behaviour (it scrolls with slide 1). That is
the same result as putting it on slide 1's nested frame, which says so in the markup.

**How it works** (`media.carousel.css`, the `fixed` block). Whole-token `[media~="fixed"]`,
and every rule also needs `[media*="nav"]`, so the token is inert on a plain frame:

1. The frame becomes `position: static` and a scoped anchor (`anchor-name` +
   `anchor-scope: --ui-media-frame`). The `ui-card`/`ui-reveal` host becomes the containing
   block (`position: relative`), so the furniture is no longer in the scrolled content.
2. Each direct furniture child of the frame takes the anchor's box as its inset rectangle —
   `inset-block: anchor(top) anchor(bottom)`, `inset-inline: anchor(self-start)
   anchor(self-end)` (`self-*`, never plain `start`/`end` — v4.md § Known sharp edges) —
   with `margin: var(--_g)` for the overlay gap.
3. The 9-cell grid resolves as `align-self` / `justify-self` from the `--_fa` / `--_fj`
   pair that each cell rule in `media.css` writes (`t c b` → `start center end`, `s c e` →
   `start center end`). Logical alignment, so RTL mirrors with no extra arm; the centre-cell
   `translate` trick is switched off.
4. `<ui-marquee>` stretches to the frame width and sits top, or bottom under `marquee(bot)`.

Specificity: the furniture rule is `(0,0,2)` (self arm) / `(0,0,4)` (host arm) — enough to
beat the `(0,0,1)` cell rules, still overridable by any class.

**Known limits.**

- **A standalone `<ui-media media="nav fixed">` needs a positioned parent.** Only the card
  host is made `position: relative`: a `:has(> ui-media[media…])` rule would name `media=`
  inside `:has()`, which taxes every `media=` write page-wide and is lint-banned
  ([style-performance.md §8.1](../../../docs/style-performance.md)). Without one, the
  furniture still lands on the frame (anchors resolve against any containing block) but is
  no longer clipped by an enclosing scroller.
- **Furniture escapes the frame's own clip.** It is no longer inside the scroller, so a
  sticker deliberately hung over the frame edge is not cut by `overflow: hidden`/`clip`.
- **`ui-play` and `ui-lightbox` are not included** — they keep their own sticky pin below.
- **Nested-frame tokens still leak.** Furniture selectors are descendant
  (`:where([media*="sticker(te)"]) ui-sticker`), so the outer frame's tokens also reach a
  nested slide's sticker; when both set a cell or colour, source order — not nearness —
  wins. Give slide furniture tokens the outer frame does not set, until the furniture
  tokens resolve per nearest frame.

## Play/pause control (`<ui-play>`)

Drop a `<ui-play>` furniture child into an autoplay carousel to get a play/pause button:

```html
<ui-media media="asr(4/3) nav auto(4s) loop play(bs)">
  <ui-play size="sm"><button type="button" aria-label="Play/pause"><ui-icon type="play"></ui-icon></button></ui-play>
  <img …><img …>…
</ui-media>
```

**Pinning.** A scroll container's absolute furniture lives in the *scrolled content* and
scrolls away with the slides (the rest of the furniture opts out with `fixed`, above) — only the browser-generated `::scroll-button`/`::scroll-marker`
pseudos sit in the non-scrolling layer. So on a scrolling carousel (`auto`/`loop`) the
control is turned into a **`position:sticky`** flex child pinned to the scrollport edge:

- **Start corners** (`play(bs)`/`play(ts)`/`play(cs)`) — zero inline-size, first child,
  left-sticky; the button overflows the 0-width box (`justify-items:start`).
- **End corners** (`play(be)`/`play(te)`/`play(ce)`) — `inline-size:max-content`, and
  `carousel.js` moves the control to the **last child** so right-sticky can clamp (a
  zero-width box has no rectangle to stick on the inline-end).

Only the **6 edge corners** are pinnable — sticky pins to an edge, not the centre. The
center-inline tokens (`play(tc)`/`play(cc)`/`play(bc)`) are for a **non-scrolling video**
(a single centred play button, absolute furniture — see [media.md](./media.md)); on a
scrolling carousel they fall back to bottom-start.

**`<ui-lightbox>` gets the same pin, on plain `nav`.** The view-gallery invoker
(default `lightbox(bs)`, see [media.md § Lightbox](./media.md#lightbox--the-popover-fullscreen-gallery))
is sticky-pinned in *any* `nav` scroller — not just `auto`/`loop` — via the same
zero-width flex-child trick and its own `--_lb-*` vars. Same contract: **before the
slides** (first child), start corners only — there is no JS relocation for lightbox
end corners (deferred; carousel.js only relocates `<ui-play>`). Note that on a
**popover** frame the dots/arrows themselves are the injected DOM controls, not the
native pseudos — see media.md § Lightbox § Carousel controls.

Corner is driven by `play(*)` via three private vars set on the host/`<ui-media>`
(`--_play-block` · `--_play-inline` · `--_play-justify` · `--_play-size`); the vars use
`--ui-media-overlay-gap` (not `--_g`, which is only defined on the `<ui-play>` itself).
Non-scrolling media (a single `<ui-play>` over one image) is untouched — the pin is gated
on `auto`/`loop`.

**Wiring (`carousel.js`).** When a `<ui-play>` is present in an autoplay carousel it becomes
the **sole** pause mechanism — the implicit hover/focus/pointer auto-pause is dropped so the
glyph never desyncs from reality:

- `initAuto` finds the control with `scroller.querySelector(':scope > ui-play')` — direct
  child only, so a nested frame's own control is never hijacked;
- init calls `setPlaying(true)`: `reflectPlay()` writes `aria-pressed` on the button and
  `[open]` on the host (which morphs the `play-pause` glyph in CSS), and the interval starts;
- a **direct click listener** on the inner `<button>` toggles it. There is **no
  `ui-play-toggle` event** — this control is deliberately the loose, target-less shape:
  it carries no `commandfor`, so it is auto-discovered here rather than going through the
  invoker contract `video.js` handles for `<video>` targets;
- toggling sets `--ui-carousel-play-state` (`running`/`paused`), which also freezes the
  `mrk(pll)`/`mrk(tmb)` fill animations via `animation-play-state`;
- `visibilitychange` resume is guarded by the user-pause state.

Under `prefers-reduced-motion` autoplay never starts, so the control stays a static button.
Add `variant="reveal"` (from `@browser.style/play`) to hide it until the frame is hovered
or focused. Requires `../play/index.js` loaded on the page.

## Staggered content reveal (`stagger`) — pure CSS

> **Not in this stylesheet.** Unlike every other section on this page, the stagger system
> lives entirely in **[`ui/base/stagger.css`](../../base/stagger.css)** — the host-agnostic
> engine `ui-tabs`, `ui-reveal` and `ui-accordion` share: the `container-type:
> scroll-state` on each slide, the `@container not scroll-state(snapped: inline)`
> from-state, the per-child `transition-delay`, and the `ani()`/`crd()` vocabulary arms.
> `media.carousel.css` carries **no** stagger rules at all. The section below is kept here
> because `media="stagger"` is a carousel token, but the code to read is `stagger.css`
> (overview: [stagger.md](./stagger.md)).

Opt-in via `media="stagger"`. Each slide's `<ui-content>` children fade + rise in, one after
another, when the slide becomes the current (snapped) one — the "hero slider" reveal. This is
the same technique as [chrome.dev's slider](https://chrome.dev/carousel/horizontal/slider/):
**no JavaScript**.

**Mechanism — `scroll-state` container queries.**

1. Each slide (`> :not(<furniture>)`) becomes a scroll-state query container:
   `container-type: scroll-state`.
2. The `<ui-content>` children carry the transition + per-child delay (always).
3. Inside `@container not scroll-state(snapped: inline)` the children are hidden
   (`opacity: 0; translate: 0 var(--stagger-distance)`). When the slide **snaps** to the
   inline centre, that query stops matching → the children transition back to visible,
   staggered by their `transition-delay`.

Because it's a **time-based transition** (clock, not scroll-linked), the ~1s cascade plays
identically on autoplay, arrow-click and swipe — and it can't be "scrubbed" or compressed by
scroll velocity. Putting the *hidden* state inside the query means unsupported browsers just
show the content (graceful). `scroll-state()` is Chromium-only, same tier as `::scroll-marker`.

Shares the global tokens from `ui/base/tokens.css`:

| Token | Default | Purpose |
|-------|---------|---------|
| `--stagger-begin` | `0s` | Lead-in delay before the first child starts (added to every child) |
| `--stagger-distance` | `5rem` | Travel distance (`translate` start for rise/fall/lft/rgt) |
| `--stagger-duration` | `0.75s` | Per-child fade/rise duration |
| `--stagger-easing` | `cubic-bezier(0.16, 1, 0.3, 1)` | Easing |
| `--stagger-step` | `0.07s` | Delay added per child |

Per-child delay = `--stagger-begin + (index - 1) * step` — index defaults to
`sibling-index()` and step to `--stagger-step`, each overridable per child via the
`stagger-index=` / `stagger-step=` attributes (typed `attr()`; see
[stagger.md § Per-child overrides](./stagger.md#per-child-overrides)).

**Reveal type — `ani(<type>)`.** The hidden "from" state is driven by private vars
(`--_stg-tr` translate · `--_stg-sc` scale · `--_stg-fl` filter), so `ani()` just swaps them —
the content rule already transitions `opacity`/`translate`/`scale`/`filter`. Compose:
`media="stagger ani(zom)"`. `<d>` = `var(--stagger-distance)`.

| token | from-state | feel |
|-------|-----------|------|
| `ani(rise)` | `translate: 0 <d>` | up (**default**, no token needed) |
| `ani(fall)` | `translate: 0 -<d>` | down |
| `ani(lft)` | `translate: -<d> 0` | slide from inline-start |
| `ani(rgt)` | `translate: <d> 0` | slide from inline-end |
| `ani(zom)` | `scale: 0.65` | zoom / scale up |
| `ani(blr)` | `filter: blur(12px)` | blur + fade |
| `ani(fde)` | — (opacity only) | plain fade |

Set `ani()` on the **carousel** for one shared reveal, or on an **individual slide's**
`media=` for a per-slide reveal — the setter is element-level (`:where([media*="ani(x)"])`),
so a slide's own `ani()` (a closer ancestor of its `<ui-content>`) overrides the
carousel-level one. e.g. `<ui-card media="asr(16/9) … ani(zom)">`.

**Multi-card slides + two channels (`crd()` + `ani()`).** When a slide is a `<ui-slide>`
group of cards, the **cards themselves** cascade in (like the ui-tabs/ui-reveal stagger),
*and* each card's content cascades within it (nested: card index, then child index). Two
independent from-state channels drive it, same type vocabulary:

- **`crd(<type>)`** → the **card** reveal (`--_stg-crd-*`). Default rise. Same type vocabulary as `ani()`.
- **`ani(<type>)`** → the **content** reveal (`--_stg-*`). Per-card.

So `media="stagger crd(rise)"` on the carousel + `ani(lft)` on a card = that card rises as a
unit while its copy slides in — independently. The per-card offset uses a registered
`@property --_stg-crd-i` (`<integer>`, inherits) set to `sibling-index() - 1` on each card, so
`sibling-index()` resolves on the *card* (a bare custom property would defer it to the content
child and lose the card's position). Single-card (hero) slides have no `<ui-slide>`, so
`--_stg-crd-i` stays `0` and only the content channel runs.

Add `--ui-media-gap` (on the scroller) for space between slides/pages — default `0` (flush);
set e.g. `--ui-media-gap: var(--spacing-lg)` on multi-card carousels so pages don't touch.

**Related — `ui-tabs`** uses a different trigger (`@starting-style` on `details[open]`, since
tabs aren't a scroller) but the **same shared `--stagger-*` tokens** (it aliases its
`--ui-tabs-stagger-*` to them). Gated on `@media (prefers-reduced-motion: no-preference)`.
Requires a snapping carousel (`nav`); needs no JavaScript at all.

## Tokens

All `--ui-media-*` custom properties are listed in [carousel.md](./carousel.md#custom-properties).


## System bar — `mrk(sbr)` internals

**The gap rides inside the scrollbar box as a transparent leading BORDER on the parts.**
`--ui-carousel-sbr-gap` (default `min(inset, sm)`) is `border-block-start` on
`::-webkit-scrollbar-track` / `-thumb` with `background-clip: padding-box`, and the
`::-webkit-scrollbar` box is `size + gap` tall, so the painted box is `--_sbr-size`.

### Which lever each engine honours

Established by testing all three in Chrome and Safari:

| mechanism | Blink | WebKit |
|---|---|---|
| `padding-block-end` on the scroller | gap shows | **ignored** — the bar paints over the padding |
| `border-block-start` on the parts | gap shows | **gap shows** ← what we use |
| `margin-block-start` on the parts | gap shows | **ignored** — parts fill the whole scrollbar box |

### The radius has to be pre-loaded with the gap

`border-radius` applies to the **border box**, and a corner's inner radius is
`outer − border-width` **per axis**. With a one-sided `gap` border the top corners lose
`gap` vertically, so a naive `border-radius: <r>` paints square-on-top / round-on-bottom
— a half-pill. Two corrections:

1. `--radius-pill` is `calc(infinity * 1px)`; `∞ − gap` is still `∞`, and the clamp then
   resolves it against the *border* box. Reduce it first:
   `--_sbr-r-*: min(<radius>, calc(var(--_sbr-size) / 2))` — a finite pill for the
   painted height.
2. Pre-load the vertical radius on the top corners only, via the slash form:

   ```css
   border-radius: r / calc(r + gap) calc(r + gap) r r;
   ```

   Inner radii then land at `r` on all four corners. The left-edge vertical sum is
   `(r + gap) + r ≤ size + gap`, i.e. never more than the box height, so it never clamps.

At `size: 8px, gap: 8px, radius: pill` → `r = 4px`, declared `4px / 12px 12px 4px 4px`,
painted as a uniform 4px radius on an 8px box: an exact pill.

**Rule: never inset a scrollbar part with a one-sided border without pre-loading the
per-axis radius, and never let `calc(infinity * 1px)` reach it.**

### Also load-bearing

The `@supports selector(::-webkit-scrollbar)` arm resetting `scrollbar-color` /
`scrollbar-width` to `initial`: an `mrk(sbr)` carousel is also a `nav` carousel, so the
controls-present rule sets `scrollbar-width: none`, and Chrome supports *both*
`::-webkit-scrollbar` and `scroll-marker-group` — without the reset the bar is
suppressed entirely (verified: `none` without it, `auto` with it).
