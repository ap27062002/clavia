#!/usr/bin/env node
/**
 * Swaps a colour written straight into the app's and the prototype's CSS for the token it copies, so a theme
 * can reach it. Only colours within 2 of the token's value on every channel are swapped,
 * so nobody can see the change today. In the app it always writes the --cv- name: those are set
 * on :root, while the short names (--text) exist only inside .cv-app, and a pop-up may render
 * outside it. The prototype's tokens are short names on :root, so it writes those.
 *
 *   node design/use-tokens-for-near-colours.mjs           dry run: print what it would do
 *   node design/use-tokens-for-near-colours.mjs --write   change the files
 *
 * A colour is matched by its job, not only by its value. The CSS property says the job:
 *   text      color, fill, stroke, caret-color, text-decoration-color
 *   fill      background, background-color
 *   line      border*, outline*, box-shadow, column-rule-color
 * A colour only becomes a token that does the same job. Two tokens with the same value are
 * told apart by the selector:
 *   - a fill in a hover, active, focus, open, selected or on rule is `hover`; any other is `bg-sunk`
 *   - the dark green fill is `rail-bg` in a rail rule and `primary` anywhere else
 * A white fill is `surface`, except a switch knob or a ::before/::after mark. White text has
 * no token yet, so it stays. Gold becomes `focus-ring` only in a :focus rule, and `link`
 * only in a link rule; anywhere else its job is not clear, so it stays.
 *
 * Left out: review.css, the Word pane files and clauseCitations.css (drawn in the Word pane) (they set their own token values), the
 * engine's index.css, the token files, colours with an alpha, gradients, and variable
 * definitions (--x: #...).
 *
 * Zero dependencies. Node 18 or later.
 */
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, dirname, relative, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readTokens } from './read-tokens.mjs';

const design = dirname(fileURLToPath(import.meta.url));
const repo = dirname(design);
const write = process.argv.includes('--write');
const tokens = readTokens();

const jobs = {
  text: ['text', 'text-soft', 'text-faint', 'link', 'sand', 'success', 'warning', 'danger', 'info'],
  fill: ['surface', 'bg-sunk', 'hover', 'primary', 'rail-bg', 'rail-bg-active-solid', 'accent', 'sand', 'success', 'warning', 'danger', 'info'],
  line: ['line', 'line-strong', 'line-soft', 'focus-ring', 'primary'],
};
const jobOf = (property) =>
  /^(color|fill|stroke|caret-color|text-decoration-color|-webkit-text-fill-color)$/.test(property) ? 'text'
  : /^background(-color)?$/.test(property) ? 'fill'
  : /^(border(-(top|right|bottom|left|block|inline)(-(start|end))?)?(-color)?|outline(-color)?|box-shadow|column-rule-color)$/.test(property) ? 'line'
  : null;

const skipFile = (path) =>
  !path.endsWith('.css') ||
  /\/(tokens|theme|index|shadcn-tailwind)\.css$/.test(path) ||
  /^app\/src\/review\//.test(path) ||
  /^app\/src\/word\//.test(path) ||
  /^app\/src\/ask\/clauseCitations\.css$/.test(path);

function files(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? files(full) : [full];
  });
}

const rgbOf = (hex) => {
  let h = hex.slice(1);
  if (h.length === 3) h = [...h].map((c) => c + c).join('');
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
};
const near = (a, b) => a.every((c, i) => Math.abs(c - b[i]) <= 2);

const colourTokens = Object.entries(tokens).filter(([, v]) => /^#[0-9a-fA-F]{6}$/.test(v));
const nearAnyToken = (hex) => colourTokens.filter(([, v]) => near(rgbOf(hex), rgbOf(v))).map(([k]) => k).join('/') || null;

const isStateRule = (selector) => /:(hover|active|focus-visible)|\[aria-(expanded|selected|pressed|checked)="true"\]|\[data-(on|open|active)\]|\.is-(on|active|open|selected)\b/.test(selector);
const isRailRule = (selector) => /\brail\b|\.rail[-_]/.test(selector);
const isKnobRule = (selector) => /::?(after|before)|switch|knob|thumb/.test(selector);

function pickToken(hex, job, selector) {
  const rgb = rgbOf(hex);
  const matches = jobs[job].filter((name) => /^#[0-9a-fA-F]{6}$/.test(tokens[name] ?? '') && near(rgb, rgbOf(tokens[name])));
  if (matches.length === 0) return { skip: 'no token with this job is this close' };
  const set = matches.slice().sort().join(',');
  if (set === 'bg-sunk,hover') return { token: isStateRule(selector) ? 'hover' : 'bg-sunk' };
  if (set === 'primary,rail-bg') return { token: isRailRule(selector) ? 'rail-bg' : 'primary' };
  if (set === 'surface' && isKnobRule(selector)) return { skip: 'white knob or mark: no token for it yet' };
  if (set === 'focus-ring' && !/:focus/.test(selector)) return { skip: 'gold outline outside a focus rule: job not clear' };
  if (set === 'link' && !/(^|[\s,>])a\b|link/.test(selector)) return { skip: 'gold text outside a link: job not clear' };
  if (matches.length === 1) return { token: matches[0] };
  return { skip: `two tokens could fit (${matches.join(', ')})` };
}

const report = { files: {}, byToken: {}, skipped: {}, examples: [] };
const targets = [
  ...files(join(repo, 'app/src')).map((full) => [full, 'cv-']),
  ...files(join(repo, 'prototype/src')).filter((full) => full.endsWith('.css') && !full.endsWith('/tokens.css')).map((full) => [full, '']),
];
for (const [full, prefix] of targets) {
  const path = relative(repo, full);
  if (path.startsWith('app/') && skipFile(path)) continue;
  const original = readFileSync(full, 'utf8');
  let swapped = 0;
  let selector = '';
  // Walk the file: comments are copied as they are, a `{` ends a selector, a declaration ends at `;` or `}`.
  const out = original.replace(/\/\*[\s\S]*?\*\/|([^{};]*)\{|([^{};]*?)(;|\})/g, (whole, sel, decl, end) => {
    if (whole.startsWith('/*')) return whole;
    if (sel !== undefined) { selector = sel.replace(/\/\*[\s\S]*?\*\//g, '').trim(); return whole; }
    const m = decl.match(/^(\s*)([a-z-]+)(\s*:\s*)([\s\S]*)$/);
    if (!m) return whole;
    const [, lead, property, colon, value] = m;
    const job = jobOf(property);
    if (!job || /gradient\(/.test(value)) return whole;
    const newValue = value.replace(/#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b/g, (hex) => {
      const pick = pickToken(hex, job, selector);
      if (pick.skip) {
        const why = pick.skip.startsWith('no token') && nearAnyToken(hex) ? `near ${nearAnyToken(hex)}, but that token does another job (${job})` : pick.skip;
        if (!why.startsWith('no token')) report.skipped[why] = (report.skipped[why] ?? 0) + 1;
        return hex;
      }
      swapped++;
      report.byToken[pick.token] = (report.byToken[pick.token] ?? 0) + 1;
      if (report.examples.length < 12 && hex.toLowerCase() !== tokens[pick.token].toLowerCase()) {
        report.examples.push(`${path}  ${selector.slice(0, 40)} { ${property}: ${hex} -> var(--${prefix}${pick.token}) (${tokens[pick.token]}) }`);
      }
      return `var(--${prefix}${pick.token})`;
    });
    return `${lead}${property}${colon}${newValue}${end}`;
  });
  if (swapped) {
    report.files[path] = swapped;
    if (write) writeFileSync(full, out);
  }
}

const total = Object.values(report.files).reduce((a, b) => a + b, 0);
console.log(`${write ? 'swapped' : 'would swap'} ${total} colours for tokens:`);
for (const [path, n] of Object.entries(report.files).sort((a, b) => b[1] - a[1])) console.log(`  ${String(n).padStart(4)}  ${path}`);
console.log('\nby token:');
for (const [name, n] of Object.entries(report.byToken).sort((a, b) => b[1] - a[1])) console.log(`  ${String(n).padStart(4)}  ${name}`);
console.log('\nleft as they are, though near a token:');
for (const [why, n] of Object.entries(report.skipped)) console.log(`  ${String(n).padStart(4)}  ${why}`);
console.log('\nexamples of near (not exact) swaps:');
for (const e of report.examples) console.log(`  ${e}`);
