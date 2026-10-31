import { normForAccept } from '../pure/acceptText';
import { extraEmptyParagraphs, judgeRestored } from '../pure/stillAsLeft';
import { traceStep } from '../trace';
import type { RunState, SavedPara, TrackMode } from '../types';
import { changeLabelOf, readComments, readParagraphItems, setTrackMode } from '../word/wordReads';

export interface RestoreKit {
  context: Word.RequestContext;
  userTrack: TrackMode;
  run: RunState;
}

/**
 * Puts OOXML in place of a range with Track Changes OFF, so the saved changes come back as theirs.
 * A restore marks the document touched; a rollback does not.
 */
export async function insertUntracked(
  kit: RestoreKit,
  range: Word.Range,
  ooxml: string,
  isRestore: boolean,
) {
  await setTrackMode(kit.context, 'Off');
  try {
    range.insertOoxml(ooxml, 'Replace');
    await kit.context.sync();
    if (isRestore) kit.run.touched = true;
  } finally {
    await setTrackMode(kit.context, kit.userTrack);
  }
}

interface DropArgs {
  from: number;
  to: number;
  expectLength: number;
  keepEmptyAt: number;
}

/**
 * Word on the web may add an empty paragraph next to inserted OOXML: remove empty paragraphs in
 * [from, to + surplus] until the count is right, or leave the document as it is.
 */
export async function dropExtras(
  kit: RestoreKit,
  { from, to, expectLength, keepEmptyAt }: DropArgs,
) {
  const now = await readParagraphItems(kit.context);
  const surplus = now.length - expectLength;
  if (surplus <= 0) return now;
  const extra = extraEmptyParagraphs(
    now.map((paragraph) => paragraph.text),
    { from, to },
    surplus,
    keepEmptyAt,
  );
  if (!extra) return now;
  await setTrackMode(kit.context, 'Off');
  try {
    extra
      .slice()
      .reverse()
      .forEach((index) => {
        now[index].delete();
      });
    await kit.context.sync();
  } finally {
    await setTrackMode(kit.context, kit.userTrack);
  }
  traceStep(kit.run.trace, 'extra-paragraph', extra.length);
  return readParagraphItems(kit.context);
}

/** One restored paragraph read back and judged against the saved copy. */
export async function checkRestored(
  context: Word.RequestContext,
  paragraph: Word.Paragraph,
  saved: SavedPara,
) {
  const current = paragraph.getReviewedText('Current');
  const original = paragraph.getReviewedText('Original');
  const changes = paragraph.getTrackedChanges();
  changes.load('items/type,items/author,items/text');
  await context.sync();
  let comments: string[] | undefined;
  if (Array.isArray(saved.comments)) {
    try {
      comments = (await readComments(context, [paragraph]))[0];
    } catch {
      comments = undefined; // comments not readable here
    }
  }
  let listString: string | undefined;
  if (saved.list !== null && saved.list !== undefined) {
    try {
      const listItem = paragraph.listItemOrNullObject;
      listItem.load('listString');
      await context.sync();
      listString = listItem.isNullObject ? '' : String(listItem.listString || '');
    } catch {
      listString = undefined; // numbering not readable here
    }
  }
  return judgeRestored(
    {
      text: paragraph.text,
      current: current.value,
      original: original.value,
      changes: changes.items.map(changeLabelOf),
      comments,
      listString,
    },
    saved,
  );
}

/** The document reads exactly as before, paragraph for paragraph. */
export function readsAs(now: Word.Paragraph[], displays: string[]): boolean {
  return (
    now.length === displays.length &&
    displays.every((display, index) => normForAccept(now[index].text) === normForAccept(display))
  );
}
