/**
 * Reads design/tokens.json with every {name} reference followed to its value, so a script
 * that needs the real colour (contrast, raw-colour count, reach test) sees it.
 */
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const design = dirname(fileURLToPath(import.meta.url));

export function readTokens(file = 'tokens.json') {
  const raw = JSON.parse(readFileSync(join(design, file), 'utf8'));
  const resolve = (name, seen = []) => {
    if (seen.includes(name)) throw new Error(`design/${file}: ${[...seen, name].join(' -> ')} points in a circle`);
    const value = raw[name];
    if (value === undefined) throw new Error(`design/${file}: {${name}} is not a token`);
    const ref = value.match(/^\{([a-z0-9-]+)\}$/);
    return ref ? resolve(ref[1], [...seen, name]) : value;
  };
  return Object.fromEntries(Object.keys(raw).map((name) => [name, resolve(name)]));
}

/** Names whose value is written as {name}: kept only so old code still works. */
export function aliasNames(file = 'tokens.json') {
  const raw = JSON.parse(readFileSync(join(design, file), 'utf8'));
  return Object.keys(raw).filter((name) => /^\{[a-z0-9-]+\}$/.test(raw[name]));
}
