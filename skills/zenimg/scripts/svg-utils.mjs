/**
 * Shared argument, XML hygiene, SVG sizing, and PNG header utilities for ZenIMG.
 */
import { readFileSync } from 'node:fs';

const XML_ENTITIES = new Set(['amp', 'lt', 'gt', 'quot', 'apos']);

export function parseArgs(argv) {
  const opts = {
    input: null,
    output: null,
    width: null,
    height: null,
    scale: 1,
    bg: null,
    renderer: null,
    sizes: null,
    maxKb: null,
    meta: false,
    doctor: false,
    fromCss: null,
  };
  const positional = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--width' && argv[i + 1]) opts.width = Number(argv[++i]);
    else if (a === '--height' && argv[i + 1]) opts.height = Number(argv[++i]);
    else if (a === '--scale' && argv[i + 1]) opts.scale = Number(argv[++i]);
    else if (a === '--bg' && argv[i + 1]) opts.bg = argv[++i];
    else if (a === '--renderer' && argv[i + 1]) opts.renderer = argv[++i];
    else if (a === '--max-kb' && argv[i + 1]) opts.maxKb = Number(argv[++i]);
    else if (a === '--from-css' && argv[i + 1]) opts.fromCss = argv[++i];
    else if (a === '--meta') opts.meta = true;
    else if (a === '--doctor') opts.doctor = true;
    else if (a === '--sizes' && argv[i + 1]) {
      opts.sizes = argv[++i].split(',').map((s) => Number(s.trim())).filter((n) => Number.isFinite(n) && n > 0);
    } else if (!a.startsWith('-')) {
      positional.push(a);
    }
  }
  [opts.input, opts.output] = positional;
  return opts;
}

export function validateSvgXml(svgText) {
  if (!/<svg\b/i.test(svgText)) {
    return 'Missing <svg> root element.';
  }
  const namedEntities = [...svgText.matchAll(/&([a-zA-Z][a-zA-Z0-9]*);/g)];
  for (const m of namedEntities) {
    if (!XML_ENTITIES.has(m[1])) {
      return `Invalid XML named entity "&${m[1]};". Replace with "&amp;", a numeric entity (e.g. "&#8226;"), or UTF-8 text.`;
    }
  }
  const bareAmp = svgText.match(/&(?!(?:[a-zA-Z][a-zA-Z0-9]*;|#\d+;|#x[0-9a-fA-F]+;))/);
  if (bareAmp) {
    return 'Unescaped "&" found in SVG. Replace bare "&" with "&amp;".';
  }
  return null;
}

export function parseSvgSize(svgText) {
  const vb = svgText.match(/viewBox\s*=\s*["']\s*[\d.-]+\s+[\d.-]+\s+([\d.]+)\s+([\d.]+)\s*["']/i);
  const wAttr = svgText.match(/<svg[^>]*\bwidth\s*=\s*["']([\d.]+)(?:px)?["']/i);
  const hAttr = svgText.match(/<svg[^>]*\bheight\s*=\s*["']([\d.]+)(?:px)?["']/i);
  const w = wAttr ? Number(wAttr[1]) : vb ? Number(vb[1]) : 1024;
  const h = hAttr ? Number(hAttr[1]) : vb ? Number(vb[2]) : 1024;
  return { w, h };
}

export function readPngDimensions(pngPath) {
  const buf = readFileSync(pngPath);
  if (buf.length < 24 || buf.toString('ascii', 1, 4) !== 'PNG') return null;
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}
