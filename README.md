<p align="center">
  <img src="assets/hero-banner.png" alt="ZenIMG Hero Banner" width="100%" />
</p>

# ZenIMG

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
node skills/zenimg/scripts/svg2png.mjs input.svg output.png --width 1200 --scale 2 --bg "#0f172a"
```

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
│       │   └── presets.md
│       └── scripts/
│           └── svg2png.mjs
├── CHANGELOG.md
├── LICENSE
└── README.md
```

## License

MIT
