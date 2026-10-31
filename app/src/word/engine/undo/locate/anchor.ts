import { wordKeys } from '../../text/tokens';
import type { Trace } from '../trace';
import { traceStep } from '../trace';
import type { ParaKeys, UndoTexts } from '../types';
import { lcsLenCapped } from '../undoText';
import type { AnchorState } from './region';
import { regionFor } from './region';
import type { Candidate, LineInfo } from './score';
import { pieceSplit, scorePieces } from './score';

export interface AnchorPick extends AnchorState {
  /** The copies still in the running; more than one means the clause reads the same twice. */
  tied: Candidate[];
}

interface LocateArgs {
  paras: ParaKeys[];
  texts: UndoTexts;
  title: string;
  trace: Trace;
}

const isUsable = (info: LineInfo) => info.cands.length > 0 && info.keys.length >= 3;

/** The same scoring and tie-breaks as the applies, so the undo lands where the apply acted. */
export function pickAnchor({ paras, texts, title, trace }: LocateArgs): AnchorPick | undefined {
  const origLines = texts.originalText
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
  const winEnds = new Map<number, number>();
  let pieces = origLines;
  let lineInfo = scorePieces(paras, pieces, winEnds);
  if (!lineInfo.some(isUsable)) {
    pieces = origLines.flatMap(pieceSplit);
    lineInfo = scorePieces(paras, pieces, winEnds);
    traceStep(trace, 'locate', `pieces:${String(pieces.length)}`);
  }
  const usable = lineInfo.filter(isUsable);
  const anchorPool = usable.length ? usable : lineInfo.filter((info) => info.cands.length);
  if (!anchorPool.length) return undefined;
  anchorPool.sort(
    (left, right) => right.cands[0].cov * right.keys.length - left.cands[0].cov * left.keys.length,
  );
  const anchor = anchorPool[0];
  const top = anchor.cands[0];
  const state: AnchorState = { anchor, lineInfo, pieceCount: pieces.length, winEnds };
  let tied = anchor.cands.filter(
    (cand) => cand.hits === top.hits && (top.fit < 0.95 || cand.plen === top.plen),
  );
  const appliedCopy = pickAppliedCopy(paras, anchor, texts);
  if (appliedCopy) {
    tied = [appliedCopy];
    traceStep(trace, 'appliedCopy', appliedCopy.index);
  }
  traceStep(trace, 'anchor', {
    line: anchor.n,
    best: top.index,
    cov: Math.round(top.cov * 100),
    ties: tied.length,
  });
  if (tied.length > 1) tied = breakTieByRegion(state, tied);
  if (tied.length > 1 && title) tied = breakTieByTitle({ paras, tied, title, trace });
  return { ...state, tied };
}

/**
 * v4: the same wording in two places. After an apply the untouched copy still matches ORIGINAL
 * perfectly; the copy the apply changed is the one whose clean text now reads like PROPOSED.
 */
export function pickAppliedCopy(
  paras: ParaKeys[],
  anchor: LineInfo,
  texts: UndoTexts,
): Candidate | undefined {
  if (texts.origSq === texts.propSq) return undefined;
  const propKeys = wordKeys(texts.updatedText);
  const top = anchor.cands[0];
  const close = anchor.cands.filter((cand) => cand.cov >= top.cov - 0.15);
  if (close.length <= 1 || !propKeys.length) return undefined;
  const scored = close
    .map((cand) => ({ cand, score: lcsLenCapped(propKeys, paras[cand.index].keysC) }))
    .sort((left, right) => right.score - left.score);
  return scored[0].score > scored[1].score ? scored[0].cand : undefined;
}

function breakTieByRegion(state: AnchorState, tied: Candidate[]): Candidate[] {
  const scored = tied
    .map((cand) => ({ cand, region: regionFor(state, cand.index) }))
    .sort((left, right) => right.region.score - left.region.score);
  return scored[0].region.score - scored[1].region.score > 0.3 ? [scored[0].cand] : tied;
}

const TITLE_STOP = new Set([
  'and',
  'the',
  'for',
  'with',
  'from',
  'this',
  'that',
  'agreement',
  'clause',
  'section',
]);

interface TitleArgs {
  paras: ParaKeys[];
  tied: Candidate[];
  title: string;
  trace: Trace;
}

function breakTieByTitle({ paras, tied, title, trace }: TitleArgs): Candidate[] {
  const titleWords = wordKeys(title).filter((word) => word.length > 2 && !TITLE_STOP.has(word));
  const scored = tied
    .map((cand) => ({ cand, score: headingScore(paras, cand.index, titleWords) }))
    .sort((left, right) => right.score - left.score);
  traceStep(
    trace,
    'titleTie',
    scored.map((entry) => `${String(entry.cand.index)}:${String(Math.round(entry.score * 100))}`),
  );
  return scored[0].score > 0 && scored[0].score - scored[1].score >= 0.34 ? [scored[0].cand] : tied;
}

// the clause's own lead-in, or the nearest short heading above it (up to 4 paragraphs up)
function headingScore(paras: ParaKeys[], index: number, titleWords: string[]): number {
  let best = 0;
  for (let at = index; at >= Math.max(0, index - 4); at--) {
    let head = paras[at].current;
    if (at === index) head = head.split(/[.:]\s/)[0];
    else if (wordKeys(head).length > 12) continue;
    const headWords = new Set(wordKeys(head));
    const score =
      titleWords.filter((word) => headWords.has(word)).length / Math.max(1, titleWords.length);
    best = Math.max(best, score);
    if (at !== index) break;
  }
  return best;
}
