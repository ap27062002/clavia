#!/usr/bin/env node
/**
 * Moves code off the tokens that do several jobs and onto the token for the job.
 * The old names stay in design/tokens.json as aliases, so nothing else breaks.
 *
 *   node design/use-job-tokens.mjs           dry run: print what it would do
 *   node design/use-job-tokens.mjs --write   change the files
 *
 * The CSS property and the selector say the job:
 *   gold     an outline, border or shadow in a :focus rule -> focus-ring
 *            text in a link rule (a, *link*) -> link
 *            anything else -> accent (gold is an alias of accent)
 *   tint     a fill in a hover, active, focus, open, selected or on rule -> hover
 *            anywhere else it stays tint: that job is not clear yet
 *   rail-bg  a fill outside the rail and the brand areas -> primary (the dark button and checked box)
 *   sand     text outside the rail and the brand areas -> on-primary (the words on that dark fill)
 *
 * The app's CSS writes --cv- names (set on :root); its short names exist only inside .cv-app
 * and only for the old tokens. The prototype writes short names. In the app's TSX, --cv-gold
 * becomes --cv-accent, and a rail-bg fill outside the rail becomes --cv-primary.
 *
 * Zero dependencies. Node 18 or later.
 */
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, dirname, relative, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const design = dirname(fileURLToPath(import.meta.url));
const repo = dirname(design);
const write = process.argv.includes('--write');

const isStateRule = (s) => /:(hover|active|focus-visible|focus)|\[aria-(expanded|selected|pressed|checked)="true"\]|\[data-(on|open|active)\]|\.is-(on|active|open|selected)\b/.test(s);
const isFocusRule = (s) => /:focus/.test(s);
const isLinkRule = (s) => /(^|[\s,>+~(])a(\b|$)|link/.test(s);
const isRailRule = (s) => /\brail\b|\.rail[-_]/.test(s);
// brand areas wear the rail's dark green and sand on purpose: the logo, the sign-in panels, the deck cover
const isBrandRule = (s) => /(^|[\s,>])\.(brand|lg-brand|slide-cover|wsi)(?![\w-])/.test(s);
const isFill = (p) => /^background(-color)?$/.test(p);
const isText = (p) => /^(color|fill|stroke|caret-color|text-decoration-color)$/.test(p);
const isEdge = (p) => /^(outline|border|box-shadow)/.test(p);

function jobFor(old, property, selector) {
  if (old === 'gold') {
    if (isEdge(property) && isFocusRule(selector)) return 'focus-ring';
    if (isText(property) && isLinkRule(selector)) return 'link';
    return 'accent';
  }
  if (old === 'tint') return isFill(property) && isStateRule(selector) ? 'hover' : null;
  if (old === 'rail-bg') return isFill(property) && !isRailRule(selector) && !isBrandRule(selector) ? 'primary' : null;
  if (old === 'sand') return isText(property) && !isRailRule(selector) && !isBrandRule(selector) ? 'on-primary' : null;
  return null;
}

function files(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    if (name === 'node_modules') return [];
    return statSync(full).isDirectory() ? files(full) : [full];
  });
}

const counts = {};
const byFile = {};
const note = (path, from, to) => {
  counts[`${from} -> ${to}`] = (counts[`${from} -> ${to}`] ?? 0) + 1;
  byFile[path] = (byFile[path] ?? 0) + 1;
};

function moveCss(text, path, prefix) {
  let selector = '';
  return text.replace(/\/\*[\s\S]*?\*\/|([^{};]*)\{|([^{};]*?)(;|\})/g, (whole, sel, decl, end) => {
    if (whole.startsWith('/*')) return whole;
    if (sel !== undefined) { selector = sel.replace(/\/\*[\s\S]*?\*\//g, '').trim(); return whole; }
    const m = decl.match(/^(\s*)([a-z-]+)(\s*:\s*)([\s\S]*)$/);
    if (!m || m[2].startsWith('--')) return whole;
    const [, lead, property, colon, value] = m;
    const newValue = value.replace(/var\(--(?:cv-)?(gold|tint|rail-bg|sand)\)/g, (ref, old) => {
      const job = jobFor(old, property, selector);
      if (!job) return ref;
      note(path, old, job);
      return `var(--${prefix}${job})`;
    });
    return `${lead}${property}${colon}${newValue}${end}`;
  });
}

function moveTsx(text, path) {
  return text
    .replace(/var\(--cv-gold\)/g, () => { note(path, 'gold', 'accent'); return 'var(--cv-accent)'; })
    .replace(/(?<![\w:-])bg-\[var\(--cv-rail-bg\)\]/g, (whole) => {
      if (/rail/.test(path)) return whole;
      note(path, 'rail-bg', 'primary');
      return 'bg-[var(--cv-primary)]';
    });
}

const targets = [
  ...files(join(repo, 'app/src')).filter((f) => extname(f) === '.css' && !/\/(tokens|theme|index|shadcn-tailwind)\.css$/.test(f)).map((f) => [f, 'css', 'cv-']),
  ...files(join(repo, 'app/src')).filter((f) => extname(f) === '.tsx' && !/\.test\.tsx$/.test(f)).map((f) => [f, 'tsx']),
  ...files(join(repo, 'prototype/src')).filter((f) => extname(f) === '.css' && !/\/tokens\.css$/.test(f)).map((f) => [f, 'css', '']),
];

for (const [full, kind, prefix] of targets) {
  const path = relative(repo, full);
  const before = readFileSync(full, 'utf8');
  const after = kind === 'css' ? moveCss(before, path, prefix) : moveTsx(before, path);
  if (write && after !== before) writeFileSync(full, after);
}

const total = Object.values(byFile).reduce((a, b) => a + b, 0);
console.log(`${write ? 'moved' : 'would move'} ${total} token uses to their job:`);
for (const [move, n] of Object.entries(counts).sort((a, b) => b[1] - a[1])) console.log(`  ${String(n).padStart(4)}  ${move}`);
console.log('\nby file:');
for (const [path, n] of Object.entries(byFile).sort((a, b) => b[1] - a[1])) console.log(`  ${String(n).padStart(4)}  ${path}`);
