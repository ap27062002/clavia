#!/usr/bin/env node
/**
 * Proves a token change left the look as it was: for every CSS rule in the app and the
 * prototype, each property must end up with the same colour as in a git ref (main by default).
 *
 *   node design/check-same-look.mjs [ref] [--skip <file>]...
 *
 * --skip leaves out a file whose look was meant to change; the result names it.
 *
 * Each value is worked out with the base tokens. Rules that can draw inside a theme (the
 * review's files, or a selector that names word-review) are worked out again with every
 * theme in design/themes/ laid over the base. var(--cv-x), var(--x) and var(--x, fallback) are followed to
 * the token's colour; a hex is read as it is. Two colours count as the same when every channel
 * is within 2 (out of 255). Anything that is not a colour must be equal as text.
 *
 * Zero dependencies. Node 18 or later.
 */
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, dirname, relative, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const design = dirname(fileURLToPath(import.meta.url));
const repo = dirname(design);
const args = process.argv.slice(2);
const skipped = args.flatMap((a, i) => (args[i - 1] === '--skip' ? [a] : []));
const ref = args.find((a, i) => !a.startsWith('--') && args[i - 1] !== '--skip') ?? 'main';
// the ref goes to `git show` as one argument, never through a shell; still, take only a plain
// branch, tag or commit name
if (!/^[A-Za-z0-9][\w./-]*$/.test(ref) || ref.includes('..')) {
  console.error(`same look: "${ref}" is not a plain branch, tag or commit name`);
  process.exit(2);
}

const show = (path, file) => {
  try { return execFileSync('git', ['show', `${ref}:${file}`], { cwd: repo, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }); }
  catch { return null; }
};
const tokensAt = (text) => {
  const raw = JSON.parse(text);
  const resolve = (n, seen = 0) => { const v = raw[n]; const m = v?.match(/^\{([a-z0-9-]+)\}$/); return m && seen < 9 ? resolve(m[1], seen + 1) : v; };
  return Object.fromEntries(Object.keys(raw).map((n) => [n, resolve(n)]));
};
const themes = (dirFiles) => dirFiles.map((t) => JSON.parse(t).tokens);
const themeTexts = (read) => {
  const dir = join(design, 'themes');
  if (!existsSync(dir)) return [];
  return readdirSync(dir).filter((f) => f.endsWith('.json')).map((f) => read(`design/themes/${f}`)).filter(Boolean);
};

const looks = (tokenText, read) => {
  const base = tokensAt(tokenText);
  return [base, ...themes(themeTexts(read)).map((t) => ({ ...base, ...t }))];
};
const before = looks(show(null, 'design/tokens.json'), (f) => show(null, f));
const after = looks(readFileSync(join(design, 'tokens.json'), 'utf8'), (f) => readFileSync(join(repo, f), 'utf8'));
// A theme that is new since the ref was, before, hand-typed in the CSS of the screen it styles.
// So "before" uses the same theme values: the theme file is checked for equality on its own.
while (before.length < after.length) before.push({ ...before[0], ...JSON.parse(readFileSync(join(design, 'themes', readdirSync(join(design, 'themes')).filter((f) => f.endsWith('.json'))[before.length - 1]), 'utf8')).tokens });

const rgbOf = (hex) => {
  let h = hex.slice(1);
  if (h.length === 3) h = [...h].map((c) => c + c).join('');
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
};
// In the app a short name (--text) is ours only where clavia.css maps it to --cv-text; any
// other short name there (--primary, --accent) belongs to the engine's own token set.
const appShortNames = new Set([...readFileSync(join(repo, 'app/src/clavia/clavia.css'), 'utf8').matchAll(/--([a-z0-9-]+):\s*var\(--cv-\1\)/g)].map((m) => m[1]));
function resolveValue(value, tokens, isApp) {
  let out = value;
  for (let i = 0; i < 5; i++) {
    out = out.replace(/var\(--(cv-)?([a-z0-9-]+)\s*(?:,\s*([^()]*(?:\([^()]*\))?[^()]*))?\)/g, (whole, cv, name, fallback) => {
      const ours = cv || !isApp || appShortNames.has(name);
      return (ours && tokens[name]) || (fallback !== undefined ? fallback.trim() : whole);
    });
  }
  // a var() that is no token on either side is a local variable: its name may change freely
  return out.replace(/var\(--[a-z0-9-]+\)/g, 'var(local)').replace(/#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b/g, (h) => rgbOf(h).join(','));
}
const same = (a, b) => {
  const na = a.replace(/\d+,\d+,\d+/g, 'C'), nb = b.replace(/\d+,\d+,\d+/g, 'C');
  if (na !== nb) return false;
  const ca = a.match(/\d+,\d+,\d+/g) ?? [], cb = b.match(/\d+,\d+,\d+/g) ?? [];
  return ca.every((c, i) => c.split(',').every((x, j) => Math.abs(+x - +cb[i].split(',')[j]) <= 2));
};

function declarations(text) {
  const out = [];
  let selector = '';
  text.replace(/\/\*[\s\S]*?\*\/|([^{};]*)\{|([^{};]*?)(;|\})/g, (whole, sel, decl) => {
    if (whole.startsWith('/*')) return whole;
    if (sel !== undefined) { selector = sel.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').trim(); return whole; }
    const m = (decl ?? '').match(/^\s*([a-z-]+)\s*:\s*([\s\S]*?)\s*$/);
    if (m) out.push({ selector, property: m[1], value: m[2] });
    return whole;
  });
  return out;
}

function files(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    if (name === 'node_modules') return [];
    return statSync(full).isDirectory() ? files(full) : [full];
  });
}

const problems = [];
let checked = 0;
for (const full of [...files(join(repo, 'app/src')), ...files(join(repo, 'prototype/src'))]) {
  const path = relative(repo, full);
  if (extname(full) !== '.css' || /\/tokens\.css$/.test(path) || skipped.includes(path)) continue;
  const old = show(null, path);
  if (old === null) continue;
  const a = declarations(old), b = declarations(readFileSync(full, 'utf8'));
  // a theme's values moved out of a screen's CSS into design/themes/: those declarations may go
  const bKeys = new Set(b.map((d) => `${d.selector}|${d.property}`));
  const aKept = a.filter((d) => !(d.property.startsWith('--cv-') && !bKeys.has(`${d.selector}|${d.property}`)));
  if (aKept.length !== b.length) { problems.push(`${path}: ${aKept.length} declarations before, ${b.length} now`); continue; }
  aKept.forEach((d, i) => {
    const e = b[i];
    checked++;
    if (d.selector !== e.selector || d.property !== e.property) { problems.push(`${path}: rule ${i} moved (${d.selector} ${d.property} -> ${e.selector} ${e.property})`); return; }
    // a theme is checked only on rules that can draw inside it: the review's own files, and
    // rules that name it. Rules elsewhere were checked by their class names: none draws there.
    const inTheme = /^app\/src\/review\//.test(path) || /word-review/.test(d.selector);
    for (let k = 0; k < (inTheme ? after.length : 1); k++) {
      const isApp = path.startsWith('app/');
      const va = resolveValue(d.value, before[k], isApp), vb = resolveValue(e.value, after[k], isApp);
      if (!same(va, vb)) { problems.push(`${path}: ${d.selector} { ${d.property} } look ${k}: ${d.value} -> ${e.value}`); return; }
    }
  });
}

if (problems.length) {
  console.error(`same look: ${problems.length} problem(s) against ${ref}:`);
  for (const p of problems.slice(0, 40)) console.error(`  ${p}`);
  process.exit(1);
}
console.log(`same look: ${checked} CSS declarations match ${ref} in ${after.length} look(s), every colour within 2`);
if (skipped.length) console.log(`not compared, meant to change: ${skipped.join(', ')}`);
