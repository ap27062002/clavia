import { PROBE_TEXT } from '../../probe';
import { debugLog, errorMessage, traceStep } from '../trace';
import type { ChangeEntry, Region } from '../types';
import { changeKeyOf, dateIso, INSIDE_RELATION } from './wordReads';

interface ListArgs {
  context: Word.RequestContext;
  items: Word.Paragraph[];
  region: Region;
  spanWhole: Word.Range;
  me: string | null;
}

/**
 * Every pending change in the clause paragraphs, with its place in the paragraph's displayed text
 * (what Word shows: inserted AND struck-through text).
 */
export async function listChanges({
  context,
  items,
  region,
  spanWhole,
  me,
}: ListArgs): Promise<ChangeEntry[]> {
  const rows: number[] = [];
  for (let index = region.first; index <= region.last; index++) rows.push(index);
  const lists = rows.map((paraIndex) => {
    const changes = items[paraIndex].getTrackedChanges();
    changes.load('items/type,items/author,items/date,items/text');
    return changes;
  });
  await context.sync();
  const prefixes = lists.map((list, row) =>
    list.items.map((change) => {
      const prefix = items[rows[row]]
        .getRange('Start')
        .expandTo(change.getRange().getRange('Start'));
      prefix.load('text');
      return prefix;
    }),
  );
  const inPara = lists.map((list, row) =>
    list.items.map((change) =>
      change.getRange().compareLocationWith(items[rows[row]].getRange('Whole')),
    ),
  );
  const inSpan = lists.map((list) =>
    list.items.map((change) => change.getRange().compareLocationWith(spanWhole)),
  );
  await context.sync();
  return lists.flatMap((list, row) =>
    list.items.map((change, position) => {
      const type = String(change.type || '');
      const text = String(change.text || '');
      const author = String(change.author || '');
      const isIns = /^added$/i.test(type);
      return {
        para: rows[row],
        tc: change,
        type,
        author,
        date: dateIso(change.date),
        text,
        isIns,
        isDel: /^deleted$/i.test(type),
        isFmt: /^formatted$/i.test(type),
        off: String(prefixes[row][position].text || '').length,
        len: text.length,
        cross: !INSIDE_RELATION.test(String(inPara[row][position].value)),
        inSpan: INSIDE_RELATION.test(String(inSpan[row][position].value)),
        key: changeKeyOf(change),
        mine: !!me && author === me,
        probe: !!me && author === me && isIns && PROBE_TEXT.test(text),
      };
    }),
  );
}

/** Left-over author probes of mine, from an earlier run that could not clean up. */
export async function sweepProbes(
  context: Word.RequestContext,
  changes: ChangeEntry[],
  trace: string[],
) {
  const probes = changes.filter((change) => change.probe);
  if (!probes.length) return;
  probes.forEach((change) => {
    try {
      change.tc.reject();
    } catch {
      // best effort
    }
  });
  try {
    await context.sync();
    traceStep(trace, 'swept', probes.length);
  } catch (error) {
    debugLog('probe sweep failed:', errorMessage(error));
  }
}
