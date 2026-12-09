/**
 * Diagnostic, size optimization, HTML meta snippet, and CSS theme extraction helpers.
 */
import { existsSync, readFileSync, statSync } from 'node:fs';
import { basename } from 'node:path';
import { spawnSync } from 'node:child_process';

function hasCmd(cmd) {
  const checker = process.platform === 'win32' ? 'where' : 'which';
  return spawnSync(checker, [cmd], { stdio: 'ignore' }).status === 0;
}

export function buildDoctorReport(renderers) {
  const available = renderers.filter((r) => r.available()).map((r) => r.name);
  const missing = renderers.filter((r) => !r.available()).map((r) => r.name);
  const installHints = {
    darwin: 'brew install resvg librsvg',
    linux: 'sudo apt install librsvg2-bin',
    win32: 'winget install RazrFalcon.resvg',
  };
  return {
    ok: available.length > 0,
    platform: process.platform,
    node: process.version,
    available,
    missing,
    optimizers: ['oxipng', 'pngquant', 'magick'].filter((c) => hasCmd(c)),
    installHint: available.length ? null : (installHints[process.platform] || 'Install resvg, librsvg, inkscape, or Chrome/Edge'),
  };
}

export function enforceMaxKb(pngPath, maxKb) {
  const maxBytes = maxKb * 1024;
  let bytes = statSync(pngPath).size;
  if (bytes <= maxBytes) return { withinBudget: true, optimizedWith: null, bytes };

  const optimizers = [
    { name: 'pngquant', cmd: 'pngquant', args: ['--force', '--ext', '.png', '--quality=70-95', pngPath] },
    { name: 'oxipng', cmd: 'oxipng', args: ['-o', '4', '--strip', 'safe', pngPath] },
    { name: 'magick', cmd: 'magick', args: [pngPath, '-strip', '-colors', '256', `PNG8:${pngPath}`] },
  ];
  let optimizedWith = null;
  for (const opt of optimizers) {
    if (!hasCmd(opt.cmd)) continue;
    const res = spawnSync(opt.cmd, opt.args, { stdio: 'ignore' });
    if (res.status === 0) {
      optimizedWith = opt.name;
      bytes = statSync(pngPath).size;
      if (bytes <= maxBytes) break;
    }
  }
  return { withinBudget: bytes <= maxBytes, optimizedWith, bytes, maxBytes };
}

export function buildMetaSnippet(outPath, width, height) {
  const file = basename(outPath);
  if (width && height && width === height && width <= 299) {
    return [
      `<meta property="og:image" content="/${file}" />`,
      `<meta property="og:image:width" content="${width}" />`,
      `<meta property="og:image:height" content="${height}" />`,
      `<meta name="twitter:card" content="summary" />`,
    ].join('\n');
  }
  return [
    `<meta property="og:image" content="/${file}" />`,
    ...(width ? [`<meta property="og:image:width" content="${width}" />`] : []),
    ...(height ? [`<meta property="og:image:height" content="${height}" />`] : []),
    `<meta name="twitter:card" content="summary_large_image" />`,
  ].join('\n');
}

export function extractCssTheme(cssPath) {
  if (!existsSync(cssPath)) {
    throw new Error(`CSS file not found: ${cssPath}`);
  }
  const css = readFileSync(cssPath, 'utf8');
  const tokens = {};
  for (const m of css.matchAll(/(--[a-zA-Z0-9_-]+)\s*:\s*([^;}{]+);/g)) {
    const val = m[2].trim();
    if (/^#[0-9a-fA-F]{3,8}\b|^rgba?\(|^hsla?\(/i.test(val)) {
      tokens[m[1]] = val;
    }
  }
  const hexMatches = [...new Set((css.match(/#[0-9a-fA-F]{3,8}\b/g) || []).map((h) => h.toLowerCase()))];
  return { ok: true, source: cssPath, tokenCount: Object.keys(tokens).length, tokens, hexColors: hexMatches.slice(0, 12) };
}
