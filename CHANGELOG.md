# Changelog

All notable changes to ZenIMG are documented in this file.

## [1.3.0] - 2026-12-09

### Added
- Added `skills/zenimg/scripts/zen-tools.mjs` with `--doctor` diagnostics, `--max-kb` budget enforcement/optimization, `--meta` OpenGraph snippet output, and `--from-css` palette extraction.
- Added `skills/zenimg/references/components.md` covering SVG math recipes for donut rings, sparklines, multi-line text wrapping, and connector arrows.
- Expanded `tests/svg2png.test.mjs` and updated `SKILL.md` + `README.md`.

## [1.2.2] - 2026-12-09

### Changed
- Added strict Current Working Directory output rules to `skills/zenimg/SKILL.md` so generated SVGs, previews (`./temp/`), and final assets (`./assets/` or user-chosen folder) are never hidden in `/tmp` or hidden scratch directories.

## [1.2.1] - 2026-12-09

### Changed
- Updated `assets/hero-banner.svg` and `assets/hero-banner.png` to the split light/dark dual-theme design so it blends cleanly on both GitHub Light and Dark UIs.

## [1.2.0] - 2026-12-09

### Added
- Extracted `skills/zenimg/scripts/svg-utils.mjs` with pre-flight XML hygiene validation (`validateSvgXml`) and batch `--sizes` argument parsing.
- Added `--sizes` batch icon export support to `svg2png.mjs`.
- Fixed headless browser fallback in `svg2png.mjs` to scale SVGs accurately and preserve transparent backgrounds via `--default-background-color=00000000`.
- Added zero-dependency `node --test` suite in `tests/svg2png.test.mjs` and GitHub Actions CI in `.github/workflows/ci.yml`.
- Added example agent prompts, batch CLI usage, and CI badge to `README.md`.

## [1.1.2] - 2026-12-08

### Changed
- Aligned `assets/styles/swiss-bold.png` to the exact same card layout and content as the other 8 style comparisons.
- Restyled `hero-banner`, `sample-architecture`, `sample-infographic`, and `sample-icon-og` in `assets/` to use the `Midnight Aurora` theme.

## [1.1.1] - 2026-12-08

### Changed
- Refined `Swiss Bold`, `Cozy Pastel`, and `Calm Paper` in `styles.md` and regenerated their comparison PNGs so all 9 styles are visually distinct at thumbnail scale.

## [1.1.0] - 2026-12-08

### Added
- Added `skills/zenimg/references/styles.md` with 9 distinct visual styles (Calm Paper, Dark Graphite, Cozy Pastel, Dev Terminal, Swiss Bold, Technical Blueprint, Neo-Brutalist, Clean Fintech, Midnight Aurora).
- Updated `skills/zenimg/SKILL.md` with project-aware style selection before authoring SVGs.
- Generated 9 style-comparison infographic PNGs in `assets/styles/` and added the Visual Styles Gallery to `README.md`.

## [1.0.1] - 2026-12-08

### Added
- Generated hero banner, architecture diagram, infographic card, and 256x256 icon/OG thumbnail in `assets/` using ZenIMG itself.
- Embedded visual showcase and source SVG links in `README.md`.

## [1.0.0] - 2026-12-08

### Added
- Created `skills/zenimg/SKILL.md` with SVG authoring rules, XML hygiene checks, and conversion workflow.
- Added `skills/zenimg/scripts/svg2png.mjs` zero-dependency Node.js converter with automatic renderer cascade (`resvg`, `rsvg-convert`, `inkscape`, `magick`, `convert`, headless browser) and PNG dimension verification.
- Added `skills/zenimg/references/presets.md` covering compact 256x256 OG thumbnails, social cards, app icons, hero banners, and infographics.
- Added `README.md` and MIT `LICENSE`.
