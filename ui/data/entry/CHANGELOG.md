# Changelog

All notable changes to the Data Entry component will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.0.32-next.0] - 2026-12-22

### Changed
- The section list (`schema.navigation`) is a scroll-spy (`@browser.style/scroll-spy`): `<nav data-scroll-spy><ol><li data-spy>`, with `data-spy` on each top-level section, so the active item follows the scroll in CSS. The IntersectionObserver and its `.visible`/`.active` classes are gone; groups (`render.group`) get an item too. `index.css` imports the scroll-spy sheet.

### Added
- A form definition asks for the list with `structure.present.nav: true`.
- Sections hidden by the schema or the form rules leave the list (`syncNavigation()`, run after each rules evaluation).
- `navigationLabel` in the schema: the nav's accessible name.

### Fixed
- An object inside a section is drawn as a sub-heading row with its fields continuing the section's rows, instead of a separate box glued to the next row. An object in a `render.group` section is drawn (it was left out).
- A form definition's lists are drawn as `array-grid` tables, like the original demo's reviews, instead of one box per row; a step's objects come after its plain fields.

## [1.0.31-next.0] - 2026-12-22

First prerelease from v4, published under the `next` dist-tag. `latest` stays on 1.0.21: this package now loads files by repo paths (the icon sheet, the form-rules engine), so a flat install from `latest` keeps the old one.

### Added
- **Form rules** (`modules/rules.js`): `<data-entry>` reads a rule set of the forms system (`forms/rules`) with the `rules` attribute or property, over its own schema or over a form definition (`form` attribute, `formDefinition` property). After each change it evaluates the rules and draws the result: hidden fields, sections and rows, locked fields (`inert`, `data-locked`), required marks, narrowed choices, calculated and set values, and rule messages as validity messages (2026-12-22) - [dae3fbe](https://github.com/madsstoumann/browser-style/commit/dae3fbe2787a8674f9eccaf7d7e5165c0276ae24)
- `schemaToForm()` and `formToSchema()` convert between a data-entry schema and a form definition (2026-12-22)
- Commands from the rule set become buttons (`data-command`); `runCommand(name)` runs one, re-renders and fires `de:command` (2026-12-22)
- `de:rules` fires after every evaluation, with the engine's state (2026-12-22)
- `context`, `functions` and the `engine` attribute (the URL of form-rules) are passed to the engine (2026-12-22)
- `setRules(rules, { form, schema })` connects or disconnects a rule set on a running element, for an app that swaps records on one `<data-entry>` (2026-12-22)
- `render.emptyOption` on a select: an empty choice that does not force the selection the way `selectedOption` does (2026-12-22)
- `index.css`: `[hidden]` beats the `display` of rows and sections, and locked or inert controls read as read-only (2026-12-22)
- Demos of the rules moved to `forms/records/` (2026-12-22)
- Initial `claude.md` documentation file with 1,197 lines (2025-12-30) - [50d3c72](https://github.com/madsstoumann/browser-style/commit/50d3c720db21a5a8f061778940d6aba6f32b984f)
- Comprehensive documentation for `BarcodeScanner` and `DataMapper` components (2025-12-30)

### Changed
- Major documentation update in `claude.md` with comprehensive improvements (+1,706/-713 lines) (2025-12-30) - [6945b10](https://github.com/madsstoumann/browser-style/commit/6945b105b0b7aef53ccc3a597c9d9b800bf732f9)
- Updated all documentation to replace deprecated `UiToast` component with `SnackBar` (2025-12-30)
- Expanded rendering methods documentation with complete list of all 16 methods (2025-12-30)
- Added complete dynamic functions reference table with all 17 built-in functions (2025-12-30)

### Fixed
- The icon sheet import in `index.css` pointed at `ui/data/icon` after the move to `ui/data/` (2026-12-22)
- Package version synchronized to 1.0.31 to match index.js (2025-12-30)

## [1.0.20] - 2025-08-03

### Added
- Added `minlength` attribute support to AutoSuggest component rendering (2025-08-03) - [56552e1](https://github.com/madsstoumann/browser-style/commit/56552e1629f908495f913239ff6dd483e6c6e3ac)

### Changed
- Upgraded package dependencies (2025-08-03)

## [1.0.20] - 2025-02-21

### Added
- New `formatDateTimeLocal` function for datetime-local input handling (2025-02-21) - [3df8874](https://github.com/madsstoumann/browser-style/commit/3df8874801935879ad0db4660b683e626f738833)

### Enhanced
- Improved link rendering logic in `modules/render.js` (2025-02-21)
- Updated textarea handling for better form processing (2025-02-21)
- Enhanced dynamic module functionality (2025-02-21)

## [1.0.19] - 2025-02-19

### Fixed
- Fixed select function value check: changed from `-1` to `undefined` for better validation (2025-02-19) - [a7cb8c3](https://github.com/madsstoumann/browser-style/commit/a7cb8c3d69ef6599a34488bd888f8a0b0b3ba704)

---

_Note: This changelog was last updated on 2025-12-30 based on commits from the repository._
