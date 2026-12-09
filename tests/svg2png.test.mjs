import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { parseArgs, parseSvgSize, readPngDimensions, validateSvgXml } from '../skills/zenimg/scripts/svg-utils.mjs';

const CLI = resolve('skills/zenimg/scripts/svg2png.mjs');
const SAMPLE_SVG = resolve('assets/sample-icon-og.svg');

test('parseArgs parses dimensions, scale, bg, and sizes', () => {
  const opts = parseArgs(['in.svg', 'out.png', '--width', '512', '--scale', '2', '--bg', '#09090b', '--sizes', '32,180,512']);
  assert.equal(opts.input, 'in.svg');
  assert.equal(opts.output, 'out.png');
  assert.equal(opts.width, 512);
  assert.equal(opts.scale, 2);
  assert.equal(opts.bg, '#09090b');
  assert.deepEqual(opts.sizes, [32, 180, 512]);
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

test('CLI fails cleanly with exit code 1 on invalid SVG XML', () => {
  const dir = mkdtempSync(join(tmpdir(), 'zenimg-test-'));
  try {
    const res = spawnSync('node', [CLI, resolve('README.md'), join(dir, 'bad.png')], { encoding: 'utf8' });
    assert.equal(res.status, 1);
    assert.match(res.stderr, /Invalid SVG XML/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('CLI renders single scaled PNG and batch --sizes pack', () => {
  const dir = mkdtempSync(join(tmpdir(), 'zenimg-test-'));
  try {
    const singleOut = join(dir, 'single.png');
    const singleJson = JSON.parse(execFileSync('node', [CLI, SAMPLE_SVG, singleOut, '--width', '128', '--scale', '2'], { encoding: 'utf8' }));
    assert.equal(singleJson.ok, true);
    assert.equal(singleJson.width, 256);
    assert.equal(singleJson.height, 256);
    assert.deepEqual(readPngDimensions(singleOut), { width: 256, height: 256 });

    const packJson = JSON.parse(execFileSync('node', [CLI, SAMPLE_SVG, join(dir, 'icon.png'), '--sizes', '32,64'], { encoding: 'utf8' }));
    assert.equal(packJson.ok, true);
    assert.equal(packJson.outputs.length, 2);
    assert.equal(existsSync(join(dir, 'icon-32.png')), true);
    assert.equal(existsSync(join(dir, 'icon-64.png')), true);
    assert.deepEqual(readPngDimensions(join(dir, 'icon-32.png')), { width: 32, height: 32 });
    assert.deepEqual(readPngDimensions(join(dir, 'icon-64.png')), { width: 64, height: 64 });
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
