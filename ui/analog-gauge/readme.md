# Analog Gauge

A customizable analog gauge, two ways with the same look and the same custom properties:

| | Script | Use it when |
|---|---|---|
| `<ui-analog-gauge>` | none, the stylesheet alone | the server writes the markup, or CSS already knows the number |
| `<analog-gauge>` | a web component | a script sets `value` |

## Without a script

```css
@import "@browser.style/analog-gauge/index.css";
```

```html
<ui-analog-gauge value="85" min="80" max="160">
  <ol data-part="marks"><li>80</li><li>100</li><li>120</li><li>140</li><li>160</li></ol>
  <b data-part="value">85</b>
  <span data-part="label">km/h</span>
</ui-analog-gauge>
```

Every part is optional. The ring and the needle are pseudo-elements.

| `data-part` | What |
|---|---|
| `marks` | a list: the numbers or words along the ring, spread evenly. Any count |
| `value` | the number, under the hub |
| `label` | what it is, under the number |
| `min`, `max` | a word at each end of the ring |

The needle takes its number from the attributes or from custom properties:

| Attribute | Custom property | Default |
|---|---|---|
| `value` | `--analog-gauge-at` | `0` |
| `min` | `--analog-gauge-min` | `0` |
| `max` | `--analog-gauge-max` | `100` |

- Safari has no typed `attr()`: set the custom properties there (`style="--analog-gauge-at: 85"`). They work in both.
- The number can come from CSS: `--analog-gauge-at: var(--ui-quiz-at)` makes the needle follow a slider in the card system's quiz. With a
  registered property it can be animated.
- Nothing announces a drawing. Write the value as text in the gauge, or put `aria-hidden="true"` on it when the number is said elsewhere.

## Custom properties

Both elements read these.

| Property | Default | What |
|---|---|---|
| `--analog-gauge-start-angle` | `235deg` | where the ring starts, from 12 o'clock |
| `--analog-gauge-range` | `250deg` | how far it goes round |
| `--analog-gauge-bdw` | `10cqi` | the ring's thickness |
| `--analog-gauge-bg` | blue to red | the ring's colours, as conic gradient stops |
| `--analog-gauge-value` | | set by the gauge: how far the number reaches, as an angle. A stop at it fills the ring up to the needle |
| `--analog-gauge-segments`, `-segments-w` | `1`, `1deg` | the parts the ring is cut in, and the cut's width |
| `--analog-gauge-mask-circle`, `-mask-segment`, `-mask-composite` | | the masks themselves |
| `--analog-gauge-needle-bg`, `-needle-h`, `-needle-cp` | grey, `10cqi`, a pointed shape | the needle's fill, thickness and clip path |
| `--analog-gauge-value-fs`, `-value-fw` | `15cqi`, `200` | the number |
| `--analog-gauge-label-fs`, `-label-fw`, `-label-ps` | `7.5cqi`, `200`, `center` | the label, and its `place-self`. The two words at the ends: `5cqi`, `400` |
| `--analog-gauge-value-mark-c`, `-fs`, `-fw`, `-w`, `-asr` | grey, `3cqi`, `400`, `6ch`, `1` | the numbers along the ring |
| `--analog-gauge-values-bg` | none | a fill behind them |

A ring that fills up to the needle:

```css
.speed {
  --analog-gauge-bg: green var(--analog-gauge-value), lightgray 0 var(--analog-gauge-range), #0000 0 var(--analog-gauge-range);
  --analog-gauge-segments: 16;
}
```

## The web component

### Installation
Import the component in your JavaScript:

```javascript
import "@browser.style/analog-gauge";
```

Add the component to your HTML:

```html
<!-- Basic gauge with value and range -->
<analog-gauge value="50" min="0" max="100"></analog-gauge>

<!-- With label, min and max labels -->
<analog-gauge 
  value="1032" 
  label="hPa" 
  min="950" 
  max="1050" 
  min-label="Low" 
  max-label="High"
  values="11">
</analog-gauge>
```

### Supported Attributes

The component accepts these attributes:

- `value`: Current value (number)
- `min`: Minimum value (default: 0)
- `max`: Maximum value (default: 100)
- `suffix`: Text to append after value (e.g., "%", "°")
- `label`: Main label text
- `min-label`: Label for minimum value
- `max-label`: Label for maximum value
- `values`: Specify value markers in two formats:
  - A single number (e.g., "11") to generate evenly spaced markers
  - A comma-separated list (e.g., "Low,Mid,High") for custom labels