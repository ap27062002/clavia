#!/usr/bin/env node
/**
 * Checks that text tokens are readable on the backgrounds they are really used on.
 *
 *   node design/check-contrast.mjs
 *
 * The pairs are in design/contrast.json. Each pair is a text token, the background token it
 * sits on ("on"), and the lowest WCAG 2 contrast ratio it may have (4.5 for body text). A
 * see-through background ("rail-hover") is laid over a solid one ("under") first.
 *
 * A pair that fails today is listed in "known_failures" with an owner and a review date,
 * so the push still goes through. The check fails when:
 *   - a pair fails and is not a known failure
 *   - a known failure got worse than the ratio written down for it
 *   - a known failure now passes (take it off the list, so the list only shrinks)
 * A known failure past its review date only warns, so a missed date never blocks a push.
 *
 * Zero dependencies. Node 18 or later.
 */
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readTokens } from './read-tokens.mjs';

const design = dirname(fileURLToPath(import.meta.url));
const tokens = readTokens();
const { pairs, known_failures: known } = JSON.parse(readFileSync(join(design, 'contrast.json'), 'utf8'));

// Each theme in design/themes/ is checked too, with its own values over the base ones.
const themesDir = join(design, 'themes');
const looks = [{ name: '', tokens }].concat(
  existsSync(themesDir)
    ? readdirSync(themesDir).filter((f) => f.endsWith('.json')).sort().map((f) => ({
        name: f.replace(/\.json$/, ''),
        own: Object.keys(JSON.parse(readFileSync(join(themesDir, f), 'utf8')).tokens),
        tokens: { ...tokens, ...JSON.parse(readFileSync(join(themesDir, f), 'utf8')).tokens },
      }))
    : [],
);
let look = looks[0];

function parse(name) {
  const value = look.tokens[name];
  if (!value) throw new Error(`contrast: design/contrast.json names "${name}", which is not in design/tokens.json`);
  const hex = value.match(/^#([0-9a-fA-F]{6})$/);
  if (hex) return { rgb: [0, 2, 4].map((i) => parseInt(hex[1].slice(i, i + 2), 16)), alpha: 1 };
  const rgba = value.match(/^rgba?\(\s*(\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\s*\)$/);
  if (rgba) return { rgb: rgba.slice(1, 4).map(Number), alpha: rgba[4] === undefined ? 1 : Number(rgba[4]) };
  throw new Error(`contrast: cannot read the colour of "${name}": ${value}`);
}

const over = (top, bottom) => top.rgb.map((c, i) => c * top.alpha + bottom[i] * (1 - top.alpha));

function luminance(rgb) {
  const [r, g, b] = rgb.map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

const ratio = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

const today = new Date().toISOString().slice(0, 10);
const problems = [];
const late = [];
const lines = [];
for (look of looks) for (const pair of pairs) {
  // a theme is only checked on the pairs it changes; the rest are the base pairs again
  if (look.own && ![pair.text, pair.on, pair.under].some((n) => look.own.includes(n))) continue;
  const key = `${look.name ? look.name + ': ' : ''}${pair.text} on ${pair.on}`;
  const under = pair.under ? parse(pair.under).rgb : [255, 255, 255];
  const background = over(parse(pair.on), under);
  const value = ratio(over(parse(pair.text), background), background);
  const passes = value >= pair.min;
  const listed = known[key];
  lines.push(`  ${passes ? 'pass' : listed ? 'known' : 'FAIL'}  ${value.toFixed(2)}  ${key}${pair.under ? ` (over ${pair.under})` : ''}`);
  if (passes && listed) problems.push(`${key} now passes (${value.toFixed(2)}). Take it off known_failures in design/contrast.json.`);
  if (!passes && !listed) problems.push(`${key} is ${value.toFixed(2)}, below ${pair.min}. Pick a value that passes, or ask the designers.`);
  if (!passes && listed && Math.round(value * 100) / 100 < listed.ratio) problems.push(`${key} got worse: ${value.toFixed(2)}, was ${listed.ratio}.`);
  if (listed && listed.review_by < today) late.push(`${key} was due for review on ${listed.review_by}. Owner: ${listed.owner}.`);
}
for (const key of Object.keys(known)) {
  if (!looks.some((l) => pairs.some((p) => `${l.name ? l.name + ': ' : ''}${p.text} on ${p.on}` === key))) problems.push(`known_failures lists "${key}", but no pair checks it.`);
}

console.log('contrast:\n' + lines.join('\n'));
for (const l of late) console.warn(`contrast: warning: ${l}`);
if (problems.length) {
  console.error('\ncontrast: ' + problems.length + ' problem(s):');
  for (const p of problems) console.error(`  ${p}`);
  process.exit(1);
}
console.log(`contrast: ${pairs.length} pairs checked in ${looks.length} look(s), ${Object.keys(known).length} known failures waiting on their owner`);
