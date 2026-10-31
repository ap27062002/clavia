import type { AcceptResult, ActMode, ChangeInfo, ParaText, Region } from '../types';
import { countOf, normForAccept } from './acceptText';

/**
 * How a paragraph should read once the targets are acted on, in the displayed and Current views;
 * null when a change cannot be placed in the displayed text or two changes nest.
 */
export function expectedText<TChange extends ChangeInfo>(
  display: string,
  paraChanges: TChange[],
  isTarget: (change: TChange) => boolean,
  mode: ActMode,
): { shown: string; current: string } | null {
  const list = paraChanges
    .filter((change) => !change.probe && !change.cross)
    .sort((left, right) => left.off - right.off);
  const cannotPlace = list.some((change, position) => {
    if (
      normForAccept(display.slice(change.off, change.off + change.len)) !==
      normForAccept(change.text)
    ) {
      return true;
    }
    const previous = list[position - 1];
    return (
      Boolean(previous) &&
      change.off < previous.off + previous.len &&
      !change.isFmt &&
      !previous.isFmt
    );
  });
  if (cannotPlace) return null;
  let shown = '';
  let current = '';
  let cursor = 0;
  list.forEach((change) => {
    if (change.isFmt) return;
    shown += display.slice(cursor, change.off);
    current += display.slice(cursor, change.off);
    const segment = display.slice(change.off, change.off + change.len);
    const hit = isTarget(change);
    if (change.isDel) {
      // an accepted deletion disappears; a rejected one comes back
      if (!(hit && mode === 'accept')) shown += segment;
      if (hit && mode === 'reject') current += segment;
    } else if (change.isIns && !(hit && mode === 'reject')) {
      shown += segment;
      current += segment;
    }
    cursor = change.off + change.len;
  });
  return { shown: shown + display.slice(cursor), current: current + display.slice(cursor) };
}

export interface ReadBackArgs<TChange extends ChangeInfo> {
  before: ParaText[];
  /** displayed text of every paragraph now */
  afterTexts: string[];
  /** Current view of paragraphs region.first..lastNow now */
  afterCurrent: string[];
  region: Region;
  delta: number;
  affected: number[];
  changes: TChange[];
  isTarget: (change: TChange) => boolean;
  mode: ActMode;
  asBlock: boolean;
  keepSize: number;
  lostCount: number;
}

/** STEP 11: nothing outside the clause changed, and each changed paragraph reads as expected. */
export function checkReadBack<TChange extends ChangeInfo>(args: ReadBackArgs<TChange>) {
  const { before, afterTexts, region, delta, lostCount } = args;
  const same = (left: unknown, right: unknown) => normForAccept(left) === normForAccept(right);
  const problems: string[] = [];
  if (lostCount) {
    problems.push(
      `${countOf(lostCount, 'change')} that this clause does not own stopped being pending`,
    );
  }
  const changedBefore = before
    .slice(0, region.first)
    .findIndex((para, index) => !same(afterTexts[index], para.display));
  if (changedBefore >= 0) {
    problems.push(`paragraph ${String(changedBefore + 1)} (before the clause) changed`);
  }
  for (let index = region.last + 1; index < before.length; index++) {
    const now = index + delta;
    if (now < 0 || now >= afterTexts.length || !same(afterTexts[now], before[index].display)) {
      problems.push(`paragraph ${String(index + 1)} (after the clause) changed`);
      break;
    }
  }
  const counts = args.asBlock ? checkBlock(args, problems) : checkParagraphs(args, problems);
  return { problems, ...counts };
}

function checkParagraphs<TChange extends ChangeInfo>(
  args: ReadBackArgs<TChange>,
  problems: string[],
) {
  let checked = 0;
  let unverifiable = 0;
  args.affected.forEach((paraIndex) => {
    const paraChanges = args.changes.filter((change) => change.para === paraIndex);
    const expected = expectedText(
      args.before[paraIndex].display,
      paraChanges,
      args.isTarget,
      args.mode,
    );
    if (!expected) {
      unverifiable++;
      return;
    }
    const current = args.afterCurrent[paraIndex - args.region.first];
    const readsAsExpected =
      normForAccept(args.afterTexts[paraIndex]) === normForAccept(expected.shown) &&
      normForAccept(current) === normForAccept(expected.current);
    if (readsAsExpected) checked++;
    else problems.push(`paragraph ${String(paraIndex + 1)} does not read as expected`);
  });
  return { checked, unverifiable };
}

// paragraphs were added, removed or merged: compare the clause as a whole
function checkBlock<TChange extends ChangeInfo>(args: ReadBackArgs<TChange>, problems: string[]) {
  const before = args.before
    .slice(args.region.first, args.region.last + 1)
    .map((para) => (args.mode === 'accept' ? para.current : para.original))
    .join(' ');
  const now = args.afterCurrent.join(' ');
  const strict = args.mode === 'accept' || args.keepSize === 0;
  const squashed = (value: string) => normForAccept(value).replace(/\s/g, '');
  if (strict && squashed(before) !== squashed(now)) {
    problems.push('the clause does not read as expected');
    return { checked: 0, unverifiable: 0 };
  }
  if (strict) return { checked: args.affected.length, unverifiable: 0 };
  return { checked: 0, unverifiable: args.affected.length };
}

interface VerdictArgs {
  mode: ActMode;
  leftCount: number;
  problems: string[];
  unverifiable: number;
  /** first and last clause paragraph after acting */
  span: [number, number];
}

/** The run's result: nothing acted, some still pending, a read-back mismatch, or done. */
export function verdictOf(
  base: Omit<AcceptResult, 'status'> & { count: number; total: number; changed: boolean },
  { mode, leftCount, problems, unverifiable, span }: VerdictArgs,
): AcceptResult {
  if (!base.count && !base.changed) {
    const reason = `Word did not ${mode} any of the ${String(base.total)} change(s)`;
    return { ...base, status: 'error', code: 'error', changed: false, reason };
  }
  if (leftCount) {
    const reason = `${String(leftCount)} change(s) still pending after a second try`;
    return { ...base, status: 'unsafe', code: 'partial', reason };
  }
  if (problems.length) {
    return {
      ...base,
      status: 'verification-failed',
      code: 'mismatch',
      reason: problems.join('; '),
    };
  }
  const verb = mode === 'reject' ? 'rejected' : 'accepted';
  const unverified = unverifiable
    ? ` (${String(unverifiable)} paragraph(s) could not be checked word for word)`
    : '';
  const reason = `${verb} ${String(base.count)} change(s) in paragraphs ${String(span[0] + 1)}-${String(span[1] + 1)}${unverified}`;
  return { ...base, status: unverifiable ? 'applied' : 'verified', code: 'done', reason };
}
