#!/usr/bin/env node
/**
 * ZenIMG SVG-to-PNG Converter
 * Cross-platform, zero-dependency wrapper that cascades through available renderers.
 * Usage: node svg2png.mjs <input.svg> <output.png> [--width N] [--height N] [--scale N] [--bg COLOR] [--sizes 32,180,192,512] [--max-kb N] [--meta] [--renderer NAME]
 */
import { existsSync, mkdirSync, readFileSync, statSync, unlinkSync, writeFileSync } from 'node:fs';
import { basename, dirname, extname, join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import { parseArgs, parseSvgSize, readPngDimensions, validateSvgXml } from './svg-utils.mjs';
import { buildDoctorReport, buildMetaSnippet, enforceMaxKb, extractCssTheme } from './zen-tools.mjs';

function hasCmd(cmd) {
  const checker = process.platform === 'win32' ? 'where' : 'which';
  return spawnSync(checker, [cmd], { stdio: 'ignore' }).status === 0;
}

function findBrowser() {
  const candidates = process.platform === 'darwin'
    ? ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Chromium.app/Contents/MacOS/Chromium', '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge']
    : process.platform === 'win32'
      ? ['chrome.exe', 'msedge.exe', 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe']
      : ['google-chrome', 'chromium', 'chromium-browser', 'microsoft-edge'];
  return candidates.find((c) => (c.includes('/') || c.includes('\\') ? existsSync(c) : hasCmd(c))) || null;
}

function run(cmd, args) {
  const res = spawnSync(cmd, args, { encoding: 'utf8' });
  if (res.status !== 0) throw new Error(res.stderr || `${cmd} exited with ${res.status}`);
}

function renderWithBrowser(bin, inPath, outPath, w, h, bg) {
  const svgRaw = readFileSync(inPath, 'utf8')
    .replace(/<svg\b([^>]*)>/i, (_, attrs) => {
      const cleaned = attrs.replace(/\b(?:width|height)\s*=\s*["'][^"']*["']/gi, '');
      return `<svg${cleaned} width="${w}" height="${h}" style="display:block;width:${w}px;height:${h}px;">`;
    });
  const html = `<!doctype html><html><body style="margin:0;padding:0;background:${bg || 'transparent'};width:${w}px;height:${h}px;overflow:hidden;">${svgRaw}</body></html>`;
  const tmpHtml = `${outPath}.tmp.html`;
  writeFileSync(tmpHtml, html, 'utf8');
  const args = ['--headless', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1', `--window-size=${w},${h}`];
  if (!bg) args.push('--default-background-color=00000000');
  args.push(`--screenshot=${outPath}`, `file://${resolve(tmpHtml)}`);
  try {
    run(bin, args);
  } finally {
    if (existsSync(tmpHtml)) unlinkSync(tmpHtml);
  }
}

function buildRenderers(inPath, outPath, w, h, bg) {
  return [
    { name: 'resvg', available: () => hasCmd('resvg'), fn: () => run('resvg', ['--width', String(w), '--height', String(h), ...(bg ? ['--background', bg] : []), inPath, outPath]) },
    { name: 'rsvg-convert', available: () => hasCmd('rsvg-convert'), fn: () => run('rsvg-convert', ['-w', String(w), '-h', String(h), '-f', 'png', ...(bg ? ['-b', bg] : []), '-o', outPath, inPath]) },
    { name: 'inkscape', available: () => hasCmd('inkscape'), fn: () => run('inkscape', [inPath, '--export-type=png', `--export-filename=${outPath}`, '-w', String(w), '-h', String(h), ...(bg ? [`--export-background=${bg}`] : [])]) },
    { name: 'magick', available: () => hasCmd('magick'), fn: () => run('magick', ['-background', bg || 'none', inPath, '-resize', `${w}x${h}!`, `PNG32:${outPath}`]) },
    { name: 'convert', available: () => process.platform !== 'win32' && hasCmd('convert'), fn: () => run('convert', ['-background', bg || 'none', inPath, '-resize', `${w}x${h}!`, `PNG32:${outPath}`]) },
    { name: 'browser', available: () => Boolean(findBrowser()), fn: () => renderWithBrowser(findBrowser(), inPath, outPath, w, h, bg) },
  ];
}

function renderOne(inPath, outPath, w, h, opts) {
  const all = buildRenderers(inPath, outPath, w, h, opts.bg);
  const selected = opts.renderer ? all.filter((r) => r.name === opts.renderer && r.available()) : all.filter((r) => r.available());
  if (selected.length === 0) {
    console.error('No SVG renderer found. Run --doctor for setup instructions.');
    process.exit(2);
  }
  let used = null;
  let lastErr = null;
  for (const r of selected) {
    try {
      r.fn();
      used = r.name;
      break;
    } catch (err) {
      lastErr = err;
    }
  }
  if (!used) {
    console.error(`All renderers failed. Last error: ${lastErr?.message}`);
    process.exit(3);
  }
  const dims = readPngDimensions(outPath);
  const budget = opts.maxKb ? enforceMaxKb(outPath, opts.maxKb) : null;
  return {
    renderer: used,
    output: outPath,
    width: dims?.width,
    height: dims?.height,
    bytes: budget ? budget.bytes : statSync(outPath).size,
    ...(budget ? { withinBudget: budget.withinBudget, optimizedWith: budget.optimizedWith } : {}),
  };
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.doctor) {
    console.log(JSON.stringify(buildDoctorReport(buildRenderers('', '', 1, 1, null))));
    return;
  }
  if (opts.fromCss) {
    console.log(JSON.stringify(extractCssTheme(resolve(opts.fromCss))));
    return;
  }
  if (!opts.input || !opts.output) {
    console.error('Usage: node svg2png.mjs <input.svg> <output.png> [--width N] [--height N] [--scale N] [--bg COLOR] [--sizes 32,180,192,512] [--max-kb N] [--meta] [--doctor] [--from-css FILE]');
    process.exit(1);
  }
  const inPath = resolve(opts.input);
  const outPath = resolve(opts.output);
  if (!existsSync(inPath)) {
    console.error(`Input not found: ${inPath}`);
    process.exit(1);
  }
  const svgText = readFileSync(inPath, 'utf8');
  const xmlErr = validateSvgXml(svgText);
  if (xmlErr) {
    console.error(`Invalid SVG XML: ${xmlErr}`);
    process.exit(1);
  }
  mkdirSync(dirname(outPath), { recursive: true });

  if (opts.sizes?.length) {
    const ext = extname(outPath) || '.png';
    const stem = join(dirname(outPath), basename(outPath, ext));
    const outputs = opts.sizes.map((size) => renderOne(inPath, `${stem}-${size}${ext}`, size, size, opts));
    console.log(JSON.stringify({ ok: true, renderer: outputs[0].renderer, outputs }));
    return;
  }

  const base = parseSvgSize(svgText);
  const targetW = Math.round((opts.width || (opts.height ? (base.w / base.h) * opts.height : base.w)) * opts.scale);
  const targetH = Math.round((opts.height || (opts.width ? (base.h / base.w) * opts.width : base.h)) * opts.scale);
  const result = renderOne(inPath, outPath, targetW, targetH, opts);
  const meta = opts.meta ? buildMetaSnippet(outPath, result.width, result.height) : null;
  console.log(JSON.stringify({ ok: true, ...result, ...(meta ? { meta } : {}) }));
}

main();
