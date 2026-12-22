# Records: the forms system as a back office

Demos of an admin app built on form definitions and rule sets: search a table, get the results in a grid, open a row, edit the record, save it. The same documents `<form-flow>` reads, drawn by [`<data-entry>`](../../ui/data/entry/) and [`<data-grid>`](../../ui/data/grid/). Guide: [Records and data entry](../../docs/forms.md#records-and-data-entry).

| Page | Shows |
|---|---|
| [index.html](index.html) | The back office: Orders and Customers, each with a search form, a result grid and a record editor |
| [invoice.html](invoice.html) | An existing data-entry schema, unchanged, plus a rule set |
| [form-definition.html](form-definition.html) | A form definition drawn as a record editor, with no data-entry schema |

## The back office

- **Search forms** are form definitions (`data/search-*.form.json`) with rule sets, drawn by one `<data-entry>`. Their buttons carry `handler`s, so a submit is a `de:custom` event the page answers. The last search of each table is kept in `sessionStorage`.
- **Results** go to one `<data-grid>` (sort, filter, `printable`). Clicking a row, or Shift+Enter on it, fires `dg:rowclick` and opens the record. Cells are escaped by a `text` formatter, because the grid writes HTML.
- **Orders** keep a data-entry schema (`data/order.schema.json`). The rule set (`data/order.rules.json`) does five things:
  - It computes the totals.
  - It hides shipping for "Pick up in store".
  - It locks an invoiced order.
  - It caps the discount.
  - It checks each line.

  **Copy order** is a command. Saving an order without an id creates a new one.
- **Customers** have no data-entry schema. The page turns `data/customer.form.json` into one with `formToSchema` and sets its action and buttons. The rule set has four rules:
  - A business needs a company and a CVR number.
  - A customer needs an email or a phone number.
  - A blocked customer is locked and needs a note.
  - The id is locked.

  **New customer** runs the `new` command.
- **One `<data-entry>` serves every record.** The page sets `data` and `schema`, calls `setRules(rules, { form, schema })`, then `renderAll()`.

## The components around the forms

These come from the library, as they do in a real admin app:

| Component | Used for |
|---|---|
| [`<snack-bar>`](../../ui/snack-bar/) | Notifications that stack, coloured by type: `info`, `success`, `warning`, `error`. data-entry has its own for save messages |
| [`<msg-box>`](../../ui/msg-box/) | `confirm()` before a delete |
| [`<async-loader>`](../../ui/async-loader/) | The overlay while the API answers (`loader:start` / `loader:stop`) |
| [`<print-preview>`](../../apps/utilities/print-preview/) | The invoice template (`addTemplate('invoice', …)`). The grid's own print uses it too |

data-entry loads `auto-suggest`, `rich-text` and `data-mapper` itself when a schema asks for them, through the page's import map.

## The mock API

`mock-api.js` answers `fetch()` calls to `/api/orders` and `/api/customers`, with an optional `/<id>`, from `data/orders.json` and `data/customers.json`:

- `GET` searches, or returns one record.
- `POST` updates a record. Without an id it creates one.
- `DELETE` removes a record.

Each answer waits 350 ms so the loader shows. Changes are kept in `sessionStorage` for the tab, and **Reset the data** clears them. To use a real API, remove the import from `app.js`.
