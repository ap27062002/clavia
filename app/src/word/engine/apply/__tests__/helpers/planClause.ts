import { invisible, oneLine } from '../../../text/normalize';
import { wordKeys } from '../../../text/tokens';
import { type Located, locateLines, pickAnchor } from '../../locate/lineInfo';
import { type ClauseLines, prepareLines } from '../../locate/lines';
import { type ClauseSpan, isSpan, pinSpan } from '../../locate/span';
import { breakByNeighbours, breakByTitle, initialTies, regionFor } from '../../locate/ties';
import { ApplyTrace } from '../../outcome/trace';
import { type ClauseEdits, planEdits } from '../../run/planPhase';
import type { ApplyResult, Candidate, DocParagraph } from '../../types';

/** A document with no pending redlines: displayed and clean text are the same. */
export function docParagraphs(texts: string[]): DocParagraph[] {
  return texts.map((text, index) => {
    const clean = invisible(oneLine(text));
    return {
      index,
      display: clean,
      current: clean,
      keysD: wordKeys(clean),
      keysC: wordKeys(clean),
    };
  });
}

interface PlanArgs {
  paragraphs: string[];
  original: string;
  updated: string;
  title?: string;
}

export type Planned =
  | { kind: 'not-found' }
  | { kind: 'tied'; tied: Candidate[] }
  | { kind: 'refused'; result: ApplyResult }
  | {
      kind: 'planned';
      lines: ClauseLines;
      located: Located;
      span: ClauseSpan;
      edits: ClauseEdits;
      trace: ApplyTrace;
    };

/** The engine's pure STEPS 6-8 in the order the Word body runs them, minus the selection tie-break. */
export function planClause({ paragraphs, original, updated, title }: PlanArgs): Planned {
  const docs = docParagraphs(paragraphs);
  const trace = new ApplyTrace();
  const lines = prepareLines({ originalText: original, updatedText: updated, paragraphs: docs });
  const located = locateLines(lines.origLines, docs);
  const anchor = pickAnchor(located.lineInfo);
  if (!anchor) return { kind: 'not-found' };
  const regionArgs = { anchor, lineInfo: located.lineInfo, window: located.pieces.length + 4 };
  let tied = breakByNeighbours(initialTies(anchor), regionArgs);
  if (tied.length > 1 && title) tied = breakByTitle(tied, title, docs).tied;
  if (tied.length > 1) return { kind: 'tied', tied };
  const chosen = tied[0].index;
  const span = pinSpan({
    paragraphs: docs,
    region: regionFor(chosen, regionArgs),
    anchorCands: anchor.cands,
    chosen,
    origLines: lines.origLines,
    winEndOf: located.winEndOf,
    trace,
  });
  if (!isSpan(span)) return { kind: 'refused', result: span };
  const edits = planEdits({ lines, span, originalText: original, trace });
  return { kind: 'planned', lines, located, span, edits, trace };
}

/** The clause text once the planned ops are written. */
export function written(planned: Planned): string {
  if (planned.kind !== 'planned') throw new Error(`expected a plan, got ${planned.kind}`);
  return planned.edits.expectedAfter;
}
