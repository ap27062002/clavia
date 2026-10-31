import { normForAccept } from '../pure/acceptText';
import { debugLog, errorMessage, traceStep } from '../trace';
import type { BlockCopy, UndoResult } from '../types';
import { readParagraphItems, selectBetween } from '../word/wordReads';
import type { RestoreArgs, RestoreTally } from './restoreContent';
import { checkRestored, dropExtras, insertUntracked, readsAs } from './restoreTools';

const SELECT_WHEN_DONE = true;

/** Accept added, removed or merged paragraphs: the whole block goes back in one piece. */
export async function restoreBlock(
  args: RestoreArgs,
  block: BlockCopy & { lastAfter: number },
): Promise<UndoResult | RestoreTally> {
  const { kit, items, displays, copy, shift } = args;
  const count = displays.length;
  const first = block.first + shift;
  const lastAfter = block.lastAfter + shift;
  const blockLength = block.before.length;
  const target = items[first]
    .getRange('Start')
    .expandTo(items[lastAfter].getRange('Content').getRange('End'));
  const backup = target.getOoxml();
  await kit.context.sync();
  const expectLength = count + (blockLength - (lastAfter - first + 1));
  const where = `${String(first + 1)}-${String(first + blockLength)}`;

  const rollback = async () => {
    try {
      const now = await readParagraphItems(kit.context);
      if (now.length !== expectLength) return false;
      const restored = now[first]
        .getRange('Start')
        .expandTo(now[first + blockLength - 1].getRange('Content').getRange('End'));
      await insertUntracked(kit, restored, backup.value, false);
      const again = await dropExtras(kit, {
        from: lastAfter + 1,
        to: lastAfter + 1,
        expectLength: count,
        keepEmptyAt: -1,
      });
      return readsAs(again, displays);
    } catch (error) {
      debugLog('rollback failed:', errorMessage(error));
      return false;
    }
  };
  const giveUp = async (code: string, reason: string): Promise<UndoResult> => {
    const back = await rollback();
    return {
      status: 'error',
      code: back ? code : 'stuck',
      where,
      rolledBack: back,
      reason: reason + (back ? '; the accepted text was put back' : '; ROLLBACK INCOMPLETE'),
    };
  };

  let now: Word.Paragraph[];
  try {
    await insertUntracked(kit, target, block.ox, true);
    now = await dropExtras(kit, {
      from: first + blockLength,
      to: first + blockLength,
      expectLength,
      keepEmptyAt: -1,
    });
  } catch (error) {
    return giveUp('failed', `restoring the block failed: ${String(errorMessage(error))}`);
  }
  const blockReadsBack =
    now.length === expectLength &&
    block.before.every(
      (para, offset) => normForAccept(now[first + offset].text) === normForAccept(para.display),
    );
  if (!blockReadsBack) {
    traceStep(kit.run.trace, 'wording', 'block differs -- rolling back');
    return giveUp('failed', 'the restored block did not read back as the saved copy');
  }
  const tally: RestoreTally = { issues: [], commentsChecked: false, restoredParas: 0 };
  for (const saved of copy.paras) {
    const at = saved.i - block.first + first;
    const label = String(at + 1);
    let check: Awaited<ReturnType<typeof checkRestored>>;
    try {
      // oxlint-disable-next-line no-await-in-loop -- stop at the first paragraph that does not read back
      check = await checkRestored(kit.context, now[at], saved);
    } catch (error) {
      return giveUp('failed', `checking paragraph ${label} failed: ${String(errorMessage(error))}`);
    }
    if (!check.wording) {
      return giveUp('failed', `paragraph ${label} did not read back as the saved copy`);
    }
    if (!check.author) {
      return giveUp(
        'failed-author',
        `Word restored the tracked changes in paragraph ${label} under a different author`,
      );
    }
    check.issues.forEach((issue) => {
      tally.issues.push(`paragraph ${label}: ${issue}`);
    });
    if (check.commentsChecked) tally.commentsChecked = true;
    tally.restoredParas++;
  }
  if (SELECT_WHEN_DONE) await selectBetween(kit.context, now[first], now[first + blockLength - 1]);
  return tally;
}
