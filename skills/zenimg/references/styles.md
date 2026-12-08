# ZenIMG Visual Styles

Pick a style that matches the project's existing design tokens or brand personality. Never default to generic dark-blue gradients unless **Dark Graphite** or **Midnight Aurora** is the best fit.

## Style Selection Rule for Agents
1. **Check project context first:** Look for `tokens.css`, `tailwind.config.*`, `package.json`, or `README.md` to detect existing brand colors and tone.
2. **Recommend before generating (when open-ended):** If no palette exists, suggest 1 best-fit style plus 2 alternatives from the list below and let the user pick.
3. **Proceed immediately when clear:** If the user names a style, supplies hex colors, or asks for quick batch icons, generate right away.

---

## 1. Calm Paper
- **Best for:** Note apps, reading tools, editorial blogs, personal portfolios
- **Palette:** Canvas `#F5F0E6`, Surface `#EDE6D8`, Border `#D6CFC2`, Ink `#1C1917`, Muted `#78716C`, Accent `#B45309` (warm ochre) and `#4D7C0F` (sage)
- **Typography:** Editorial serif (`Georgia, 'Times New Roman', serif`) for display with hairline rules, clean sans for body
- **Geometry:** Warm paper tone, subtle vertical book-margin rule, double-hairline or soft `rx="8"` card frames, zero glow

## 2. Dark Graphite
- **Best for:** Developer tools, SaaS dashboards, analytics, dark-mode UIs
- **Palette:** Canvas `#111315`, Surface `#1A1D21`, Border `#2A2F36`, Ink `#F3F4F6`, Muted `#9CA3AF`, Accent `#38BDF8` (cyan) or `#F59E0B` (amber)
- **Typography:** Clean geometric sans (`system-ui, -apple-system, sans-serif`) + monospace labels
- **Geometry:** `1.5px` hairline borders, `rx="14"`, subtle dot or 32px grid background

## 3. Cozy Pastel
- **Best for:** Consumer apps, wellness, education, lifestyle, friendly onboarding
- **Palette:** Canvas `#FFFDF9`, Surfaces `#EDE9FE` / `#DCFCE7` / `#FFEDD5`, Border `#E9D5FF`, Ink `#4A3728`, Muted `#8C7A6B`, Accents `#C4B5FD` (lavender), `#6EE7B7` (mint), `#FDBA74` (peach)
- **Typography:** Rounded friendly sans, warm cocoa ink
- **Geometry:** Generous `rx="28"` pill shapes, soft multi-pastel overlapping background blobs, gentle low-contrast fills

## 4. Dev Terminal
- **Best for:** CLI tools, infrastructure, DevOps, open-source READMEs
- **Palette:** Canvas `#0A0E14`, Surface `#111827`, Border `#1F2937`, Ink `#E5E7EB`, Muted `#6B7280`, Accent `#34D399` (phosphor green) + `#FBBF24` (amber)
- **Typography:** Monospace-first (`ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`)
- **Geometry:** Sharp `rx="6"` to `rx="8"` corners, `$ ` prompt prefixes, status pills

## 5. Swiss Bold
- **Best for:** Posters, launch announcements, marketing heroes, typography-led cards
- **Palette:** Canvas `#FFFFFF`, Color Block `#E11D48` (crimson) or `#2563EB`, Surface `#F4F4F5`, Border `#09090B`, Ink `#09090B`, Muted `#52525B`
- **Typography:** Oversized uppercase tight-tracked sans-serif headlines, asymmetric grid
- **Geometry:** Sharp `rx="0"` corners, heavy geometric color blocks, thick `2px-3px` structural rules, zero gradients

## 6. Technical Blueprint
- **Best for:** System architecture, hardware/CAD docs, engineering deep-dives
- **Palette:** Canvas `#0B1F3A`, Surface `#102A4C`, Border `#38BDF8` (at 50% opacity), Ink `#F0F9FF`, Muted `#93C5FD`, Accent `#7DD3FC`
- **Typography:** Monospace callouts and dimension labels
- **Geometry:** Fine `20px` grid lines (`stroke-opacity="0.18"`), dashed connector lines (`stroke-dasharray="5,4"`), `rx="4"`

## 7. Neo-Brutalist
- **Best for:** Indie tools, hackathons, creative apps, bold product launches
- **Palette:** Canvas `#FEF9C3` (warm yellow) or `#FAF9F6`, Surface `#FFFFFF`, Border `#111111`, Ink `#111111`, Muted `#4B5563`, Accents `#FB7185` / `#38BDF8` / `#A3E635`
- **Typography:** Heavy bold sans (`font-weight="800"`), uppercase badges
- **Geometry:** Thick `3px` `#111111` strokes, hard unblurred offset shadow (`rect` shifted `+6px, +6px` in `#111111`), `rx="8"`

## 8. Clean Fintech / B2B
- **Best for:** Enterprise SaaS, finance, health, trust-focused landing pages
- **Palette:** Canvas `#FFFFFF`, Surface `#F8FAFC`, Border `#E2E8F0`, Ink `#0F172A`, Muted `#64748B`, Accent `#2563EB` (trust blue) + `#059669` (emerald)
- **Typography:** Crisp sans-serif with clear hierarchy and tabular numbers
- **Geometry:** `1px` subtle borders, `rx="12"`, structured data cards and clean progress bars

## 9. Midnight Aurora
- **Best for:** AI products, modern SaaS hero banners, dark-mode showcase cards
- **Palette:** Canvas `#09090B`, Surface `#18181B` (`fill-opacity="0.75"`), Border `#3F3F46`, Ink `#FAFAFA`, Muted `#A1A1AA`, Accents `#A855F7` (violet) + `#22D3EE` (cyan)
- **Typography:** Clean modern sans, subtle letter-spacing on uppercase eyebrows
- **Geometry:** Soft multi-stop radial glows in background, `rx="16"` translucent cards with bright `1px` edge strokes
