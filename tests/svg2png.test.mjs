import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { parseArgs, parseSvgSize, readPngDimensions, validateSvgXml } from '../skills/zenimg/scripts/svg-utils.mjs';
import { buildMetaSnippet, extractCssTheme } from '../skills/zenimg/scripts/zen-tools.mjs';

const CLI = resolve('skills/zenimg/scripts/svg2png.mjs');
const SAMPLE_SVG = resolve('assets/sample-icon-og.svg');

test('parseArgs parses dimensions, scale, bg, sizes, max-kb, meta, doctor, and from-css', () => {
  const opts = parseArgs(['in.svg', 'out.png', '--width', '512', '--scale', '2', '--bg', '#09090b', '--sizes', '32,180,512', '--max-kb', '300', '--meta']);
  assert.equal(opts.input, 'in.svg');
  assert.equal(opts.output, 'out.png');
  assert.equal(opts.width, 512);
  assert.equal(opts.scale, 2);
  assert.equal(opts.bg, '#09090b');
  assert.deepEqual(opts.sizes, [32, 180, 512]);
  assert.equal(opts.maxKb, 300);
  assert.equal(opts.meta, true);
});

test('validateSvgXml catches invalid HTML entities and unescaped ampersands', () => {
  assert.match(validateSvgXml('<svg><text>A &bull; B</text></svg>'), /Invalid XML named entity "&bull;"/);
  assert.match(validateSvgXml('<svg><text>A & B</text></svg>'), /Unescaped "&"/);
  assert.match(validateSvgXml('<div>not svg</div>'), /Missing <svg>/);
  assert.equal(validateSvgXml('<svg viewBox="0 0 10 10"><text>A &amp; B &#8226;</text></svg>'), null);
});

test('parseSvgSize extracts width/height and viewBox fallbacks', () => {
  assert.deepEqual(parseSvgSize('<svg width="400" height="200" viewBox="0 0 100 50">'), { w: 400, h: 200 });
  assert.deepEqual(parseSvgSize('<svg viewBox="0 0 1280 640">'), { w: 1280, h: 640 });
});

test('buildMetaSnippet uses summary card for compact square OG thumbnails', () => {
  const compact = buildMetaSnippet('/tmp/og.png', 256, 256);
  assert.match(compact, /twitter:card" content="summary"/);
  const banner = buildMetaSnippet('/tmp/hero.png', 1200, 630);
  assert.match(banner, /twitter:card" content="summary_large_image"/);
});

test('CLI --doctor and --from-css return valid diagnostic and theme JSON', () => {
  const doctor = JSON.parse(execFileSync('node', [CLI, '--doctor'], { encoding: 'utf8' }));
  assert.equal(doctor.ok, true);
  assert.ok(Array.isArray(doctor.available) && doctor.available.length > 0);

  const dir = mkdtempSync(join(tmpdir(), 'zenimg-css-'));
  try {
    const cssPath = join(dir, 'tokens.css');
    writeFileSync(cssPath, ':root { --bg: #0f172a; --accent: #38bdf8; --ink: #f8fafc; }', 'utf8');
    const theme = extractCssTheme(cssPath);
    assert.equal(theme.tokens['--bg'], '#0f172a');
    assert.equal(theme.tokens['--accent'], '#38bdf8');
    const cliTheme = JSON.parse(execFileSync('node', [CLI, '--from-css', cssPath], { encoding: 'utf8' }));
    assert.equal(cliTheme.tokenCount, 3);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('CLI fails cleanly with exit code 1 on invalid SVG XML', () => {
  const dir = mkdtempSync(join(tmpdir(), 'zenimg-bad-'));
  try {
    const res = spawnSync('node', [CLI, resolve('README.md'), join(dir, 'bad.png')], { encoding: 'utf8' });
    assert.equal(res.status, 1);
    assert.match(res.stderr, /Invalid SVG XML/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('CLI renders single scaled PNG with --max-kb/--meta and batch --sizes pack', () => {
  const dir = mkdtempSync(join(tmpdir(), 'zenimg-test-'));
  try {
    const singleOut = join(dir, 'single.png');
    const singleJson = JSON.parse(execFileSync('node', [CLI, SAMPLE_SVG, singleOut, '--width', '128', '--scale', '2', '--max-kb', '300', '--meta'], { encoding: 'utf8' }));
    assert.equal(singleJson.ok, true);
    assert.equal(singleJson.width, 256);
    assert.equal(singleJson.height, 256);
    assert.equal(singleJson.withinBudget, true);
    assert.match(singleJson.meta, /twitter:card" content="summary"/);
    assert.deepEqual(readPngDimensions(singleOut), { width: 256, height: 256 });

    const packJson = JSON.parse(execFileSync('node', [CLI, SAMPLE_SVG, join(dir, 'icon.png'), '--sizes', '32,64'], { encoding: 'utf8' }));
    assert.equal(packJson.ok, true);
    assert.equal(packJson.outputs.length, 2);
    assert.equal(existsSync(join(dir, 'icon-32.png')), true);
    assert.equal(existsSync(join(dir, 'icon-64.png')), true);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
