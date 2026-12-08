# ZenIMG Canvas & Layout Presets

Use these proven dimensions and layout rules when authoring SVGs for common project assets.

## 1. Compact Link Preview Thumbnail (OpenGraph / Messaging)
- **Canvas:** `256x256` (1:1 square, compact side-by-side preview standard)
- **Format & Size:** PNG under 300 KB
- **Safe Padding:** `24px` on all sides
- **Design Tips:** Bold central mark or 2-word title, high contrast, minimal fine text (unreadable at thumbnail size). Set `twitter:card` to `summary` in HTML meta tags.

## 2. Large Social Banner Card (When Explicitly Requested)
- **Canvas:** `1200x630`
- **Safe Padding:** `72px` horizontal, `64px` vertical
- **Design Tips:** Left column for title (48px to 64px bold), subtitle (24px), and badge. Right column for geometric illustration or code card.

## 3. App Icon / Favicon Pack
- **Master SVG:** `512x512` (`viewBox="0 0 512 512"`)
- **Export Targets:**
  - `favicon-32.png` (`--width 32 --height 32`)
  - `apple-touch-icon.png` (`--width 180 --height 180`)
  - `icon-192.png` (`--width 192 --height 192`)
  - `icon-512.png` (`--width 512 --height 512`)
- **Design Tips:** Keep shapes thick and recognizable down to 16px. Avoid thin 1px strokes on master icons.

## 4. Hero Banner (Web / README / Docs)
- **Canvas:** `1600x700` or `1280x640` (2:1 GitHub README social/hero ratio)
- **Safe Padding:** `80px`
- **Design Tips:** Use subtle radial glows or dot/grid `<pattern>` backgrounds, a strong headline, 1-line value proposition, and clean vector UI cards.

## 5. Infographic / Architecture Diagram
- **Canvas:** `1200x1600` (vertical infographic) or `1400x800` (horizontal architecture)
- **Safe Padding:** `60px`
- **Design Tips:** Use an explicit grid of rounded cards (`rx="16"`), consistent 2px connector paths with `<marker>` arrowheads, numbered step badges, and generous whitespace between sections.
