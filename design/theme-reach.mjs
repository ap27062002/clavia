#!/usr/bin/env node
/**
 * Shows how much of a screen a theme change can reach today.
 *
 *   node design/theme-reach.mjs
 *
 * Prints one CSS block that gives every colour token in design/tokens.json a loud test
 * colour, under both names (--text for the prototype, --cv-text for the app). Paste it into
 * a running page (a <style> tag, or the browser's console). Anything that stays beige or grey
 * is a colour written straight into the code, not read from a token: that is the work left.
 * It sets the tokens on :root only, as a real theme would, so a screen that pins its own token
 * values (review.css does) stays unpainted here too.
 *
 * Nothing here ships. It changes no file.
 */
import { readTokens } from './read-tokens.mjs';

const tokens = readTokens();

const isColour = (value) => /^#|^rgba?\(|^hsla?\(|^oklch\(/i.test(value);

const loudByJob = [
  [/^rail-text/, '#FFF700'],
  [/^rail/, '#00B341'],
  [/^text-faint/, '#7A00FF'],
  [/^text-soft/, '#0055FF'],
  [/^text/, '#001A80'],
  [/^line/, '#00D5FF'],
  [/^(gold|sand|cream)/, '#FF6A00'],
  [/^agent/, '#FF0000'],
  [/./, '#FF2FB3'],
];

const lines = Object.entries(tokens)
  .filter(([, value]) => isColour(value))
  .flatMap(([name]) => {
    const loud = loudByJob.find(([pattern]) => pattern.test(name))[1];
    return [`  --${name}: ${loud} !important;`, `  --cv-${name}: ${loud} !important;`];
  });

console.log(`:root {\n${lines.join('\n')}\n}`);
