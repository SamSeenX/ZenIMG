#!/usr/bin/env node
/**
 * ZenIMG SVG-to-PNG Converter
 * Cross-platform, zero-dependency wrapper that cascades through available renderers.
 * Usage: node svg2png.mjs <input.svg> <output.png> [--width N] [--height N] [--scale N] [--bg COLOR] [--renderer NAME]
 */
import { existsSync, mkdirSync, readFileSync, statSync, unlinkSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';

function parseArgs(argv) {
  const opts = { input: null, output: null, width: null, height: null, scale: 1, bg: null, renderer: null };
  const positional = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--width' && argv[i + 1]) opts.width = Number(argv[++i]);
    else if (a === '--height' && argv[i + 1]) opts.height = Number(argv[++i]);
    else if (a === '--scale' && argv[i + 1]) opts.scale = Number(argv[++i]);
    else if (a === '--bg' && argv[i + 1]) opts.bg = argv[++i];
    else if (a === '--renderer' && argv[i + 1]) opts.renderer = argv[++i];
    else if (!a.startsWith('-')) positional.push(a);
  }
  [opts.input, opts.output] = positional;
  return opts;
}

function parseSvgSize(svgText) {
  const vb = svgText.match(/viewBox\s*=\s*["']\s*[\d.-]+\s+[\d.-]+\s+([\d.]+)\s+([\d.]+)\s*["']/i);
  const wAttr = svgText.match(/<svg[^>]*\bwidth\s*=\s*["']([\d.]+)(?:px)?["']/i);
  const hAttr = svgText.match(/<svg[^>]*\bheight\s*=\s*["']([\d.]+)(?:px)?["']/i);
  const w = wAttr ? Number(wAttr[1]) : vb ? Number(vb[1]) : 1024;
  const h = hAttr ? Number(hAttr[1]) : vb ? Number(vb[2]) : 1024;
  return { w, h };
}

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

function renderWithResvg(inPath, outPath, w, h, bg) {
  const args = ['--width', String(w), '--height', String(h)];
  if (bg) args.push('--background', bg);
  args.push(inPath, outPath);
  run('resvg', args);
}

function renderWithRsvg(inPath, outPath, w, h, bg) {
  const args = ['-w', String(w), '-h', String(h), '-f', 'png'];
  if (bg) args.push('-b', bg);
  args.push('-o', outPath, inPath);
  run('rsvg-convert', args);
}

function renderWithInkscape(inPath, outPath, w, h, bg) {
  const args = [inPath, '--export-type=png', `--export-filename=${outPath}`, `-w`, String(w), `-h`, String(h)];
  if (bg) args.push(`--export-background=${bg}`);
  run('inkscape', args);
}

function renderWithMagick(cmd, inPath, outPath, w, h, bg) {
  const args = ['-background', bg || 'none', inPath, '-resize', `${w}x${h}!`, `PNG32:${outPath}`];
  run(cmd, args);
}

function renderWithBrowser(bin, inPath, outPath, w, h, bg) {
  const svgRaw = readFileSync(inPath, 'utf8');
  const html = `<!doctype html><html><body style="margin:0;padding:0;background:${bg || 'transparent'};width:${w}px;height:${h}px;overflow:hidden;display:flex;align-items:center;justify-content:center;">${svgRaw}</body></html>`;
  const tmpHtml = `${outPath}.tmp.html`;
  writeFileSync(tmpHtml, html, 'utf8');
  try {
    run(bin, ['--headless', '--disable-gpu', `--window-size=${w},${h}`, `--screenshot=${outPath}`, `file://${resolve(tmpHtml)}`]);
  } finally {
    if (existsSync(tmpHtml)) unlinkSync(tmpHtml);
  }
}

function readPngDimensions(pngPath) {
  const buf = readFileSync(pngPath);
  if (buf.length < 24 || buf.toString('ascii', 1, 4) !== 'PNG') return null;
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (!opts.input || !opts.output) {
    console.error('Usage: node svg2png.mjs <input.svg> <output.png> [--width N] [--height N] [--scale N] [--bg COLOR] [--renderer NAME]');
    process.exit(1);
  }
  const inPath = resolve(opts.input);
  const outPath = resolve(opts.output);
  if (!existsSync(inPath)) {
    console.error(`Input not found: ${inPath}`);
    process.exit(1);
  }
  mkdirSync(dirname(outPath), { recursive: true });
  const base = parseSvgSize(readFileSync(inPath, 'utf8'));
  const targetW = Math.round((opts.width || (opts.height ? (base.w / base.h) * opts.height : base.w)) * opts.scale);
  const targetH = Math.round((opts.height || (opts.width ? (base.h / base.w) * opts.width : base.h)) * opts.scale);

  const renderers = [
    { name: 'resvg', available: () => hasCmd('resvg'), fn: () => renderWithResvg(inPath, outPath, targetW, targetH, opts.bg) },
    { name: 'rsvg-convert', available: () => hasCmd('rsvg-convert'), fn: () => renderWithRsvg(inPath, outPath, targetW, targetH, opts.bg) },
    { name: 'inkscape', available: () => hasCmd('inkscape'), fn: () => renderWithInkscape(inPath, outPath, targetW, targetH, opts.bg) },
    { name: 'magick', available: () => hasCmd('magick'), fn: () => renderWithMagick('magick', inPath, outPath, targetW, targetH, opts.bg) },
    { name: 'convert', available: () => process.platform !== 'win32' && hasCmd('convert'), fn: () => renderWithMagick('convert', inPath, outPath, targetW, targetH, opts.bg) },
    { name: 'browser', available: () => Boolean(findBrowser()), fn: () => renderWithBrowser(findBrowser(), inPath, outPath, targetW, targetH, opts.bg) },
  ];

  const selected = opts.renderer
    ? renderers.filter((r) => r.name === opts.renderer && r.available())
    : renderers.filter((r) => r.available());

  if (selected.length === 0) {
    console.error('No SVG renderer found. Install one of: resvg, librsvg (rsvg-convert), inkscape, imagemagick, or Chrome/Edge.');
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
  const bytes = statSync(outPath).size;
  console.log(JSON.stringify({ ok: true, renderer: used, output: outPath, width: dims?.width, height: dims?.height, bytes }));
}

main();
