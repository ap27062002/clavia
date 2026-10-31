import { countOf, sameBag } from '../pure/acceptText';
import type { ExpectedPara } from '../pure/stillAsLeft';
import { expectedParas, findShift } from '../pure/stillAsLeft';
import { traceStep } from '../trace';
import type { BlockCopy, ParaState, RunState, SavedCopy, UndoResult } from '../types';
import { changeLabelOf, isReadOnlyDocument, readComments, readParagraphs } from '../word/wordReads';
import { restoreBlock } from './restoreBlock';
import { restoreContent } from './restoreContent';

type Deep = ExpectedPara & { after: { changes: string[]; comments?: string[] | null } };

function hasAfterState(
  block: BlockCopy | null,
): block is BlockCopy & { lastAfter: number; after: ParaState[] } {
  return Array.isArray(block?.after) && typeof block?.lastAfter === 'number';
}

/** How many changes the Accept acted on: its own result, else every target it set out to. */
export function actedOf(copy: SavedCopy): number {
  return copy.result && typeof copy.result.acted === 'number'
    ? copy.result.acted
    : (copy.targets ?? []).length;
}

/** STEPS 5-7 of Undo, inside one Word batch. */
export async function runUndo(
  context: Word.RequestContext,
  copy: SavedCopy,
  run: RunState,
): Promise<UndoResult> {
  const readOnly = isReadOnlyDocument();
  if (readOnly) {
    return { status: 'preflight-failed', code: 'read-only', reason: `document mode ${readOnly}` };
  }
  const { items, paras, userTrack } = await readParagraphs(context, run);
  const mode = copy.mode === 'reject' ? 'reject' : 'accept';

  // STEP 6: the paragraphs must still read exactly as Accept left them
  const expected = expectedParas(copy);
  const shift = findShift({ paras, expected, mode, ctx: copy.ctx ?? null });
  if (shift === null) {
    traceStep(run.trace, 'located', 'no');
    return {
      status: 'preflight-failed',
      code: 'changed',
      reason: 'the paragraphs no longer read as Accept left them',
    };
  }
  traceStep(run.trace, 'located', { shift });
  const changed = await pendingDiffers(context, items, expected, shift);
  if (changed) {
    if (changed.trace) traceStep(run.trace, 'pending-changes', changed.trace);
    return { status: 'preflight-failed', code: 'changed', reason: changed.reason };
  }

  // STEP 7: put the saved copy back with Track Changes OFF
  const kit = { context, userTrack, run };
  const args = { kit, items, displays: paras.map((para) => para.display), copy, shift };
  const { block } = copy;
  // a block copy without an after-state never gets here: STEP 6 has nothing to compare it with
  const tally =
    copy.restore === 'block' && hasAfterState(block)
      ? await restoreBlock(args, block)
      : await restoreContent(args);
  if ('code' in tally) return tally;

  const count = actedOf(copy);
  const authors = (copy.targets ?? []).map((target) => target.author);
  const { issues, commentsChecked, restoredParas } = tally;
  traceStep(run.trace, 'restored', { paragraphs: restoredParas, issues: issues.length });
  if (issues.length) {
    return {
      status: 'restored',
      code: 'restored-warn',
      count,
      authors,
      issues,
      commentsChecked,
      reason: issues.join('; '),
    };
  }
  const reason = `restored ${countOf(restoredParas, 'paragraph')} from the saved copy; wording and tracked changes match`;
  return { status: 'restored', code: 'restored', count, authors, commentsChecked, reason };
}

/** The pending tracked changes and comments must be as Accept left them, too. */
async function pendingDiffers(
  context: Word.RequestContext,
  items: Word.Paragraph[],
  expected: ExpectedPara[],
  shift: number,
) {
  const deep = expected.filter(
    (item): item is Deep => Boolean(item.after) && Array.isArray(item.after?.changes),
  );
  if (!deep.length) return null;
  const lists = deep.map((item) => {
    const changes = items[item.i + shift].getTrackedChanges();
    changes.load('items/type,items/author,items/text');
    return changes;
  });
  await context.sync();
  const paraList = (list: Deep[]) => list.map((item) => item.i + shift + 1).join(', ');
  const badChanges = deep.filter(
    (item, position) => !sameBag(lists[position].items.map(changeLabelOf), item.after.changes),
  );
  if (badChanges.length) {
    return {
      reason: `tracked changes in paragraph ${paraList(badChanges)} were accepted, rejected or added after Accept`,
      trace: `differ in paragraph ${badChanges.map((item) => item.i + shift + 1).join(',')}`,
    };
  }
  const withComments = deep.filter((item) => Array.isArray(item.after.comments));
  if (!withComments.length) return null;
  try {
    const comments = await readComments(
      context,
      withComments.map((item) => items[item.i + shift]),
    );
    const badComments = withComments.filter(
      (item, position) => !sameBag(comments[position], item.after.comments),
    );
    if (badComments.length) {
      return {
        reason: `comments in paragraph ${paraList(badComments)} changed after Accept`,
        trace: undefined,
      };
    }
  } catch {
    // comments not readable here
  }
  return null;
}
