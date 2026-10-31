/// <reference types="office-js" />
import { normForAccept } from '../pure/acceptText';
import { hasParagraphMarkRevision } from '../pure/clauseWindow';
import { debugLog, errorMessage, traceStep } from '../trace';
import type { ActMode, BlockCopy, ChangeEntry, ParaView, Region, SavedCopy } from '../types';

export const ACCEPT_VERSION = 'accept-changes v1 (2026-10-12)';

interface SaveArgs {
  context: Word.RequestContext;
  items: Word.Paragraph[];
  paras: ParaView[];
  region: Region;
  changes: ChangeEntry[];
  targets: ChangeEntry[];
  isTargetEntry: (change: ChangeEntry) => boolean;
  identity: { mode: ActMode; rowId: string; title: string; docKey: string; me: string | null };
  trace: string[];
}

/**
 * STEP 9: an exact copy (Word's own OOXML) of every paragraph about to change, plus the whole run
 * of paragraphs and the one after it, whose mark closes the run, for when paragraphs get added,
 * removed or merged.
 */
export async function saveCopy(args: SaveArgs) {
  const { context, items, paras, changes, targets, identity } = args;
  const affected = [
    ...new Set(changes.filter(args.isTargetEntry).map((change) => change.para)),
  ].sort((left, right) => left - right);
  const paraOoxml = affected.map((index) => items[index].getRange('Whole').getOoxml());
  const blockFirst = affected[0];
  const blockLast = Math.min(affected[affected.length - 1] + 1, paras.length - 1);
  const blockOoxml = items[blockFirst]
    .getRange('Start')
    .expandTo(items[blockLast].getRange('Content').getRange('End'))
    .getOoxml();
  await context.sync();
  const structural =
    targets.some((change) => change.cross || /[\r\n\v\f]/.test(change.text)) ||
    paraOoxml.some((ooxml) => hasParagraphMarkRevision(ooxml.value));
  traceStep(args.trace, 'structural', structural);
  const comments = await commentsOf(context, items, affected);
  const listStrings = await listStringsOf(context, items, affected);
  const block: BlockCopy = {
    first: blockFirst,
    last: blockLast,
    ox: blockOoxml.value,
    before: paras
      .slice(blockFirst, blockLast + 1)
      .map(({ display, current, original }) => ({ display, current, original })),
  };
  const changesIn = (index: number) =>
    changes
      .filter((change) => change.para === index && !change.probe)
      .map((change) => `${change.type}|${change.author}|${normForAccept(change.text)}`);
  const copy: SavedCopy = {
    v: 1,
    kind: 'cp-accept',
    mode: identity.mode,
    row: identity.rowId,
    title: identity.title,
    doc: identity.docKey,
    at: Date.now(),
    version: ACCEPT_VERSION,
    me: identity.me,
    restore: structural ? 'block' : 'content',
    paras: affected.map((index, position) => ({
      i: index,
      ox: paraOoxml[position].value,
      display: paras[index].display,
      current: paras[index].current,
      original: paras[index].original,
      changes: changesIn(index),
      comments: comments ? comments[position] : null,
      list: listStrings ? listStrings[position] : null,
      after: null,
    })),
    block,
    ctx: null,
    targets: targets.map(({ type, author, date, text }) => ({ type, author, date, text })),
    span: { first: args.region.first, last: args.region.last },
    docParas: { before: paras.length, after: null },
    result: null,
  };
  return {
    copy,
    block,
    affected,
    structural,
    commentCounts: comments?.map((list) => list.length) ?? null,
  };
}

async function commentsOf(
  context: Word.RequestContext,
  items: Word.Paragraph[],
  affected: number[],
) {
  try {
    const lists = affected.map((index) => {
      const comments = items[index].getRange('Whole').getComments();
      comments.load('items/content');
      return comments;
    });
    await context.sync();
    return lists.map((list) => list.items.map((comment) => normForAccept(comment.content)));
  } catch (error) {
    debugLog('comments not readable here:', errorMessage(error));
    return null;
  }
}

async function listStringsOf(
  context: Word.RequestContext,
  items: Word.Paragraph[],
  affected: number[],
) {
  try {
    const listItems = affected.map((index) => {
      const listItem = items[index].listItemOrNullObject;
      listItem.load('listString');
      return listItem;
    });
    await context.sync();
    return listItems.map((listItem) =>
      listItem.isNullObject ? '' : String(listItem.listString || ''),
    );
  } catch (error) {
    debugLog('list numbering not readable here:', errorMessage(error));
    return null;
  }
}
