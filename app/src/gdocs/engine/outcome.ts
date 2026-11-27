import { codeFor } from '@/word/engine/apply/outcome/codeFor';
import type { ApplyTrace } from '@/word/engine/apply/outcome/trace';
import type { ApplyResult, CommentOutcome } from '@/word/engine/apply/types';
import type { ClauseRecord, ClauseRecords, EngineClause, EngineOutcome } from '@/word/engine/types';

import { GDOCS_APPLY_LEVELS, type GdocsApplyCode, type GdocsApplyDetails } from './types';

/** An apply's result, with what Google answered for it. */
export interface GdocsApplyResult extends Omit<ApplyResult, 'code'> {
  code?: GdocsApplyCode;
  details?: Partial<GdocsApplyDetails>;
}

export interface GdocsRunState {
  trace: ApplyTrace;
  edits?: string;
  comment?: CommentOutcome;
  commentText: string;
}

/** The Google fields a record holds, read back as typed; empty for a record without them. */
export function gdocsDetails(record: ClauseRecord | undefined): Partial<GdocsApplyDetails> {
  if (!record || record.host !== 'gdocs') return {};
  return record as unknown as Partial<GdocsApplyDetails>;
}

/**
 * [carry] A second press on an applied card that writes nothing (no change, or refused) still
 * leaves the first apply's suggestions in the document: their ids stay on the record, or Undo
 * could no longer find them. A second apply that writes adds its ids to the first's.
 */
function carried(prior: Partial<GdocsApplyDetails>, now: Partial<GdocsApplyDetails>): Partial<GdocsApplyDetails> {
  const suggestionIds = [...new Set([...(prior.suggestionIds ?? []), ...(now.suggestionIds ?? [])])];
  const commentIds = [...new Set([...(prior.commentIds ?? []), ...(now.commentIds ?? [])])];
  if (!suggestionIds.length && !commentIds.length && !now.restore && !prior.restore) return now;
  return {
    ...prior,
    ...now,
    suggestionIds,
    suggestionHashes: { ...(prior.suggestionHashes ?? {}), ...(now.suggestionHashes ?? {}) },
    commentIds,
    ...((now.restore ?? prior.restore) ? { restore: now.restore ?? prior.restore } : {}),
  };
}

/** The single exit every Google apply goes through, as the Word engine's buildOutcome. */
export function buildGdocsOutcome(args: {
  clause: EngineClause;
  records: ClauseRecords;
  result: GdocsApplyResult;
  state: GdocsRunState;
}): EngineOutcome & { code: GdocsApplyCode } {
  const { clause, records, result, state } = args;
  const code: GdocsApplyCode = result.code ?? codeFor({ ...result, code: undefined });
  const level = GDOCS_APPLY_LEVELS[code];
  const details = carried(gdocsDetails(records[clause.id]), result.details ?? {});
  const record: ClauseRecord = {
    status: result.status,
    level,
    code,
    reason: result.reason ?? '',
    diag: state.trace.toString(),
    paragraph: typeof result.paragraphIndex === 'number' ? result.paragraphIndex : null,
    titleAtApply: clause.title,
    srcHash: typeof result.srcHash === 'string' ? result.srcHash : null,
    ...(result.afterKeys?.length ? { textKeys: result.afterKeys } : {}),
    edits: state.edits ?? '',
    accepted: 0,
    tracked: result.tracked,
    commentOutcome: state.comment,
    commentText: state.comment === true ? state.commentText : undefined,
    ...(Object.keys(details).length ? { host: 'gdocs', ...details } : {}),
  };
  return { code, level, records: { ...records, [clause.id]: record } };
}
