# Changelog

All notable changes to the Data Grid component will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.0.36-next.0] - 2026-12-22

First prerelease from v4, published under the `next` dist-tag. `latest` stays on 1.0.16: this package loads files by repo paths (`../../icon/index.css`, the lazy `apps/utilities/print-preview` import), so a flat install from `latest` keeps the old one.

### Changed
- `<print-preview>` is imported on the first print only, from `apps/utilities/print-preview/` (2026-10-28) - [7668206](https://github.com/madsstoumann/browser-style/commit/76682066a7e74192310dc4ffa21d0431e16903e8)
- Used by the forms system: `@browser.style/form-widget-grid` draws a repeating group as an editable grid, and the records demos (`forms/records/`) show search results in it (2026-12-22)

### Fixed
- The static print-preview import pointed at a path that no longer existed after the move to `ui/data/` (2026-10-28)
- The icon sheet path in `index.css` after the move to `ui/data/` (2026-10-28)

### Documentation
- **Added comprehensive MkDocs documentation system** (2025-12-31)
  - Created `mkdocs.yml` with complete navigation structure
  - Added detailed `index.md` with features, installation, and architecture overview
  - Created `getting-started.md` with setup instructions and examples
  - Added `architecture.md` documenting 8 core modules and design principles
  - Created `state-management.md` explaining state structure and composite keys
  - Expanded `events.md` with all events, lifecycle, and integration patterns
  - Added `configuration.md` for formatters, i18n, and advanced settings
  - Created `methods.md` documenting all public API methods
  - Added `debugging.md` with troubleshooting and debugging strategies
  - Created `browser-support.md` with compatibility details and polyfills
  - All documentation includes practical examples and usage patterns

### Changed
- Style fixes in `index.css` (2025-12-30) - [6945b10](https://github.com/madsstoumann/browser-style/commit/6945b105b0b7aef53ccc3a597c9d9b800bf732f9)

### Added
- Demo page `demo.html` with comprehensive examples (2025-12-30) - [50d3c72](https://github.com/madsstoumann/browser-style/commit/50d3c720db21a5a8f061778940d6aba6f32b984f)
- Sample data file `data/temp.json` with 3,338 lines of test data (2025-12-30)
- Comprehensive documentation in `claude.md` with 2,993 lines (2025-12-28) - [f27a94a](https://github.com/madsstoumann/browser-style/commit/f27a94aa836185e839552c137395823fe40e72d3)

### Enhanced
- Significantly improved event handling in `modules/events.js` (+81 lines) (2025-12-30) - [50d3c72](https://github.com/madsstoumann/browser-style/commit/50d3c720db21a5a8f061778940d6aba6f32b984f)
- Enhanced keyboard navigation in `modules/events.keyboard.js` (+16 lines) (2025-12-30)
- Updated documentation in `claude.md` (+60 lines) (2025-12-30)
- Minor improvements in `index.js` and `index.css` (2025-12-30)

### Fixed
- Table style corrections across the grid (2025-12-30) - [50d3c72](https://github.com/madsstoumann/browser-style/commit/50d3c720db21a5a8f061778940d6aba6f32b984f)
- Refactored event handling to use `context.state` instead of direct state access, resolving selection issues (2025-03-25) - [6ee5fd6](https://github.com/madsstoumann/browser-style/commit/6ee5fd6b14eb0afcb14f7d0c10e345cc1d21b41f)

## [1.0.16] - 2025-03-25

### Changed
- Bumped package version to 1.0.16 - [47a1173](https://github.com/madsstoumann/browser-style/commit/47a11731b6dae882ff6c5cca56c1c6b9a9ef41d0)

---

_Note: This changelog was last updated on 2025-12-31 based on commits from the repository._

