import type { ClauseRecord } from '../types';

const UNCLEAN_APPLY = /^(unsafe|error|verification-failed|preflight-failed)$/;

export interface ApplyTrace {
  /** How many edits the apply wrote ('rri' = 3); finding fewer means part of it left no redline. */
  editsWritten: number;
  /** [P6] Counterparty changes the apply ACCEPTED: no longer tracked, so they cannot come back. */
  acceptedGone: number;
  priorStatus: string;
  /** The apply itself did not finish cleanly. */
  priorUnclean: boolean;
  /** The apply wrote with Track Changes OFF, so it left no redlines of ours in the clause. */
  untracked: boolean;
}

/** What the apply recorded about its own run, read from the record's typed fields. */
export function readApplyTrace(record: ClauseRecord | undefined): ApplyTrace {
  const edits = typeof record?.edits === 'string' ? record.edits : '';
  const accepted = typeof record?.accepted === 'number' ? record.accepted : 0;
  const priorStatus = String(record?.status || '');
  return {
    editsWritten: edits.replace(/[^a-z]/gi, '').length,
    acceptedGone: accepted,
    priorStatus,
    priorUnclean: UNCLEAN_APPLY.test(priorStatus),
    untracked: record?.tracked === false,
  };
}
