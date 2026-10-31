import { normForAccept } from '../pure/acceptText';
import { debugLog, errorMessage, traceStep } from '../trace';
import type { SavedCopy, UndoResult } from '../types';
import { readParagraphItems, selectBetween } from '../word/wordReads';
import type { RestoreKit } from './restoreTools';
import { checkRestored, dropExtras, insertUntracked, readsAs } from './restoreTools';

export interface RestoreArgs {
  kit: RestoreKit;
  items: Word.Paragraph[];
  displays: string[];
  copy: SavedCopy;
  shift: number;
}

export interface RestoreTally {
  issues: string[];
  commentsChecked: boolean;
  restoredParas: number;
}

const SELECT_WHEN_DONE = true;

/** Restores one paragraph at a time, last to first, so earlier positions stay put. */
export async function restoreContent(args: RestoreArgs): Promise<UndoResult | RestoreTally> {
  const { kit, items, displays, copy, shift } = args;
  const count = displays.length;
  const positions = copy.paras.map((para) => para.i + shift);
  const backups = positions.map((index) => items[index].getOoxml());
  await kit.context.sync();
  const done: number[] = [];
  const keepEmptyAt = (index: number, display: string) => (normForAccept(display) ? -1 : index);

  const rollback = async () => {
    try {
      for (const entry of done) {
        // oxlint-disable-next-line no-await-in-loop -- each rollback reads the layout the previous one left
        const now = await readParagraphItems(kit.context);
        if (now.length !== count) return false;
        const index = positions[entry];
        // oxlint-disable-next-line no-await-in-loop -- sequential by design
        await insertUntracked(kit, now[index].getRange('Content'), backups[entry].value, false);
        // oxlint-disable-next-line no-await-in-loop -- sequential by design
        await dropExtras(kit, {
          from: index,
          to: index,
          expectLength: count,
          keepEmptyAt: keepEmptyAt(index, displays[index]),
        });
      }
      return readsAs(await readParagraphItems(kit.context), displays);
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
      where: positions.map((index) => index + 1).join(', '),
      rolledBack: back,
      reason: reason + (back ? '; the accepted text was put back' : '; ROLLBACK INCOMPLETE'),
    };
  };

  const tally: RestoreTally = { issues: [], commentsChecked: false, restoredParas: 0 };
  for (let entry = positions.length - 1; entry >= 0; entry--) {
    const index = positions[entry];
    const saved = copy.paras[entry];
    const where = String(index + 1);
    let check: Awaited<ReturnType<typeof checkRestored>>;
    try {
      // oxlint-disable-next-line no-await-in-loop -- last to first, so earlier positions stay put
      await insertUntracked(kit, items[index].getRange('Content'), saved.ox, true);
      done.push(entry);
      // oxlint-disable-next-line no-await-in-loop -- sequential by design
      const now = await dropExtras(kit, {
        from: index,
        to: index,
        expectLength: count,
        keepEmptyAt: keepEmptyAt(index, saved.display),
      });
      if (now.length !== count) {
        traceStep(kit.run.trace, 'layout', { expected: count, got: now.length });
        const reason = `Word changed the number of paragraphs while restoring paragraph ${where} (expected ${String(count)}, got ${String(now.length)})`;
        return { status: 'error', code: 'stuck', where, reason };
      }
      // oxlint-disable-next-line no-await-in-loop -- sequential by design
      check = await checkRestored(kit.context, now[index], saved);
    } catch (error) {
      traceStep(
        kit.run.trace,
        'error',
        `paragraph ${where}: ${String(errorMessage(error)).slice(0, 80)}`,
      );
      if (!done.includes(entry)) done.push(entry);
      return giveUp(
        'failed',
        `restoring paragraph ${where} failed: ${String(errorMessage(error))}`,
      );
    }
    if (!check.wording) {
      traceStep(kit.run.trace, 'wording', `paragraph ${where} differs -- rolling back`);
      return giveUp(
        'failed',
        `paragraph ${where} did not read back as the saved copy (Word did not rebuild its tracked changes)`,
      );
    }
    if (!check.author) {
      traceStep(kit.run.trace, 'author', `paragraph ${where} -- rolling back`);
      return giveUp(
        'failed-author',
        `Word restored the tracked changes in paragraph ${where} under a different author`,
      );
    }
    check.issues.forEach((issue) => {
      tally.issues.push(`paragraph ${where}: ${issue}`);
    });
    if (check.commentsChecked) tally.commentsChecked = true;
    tally.restoredParas++;
  }
  if (SELECT_WHEN_DONE) {
    try {
      const now = await readParagraphItems(kit.context);
      await selectBetween(kit.context, now[positions[0]], now[positions[positions.length - 1]]);
    } catch {
      // selecting is cosmetic
    }
  }
  return tally;
}
