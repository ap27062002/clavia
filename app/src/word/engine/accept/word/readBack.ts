import { checkReadBack } from '../pure/readBackCheck';
import { traceStep } from '../trace';
import type {
  ActMode,
  BlockCopy,
  ChangeEntry,
  ParaState,
  ParaView,
  Region,
  RunState,
  SavedCopy,
} from '../types';
import type { Pending } from './actOnChanges';
import { changeLabelOf, readComments } from './wordReads';

interface ReadBackArgs {
  context: Word.RequestContext;
  paras: ParaView[];
  region: Region;
  after: Pending;
  changes: ChangeEntry[];
  isTarget: (change: ChangeEntry) => boolean;
  keepSize: number;
  saved: {
    copy: SavedCopy;
    block: BlockCopy;
    affected: number[];
    structural: boolean;
    commentCounts: number[] | null;
  };
  mode: ActMode;
  run: RunState;
}

/**
 * STEP 11 + 12: read the clause back and check it, then write the after-state into the saved
 * copy, which Undo compares before it restores anything.
 */
export async function readBack(args: ReadBackArgs) {
  const { context, paras, region, after, saved, run } = args;
  const { copy, block, affected } = saved;
  const items = after.items;
  const span: number[] = [];
  for (let index = region.first; index <= after.lastNow; index++) span.push(index);
  const currentReads = span.map((index) => items[index].getReviewedText('Current'));
  const originalReads = span.map((index) => items[index].getReviewedText('Original'));
  await context.sync();
  const asBlock = saved.structural || after.delta !== 0;
  const { problems, checked, unverifiable } = checkReadBack({
    before: paras,
    afterTexts: items.map((paragraph) => paragraph.text),
    afterCurrent: currentReads.map((read) => read.value),
    region,
    delta: after.delta,
    affected,
    changes: args.changes,
    isTarget: args.isTarget,
    mode: args.mode,
    asBlock,
    keepSize: args.keepSize,
    lostCount: after.lost.length,
  });
  traceStep(run.trace, 'check', { checked, unverifiable, problems: problems.length });

  const at = (index: number) => index - region.first;
  const changeLabels = (index: number) => (after.lists[at(index)]?.items ?? []).map(changeLabelOf);
  const stateOf = (index: number): ParaState => ({
    display: String(items[index].text || ''),
    current: String(currentReads[at(index)].value || ''),
    original: String(originalReads[at(index)].value || ''),
    changes: changeLabels(index),
  });
  const textAt = (index: number) =>
    index >= 0 && index < items.length ? String(items[index].text || '') : null;
  let commentsGone = 0;
  if (!asBlock) {
    const commentsNow = saved.commentCounts
      ? await commentsAfter(
          context,
          affected.map((index) => items[index]),
        )
      : null;
    commentsNow?.forEach((list, position) => {
      commentsGone += Math.max(0, (saved.commentCounts?.[position] ?? 0) - list.length);
    });
    copy.paras.forEach((para, position) => {
      para.after = { ...stateOf(para.i), comments: commentsNow ? commentsNow[position] : null };
    });
    // every paragraph is restored on its own, so the block copy is not needed
    copy.block = null;
    const first = affected[0];
    const last = affected[affected.length - 1];
    copy.ctx = { first, last, before: textAt(first - 1), after: textAt(last + 1) };
  } else {
    copy.restore = 'block';
    block.lastAfter = Math.min(block.last + after.delta, items.length - 1);
    block.after = [];
    for (let index = block.first; index <= block.lastAfter; index++) {
      const inSpan = index >= region.first && index <= after.lastNow;
      block.after.push(
        inSpan
          ? stateOf(index)
          : {
              display: String(items[index].text || ''),
              current: null,
              original: null,
              changes: null,
            },
      );
    }
    copy.ctx = {
      first: block.first,
      last: block.lastAfter,
      before: textAt(block.first - 1),
      after: textAt(block.lastAfter + 1),
    };
  }
  return { problems, unverifiable, commentsGone };
}

async function commentsAfter(context: Word.RequestContext, paragraphs: Word.Paragraph[]) {
  try {
    return await readComments(context, paragraphs);
  } catch {
    return null;
  }
}
