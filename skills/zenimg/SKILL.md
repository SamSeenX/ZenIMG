---
name: zenimg
description: Use when generating icons, logos, infographics, architecture diagrams, social/OG thumbnails, headers, or hero graphics as PNG without a native image generation model.
---

# ZenIMG: SVG-to-PNG Asset Generator

## Overview

Generate crisp, production-ready PNG graphics for any project by authoring structured SVG art and rasterizing it locally with `scripts/svg2png.mjs`. No external image-generation API or cloud subscription is required.

## When to Use

**Use for:**
- App icons, favicons, and monochrome/duotone UI badges
- Infographics, comparison charts, timelines, and architecture diagrams
- Social and messaging link preview thumbnails (OpenGraph)
- Geometric, typographic, or editorial headers and hero banners

**Do NOT use for:**
- Photorealistic photography, human portraits, or painterly textures

## Workflow

1. **Pick a preset** from [presets.md](./references/presets.md) (canvas dimensions, safe margins, and target file size).
2. **Choose a visual style** from [styles.md](./references/styles.md):
   - Run `node <skill-dir>/scripts/svg2png.mjs --from-css path/to/tokens.css` first if the workspace has CSS variables to extract exact brand hex colors automatically.
   - If no palette exists, suggest 1 best-fit style plus 2 alternatives to the user before authoring. If the user or project already specifies a style/palette, proceed immediately.
3. **Resolve output folder (always inside `pwd`):**
   - **Never** write user-facing SVGs, previews, or PNGs into `/tmp` or hidden agent scratch folders. Always keep them inside the current working directory (`pwd`) so the user can open them easily.
   - If the user specified an output path, use it. For side-by-side previews or drafts, write inside `./temp/` in `pwd` and clean up `./temp/` after finalizing (unless the user asks to keep the SVGs).
   - For final assets, reuse an existing project folder (`./assets/`, `./public/`, `./static/`) if present, or ask the user whether to save in `./assets/`, `./temp/`, or a custom folder name.
4. **Design the layout** on an explicit grid before writing SVG (see [components.md](./references/components.md) for donut rings, sparklines, multi-line text, and connector math):
   - Follow the chosen style's 4 to 6 color palette (background, surface, primary, accent, ink, muted).
   - Reserve generous outer padding (at least 8% to 12% of the shortest side) so text and icons never clip.
5. **Author clean SVG** following the SVG Hygiene Rules below.
6. **Convert to PNG** using the bundled script (auto-detects `resvg`, `rsvg-convert`, `inkscape`, `magick`, `convert`, or headless Chrome/Edge):
   ```bash
   node <skill-dir>/scripts/svg2png.mjs input.svg output.png --width 1200 --scale 2
   ```
   If `node` is not installed, run `rsvg-convert -w <W> -h <H> -o output.png input.svg` or `magick -background none input.svg -resize <W>x<H>! PNG32:output.png` directly.
7. **Verify the output**:
   - Confirm the JSON output reports `"ok": true` with the expected `width`, `height`, and `bytes`.
   - Open or inspect the generated PNG when visual layout accuracy is critical (complex infographics or hero text).

## SVG Hygiene Rules

- **Always set `viewBox`, `width`, and `height`** on `<svg>` (for example `viewBox="0 0 1200 630" width="1200" height="630"`).
- **Strict XML safety:** Never use HTML named entities like `&bull;`, `&nbsp;`, or `&mdash;`. Use numeric entities (`&#8226;`) or literal UTF-8 characters, and escape `&` as `&amp;`.
- **Portable font stacks:** Prefer system-safe stacks (`system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif` and `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`) so local rasterizers do not fall back to ugly serif defaults.
- **Explicit `text-anchor` and line spacing:** Set `text-anchor="start" | "middle" | "end"` and position multi-line text with explicit `y` offsets or `<tspan dy="...">` rather than relying on CSS flexbox or `<foreignObject>`.
- **Keep `<defs>` clean:** Give every gradient, clipPath, and filter a unique `id` to avoid collisions.
- **Use `@2x` scaling for crispness:** Pass `--scale 2` when rendering UI graphics, headers, or infographics for Retina/HiDPI displays.

## Converter Options

| Flag | Purpose | Example |
| :--- | :--- | :--- |
| `--width N` | Target base width in px (aspect-preserved if `--height` omitted) | `--width 512` |
| `--height N` | Target base height in px | `--height 512` |
| `--scale N` | Multiplier applied to width and height (default `1`) | `--scale 2` |
| `--bg COLOR` | Solid background fill (default transparent) | `--bg "#0f172a"` |
| `--sizes LIST` | Batch-export square PNG sizes (writes `<name>-<size>.png`) | `--sizes 32,180,192,512` |
| `--max-kb N` | Enforce max file size (auto-optimizes if `pngquant`/`oxipng`/`magick` exist) | `--max-kb 300` |
| `--meta` | Include OpenGraph `<meta>` HTML snippet in JSON output | `--meta` |
| `--from-css FILE` | Extract CSS custom properties and hex colors from a stylesheet | `--from-css src/tokens.css` |
| `--doctor` | Check installed renderers, optimizers, and OS setup hints | `--doctor` |
| `--renderer NAME` | Force a specific renderer (`resvg`, `rsvg-convert`, `inkscape`, `magick`, `convert`, `browser`) | `--renderer rsvg-convert` |
