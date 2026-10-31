import {
  clauseWords,
  findRival,
  growRegion,
  holdsSelection,
  isTooWeak,
  pickTwin,
  rankCandidates,
} from '../pure/locateClause';
import { debugLog, errorMessage, traceStep } from '../trace';
import type { AcceptResult, ParaView, Region } from '../types';
import { rangeBetween } from './wordReads';

// share of the clause's words that must be found in the located paragraphs
const MIN_CLAUSE_COVERAGE = 0.6;

interface LocateArgs {
  context: Word.RequestContext;
  items: Word.Paragraph[];
  paras: ParaView[];
  sourceText: string;
  trace: string[];
}

export type Located = { clause: string[]; region: Region } | { failed: AcceptResult };

/** STEP 7: find the clause by its words; a second copy is settled by the cursor, then by pending changes. */
export async function locateInWord({
  context,
  items,
  paras,
  sourceText,
  trace,
}: LocateArgs): Promise<Located> {
  const clause = clauseWords(sourceText, paras);
  if (clause.length < 3) {
    return {
      failed: { status: 'skipped', code: 'no-text', reason: 'clause text has fewer than 3 words' },
    };
  }
  const candidates = rankCandidates(clause, paras);
  const top = candidates[0];
  if (!top || isTooWeak(top, clause)) {
    const reason = `best paragraph matched ${String(top?.hit ?? 0)} of ${String(clause.length)} clause words`;
    return { failed: { status: 'preflight-failed', code: 'not-found', reason } };
  }
  let region = growRegion(paras, clause, top);
  const rival = findRival(candidates, region, top);
  if (rival) {
    const both: [Region, Region] = [region, growRegion(paras, clause, rival)];
    const picked = await pickBetween(context, items, both);
    traceStep(trace, 'twin', {
      a: [both[0].first + 1, both[0].last + 1],
      b: [both[1].first + 1, both[1].last + 1],
      pick: picked.pick,
      why: picked.why,
    });
    if (picked.pick < 0) {
      const reason = `clause wording found at paragraphs ${String(both[0].first + 1)} and ${String(both[1].first + 1)}`;
      return { failed: { status: 'preflight-failed', code: 'ambiguous', reason } };
    }
    region = both[picked.pick];
  }
  const coverage = Math.round(region.coverage * 100);
  traceStep(trace, 'region', {
    first: region.first + 1,
    last: region.last + 1,
    anchor: region.anchor + 1,
    coverage,
  });
  if (region.coverage < MIN_CLAUSE_COVERAGE) {
    const reason = `Only ${String(coverage)}% of the clause words were found in paragraphs ${String(region.first + 1)}-${String(region.last + 1)}`;
    return { failed: { status: 'preflight-failed', code: 'low-match', reason } };
  }
  return { clause, region };
}

async function pickBetween(
  context: Word.RequestContext,
  items: Word.Paragraph[],
  both: [Region, Region],
) {
  const spanOf = (region: Region) => rangeBetween(items[region.first], items[region.last]);
  const pending = both.map((region) => {
    const changes = spanOf(region).getTrackedChanges();
    changes.load('items/type');
    return changes;
  });
  await context.sync();
  let relations: string[] | null = null;
  try {
    const selection = context.document.getSelection();
    const compared = both.map((region) => spanOf(region).compareLocationWith(selection));
    await context.sync();
    relations = compared.map((relation) => String(relation.value));
  } catch (error) {
    debugLog('selection check skipped:', errorMessage(error));
    relations = null;
  }
  const holds: [boolean, boolean] = relations
    ? [holdsSelection(relations[0]), holdsSelection(relations[1])]
    : [false, false];
  return pickTwin(holds, [pending[0].items.length > 0, pending[1].items.length > 0]);
}
