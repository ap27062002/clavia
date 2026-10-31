import { officeDocument } from '../../office';
import { normForAccept, wordsOf } from '../pure/acceptText';
import type { ParaView, RunState, TrackMode } from '../types';

export const INSIDE_RELATION = /^(Inside|InsideStart|InsideEnd|Equal)$/;

export function isReadOnlyDocument(): string | undefined {
  let mode: unknown;
  try {
    mode = officeDocument()?.mode;
  } catch {
    mode = undefined;
  }
  return mode && /readonly/i.test(String(mode)) ? String(mode) : undefined;
}

/** Every paragraph in its three views; remembers the reader's Track Changes mode first. */
export async function readParagraphs(context: Word.RequestContext, run: RunState) {
  const doc = context.document;
  doc.load('changeTrackingMode');
  const paragraphs = doc.body.paragraphs;
  paragraphs.load('items/text');
  await context.sync();
  run.userTrack = doc.changeTrackingMode;
  const items = paragraphs.items;
  const currentReads = items.map((paragraph) => paragraph.getReviewedText('Current'));
  const originalReads = items.map((paragraph) => paragraph.getReviewedText('Original'));
  await context.sync();
  const paras: ParaView[] = items.map((paragraph, index) => {
    const display = String(paragraph.text || '');
    const current = String(currentReads[index].value || '');
    const original = String(originalReads[index].value || '');
    return {
      index,
      display,
      current,
      original,
      currentWords: wordsOf(current),
      displayWords: wordsOf(display),
      originalWords: wordsOf(original),
    };
  });
  return { items, paras, userTrack: doc.changeTrackingMode };
}

export async function setTrackMode(context: Word.RequestContext, mode: TrackMode) {
  context.document.changeTrackingMode = mode;
  await context.sync();
}

export async function readParagraphItems(context: Word.RequestContext): Promise<Word.Paragraph[]> {
  const paragraphs = context.document.body.paragraphs;
  paragraphs.load('items/text');
  await context.sync();
  return paragraphs.items;
}

export function changeKeyOf(change: Word.TrackedChange): string {
  return `${String(change.type || '')}|${String(change.author || '')}|${dateIso(change.date)}|${normForAccept(change.text)}`;
}

/** type|author|text: how a paragraph's pending changes are compared before and after. */
export function changeLabelOf(change: Word.TrackedChange): string {
  return `${String(change.type || '')}|${String(change.author || '')}|${normForAccept(change.text)}`;
}

export function dateIso(date: Date | string | undefined): string {
  try {
    return date ? new Date(date).toISOString() : '';
  } catch {
    return '';
  }
}

export function rangeBetween(first: Word.Paragraph, last: Word.Paragraph): Word.Range {
  return first.getRange('Whole').expandTo(last.getRange('Whole'));
}

export async function readComments(
  context: Word.RequestContext,
  paragraphs: Word.Paragraph[],
): Promise<string[][]> {
  const lists = paragraphs.map((paragraph) => {
    const comments = paragraph.getRange('Whole').getComments();
    comments.load('items/content');
    return comments;
  });
  await context.sync();
  return lists.map((list) => list.items.map((comment) => normForAccept(comment.content)));
}

export async function selectBetween(
  context: Word.RequestContext,
  first: Word.Paragraph,
  last: Word.Paragraph,
) {
  try {
    first.getRange('Start').expandTo(last.getRange('End')).select();
    await context.sync();
  } catch {
    // selecting is cosmetic
  }
}
