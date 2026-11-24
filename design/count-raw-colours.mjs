#!/usr/bin/env node
/**
 * Counts colours written straight into the code instead of read from a token.
 * A theme can only reach a colour that reads a token, so this count is the work left.
 *
 *   node design/count-raw-colours.mjs            print the totals and the worst files
 *   node design/count-raw-colours.mjs --check    fail if any file has more raw colours than
 *                                                design/raw-colours.json allows
 *   node design/count-raw-colours.mjs --update   write today's counts to design/raw-colours.json
 *
 * A raw colour is a hex (#fff, #f4f2ef, #0d1f16cc), rgb()/rgba(), hsl()/hsla() or oklch().
 * Comments are skipped. The generated tokens.css files are skipped: they are where the
 * token values live. "Near a token" means every channel is within 2 of a token's value,
 * so pointing it at that token would not change what anyone sees.
 *
 * Zero dependencies. Node 18 or later.
 */
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, dirname, relative, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readTokens } from './read-tokens.mjs';

const design = dirname(fileURLToPath(import.meta.url));
const repo = dirname(design);
const baselinePath = join(design, 'raw-colours.json');
const mode = process.argv.includes('--check') ? 'check' : process.argv.includes('--update') ? 'update' : 'print';

const areas = [
  { name: 'app', root: 'app/src', exts: ['.css', '.ts', '.tsx'] },
  { name: 'prototype', root: 'prototype/src', exts: ['.css', '.js', '.html'] },
];
// Colours that are right to stay as they are. A theme must not change them.
const leaveAlone = [
  [/^app\/src\/index\.css$/, 'the UnifyApps engine owns it: it holds the engine\'s own token values'],
  [/^app\/src\/clavia\/shared\/docxView\//, 'draws a .docx file with the colours the file itself has'],
  [/^prototype\/src\/_deck\.html$/, 'a slide deck page, not a product screen'],
  [/^prototype\/src\/sprite\.html$/, 'icon artwork'],
];
const whyLeftAlone = (path) => leaveAlone.find(([pattern]) => pattern.test(path))?.[1];
const skip = (path) =>
  /\/tokens\.css$/.test(path) || /\.test\.tsx?$/.test(path) || /\/__fixtures__\//.test(path) || /\/node_modules\//.test(path);

const RAW = /#[0-9a-fA-F]{8}\b|#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3,4}\b|\b(?:rgba?|hsla?|oklch)\([^)]*\)/g;

function files(dir, exts) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) return files(full, exts);
    return exts.includes(extname(name)) ? [full] : [];
  });
}

function stripComments(text, ext) {
  const noBlock = text.replace(/\/\*[\s\S]*?\*\//g, '');
  return ext === '.css' ? noBlock : noBlock.replace(/(^|[^:'"\\])\/\/.*$/gm, '$1');
}

function hexToRgb(hex) {
  let h = hex.slice(1);
  if (h.length <= 4) h = [...h].map((c) => c + c).join('');
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
}

const tokens = readTokens();
const tokenRgbs = Object.values(tokens).filter((v) => /^#[0-9a-fA-F]{6}$/.test(v)).map(hexToRgb);
const colourNames = Object.entries(tokens).filter(([, v]) => /^#|^rgba?\(/.test(v)).map(([k]) => k).sort((a, b) => b.length - a.length);
const TOKEN = new RegExp(`var\\(--(?:cv-)?(?:${colourNames.join('|')})\\b`, 'g');
const nearToken = (raw) =>
  /^#/.test(raw) && tokenRgbs.some((t) => hexToRgb(raw).every((c, i) => Math.abs(c - t[i]) <= 2));

const counts = {};
const totals = {};
for (const area of areas) {
  const sum = (totals[area.name] = { raw: 0, near: 0, token: 0, leftAlone: 0 });
  for (const full of files(join(repo, area.root), area.exts)) {
    const path = relative(repo, full);
    if (skip(path)) continue;
    const text = stripComments(readFileSync(full, 'utf8'), extname(full));
    const raws = text.match(RAW) ?? [];
    if (whyLeftAlone(path)) {
      sum.leftAlone += raws.length;
      continue;
    }
    sum.raw += raws.length;
    sum.near += raws.filter(nearToken).length;
    sum.token += (text.match(TOKEN) ?? []).length;
    if (raws.length) counts[path] = raws.length;
  }
}

if (mode === 'update') {
  const sorted = Object.fromEntries(Object.entries(counts).sort(([a], [b]) => a.localeCompare(b)));
  writeFileSync(baselinePath, JSON.stringify(sorted, null, 2) + '\n');
  console.log(`raw colours: wrote ${Object.keys(sorted).length} files to design/raw-colours.json`);
  process.exit(0);
}

if (mode === 'check') {
  const allowed = existsSync(baselinePath) ? JSON.parse(readFileSync(baselinePath, 'utf8')) : {};
  const worse = Object.entries(counts).filter(([path, n]) => n > (allowed[path] ?? 0));
  const better = Object.entries(allowed).filter(([path, n]) => (counts[path] ?? 0) < n);
  if (worse.length) {
    console.error('raw colours: these files have more colours written straight into the code than before.');
    console.error('Use a token instead (var(--cv-…) in the app, var(--…) in the prototype):');
    for (const [path, n] of worse) console.error(`  ${path}: ${n} (allowed ${allowed[path] ?? 0})`);
    process.exit(1);
  }
  if (better.length) {
    console.log(`raw colours: ${better.length} file(s) went down. Run \`node design/count-raw-colours.mjs --update\` to lock that in.`);
  }
  console.log('raw colours: no file went up');
  process.exit(0);
}

for (const [name, t] of Object.entries(totals)) {
  const reach = Math.round((100 * t.token) / (t.token + t.raw));
  console.log(`${name}: ${t.raw} raw colours to move (${t.near} of them near a token), ${t.token} colour token uses, about ${reach}% of the places that set a colour use a token. Left alone on purpose: ${t.leftAlone}.`);
}
console.log('\nleft alone on purpose:');
for (const [pattern, why] of leaveAlone) console.log(`  ${pattern.source.replace(/\\/g, '')}: ${why}`);
console.log('\nmost raw colours:');
for (const [path, n] of Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 12)) console.log(`  ${String(n).padStart(5)}  ${path}`);
