import { traceStep } from '../trace';
import type { ChangeInfo, ClauseWindow, ParaView, Region } from '../types';
import { clauseWindowOf, selectTargets, uniqueChanges } from './clauseWindow';

/** The clause's window in each paragraph, cut at the paragraph's own (non-crossing) changes. */
export function clauseWindows(
  paras: ParaView[],
  clause: string[],
  region: Region,
  changes: ChangeInfo[],
) {
  const windows: Record<number, ClauseWindow> = {};
  for (let index = region.first; index <= region.last; index++) {
    const spans = changes
      .filter((change) => change.para === index && !change.cross)
      .map((change): [number, number] => [change.off, change.off + change.len]);
    windows[index] = clauseWindowOf(paras[index], clause, spans);
  }
  return windows;
}

interface TargetsArgs<TChange extends ChangeInfo> {
  paras: ParaView[];
  clause: string[];
  region: Region;
  changes: TChange[];
  includeOwn: boolean;
  trace: string[];
}

/** STEP 8: which of the listed changes this clause owns, and how many it leaves alone. */
export function clauseTargets<TChange extends ChangeInfo>(args: TargetsArgs<TChange>) {
  const { paras, changes, includeOwn, trace } = args;
  const windows = clauseWindows(paras, args.clause, args.region, changes);
  const partial = Object.keys(windows)
    .map(Number)
    .filter((index) => !windows[index].whole);
  if (partial.length) {
    const bounds = partial.map(
      (index) =>
        `${String(index + 1)}:${String(windows[index].start)}-${String(windows[index].end)}`,
    );
    traceStep(trace, 'window', bounds);
  }
  const unique = uniqueChanges(changes);
  const displays = Object.fromEntries(paras.map((para) => [para.index, para.display]));
  const targetSet = selectTargets({ unique, windows, displays, includeOwn });
  const targets = unique.filter((change) => targetSet.has(change));
  const ownKept = includeOwn ? 0 : unique.filter((change) => change.mine).length;
  const outsideKept = unique.filter((change) => !change.mine && !targetSet.has(change)).length;
  traceStep(trace, 'changes', {
    all: unique.length,
    target: targets.length,
    own: ownKept,
    outside: outsideKept,
  });
  return { targetSet, targets, ownKept, outsideKept };
}
