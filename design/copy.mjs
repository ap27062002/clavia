#!/usr/bin/env node
/**
 * design/ holds the one true copy of Clavia's tokens and icons.
 * This script copies them into the prototype and the React app, which each build on their own.
 *
 *   node design/copy.mjs           write the copies
 *   node design/copy.mjs --check   change nothing; fail if a copy does not match design/
 *
 * Tokens: design/tokens.json, one value per name, named as the prototype names them.
 *   prototype/src/tokens.css       --text, --line, ...   (the prototype's own names)
 *   app/src/clavia/tokens.css      --cv-text, --cv-line, ...   (prefixed: the app's UI kit
 *                                  already uses names like --radius)
 * Icons: design/icons/**.svg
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

function tokensCss(prefix) {
  const tokens = JSON.parse(readFileSync(join(design, 'tokens.json'), 'utf8'));
  const lines = Object.entries(tokens).map(([name, value]) => `  --${prefix}${name}: ${value};`);
  return `${HEAD}:root {\n${lines.join('\n')}\n}\n`;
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
