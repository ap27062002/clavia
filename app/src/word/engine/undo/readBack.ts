/// <reference types="office-js" />
import { wordKeys } from '../text/tokens';
import type { Trace } from './trace';
import { debugLog, errorText, traceStep } from './trace';
import type { UndoTexts } from './types';
import { lcsLenCapped, marks } from './undoText';

export interface ReadBack {
  likeOriginal: number;
  likeProposed: number;
  goneFromCurrent: number;
  missingWords: number;
  review: boolean;
}

/**
 * STEP 10: after the undo the clause should read like ORIGINAL again. Still closer to PROPOSED
 * means something of the apply is left. [P9] A word of ORIGINAL missing from the CURRENT text, or
 * from the display text (struck words included, punctuation counted), was removed without a
 * redline - typically the apply overwriting the attorney's own pending insertion - and cannot be
 * brought back here.
 */
export function assessReadBack(
  texts: UndoTexts,
  currentTexts: string[],
  displayTexts: string[],
): ReadBack {
  const nowKeys = wordKeys(currentTexts.join(' '));
  const origKeys = wordKeys(texts.originalText);
  const propKeys = wordKeys(texts.updatedText);
  const likeOriginal = lcsLenCapped(origKeys, nowKeys) / Math.max(1, origKeys.length);
  const likeProposed = lcsLenCapped(propKeys, nowKeys) / Math.max(1, propKeys.length);
  const stillProposed =
    texts.origSq !== texts.propSq && propKeys.length > 0 && likeProposed > likeOriginal;
  const goneFromCurrent = origKeys.length - lcsLenCapped(origKeys, nowKeys);
  const origMarks = marks(texts.originalText);
  const missingWords = origMarks.length - lcsLenCapped(origMarks, marks(displayTexts.join(' ')));
  const review = stillProposed || goneFromCurrent > 0 || missingWords > 0;
  return { likeOriginal, likeProposed, goneFromCurrent, missingWords, review };
}

interface ReadBackArgs {
  context: Word.RequestContext;
  paragraphs: Word.Paragraph[];
  texts: UndoTexts;
  /** Review already asked for before the read-back (untraceable edits, unclean apply). */
  priorReview: boolean;
}

/** The review flag after the read-back; the prior flag alone when the read-back could not run. */
export async function readBackNeedsReview(args: ReadBackArgs, trace: Trace): Promise<boolean> {
  const { context, paragraphs, texts, priorReview } = args;
  try {
    const current = paragraphs.map((para) => para.getReviewedText('Current'));
    paragraphs.forEach((para) => {
      para.load('text');
    });
    await context.sync();
    const result = assessReadBack(
      texts,
      current.map((value) => String(value.value || '')),
      paragraphs.map((para) => String(para.text || '')),
    );
    traceStep(trace, 'after', {
      likeOriginal: Math.round(result.likeOriginal * 100),
      likeProposed: Math.round(result.likeProposed * 100),
      goneFromCurrent: result.goneFromCurrent,
      missingWords: result.missingWords,
      review: priorReview || result.review,
    });
    return priorReview || result.review;
  } catch (error) {
    debugLog('after-check skipped:', errorText(error));
    return priorReview;
  }
}
