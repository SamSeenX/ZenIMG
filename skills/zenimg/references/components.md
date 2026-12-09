# ZenIMG SVG Component & Math Recipes

Use these tested geometry patterns when building infographics, charts, and diagrams so shapes and text never misalign.

## 1. Donut & Progress Rings
Circumference formula: `C = 2 * pi * r` (for `r="50"`, `C = 314.16`).
Rotate `-90` degrees around `(cx, cy)` so progress starts at 12 o'clock.

```xml
<!-- 75% ring: dashoffset = C * (1 - 0.75) = 78.54 -->
<circle cx="80" cy="80" r="50" fill="none" stroke="#27272a" stroke-width="12" />
<circle cx="80" cy="80" r="50" fill="none" stroke="#22d3ee" stroke-width="12"
  stroke-linecap="round" stroke-dasharray="314.16" stroke-dashoffset="78.54"
  transform="rotate(-90 80 80)" />
```

## 2. Sparklines & Area Charts
Keep `polyline` points inside a padded chart box and close an area polygon cleanly along the baseline.

```xml
<defs>
  <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.35" />
    <stop offset="100%" stop-color="#38bdf8" stop-opacity="0" />
  </linearGradient>
</defs>
<polygon points="40,180 120,140 200,155 280,95 360,110 440,60 440,200 40,200" fill="url(#sparkFill)" />
<polyline points="40,180 120,140 200,155 280,95 360,110 440,60" fill="none" stroke="#38bdf8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
```

## 3. Multi-Line Text Wrapping
SVG `<text>` does not auto-wrap. Target ~32 to 42 characters per line inside cards and advance vertically with `<tspan x="..." dy="1.4em">`.

```xml
<text x="48" y="120" fill="#cbd5e1" font-family="system-ui, sans-serif" font-size="16">
  <tspan x="48" dy="0">First line stays well within the</tspan>
  <tspan x="48" dy="1.45em">card width without overflowing.</tspan>
</text>
```

## 4. Curved & Orthogonal Connector Arrows
Define one `<marker>` in `<defs>` and reuse it across `<line>` and cubic Bezier `<path>` elements.

```xml
<defs>
  <marker id="arrowHead" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
    <path d="M 0 1 L 8 5 L 0 9 z" fill="#22d3ee" />
  </marker>
</defs>
<path d="M 220 160 C 280 160, 280 260, 340 260" fill="none" stroke="#22d3ee" stroke-width="2.5" marker-end="url(#arrowHead)" />
```
