// Text normalisation shared by every Word engine. Ported verbatim from the add-in's apply script
// (v2.3); the locate, diff and undo steps all rely on these producing the same strings.

/** Tabs, odd spaces and runs of spaces become one space; line breaks are kept, each line trimmed. */
export function cleanSpaces(value: unknown): string {
  return String(value ?? '')
    .replace(/\r\n?/g, '\n')
    .replace(/[  -​  \t\v\f ]+/g, (match) => (/[  ]/.test(match) ? ' ' : ' '))
    .split('\n')
    .map((line) => line.trim())
    .join('\n');
}

/** Characters Word reports in one API and not another: soft hyphen, zero-width marks, BOM. */
export function invisible(value: string): string {
  return String(value).replace(/[\xad​-‏⁠﻿]/g, '');
}

/**
 * Control characters Word writes into a paragraph's text and not into its words: \u0005 where a
 * comment is anchored, among others (the analysis drops them for the same reason, LB-247). A
 * comment added to a clause changes no word of it (QA, 16 Nov: a late comment made Undo refuse).
 * Tabs and line breaks are kept: they are spacing, which the callers fold themselves.
 */
export function controls(value: string): string {
  // eslint-disable-next-line no-control-regex
  return String(value).replace(/[\x00-\x08\x0E-\x1F\x7F]/g, '');
}

export function oneLine(value: unknown): string {
  return cleanSpaces(value).replace(/\n+/g, ' ').trim();
}

/** Two strings that differ only in quote or dash style compare equal after this. */
export function fold(value: string): string {
  return String(value)
    .replace(/[‘’‚‛ʼ′]/g, "'")
    .replace(/[“”„‟″]/g, '"')
    .replace(/[‐-―−]/g, '-');
}

/** "Is this the same text?" ignoring all whitespace and quote style. */
export function squash(value: string): string {
  return fold(String(value)).replace(/\s+/g, '');
}

/** An empty or placeholder value the analysis writes instead of nothing. */
export function isNullish(value: unknown): boolean {
  return (
    value === null ||
    value === undefined ||
    value === 'null' ||
    value === 'undefined' ||
    value === 'none' ||
    String(value).trim() === ''
  );
}
