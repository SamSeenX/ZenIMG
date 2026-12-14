/**
 * Interactive 9 Visual Styles Showcase Controller
 * Switches between the 9 built-in ZenIMG presets and updates the preview PNG, palette, and metadata.
 */

const ZEN_STYLES = [
  {
    id: 'calm-paper',
    name: 'Calm Paper',
    bestFor: 'Note apps, reading tools, editorial blogs, personal portfolios',
    spec: 'Editorial serif display with hairline rules, warm paper tone, and zero glow.',
    palette: ['#F5F0E6', '#EDE6D8', '#1C1917', '#B45309', '#4D7C0F']
  },
  {
    id: 'dark-graphite',
    name: 'Dark Graphite',
    bestFor: 'Developer tools, SaaS dashboards, analytics, dark-mode UIs',
    spec: '1.5px hairline borders, rx="14" cards, and a subtle 32px dot or grid background.',
    palette: ['#111315', '#1A1D21', '#F3F4F6', '#38BDF8', '#F59E0B']
  },
  {
    id: 'cozy-pastel',
    name: 'Cozy Pastel',
    bestFor: 'Consumer apps, wellness, education, lifestyle, friendly onboarding',
    spec: 'Generous rx="28" pill shapes, soft overlapping pastel blobs, and warm cocoa ink.',
    palette: ['#FFFDF9', '#EDE9FE', '#4A3728', '#6EE7B7', '#FDBA74']
  },
  {
    id: 'dev-terminal',
    name: 'Dev Terminal',
    bestFor: 'CLI tools, infrastructure, DevOps, open-source READMEs',
    spec: 'Monospace-first typography, sharp rx="6" corners, $ prompt prefixes, and status pills.',
    palette: ['#0A0E14', '#111827', '#E5E7EB', '#34D399', '#FBBF24']
  },
  {
    id: 'swiss-bold',
    name: 'Swiss Bold',
    bestFor: 'Posters, launch announcements, marketing heroes, typography-led cards',
    spec: 'Oversized uppercase tight-tracked headlines, sharp rx="0" corners, and zero gradients.',
    palette: ['#FFFFFF', '#F4F4F5', '#09090B', '#E11D48', '#2563EB']
  },
  {
    id: 'technical-blueprint',
    name: 'Technical Blueprint',
    bestFor: 'System architecture, hardware/CAD docs, engineering deep-dives',
    spec: 'Fine 20px grid lines, dashed connector paths, monospace callouts, and rx="4" frames.',
    palette: ['#0B1F3A', '#102A4C', '#F0F9FF', '#38BDF8', '#7DD3FC']
  },
  {
    id: 'neo-brutalist',
    name: 'Neo-Brutalist',
    bestFor: 'Indie tools, hackathons, creative apps, bold product launches',
    spec: 'Thick 3px #111111 strokes, hard unblurred +6px offset shadows, and heavy bold sans.',
    palette: ['#FEF9C3', '#FFFFFF', '#111111', '#FB7185', '#A3E635']
  },
  {
    id: 'clean-fintech',
    name: 'Clean Fintech',
    bestFor: 'Enterprise SaaS, finance, health, trust-focused landing pages',
    spec: 'Crisp sans-serif with tabular numbers, 1px subtle borders, and structured rx="12" cards.',
    palette: ['#FFFFFF', '#F8FAFC', '#0F172A', '#2563EB', '#059669']
  },
  {
    id: 'midnight-aurora',
    name: 'Midnight Aurora',
    bestFor: 'AI products, modern SaaS hero banners, dark-mode showcase cards',
    spec: 'Soft multi-stop radial glows behind rx="16" translucent cards with 1px edge strokes.',
    palette: ['#09090B', '#18181B', '#FAFAFA', '#A855F7', '#22D3EE']
  }
];

function renderStyleDetails(style, els) {
  els.img.src = `/assets/styles/${style.id}.png`;
  els.img.alt = `${style.name} visual style comparison card generated with ZenIMG`;
  els.title.textContent = style.name;
  els.bestFor.textContent = `Best for: ${style.bestFor}`;
  els.spec.textContent = style.spec;

  els.palette.replaceChildren();
  style.palette.forEach((hex) => {
    const chip = document.createElement('span');
    chip.className = 'palette-chip';

    const swatch = document.createElement('span');
    swatch.className = 'palette-swatch';
    swatch.style.backgroundColor = hex;

    const label = document.createElement('span');
    label.textContent = hex;

    chip.append(swatch, label);
    els.palette.appendChild(chip);
  });
}

export function initStylesShowcase() {
  const tabsContainer = document.getElementById('styles-tabs');
  const img = document.getElementById('style-preview-img');
  const title = document.getElementById('style-preview-title');
  const bestFor = document.getElementById('style-preview-best');
  const spec = document.getElementById('style-preview-spec');
  const palette = document.getElementById('style-preview-palette');

  if (!tabsContainer || !img || !title || !bestFor || !spec || !palette) return;

  const els = { img, title, bestFor, spec, palette };
  const buttons = [];

  ZEN_STYLES.forEach((style, index) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'style-tab-btn';
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', index === 0 ? 'true' : 'false');

    const dot = document.createElement('span');
    dot.className = 'style-tab-dot';
    dot.style.backgroundColor = style.palette[3];

    const text = document.createElement('span');
    text.textContent = style.name;

    btn.append(dot, text);
    btn.addEventListener('click', () => {
      buttons.forEach((b) => b.setAttribute('aria-selected', 'false'));
      btn.setAttribute('aria-selected', 'true');
      renderStyleDetails(style, els);
    });

    buttons.push(btn);
    tabsContainer.appendChild(btn);
  });

  renderStyleDetails(ZEN_STYLES[0], els);
}
