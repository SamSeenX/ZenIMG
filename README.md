<p align="center">
  <img src="assets/hero-banner.png" alt="ZenIMG Hero Banner" width="100%" />
</p>

# ZenIMG

[![CI](https://github.com/SamSeenX/ZenIMG/actions/workflows/ci.yml/badge.svg)](https://github.com/SamSeenX/ZenIMG/actions/workflows/ci.yml)

**Generate crisp icons, infographics, architecture diagrams, social thumbnails, and hero banners using SVG + local PNG rasterization. Zero cloud image-gen APIs required.**

ZenIMG is an open-source [Agent Skill](https://agentskills.io) built for Antigravity, Claude Code, Codex, Cursor, and any AI coding agent that supports the `SKILL.md` standard.

> Every image on this page was authored as SVG and rendered to PNG by ZenIMG itself.

## Showcase (Generated with ZenIMG)

| Architecture Diagram | Infographic Card |
| :---: | :---: |
| ![Architecture Pipeline](assets/sample-architecture.png) | ![SVG-First Infographic](assets/sample-infographic.png) |
| [Source SVG](assets/sample-architecture.svg) | [Source SVG](assets/sample-infographic.svg) |

<p align="center">
  <img src="assets/sample-icon-og.png" alt="ZenIMG 256x256 Icon and OG Thumbnail" width="128" /><br/>
  <sub><strong>256x256 App Icon / Compact OpenGraph Thumbnail</strong> (<a href="assets/sample-icon-og.svg">Source SVG</a>)</sub>
</p>

## Built-In Visual Styles (9 Presets)

ZenIMG inspects your project's theme or recommends a visual style so your graphics never look like generic AI templates. Below is the same mini-infographic rendered across all 9 built-in styles from [styles.md](skills/zenimg/references/styles.md):

| Calm Paper | Dark Graphite | Cozy Pastel |
| :---: | :---: | :---: |
| ![Calm Paper](assets/styles/calm-paper.png) | ![Dark Graphite](assets/styles/dark-graphite.png) | ![Cozy Pastel](assets/styles/cozy-pastel.png) |
| **Dev Terminal** | **Swiss Bold** | **Technical Blueprint** |
| ![Dev Terminal](assets/styles/dev-terminal.png) | ![Swiss Bold](assets/styles/swiss-bold.png) | ![Technical Blueprint](assets/styles/technical-blueprint.png) |
| **Neo-Brutalist** | **Clean Fintech** | **Midnight Aurora** |
| ![Neo-Brutalist](assets/styles/neo-brutalist.png) | ![Clean Fintech](assets/styles/clean-fintech.png) | ![Midnight Aurora](assets/styles/midnight-aurora.png) |

## Why ZenIMG?

- **No image-gen API needed:** AI agents write structured, editable SVG and convert it locally to high-DPI PNGs.
- **Zero-dependency cross-platform converter:** `scripts/svg2png.mjs` runs on macOS, Linux, and Windows using Node.js and automatically cascades through `resvg`, `rsvg-convert`, `inkscape`, `magick`, `convert`, or headless Chrome/Edge.
- **Built-in design system:** Encodes safe margins, typography stacks, XML hygiene, and preset dimensions for favicons, compact 256x256 OpenGraph thumbnails, infographics, and hero banners.
- **Verified output:** Returns exact PNG pixel dimensions and byte size as JSON after every render.

## Installation

### One-line install (Recommended)

```bash
npx skills add SamSeenX/ZenIMG
```

### Manual global install

Clone the repo and copy or symlink `skills/zenimg` into your agent's global skills folder:

- **Antigravity:** `~/.gemini/config/skills/zenimg` (or `~/.gemini/skills/zenimg`)
- **Cross-agent (Codex / OpenCode / Skills CLI):** `~/.agents/skills/zenimg`
- **Claude Code:** `~/.claude/skills/zenimg`

Example (macOS / Linux):

```bash
git clone https://github.com/SamSeenX/ZenIMG.git
mkdir -p ~/.agents/skills ~/.gemini/skills
ln -s "$(pwd)/ZenIMG/skills/zenimg" ~/.agents/skills/zenimg
ln -s "$(pwd)/ZenIMG/skills/zenimg" ~/.gemini/skills/zenimg
```

## Converter CLI Usage

Agents invoke this automatically, or you can run it directly:

```bash
# Single high-DPI PNG with OpenGraph <300 KB budget & HTML meta tags
node skills/zenimg/scripts/svg2png.mjs input.svg og.png --width 256 --max-kb 300 --meta

# Batch-export an app icon / favicon pack (icon-32.png, icon-180.png, icon-192.png, icon-512.png)
node skills/zenimg/scripts/svg2png.mjs icon.svg icon.png --sizes 32,180,192,512

# Check available renderers or extract brand colors from CSS
node skills/zenimg/scripts/svg2png.mjs --doctor
node skills/zenimg/scripts/svg2png.mjs --from-css src/tokens.css
```

## Example Agent Prompts

Once installed, ask your AI agent things like:
- `"Use zenimg to generate a 256x256 OpenGraph thumbnail for this project in Calm Paper style."`
- `"Use zenimg to create an architecture diagram of our API pipeline in Technical Blueprint style."`
- `"Use zenimg to design a minimal app icon and export 32, 180, 192, and 512px PNGs."`

### Requirements

Node.js (v18+) plus **any one** of the following renderers on your system:
- `resvg` (recommended, fast Rust SVG renderer)
- `rsvg-convert` (`brew install librsvg` on macOS, `apt install librsvg2-bin` on Debian/Ubuntu)
- `inkscape`
- `magick` / `convert` (ImageMagick)
- Google Chrome, Chromium, or Microsoft Edge (used in headless mode as automatic fallback)

## Repository Structure

```text
ZenIMG/
├── assets/
│   ├── hero-banner.png / .svg
│   ├── sample-architecture.png / .svg
│   ├── sample-infographic.png / .svg
│   └── sample-icon-og.png / .svg
├── skills/
│   └── zenimg/
│       ├── SKILL.md
│       ├── references/
│       │   ├── components.md
│       │   ├── presets.md
│       │   └── styles.md
│       └── scripts/
│           ├── svg-utils.mjs
│           ├── svg2png.mjs
│           └── zen-tools.mjs
├── tests/
│   └── svg2png.test.mjs
├── .github/
│   └── workflows/
│       └── ci.yml
├── CHANGELOG.md
├── LICENSE
└── README.md
```

## License

MIT
