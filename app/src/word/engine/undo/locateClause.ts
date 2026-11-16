/// <reference types="office-js" />
import { invisible } from '../text/normalize';
import { wordKeys } from '../text/tokens';
import type { AnchorPick } from './locate/anchor';
import { pickAnchor } from './locate/anchor';
import { clauseParagraphs } from './locate/region';
import type { Candidate } from './locate/score';
import type { Trace } from './trace';
import { debugLog, errorText, traceStep } from './trace';
import type { ParaKeys, UndoResult, UndoTexts } from './types';
import { oneLineUndo } from './undoText';

export interface LocateArgs {
  context: Word.RequestContext;
  texts: UndoTexts;
  title: string;
  canReview: boolean;
  trace: Trace;
  /** where the apply started, when the pane knows it: breaks a tie between copies (LB-895, LB-896) */
  place?: number;
}

const OUTSIDE_SELECTION = /^(Before|After|AdjacentBefore|AdjacentAfter|Unrelated)$/;

/** STEP 5a-6: the clause's paragraphs, or the not-found result the undo stops with. */
export async function locateClause(args: LocateArgs): Promise<Word.Paragraph[] | UndoResult> {
  const { context, texts, title, trace } = args;
  const paraColl = context.document.body.paragraphs;
  paraColl.load('items/text');
  await context.sync();
  const paragraphs = paraColl.items;
  const currentTexts = await readCurrentTexts(context, paragraphs, args.canReview);
  const paras = paragraphs.map((para, index) =>
    toParaKeys(para.text, currentTexts?.[index], index),
  );
  debugLog('Document paragraphs:', paras.length);

  const pick = pickAnchor({ paras, texts, title, trace });
  if (!pick) return { status: 'not-found', reason: 'clause wording not found in the document' };
  const atPlace = pick.tied.length > 1 ? pick.tied.filter((cand) => cand.index === args.place) : [];
  if (atPlace.length === 1) traceStep(trace, 'place', atPlace[0].index);
  const tied =
    atPlace.length === 1
      ? atPlace
      : pick.tied.length > 1
        ? await breakTieBySelection(context, paragraphs, pick, trace)
        : pick.tied;
  if (tied.length > 1) {
    const where = tied.map((cand) => cand.index + 1).join(', ');
    return {
      status: 'not-found',
      reason: `clause appears in more than one place (paragraphs ${where}); click inside it and undo again`,
    };
  }
  const indexes = clauseParagraphs(paras, pick, tied[0].index, texts);
  const first = indexes[0];
  const last = indexes[indexes.length - 1];
  traceStep(trace, 'region', indexes.length === 1 ? first : `${String(first)}-${String(last)}`);
  return indexes.map((index) => paragraphs[index]);
}

async function readCurrentTexts(
  context: Word.RequestContext,
  paragraphs: Word.Paragraph[],
  canReview: boolean,
) {
  if (!canReview) return undefined;
  try {
    const results = paragraphs.map((para) => para.getReviewedText('Current'));
    await context.sync();
    return results.map((result) => String(result.value || '').replace(/\r/g, ' '));
  } catch (error) {
    debugLog('getReviewedText failed, using paragraph.text:', errorText(error));
    return undefined;
  }
}

function toParaKeys(text: string, currentText: string | undefined, index: number): ParaKeys {
  const display = invisible(oneLineUndo(text));
  const current = currentText === undefined ? display : invisible(oneLineUndo(currentText));
  return { index, current, keysD: wordKeys(display), keysC: wordKeys(current) };
}

// the copy the reader's cursor sits in wins; a failure here only leaves the tie standing
async function breakTieBySelection(
  context: Word.RequestContext,
  paragraphs: Word.Paragraph[],
  pick: AnchorPick,
  trace: Trace,
): Promise<Candidate[]> {
  try {
    const selection = context.document.getSelection();
    const relations = pick.tied.map((cand) =>
      paragraphs[cand.index].getRange('Whole').compareLocationWith(selection),
    );
    await context.sync();
    const inside = pick.tied.filter(
      (_cand, position) => !OUTSIDE_SELECTION.test(relations[position].value),
    );
    traceStep(
      trace,
      'selTie',
      inside.map((cand) => cand.index),
    );
    return inside.length === 1 ? inside : pick.tied;
  } catch (error) {
    debugLog('selection tie-break unavailable:', errorText(error));
    return pick.tied;
  }
}
