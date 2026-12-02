#!/usr/bin/env node
/**
 * design/ holds the one true copy of Clavia's tokens and icons.
 * This script copies them into the prototype and the React app, which each build on their own.
 *
 *   node design/copy.mjs           write the copies
 *   node design/copy.mjs --check   change nothing; fail if a copy does not match design/
 *
 * Tokens: design/tokens.json, one value per name, named as the prototype names them.
 *   prototype/src/tokens.css       --text, --line, ...   (the prototype's own names), then
 *                                  design/prototype-looks.json, which only the prototype reads
 *   app/src/clavia/tokens.css      --cv-text, --cv-line, ...   (prefixed: the app's UI kit
 *                                  already uses names like --radius)
 * Icons: design/icons/**.svg, and design/prototype-icons/*.svg for the prototype alone
 *   prototype/src/assets/          where the prototype's sprite.mjs and build.mjs read them
 *   app/src/clavia/icons/
 *
 * Zero dependencies. Node 18 or later.
 */
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const design = dirname(fileURLToPath(import.meta.url));
const repo = dirname(design);
const check = process.argv.includes('--check');

const HEAD = '/* Made by design/copy.mjs from design/tokens.json. Do not edit here: edit design/tokens.json, then run `node design/copy.mjs`. */\n';

// A value written as {name} points at another token, so the two always match. Old names
// that stay for a while (prd-work/design-system-plan.md, step 1) are written this way.
const cssValue = (value, prefix) => value.replace(/^\{([a-z0-9-]+)\}$/, `var(--${prefix}$1)`);

function tokensCss(prefix) {
  const tokens = JSON.parse(readFileSync(join(design, 'tokens.json'), 'utf8'));
  for (const [name, value] of Object.entries(tokens)) {
    const ref = value.match(/^\{([a-z0-9-]+)\}$/);
    if (ref && !(ref[1] in tokens)) throw new Error(`design/tokens.json: ${name} points at {${ref[1]}}, which is not a token`);
  }
  const lines = Object.entries(tokens).map(([name, value]) => `  --${prefix}${name}: ${cssValue(value, prefix)};`);
  return `${HEAD}:root {\n${lines.join('\n')}\n}\n${prefix ? engineCss(tokens, ':root') + themesCss(tokens, prefix) : prototypeCss(tokens)}`;
}

// design/prototype-looks.json: what only the prototype has, written into its copy and nowhere
// else. Its own file, not themes/, because the scripts that walk themes/ take every file there
// for an app theme. A look on the root element resolves its aliases there too, so it needs no
// alias written out again.
function prototypeCss(tokens) {
  const file = join(design, 'prototype-looks.json');
  if (!existsSync(file)) return '';
  const spec = JSON.parse(readFileSync(file, 'utf8'));
  // a look may set a token tokens.json has, or one of the ones `add` brings
  const known = { ...tokens, ...(spec.add?.tokens || {}) };
  const decl = (where, map) => {
    for (const name of Object.keys(map)) {
      if (!(name in known)) throw new Error(`design/prototype-looks.json: ${where} sets ${name}, which is neither in design/tokens.json nor added here`);
    }
    return Object.entries(map).map(([name, value]) => `  --${name}: ${cssValue(value, '')};`).join('\n');
  };
  const add = spec.add ? `\n/* design/prototype-looks.json: tokens only the prototype has */\n:root {\n${decl('add', spec.add.tokens)}\n}\n` : '';
  const root = spec.root ? `\n/* design/prototype-looks.json: set on the prototype only */\n:root {\n${decl('root', spec.root.tokens)}\n}\n` : '';
  const looks = (spec.looks || []).map(look =>
    `\n/* design/prototype-looks.json: ${look.name} */\n${look.selectors.join(',\n')} {\n${decl(look.name, look.tokens)}\n}\n`).join('');
  return add + root + looks;
}

// design/engine-names.json: the engine's own names follow Clavia's tokens. Written on :root
// and again inside every theme, so a theme reaches the parts that read the engine's names.
function engineLines(tokens) {
  const { names } = JSON.parse(readFileSync(join(design, 'engine-names.json'), 'utf8'));
  return Object.entries(names).map(([engine, value]) => {
    // a plain token name, or a CSS value that names tokens as {token}
    const css = value.includes('{') ? value : `{${value}}`;
    const out = css.replace(/\{([a-z0-9-]+)\}/g, (whole, token) => {
      if (!(token in tokens)) throw new Error(`design/engine-names.json: ${engine} uses ${token}, which is not a token`);
      return `var(--cv-${token})`;
    });
    return `  --${engine}: ${out};`;
  });
}
const engineCss = (tokens, selector) =>
  `\n/* design/engine-names.json: the engine's names (app/src/index.css) follow the tokens */\n${selector} {\n${engineLines(tokens).join('\n')}\n}\n`;

// design/themes/*.json: a look that sets some tokens to other values on the parts of the app
// it names. Only the app has these screens, so only the app's copy gets them. A token that is
// an alias elsewhere is written out again here, because an alias follows the value it was
// given on :root, not the one a theme sets lower down.
function themesCss(tokens, prefix) {
  const dir = join(design, 'themes');
  if (!existsSync(dir)) return '';
  return readdirSync(dir).filter(f => f.endsWith('.json')).sort().map(file => {
    const theme = JSON.parse(readFileSync(join(dir, file), 'utf8'));
    for (const name of Object.keys(theme.tokens)) {
      if (!(name in tokens)) throw new Error(`design/themes/${file}: ${name} is not a token in design/tokens.json`);
    }
    const lines = Object.entries(theme.tokens).map(([name, value]) => `  --${prefix}${name}: ${cssValue(value, prefix)};`);
    return `\n/* design/themes/${file} */\n${theme.selectors.join(',\n')} {\n${lines.concat(engineLines(tokens)).join('\n')}\n}\n`;
  }).join('');
}

function svgFiles(dir, base = dir) {
  return readdirSync(dir).flatMap(name => {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) return svgFiles(full, base);
    return name.endsWith('.svg') ? [relative(base, full)] : [];
  });
}

const wanted = new Map([
  ['prototype/src/tokens.css', tokensCss('')],
  ['app/src/clavia/tokens.css', tokensCss('cv-')],
]);
for (const file of svgFiles(join(design, 'icons'))) {
  const body = readFileSync(join(design, 'icons', file), 'utf8');
  wanted.set(join('prototype/src/assets', file), body);
  wanted.set(join('app/src/clavia/icons', file), body);
}

// design/prototype-icons/: marks only the prototype draws (the picker's simplified geometry, the PDF
// and BigQuery logos). Written into the prototype's assets and not into app/, because a file under
// app/ is slice work (the product-book check) and the app does not draw them.
const protoIcons = join(design, 'prototype-icons');
if (existsSync(protoIcons)) {
  for (const file of svgFiles(protoIcons)) {
    wanted.set(join('prototype/src/assets/brand', file), readFileSync(join(protoIcons, file), 'utf8'));
  }
}

const differ = [];
for (const [path, body] of wanted) {
  const full = join(repo, path);
  const now = existsSync(full) ? readFileSync(full, 'utf8') : null;
  if (now === body) continue;
  differ.push(path);
  if (!check) {
    mkdirSync(dirname(full), { recursive: true });
    writeFileSync(full, body);
  }
}

if (check) {
  if (differ.length) {
    console.error(`design: ${differ.length} file(s) do not match design/. Edit design/, then run \`node design/copy.mjs\`:`);
    for (const p of differ) console.error(`  ${p}`);
    process.exit(1);
  }
  console.log(`design: all ${wanted.size} copies match design/`);
} else {
  console.log(`design: wrote ${differ.length} of ${wanted.size} files`);
}
