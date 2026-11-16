/// <reference types="office-js" />

import { locateLines, pickAnchor } from '../locate/lineInfo';
import { type ClauseLines, prepareLines } from '../locate/lines';
import { type ClauseSpan, isSpan, pinSpan } from '../locate/span';
import {
  breakByNeighbours,
  breakByTitle,
  initialTies,
  type RegionArgs,
  regionFor,
} from '../locate/ties';
import type { ApplyResult, Candidate, DocParagraph, LineInfo } from '../types';
import { controls, invisible, squash } from '../../text/normalize';
import { breakBySelection, hasPendingRedlines, readParagraphs } from '../word/readDocument';
import { movedSinceLastApply, type RunContext } from './runContext';

export interface LocatedClause {
  lines: ClauseLines;
  span: ClauseSpan;
  /** The Word paragraphs of the span's region, in order. */
  region: Word.Paragraph[];
  /** The last paragraph of the whole document is in the region at this position. */
  lastInDoc: number | undefined;
}

async function resolveTies(
  run: RunContext,
  tied: Candidate[],
  paragraphs: Word.Paragraph[],
  docParagraphs: DocParagraph[],
) {
  let remaining = tied;
  if (remaining.length > 1 && run.clause.title) {
    const titleTie = breakByTitle(remaining, run.clause.title, docParagraphs);
    run.state.trace.add('titleTie', titleTie.scores);
    remaining = titleTie.tied;
  }
  if (remaining.length > 1) {
    const inside = await breakBySelection(run.context, paragraphs, remaining);
    if (inside) {
      run.state.trace.add(
        'selTie',
        inside.map((candidate) => candidate.index),
      );
      if (inside.length === 1) remaining = inside;
    }
  }
  return remaining;
}

// a paragraph reads as the clause when nearly all the clause's words are in it, and it holds little else
const READS_AS = 0.95;

/** The candidate at the paragraph the pane named, when that paragraph reads as the anchor line. */
function atPlace(anchor: LineInfo, place: number | undefined): Candidate | undefined {
  if (place === undefined) return undefined;
  return anchor.all.find(
    (candidate) => candidate.index === place && candidate.cov >= READS_AS && candidate.fit >= READS_AS,
  );
}

/** STEPS 5-7: read the document, find the clause's paragraph(s), pin its exact span. */
export async function locateClause(run: RunContext): Promise<LocatedClause | ApplyResult> {
  const { trace } = run.state;
  const { paragraphs, docParagraphs } = await readParagraphs(run.context, run.canReview);
  const lines = prepareLines({ ...run.inputs, paragraphs: docParagraphs });
  if (lines.unfused) trace.add('unfused', lines.unfused);
  if (lines.droppedMarkers.length) trace.add('markers', lines.droppedMarkers);
  const located = locateLines(lines.origLines, docParagraphs);
  if (located.usedPieces) trace.add('locate', `pieces:${String(located.pieces.length)}`);
  const anchor = pickAnchor(located.lineInfo);
  if (!anchor) {
    return {
      status: 'preflight-failed',
      reason:
        'The clause text was not found in this document (it may have been paraphrased or edited since the analysis ran).',
    };
  }
  const top = anchor.cands[0];
  const regionArgs: RegionArgs = {
    anchor,
    lineInfo: located.lineInfo,
    window: located.pieces.length + 4,
  };
  let tied = initialTies(anchor);
  trace.add('anchor', {
    line: anchor.n,
    best: top.index,
    cov: Math.round(top.cov * 100),
    ties: tied.length,
  });
  // [LB-895, LB-896] the place the pane named wins when the paragraph there reads as the clause: the
  // words of a missing clause's paragraph-before can sit in more than one place, or read like another
  const placed = atPlace(anchor, run.clause.paragraphIndex);
  if (placed) {
    trace.add('place', placed.index);
    tied = [placed];
  } else {
    tied = breakByNeighbours(tied, regionArgs);
    tied = await resolveTies(run, tied, paragraphs, docParagraphs);
  }
  if (tied.length > 1) {
    const where = tied.map((candidate) => candidate.index + 1).join(', ');
    return {
      status: 'preflight-failed',
      reason: `The clause text appears ${String(tied.length)} times in the document (paragraphs ${where}). Click inside the right one and press Apply again.`,
    };
  }
  const chosen = tied[0].index;
  const span = pinSpan({
    paragraphs: docParagraphs,
    region: regionFor(chosen, regionArgs),
    anchorCands: anchor.cands,
    chosen,
    origLines: lines.origLines,
    winEndOf: located.winEndOf,
    trace,
  });
  if (!isSpan(span)) return span;
  return checkSpan(run, { lines, span, paragraphs });
}

interface SpanCheck {
  lines: ClauseLines;
  span: ClauseSpan;
  paragraphs: Word.Paragraph[];
}

async function checkSpan(
  run: RunContext,
  { lines, span, paragraphs }: SpanCheck,
): Promise<LocatedClause | ApplyResult> {
  const { trace } = run.state;
  const first = span.region[0].index;
  const last = span.region[span.region.length - 1].index;
  trace.add('region', span.region.length === 1 ? first : `${String(first)}-${String(last)}`);
  const moved = movedSinceLastApply(run.records[run.clause.id], {
    landedOn: first,
    title: run.clause.title,
    originalText: run.inputs.originalText,
  });
  if (moved !== undefined) {
    trace.add('moved', `${String(moved)}->${String(first)}`);
    return {
      status: 'preflight-failed',
      reason: `already applied to paragraph ${String(moved + 1)}; this time the wording matched paragraph ${String(first + 1)}`,
    };
  }
  if (changedSinceRun(run, span.region)) {
    trace.add('changedSinceRun', 'REFUSED');
    return {
      status: 'preflight-failed',
      code: 'changed-since',
      reason: 'The clause changed in the document since the playbook ran',
    };
  }
  const region = span.region.map((paragraph) => paragraphs[paragraph.index]);
  if (!run.canReview && (await hasPendingRedlines(run.context, region))) {
    return {
      status: 'preflight-failed',
      reason:
        'This clause has pending tracked changes and this Word version cannot read around them. Accept or reject them first, then Apply again.',
    };
  }
  const lastAt = span.region.findIndex((paragraph) => paragraph.index === paragraphs.length - 1);
  return { lines, span, region, lastInDoc: lastAt < 0 ? undefined : lastAt };
}

// the codes of an apply that wrote into the document: the clause then reads as that apply left it
const WROTE = new Set(['done', 'done-untracked', 'comment-only', 'mismatch']);

/**
 * [B1.11] The clause's paragraphs no longer read as the run read them: someone typed in one,
 * accepted a change in it, or another apply wrote in it first. Only when the pane still holds the
 * document the run read; never for a clause this pane already wrote (its own apply changed it), nor
 * for an add, whose paragraph was read just now.
 */
function changedSinceRun(run: RunContext, region: DocParagraph[]): boolean {
  const { documentAtRun, addsAfter, id } = run.clause;
  if (!documentAtRun || addsAfter) return false;
  const prior = run.records[id];
  if (prior && WROTE.has(prior.code)) return false;
  // a comment added since changes no word: its anchor characters are left out on both sides
  const atRun = squash(invisible(controls(documentAtRun)));
  return region.some((paragraph) => {
    const now = squash(invisible(controls(paragraph.current)));
    return now.length > 0 && !atRun.includes(now);
  });
}

export function isLocated(value: LocatedClause | ApplyResult): value is LocatedClause {
  return 'span' in value;
}
