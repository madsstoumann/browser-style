# Changelog

All notable changes to the BarcodeScanner component will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Fixed
- The `FormElement` import pointed at `apps/utilities/common/`, which has not existed since the move to `apps/utilities/`. It now reads `ui/common/form.element.js` (2026-12-22). A flat npm install of 1.0.13 still resolves the old `../common/` to `@browser.style/common`, so the next publish should go out under `next`, as the other v4 packages do

## [1.0.13] - 2025-12-30

### Changed
- Documentation updates and architecture improvements

## [1.0.11] - 2025-02-10

### Changed
- Package version updates
- Added dev-to module integration

## [1.0.10] - 2025-02-09

### Changed
- Package version updates
- Added new module links for analog clock and async loader components

## [1.0.9] - 2025-02-05

### Changed
- Package version updates for consistency
- Updated GUI component dependencies

## [1.0.8] - 2025-02-03

### Added
- New SVG icons

### Changed
- Version consistency updates (1.0.x)
- Refined CSS imports for improved styling

## [1.0.7] - 2025-02-02

### Changed
- Updated package management with publish-all script
- Added README.md documentation
- Incremented version numbers for consistency

## [1.0.6] - 2025-02-02

### Changed
- Added base styles (index.css)
- Updated package.json with module type and exports
- Refined repository details

## [1.0.5] - 2025-02-02

### Changed
- Refactored import paths for FormElement
- Updated package versions

## [1.0.4] - 2025-02-02

### Changed
- Added directory paths and homepage URLs
- Improved package structure

## [1.0.3] - 2025-02-02

### Changed
- Workspace structure initialization
- Initial component package setup

## [1.0.2] - 2025-01-31

### Changed
- Refactored form components: replaced FormControl with FormElement
- Updated related logic and added basePath method
- Improved component structure

## [1.0.1] - 2025-01-10

### Added
- Hidden attribute support to SVG icon
- Updated barcode scanner documentation

## [1.0.0] - 2025-01-10

### Added
- Initial release of BarcodeScanner component
- Camera-based barcode scanning
- Multiple barcode format support (QR Code, EAN-13, Code 128, etc.)
- Real-time video preview
- Camera selection support
- Event-driven architecture
- Form integration support

### Features
- Modern Web APIs (getUserMedia, BarcodeDetector)
- Customizable scanning interface
- Error handling and fallbacks
- Mobile-responsive design
- Accessible implementation
