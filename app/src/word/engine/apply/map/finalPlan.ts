import type { Piece } from './pieces';
import type { MappedWord, ParagraphLayout } from './wordMap';

const isWhole = (piece: Piece) => piece.kind === 'rewritePara' || piece.kind === 'deletePara';

// pieces that now overlap or touch in the same paragraph become one edit
function mergeTouching(pieces: Piece[], before: string): Piece[] {
  const sorted = [...pieces].sort(
    (left, right) => left.para - right.para || left.from - right.from || left.to - right.to,
  );
  const plan: Piece[] = [];
  for (const piece of sorted) {
    const prev = plan.length ? plan[plan.length - 1] : undefined;
    const canMerge =
      prev !== undefined &&
      prev.para === piece.para &&
      !isWhole(prev) &&
      !isWhole(piece) &&
      piece.from <= prev.to;
    if (!prev || !canMerge) {
      plan.push(piece);
      continue;
    }
    prev.text = prev.text + before.slice(prev.to, piece.from) + piece.text;
    prev.to = Math.max(prev.to, piece.to);
    prev.endRequest = piece.endRequest;
    prev.kind = 'replace';
    if (piece.newParas) prev.newParas = piece.newParas;
  }
  return plan;
}

/**
 * The edits in write order, right to left so an earlier edit never moves text a later one still
 * needs. A paragraph needing a wholesale rewrite gets ONE edit with its full new text.
 */
export function buildFinalPlan(pieces: Piece[], layout: ParagraphLayout, before: string): Piece[] {
  const plan = mergeTouching(pieces, before);
  const rewrite = new Set(
    plan.filter((piece) => piece.kind === 'rewritePara').map((piece) => piece.para),
  );
  const finalPlan: Piece[] = [];
  for (const para of [...rewrite].sort((left, right) => left - right)) {
    const start = layout.starts[para];
    const end = start + layout.lengths[para];
    let text = before.slice(start, end);
    let extra: string[] | null = null;
    const mine = plan
      .filter((piece) => piece.para === para)
      .sort((left, right) => right.from - left.from);
    for (const piece of mine) {
      text = text.slice(0, piece.from - start) + piece.text + text.slice(piece.to - start);
      if (piece.newParas) extra = piece.newParas;
    }
    finalPlan.push({ para, from: start, to: end, kind: 'rewritePara', text, newParas: extra });
  }
  for (const piece of plan) if (!rewrite.has(piece.para)) finalPlan.push(piece);
  return finalPlan.sort((left, right) => right.para - left.para || right.from - left.from);
}

/** The 'edits' trace and record field: one letter per edit, '+n' for n new paragraphs ('rri'). */
export function editsTrace(finalPlan: Piece[]): string {
  return finalPlan
    .map(
      (piece) =>
        `${(piece.kind ?? 'replace')[0]}${piece.newParas ? `+${String(piece.newParas.length)}` : ''}`,
    )
    .join('');
}

export type PointRef =
  | { type: 'wordStart' | 'wordEnd'; wordIndex: number }
  | { type: 'paraStart' | 'paraEnd' };

/**
 * Where an edit starts or ends, as a Word position. Between words a start hangs on the word
 * before it (or the paragraph start), an end on the word after it (or the paragraph end).
 */
export function resolvePoint(words: MappedWord[], pos: number, side: 'start' | 'end'): PointRef {
  const atStart = words.find((word) => word.from === pos);
  const atEnd = words.find((word) => word.to === pos);
  const preferred = side === 'start' ? [atStart, atEnd] : [atEnd, atStart];
  const hit = preferred.find((word) => word !== undefined);
  if (hit) return { type: hit === atStart ? 'wordStart' : 'wordEnd', wordIndex: hit.wordIndex };
  if (side === 'start') {
    const prevWord = [...words].reverse().find((word) => word.to <= pos);
    return prevWord ? { type: 'wordEnd', wordIndex: prevWord.wordIndex } : { type: 'paraStart' };
  }
  const nextWord = words.find((word) => word.from >= pos);
  return nextWord ? { type: 'wordStart', wordIndex: nextWord.wordIndex } : { type: 'paraEnd' };
}
