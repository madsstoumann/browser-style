# DataEntry

A dynamic web component for creating data entry forms with JSON schema validation, internationalization support, and auto-save functionality.

## Installation

```bash
npm install @browser.style/data-entry
```

## Usage

```javascript
import '@browser.style/data-entry';
```

```html
<!-- Basic usage -->
<data-entry
  data="/api/data"
  schema="/api/schema"
  i18n="/api/i18n"
  lang="en">
</data-entry>

<!-- With all features -->
<data-entry
  auto-save="30"
  data="/api/data"
  debug
  i18n="/api/i18n"
  lang="en"
  lookup="/api/lookup"
  messages="/api/messages"
  primary-keys="id,code"
  schema="/api/schema"
  shadow>
</data-entry>
```

## Attributes

- `auto-save`: Auto-save interval in seconds
- `data`: URL to fetch form data
- `debug`: Enable debug logging
- `i18n`: URL to fetch translations
- `lang`: Language code (default: 'en')
- `lookup`: URL to fetch lookup data
- `messages`: URL to fetch validation messages
- `primary-keys`: Comma-separated primary key fields
- `schema`: URL to fetch JSON schema
- `shadow`: Use shadow DOM

## Properties

- `data`: Get/set form data object
- `schema`: Get/set JSON schema object
- `lookup`: Get/set lookup data array
- `i18n`: Get/set translations object
- `constants`: Get/set constants object
- `validateMethod`: Set custom validation function

## Events

- `de:command`: A rule-set command ran (`{ name, values, changed, matched }`)
- `de:custom`: Custom button clicked
- `de:rules`: Rules evaluated (`{ state }`)
- `de:entry`: Form data processed
- `de:notify`: Notification triggered
- `de:resetfields`: Fields reset
- `de:submit`: Form submitted
- `de:record-created`: New record created
- `de:record-deleted`: Record deleted
- `de:record-upserted`: Record updated

## Form Integration

```html
<form>
  <data-entry name="entry"></data-entry>
</form>
```

Access form values:
```javascript
const form = document.querySelector('form');
const entry = form.elements.entry;
console.log(entry.value); // Current form data
```

## Section list

With `"navigation": "main-nav"` in the schema (or `"nav": true` in a form definition's `structure.present`), `<data-entry>` draws a list of its sections as a [scroll-spy](../../scroll-spy/) bar: `<nav data-scroll-spy part="main-nav">` with one `<li data-spy="n">` per top-level section, and the same `data-spy="n"` on the section. The highlighted item follows the scroll in CSS, with no observer; a click scrolls to the section. `navigationLabel` in the schema names the nav for screen readers (default "Sections"). The sheet comes with `index.css`. A section that is hidden, by the schema or by the form rules, leaves the list (`syncNavigation()`). Up to 24 sections, and one scroll-spy per page.

## Objects

An `object` property without a render method is drawn as its own fields inside the section, under a sub-heading row with its title, so the rows read as one table. This works in the root section and in a `render.group` section. `formToSchema` puts a step's objects after its plain fields, and draws a form definition's lists as `array-grid` tables (one line per row, headings from the first).

## Form rules

`<data-entry>` can be driven by the forms system's rule set ([`forms/rules`](../../../forms/rules/), guide [Records and data entry](../../../docs/forms.md#records-and-data-entry)):

```html
<data-entry schema="schema.json" data="record.json" rules="record.rules.json"></data-entry>
<data-entry form="order.form.json" data="record.json" lookup="lookup.json" rules="order.rules.json"></data-entry>
```

- `rules`: URL of a rule set. With `schema`, the schema is converted to a form definition (`schemaToForm` in `modules/rules.js`): the root and each array or `render.group` become steps, controls keep their names.
- `form`: URL of a form definition, drawn without a data-entry schema (`formToSchema`): the first step is the root, later steps are sections, lists are grids.
- `context` and `functions` (properties): passed to the engine as `context` and custom functions.
- `engine` (attribute): URL of the form-rules `index.js`, when it is not at `/forms/rules/`.

After each change the rules are evaluated and drawn: hidden fields, sections and rows, locked fields made inert (`data-locked`), required marks, narrowed choices, calculated and set values, and rule messages as validity messages. Each command in the rule set gets a button (`data-command`); it runs the command, re-renders and fires `de:command`. Every evaluation fires `de:rules` with the engine's state. `setRules(rules, { form, schema })` connects (or, with `null`, disconnects) a rule set on a running element, for an app that swaps records on one `<data-entry>`; call `renderAll()` after it. An optional select from a form definition gets an empty choice (`render.emptyOption`, its label from `ui.placeholder`). Demos: [`forms/records/`](../../../forms/records/) (a back office with search forms, result grids and record editors), `forms/records/invoice.html`, `forms/records/form-definition.html`.

## Custom Validation

```javascript
const entry = document.querySelector('data-entry');
entry.validateMethod = (schema, data) => {
  // Custom validation logic
  return {
    valid: true,
    errors: []
  };
};
```

## Schema Example

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "properties": {
    "name": {
      "type": "string",
      "title": "Name",
      "render": {
        "method": "input",
        "attributes": [
          { "type": "text" },
          { "required": "required" }
        ]
      }
    }
  }
}
