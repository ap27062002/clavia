/// <reference types="office-js" />
import { buildFinalPlan, editsTrace } from '../map/finalPlan';
import { classifyPieces, resolveNarrowing } from '../map/narrow';
import { type Piece, splitPieces, widenOverGaps } from '../map/pieces';
import { mapTrace, mapWords } from '../map/wordMap';
import type { ApplyResult } from '../types';
import { loadWords, type RegionRanges, runNarrowing } from '../word/wordRanges';
import { regionLayout } from './commentPhase';
import type { LocatedClause } from './locatePhase';
import type { ClauseEdits } from './planPhase';
import type { RunContext } from './runContext';

export interface WordEdits {
  target: RegionRanges;
  finalPlan: Piece[];
}

/**
 * STEPS 9-10: every word of the region mapped to a real Word range, and each op turned into a
 * concrete word edit. Nothing is written yet; an edit over text with no Word range refuses.
 */
export async function planWordEdits(
  run: RunContext,
  located: LocatedClause,
  edits: ClauseEdits,
): Promise<WordEdits | ApplyResult> {
  const { before } = located.span;
  const layout = regionLayout(located);
  const { ranges, texts } = await loadWords(
    run.context,
    located.region,
    located.span.region,
    run.canReview,
  );
  const map = mapWords({ before, layout, words: texts });
  run.state.trace.add('map', mapTrace(map, layout));
  const pieces = splitPieces(edits.ops, layout, before);
  const refused = widenOverGaps(pieces, map, layout, before);
  if (refused !== undefined) {
    const paragraph = located.span.region[refused].index + 1;
    return {
      status: 'preflight-failed',
      reason: `Part of this clause could not be matched to Word's text (paragraph ${String(paragraph)}); refusing rather than retyping it.`,
    };
  }
  const narrowing = classifyPieces(pieces, map, before);
  const { hits, hitOnce } = await runNarrowing(run.context, ranges, narrowing.requests);
  resolveNarrowing(pieces, narrowing, hitOnce, before);
  const finalPlan = buildFinalPlan(pieces, layout, before);
  run.state.edits = editsTrace(finalPlan);
  run.state.trace.add('edits', run.state.edits);
  // [B2.10b] an add writes only its new paragraphs: a plan that changes the paragraph it follows
  // read that paragraph differently from Word, and wrote the other side's deleted words back in
  if (run.clause.addsAfter && !finalPlan.every(onlyAddsParagraphs)) {
    run.state.trace.add('addsAfter', 'REFUSED');
    return {
      status: 'preflight-failed',
      reason: 'The paragraph this clause goes after reads differently now, so nothing was written. Run the playbook again.',
    };
  }
  return { target: { paragraphs: located.region, words: ranges, map, hits }, finalPlan };
}

/** A piece that writes nothing into its paragraph, and adds paragraphs after it. */
const onlyAddsParagraphs = (piece: Piece) => piece.from === piece.to && !piece.text && Boolean(piece.newParas?.length);

export function isWordEdits(value: WordEdits | ApplyResult): value is WordEdits {
  return 'finalPlan' in value;
}

/** The paragraph-relative index that holds a BEFORE offset. */
export function paragraphAt(located: LocatedClause, pos: number): number {
  const { starts, lengths } = regionLayout(located);
  let para = 0;
  while (para < starts.length - 1 && pos > starts[para] + lengths[para]) para++;
  return para;
}
