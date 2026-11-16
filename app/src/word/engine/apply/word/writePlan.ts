/// <reference types="office-js" />
import type { Piece } from '../map/pieces';
import { pointRange, type RegionRanges } from './wordRanges';

interface FontJob {
  range: Word.Range;
  name: string;
  size: number;
}

export interface WriteTarget extends RegionRanges {
  /** The region paragraph that is the document's last: its mark cannot be deleted. */
  lastInDoc: number | undefined;
}

export interface Queued {
  /** The last new paragraph inserted after each region paragraph. */
  lastNew: Map<number, Word.Paragraph>;
  /** The first new paragraph inserted after each region paragraph: where an add's comment starts. */
  firstNew: Map<number, Word.Paragraph>;
  fontJobs: FontJob[];
}

// [FONT] 2/3 give inserted text the clause paragraph's font; a paragraph with mixed fonts reports
// none and is left alone. Formatting must never block an apply.
function queueFont(range: Word.Range, paragraph: Word.Paragraph, jobs: FontJob[]): void {
  try {
    const font = paragraph.font;
    if (font.name || font.size) {
      jobs.push({ range, name: font.name, size: font.size });
      range.load('font/name,font/size');
    }
  } catch {
    // font not loaded on this build: leave the insert as-is
  }
}

function insertPiece(target: WriteTarget, piece: Piece, jobs: FontJob[]) {
  if (!piece.text) return;
  const paragraph = target.paragraphs[piece.para];
  const words = target.map?.words[piece.para] ?? [];
  const atEnd = words.find((word) => word.to === piece.from);
  const atStart = words.find((word) => word.from === piece.from);
  let inserted: Word.Range;
  if (piece.startRequest !== undefined) {
    inserted = target.hits[piece.startRequest].items[0]
      .getRange('End')
      .insertText(piece.text, 'After');
  } else if (atEnd) {
    inserted = target.words[piece.para][atEnd.wordIndex].insertText(piece.text, 'After');
  } else if (atStart) {
    inserted = target.words[piece.para][atStart.wordIndex].insertText(piece.text, 'Before');
  } else {
    inserted = pointRange(target, piece.para, piece.from, 'start').insertText(piece.text, 'After');
  }
  queueFont(inserted, paragraph, jobs);
}

function replacePiece(target: WriteTarget, piece: Piece, jobs: FontJob[]) {
  const start =
    piece.startRequest === undefined
      ? pointRange(target, piece.para, piece.from, 'start')
      : target.hits[piece.startRequest].items[0].getRange('End');
  const end =
    piece.endRequest === undefined
      ? pointRange(target, piece.para, piece.to, 'end')
      : target.hits[piece.endRequest].items[0].getRange('Start');
  const range = start.expandTo(end);
  if (piece.text) {
    queueFont(range.insertText(piece.text, 'Replace'), target.paragraphs[piece.para], jobs);
  } else range.delete();
}

/** STEP 11: every edit queued right to left; nothing is committed until the caller syncs [C-03]. */
export function queueWrites(target: WriteTarget, finalPlan: Piece[]): Queued {
  const queued: Queued = { lastNew: new Map(), firstNew: new Map(), fontJobs: [] };
  for (const piece of finalPlan) {
    const paragraph = target.paragraphs[piece.para];
    if (piece.kind === 'deletePara') {
      (target.lastInDoc === piece.para
        ? paragraph.getRange('Content')
        : paragraph.getRange('Whole')
      ).delete();
    } else if (piece.kind === 'rewritePara') {
      queueFont(
        paragraph.getRange('Content').insertText(piece.text, 'Replace'),
        paragraph,
        queued.fontJobs,
      );
    } else if (piece.kind === 'insert') insertPiece(target, piece, queued.fontJobs);
    else replacePiece(target, piece, queued.fontJobs);
    if (piece.newParas?.length) {
      let after = paragraph;
      // [LB-895] the paragraph goes in empty and its words after: Word on the web does not track the
      // words insertParagraph writes, so an added clause went in as plain text Undo could not take out
      for (const line of piece.newParas) {
        after = after.insertParagraph('', 'After');
        after.insertText(line, 'Start');
        if (!queued.firstNew.has(piece.para)) queued.firstNew.set(piece.para, after);
      }
      queued.lastNew.set(piece.para, after);
    }
  }
  return queued;
}

/**
 * [P15] Fonts are set after the write with tracking OFF, only where they differ: a tracked format
 * change inside an insertion makes Word on the web refuse to reject that insertion later.
 * Answers how many ranges were fixed.
 */
export async function fixFonts(
  context: Word.RequestContext,
  jobs: FontJob[],
  writeMode: 'Off' | 'TrackAll',
): Promise<number> {
  const differs = (job: FontJob) => {
    try {
      return Boolean(
        (job.name && job.range.font.name !== job.name) ||
        (job.size && job.range.font.size !== job.size),
      );
    } catch {
      return false;
    }
  };
  const fixes = jobs.filter(differs);
  if (!fixes.length) return 0;
  try {
    context.document.changeTrackingMode = 'Off';
    await context.sync();
    for (const job of fixes) {
      if (job.name && job.range.font.name !== job.name) job.range.font.name = job.name;
      if (job.size && job.range.font.size !== job.size) job.range.font.size = job.size;
    }
    await context.sync();
    return fixes.length;
  } finally {
    context.document.changeTrackingMode = writeMode;
    await context.sync();
  }
}

/**
 * An added section's heading takes the look of the section heading it follows (QA, 16 Nov: "8.
 * Indemnification and Liability" went in as body text, styled like the wording before it). Set with
 * tracking OFF, as the fonts are [P15]: a tracked format change inside the insertion stops Word on
 * the web rejecting it on Undo. Answers whether the look was copied; it never fails the apply.
 */
export async function styleAsHeading(
  context: Word.RequestContext,
  added: Word.Paragraph,
  headingAt: number,
  writeMode: 'Off' | 'TrackAll',
): Promise<boolean> {
  const paragraphs = context.document.body.paragraphs;
  paragraphs.load('items/style');
  await context.sync();
  const heading = paragraphs.items[headingAt];
  if (!heading) return false;
  const font = heading.getRange('Content').font;
  font.load('name,size,bold,italic,color');
  await context.sync();
  try {
    context.document.changeTrackingMode = 'Off';
    await context.sync();
    added.style = heading.style;
    const look = added.getRange('Content').font;
    if (font.name) look.name = font.name;
    if (font.size) look.size = font.size;
    if (typeof font.bold === 'boolean') look.bold = font.bold;
    if (typeof font.italic === 'boolean') look.italic = font.italic;
    if (font.color) look.color = font.color;
    await context.sync();
    return true;
  } finally {
    context.document.changeTrackingMode = writeMode;
    await context.sync();
  }
}
