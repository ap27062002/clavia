/// <reference types="office-js" />
import type { ClauseRecord, ClauseRecords, EngineClause } from '../../types';
import type { RunState } from '../outcome/record';
import { textHash } from '../outcome/trace';
import type { ClauseInputs, ModeFlags } from '../plan/inputs';

/** Everything the Word body of one apply reads, built once before Word.run. */
export interface RunContext {
  context: Word.RequestContext;
  clause: EngineClause;
  records: ClauseRecords;
  inputs: ClauseInputs;
  mode: ModeFlags;
  state: RunState;
  /** WordApi 1.4: getReviewedText. */
  canReview: boolean;
  /** WordApi 1.6: getTrackedChanges. */
  canListChanges: boolean;
  /** The user's own Track Changes setting, read first so an untracked apply can put it back. */
  userTrackMode: Word.ChangeTrackingMode | 'Off' | 'TrackAll' | 'TrackMineOnly' | null;
}

const SAME_PARAGRAPH_GUARD = true;

/**
 * [C-07] After a first apply the paragraph no longer matches the OLD wording, so the scoring can
 * settle on a SECOND copy elsewhere (a schedule, an annex). A repeat click of the same stale
 * suggestion that now lands on another paragraph is refused; a fresh analysis carries different
 * clause text and may legitimately point elsewhere.
 */
export function movedSinceLastApply(
  previous: ClauseRecord | undefined,
  args: { landedOn: number; title: string; originalText: string },
): number | undefined {
  if (!SAME_PARAGRAPH_GUARD || !previous) return undefined;
  const wasWritten = /^(verified|applied|verification-failed)$/.test(String(previous.status));
  const paragraph = previous.paragraph;
  if (!wasWritten || typeof paragraph !== 'number' || paragraph === args.landedOn) return undefined;
  if (String(previous.titleAtApply ?? '') !== args.title) return undefined;
  const srcHash = previous.srcHash;
  return srcHash && srcHash === textHash(args.originalText) ? paragraph : undefined;
}
