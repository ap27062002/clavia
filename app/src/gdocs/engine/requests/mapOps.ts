import type { Op } from '@/word/engine/apply/types';

import type { GParagraph } from '../model/readModel';

/** One op as document ranges: the words struck, and where the new words go. */
export interface DocEdit {
  /** [start, end) ranges to strike, in document order; contiguous characters joined. */
  deletes: [number, number][];
  insertAt: number;
  text: string;
}

export interface MappedEdits {
  /** Last in the document first: written in this order, no edit moves another's indexes. */
  edits: DocEdit[];
  inserted: number;
  deleted: number;
}

const isHigh = (ch: string | undefined) => ch !== undefined && ch >= '\ud800' && ch <= '\udbff';
const isLow = (ch: string | undefined) => ch !== undefined && ch >= '\udc00' && ch <= '\udfff';

/**
 * The Word diff works on UTF-16 code units, so an edit can start or end inside an emoji. Google
 * refuses a range that splits a surrogate pair, so the edit takes in the whole character; the
 * half taken in is the same on both sides, so the new text gets it too and reads the same.
 */
export function wholeCharacters(op: Op, before: string): Op {
  let { from, to, text } = op;
  if (from > 0 && isLow(before[from]) && isHigh(before[from - 1])) {
    from -= 1;
    text = before[from] + text;
  }
  if (to > 0 && to < before.length && isLow(before[to]) && isHigh(before[to - 1])) {
    text += before[to];
    to += 1;
  }
  return { from, to, text };
}

/** Where each character of `before` (the region's current text, joined by '\n') sits in the document. */
export function beforeSpans(region: GParagraph[]): [number, number][] {
  const spans: [number, number][] = [];
  region.forEach((paragraph, at) => {
    if (at > 0) {
      const mark = region[at - 1].mark.at;
      spans.push([mark, mark + 1]);
    }
    spans.push(...paragraph.current.spans);
  });
  return spans;
}

function joinRanges(spans: [number, number][]): [number, number][] {
  const out: [number, number][] = [];
  for (const [from, to] of spans) {
    const last = out[out.length - 1];
    if (last && last[1] === from) last[1] = to;
    else out.push([from, to]);
  }
  return out;
}

/**
 * The Word engine's ops (offsets in the region's text) as document edits. Undefined when a
 * paragraph's text could not be followed back to its indexes: nothing is then written.
 */
export function mapOps(ops: Op[], before: string, region: GParagraph[]): MappedEdits | undefined {
  if (region.some((paragraph) => !paragraph.current.exact)) return undefined;
  const spans = beforeSpans(region);
  if (spans.length !== before.length) return undefined;
  const edits: DocEdit[] = [];
  let inserted = 0;
  let deleted = 0;
  for (const raw of ops) {
    const op = wholeCharacters(raw, before);
    const deletes = joinRanges(spans.slice(op.from, op.to));
    let insertAt: number;
    if (op.to > op.from) insertAt = spans[op.to - 1][1];
    else if (op.from > 0) insertAt = spans[op.from - 1][1];
    else insertAt = spans.length ? spans[0][0] : region[0].start;
    edits.push({ deletes, insertAt, text: op.text });
    inserted += op.text.length;
    deleted += deletes.reduce((sum, [from, to]) => sum + to - from, 0);
  }
  edits.sort((left, right) => right.insertAt - left.insertAt);
  return { edits, inserted, deleted };
}
