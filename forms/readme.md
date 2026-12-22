# Forms

The schema-driven forms system: a form and its rule set are JSON documents, one engine evaluates
them in the browser and on a server, and the packages below render, edit and embed them. The guide
is [docs/forms.md](../docs/forms.md); each package's readme has its API. [index.html](index.html) links every demo.

| Folder | Package | What it is |
|---|---|---|
| [rules/](rules/) | `@browser.style/form-rules` | The engine (`evaluate`, `validate`, sessions), the JSON Schemas, core field types, examples and conformance fixtures. No UI |
| [flow/](flow/) | `@browser.style/form-flow` | `<form-flow>`: renders a form step by step and carries out the engine's effects. The demos live here |
| [editor/](editor/) | `@browser.style/form-editor` | `<form-editor>`: the visual editor for the form and rule JSON |
| [embed/](embed/) | `@browser.style/form-embed` | `<form-embed>`: a published form on a client site with one script tag |
| [types/](types/) | `@browser.style/form-types-*` | Optional field type packages: `dk`, `banking`, `eu`, `formats`, `postcodes` |
| [records/](records/) | (demos) | Record editors and search screens with `<data-entry>` and `<data-grid>`: a back office built on form definitions and rule sets |
| [widgets/](widgets/) | `@browser.style/form-widget-*` | Optional controls: `rich-text`, `suggest`, `grid` |

The folders moved here from `ui/form-*` on 2026-12-22; the package names did not change. The packages reach `ui/` for what they share with
the rest of the library (`ui/base`, `ui/step`, `ui/data/grid`, `ui/table`, `ui/rich-text`,
`ui/auto-suggest`).
