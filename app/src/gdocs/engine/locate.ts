import { locateLines, pickAnchor } from '@/word/engine/apply/locate/lineInfo';
import { type ClauseLines, prepareLines } from '@/word/engine/apply/locate/lines';
import { type ClauseSpan, isSpan, pinSpan } from '@/word/engine/apply/locate/span';
import {
  breakByNeighbours,
  breakByTitle,
  initialTies,
  type RegionArgs,
  regionFor,
} from '@/word/engine/apply/locate/ties';
import type { ApplyTrace } from '@/word/engine/apply/outcome/trace';
import type { ClauseInputs } from '@/word/engine/apply/plan/inputs';
import { movedSinceLastApply } from '@/word/engine/apply/run/runContext';
import type { ApplyResult, Candidate, LineInfo } from '@/word/engine/apply/types';
import { controls, invisible, squash } from '@/word/engine/text/normalize';
import type { ClauseRecords, EngineClause } from '@/word/engine/types';

import { docParagraphs, type DocModel, type GParagraph } from './model/readModel';
import { showWithout, viewText } from './model/views';

// The Word engine's STEPS 5-7 (word/engine/apply/run/locatePhase.ts) over the Google model: the
// same pure scoring, alignment and tie-breaks, imported. Two parts differ and are written here:
// Google gives no selection to break a tie by, and "changed since the run" leaves this pane's own
// suggestions out, which Word cannot see apart from the rest.

export interface LocatedClause {
  lines: ClauseLines;
  span: ClauseSpan;
  /** The clause's paragraphs, in order; all in one tab, segment and table cell. */
  region: GParagraph[];
}

// a paragraph reads as the clause when nearly all the clause's words are in it (locatePhase.ts)
const READS_AS = 0.95;

/** The candidate at the paragraph the pane named, when that paragraph reads as the anchor line. */
function atPlace(anchor: LineInfo, place: number | undefined): Candidate | undefined {
  if (place === undefined) return undefined;
  return anchor.all.find(
    (candidate) => candidate.index === place && candidate.cov >= READS_AS && candidate.fit >= READS_AS,
  );
}

interface LocateArgs {
  model: DocModel;
  clause: EngineClause;
  records: ClauseRecords;
  inputs: Pick<ClauseInputs, 'originalText' | 'updatedText'>;
  trace: ApplyTrace;
}

/** Finds the clause's paragraphs and pins its exact span. Every refusal is an ApplyResult. */
export function locateClause({ model, clause, records, inputs, trace }: LocateArgs): LocatedClause | ApplyResult {
  const paragraphs = docParagraphs(model);
  const lines = prepareLines({ ...inputs, paragraphs });
  if (lines.unfused) trace.add('unfused', lines.unfused);
  const located = locateLines(lines.origLines, paragraphs);
  const anchor = pickAnchor(located.lineInfo);
  if (!anchor) {
    return {
      status: 'preflight-failed',
      reason:
        'The clause text was not found in this document (it may have been paraphrased or edited since the analysis ran).',
    };
  }
  const regionArgs: RegionArgs = { anchor, lineInfo: located.lineInfo, window: located.pieces.length + 4 };
  let tied = initialTies(anchor);
  trace.add('anchor', { line: anchor.n, best: anchor.cands[0].index, ties: tied.length });
  const placed = atPlace(anchor, clause.paragraphIndex);
  if (placed) {
    trace.add('place', placed.index);
    tied = [placed];
  } else {
    tied = breakByNeighbours(tied, regionArgs);
    if (tied.length > 1 && clause.title) tied = breakByTitle(tied, clause.title, paragraphs).tied;
  }
  // no third tie-break: Google tells an add-on nothing about where the cursor is
  if (tied.length > 1) {
    const where = tied.map((candidate) => candidate.index + 1).join(', ');
    return {
      status: 'preflight-failed',
      reason: `The clause text appears ${String(tied.length)} times in the document (paragraphs ${where}).`,
    };
  }
  const chosen = tied[0].index;
  const span = pinSpan({
    paragraphs,
    region: regionFor(chosen, regionArgs),
    anchorCands: anchor.cands,
    chosen,
    origLines: lines.origLines,
    winEndOf: located.winEndOf,
    trace,
  });
  if (!isSpan(span)) return span;
  const region = span.region.map((paragraph) => model.paragraphs[paragraph.index]);
  return checkRegion({ model, clause, records, inputs, trace }, { lines, span, region });
}

function checkRegion(args: LocateArgs, located: LocatedClause): LocatedClause | ApplyResult {
  const { clause, records, inputs, trace } = args;
  const { region } = located;
  const first = region[0];
  trace.add('region', region.length === 1 ? first.index : `${String(first.index)}-${String(region[region.length - 1].index)}`);
  // an edit cannot cross a tab, a header's edge or a table cell's edge: Google has no range for it
  const apart = region.some(
    (paragraph) =>
      paragraph.tabId !== first.tabId || paragraph.segmentId !== first.segmentId || paragraph.cell !== first.cell,
  );
  if (apart) {
    return {
      status: 'preflight-failed',
      code: 'unmatched-part',
      reason: `The clause crosses a tab, a header or a table cell (from paragraph ${String(first.index + 1)}); refusing rather than retyping it.`,
    };
  }
  const moved = movedSinceLastApply(records[clause.id], {
    landedOn: first.index,
    title: clause.title,
    originalText: inputs.originalText,
  });
  if (moved !== undefined) {
    return {
      status: 'preflight-failed',
      reason: `already applied to paragraph ${String(moved + 1)}; this time the wording matched paragraph ${String(first.index + 1)}`,
    };
  }
  if (changedSinceRun(clause, records, region)) {
    trace.add('changedSinceRun', 'REFUSED');
    return {
      status: 'preflight-failed',
      code: 'changed-since',
      reason: 'The clause changed in the document since the playbook ran',
    };
  }
  return located;
}

// the codes of an apply that wrote into the document (locatePhase.ts)
const WROTE = new Set(['done', 'done-untracked', 'comment-only', 'mismatch']);

/** Every suggestion id this pane's applies made, by the records it was handed. */
export function ownSuggestionIds(records: ClauseRecords): Set<string> {
  const ids = new Set<string>();
  for (const record of Object.values(records)) {
    if (Array.isArray(record.suggestionIds)) for (const id of record.suggestionIds) ids.add(String(id));
  }
  return ids;
}

/**
 * [B1.11] The clause's paragraphs no longer read as the run read them. As in Word, never for a
 * clause this pane already wrote, nor for an add. Unlike Word, this pane's own suggestions on
 * other clauses are read as not made yet: a second clause in the same paragraph as an applied one
 * is still the clause the run read.
 */
function changedSinceRun(clause: EngineClause, records: ClauseRecords, region: GParagraph[]): boolean {
  const { documentAtRun, addsAfter, id } = clause;
  if (!documentAtRun || addsAfter) return false;
  const prior = records[id];
  if (prior && WROTE.has(prior.code)) return false;
  const ours = ownSuggestionIds(records);
  const atRun = squash(invisible(controls(documentAtRun)));
  return region.some((paragraph) => {
    const now = squash(viewText(paragraph.units, showWithout(ours)).text);
    return now.length > 0 && !atRun.includes(now);
  });
}

export function isLocated(value: LocatedClause | ApplyResult): value is LocatedClause {
  return 'span' in value;
}
