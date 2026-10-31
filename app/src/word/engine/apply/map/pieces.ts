import type { Op } from '../types';
import type { ParagraphLayout, WordMap } from './wordMap';

export type PieceKind = 'insert' | 'replace' | 'deletePara' | 'rewritePara';

/** One op's share of one region paragraph, planned before anything is written. */
export interface Piece {
  para: number;
  from: number;
  to: number;
  text: string;
  kind?: PieceKind;
  /** The op removes ALL of this paragraph's text including a break next to it. */
  coversPara?: boolean;
  op?: Op;
  /** Lines that become new paragraphs after this one. */
  newParas?: string[] | null;
  /** A narrowing search inside the edge word that hit once: the edit starts/ends at the hit. */
  startRequest?: number;
  endRequest?: number;
}

const paraEnd = (layout: ParagraphLayout, para: number) =>
  layout.starts[para] + layout.lengths[para];

function splitOp(op: Op, layout: ParagraphLayout, pieces: Piece[]) {
  let first = true;
  for (let para = 0; para < layout.starts.length; para++) {
    const start = layout.starts[para];
    const end = paraEnd(layout, para);
    if (op.from === op.to) {
      // an insertion lives in exactly one paragraph
      if (op.from >= start && op.from <= end) {
        pieces.push({ para, from: op.from, to: op.from, text: op.text });
        return;
      }
      continue;
    }
    if (op.to < start || op.from > end) continue;
    const from = Math.max(op.from, start);
    const to = Math.min(op.to, end);
    if (from === to && !first) continue; // only touches the paragraph break
    const coversPara =
      from === start &&
      to === end &&
      (op.from < start || op.to > end || layout.starts.length === 1);
    pieces.push({ para, from, to, text: first ? op.text : '', coversPara, op });
    first = false;
  }
}

/**
 * STEP 10, first half: every op split at paragraph breaks into one piece per paragraph. An op
 * straddling a break gives its text to the piece that replaces words: '...AGREEMENT|\nThis
 * Agreement' -> 'Recipient' goes to 'This', not 'AGREEMENT'.
 */
export function splitPieces(ops: Op[], layout: ParagraphLayout, before: string): Piece[] {
  const pieces: Piece[] = [];
  for (const op of ops) splitOp(op, layout, pieces);
  for (const op of ops) {
    const mine = pieces.filter((piece) => piece.op === op);
    if (mine.length < 2 || !op.text) continue;
    if (mine[0].from === mine[0].to || before.slice(mine[0].from, mine[0].to).trim() === '') {
      const target = mine.find((piece) => before.slice(piece.from, piece.to).trim() !== '');
      if (target) {
        target.text = mine[0].text;
        mine[0].text = '';
      }
    }
  }
  const kept = pieces.filter((piece) => !(piece.from === piece.to && !piece.text));
  return foldNewParagraphs(kept, layout, before);
}

/**
 * A '\n' adds paragraphs: the first line stays where the piece is, the rest of this paragraph
 * moves into the last new one. The edits that fall inside that moved stretch move WITH it -- left
 * behind, they would be written at the split point and their own words left as they were
 * ('...invoice.five' with 'two percent' still in the new line).
 */
function foldNewParagraphs(kept: Piece[], layout: ParagraphLayout, before: string): Piece[] {
  const splits = new Map<number, Piece>();
  for (const piece of kept) {
    if (!piece.text.includes('\n')) continue;
    const first = splits.get(piece.para);
    if (!first || piece.from < first.from) splits.set(piece.para, piece);
  }
  if (!splits.size) return kept;
  const moved = new Set<Piece>();
  for (const [para, split] of splits) {
    const end = paraEnd(layout, para);
    const inTail = kept
      .filter((piece) => piece !== split && piece.para === para && piece.from >= split.to)
      .sort((left, right) => right.from - left.from);
    let tail = before.slice(split.to, end);
    for (const piece of inTail) {
      tail = tail.slice(0, piece.from - split.to) + piece.text + tail.slice(piece.to - split.to);
      moved.add(piece);
    }
    const lines = (split.text + tail).split('\n');
    split.text = lines[0];
    split.newParas = lines.slice(1);
    split.to = end;
  }
  return kept.filter((piece) => !moved.has(piece));
}

/**
 * An edit touching an unmatched stretch is widened to the matched words on either side
 * (' YorkTexasTexas' between 'of' and '(excluding'). Touching a phantom gap, text with no Word
 * range such as an automatic list label, refuses: it must never be retyped. Answers the region
 * paragraph that refused, or undefined.
 */
export function widenOverGaps(
  pieces: Piece[],
  map: WordMap,
  layout: ParagraphLayout,
  before: string,
): number | undefined {
  for (const piece of pieces) {
    if (!map.words[piece.para]) continue;
    for (const gap of map.gaps[piece.para]) {
      const touches =
        piece.from === piece.to
          ? piece.from > gap.from && piece.from < gap.to
          : piece.from < gap.to && piece.to > gap.from;
      if (!touches) continue;
      if (gap.phantom || gap.from === layout.starts[piece.para]) return piece.para;
      const from = Math.min(piece.from, gap.from);
      const to = Math.max(piece.to, gap.to);
      piece.text = before.slice(from, piece.from) + piece.text + before.slice(piece.to, to);
      piece.from = from;
      piece.to = to;
    }
  }
  return undefined;
}
