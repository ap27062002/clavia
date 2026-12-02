// The Google Docs engine's codes. Each list is the Word engine's own, plus the few only Google
// needs; Accept changes and its Undo answer the Word engine's codes unchanged. Codes, never
// sentences: the words are the pane's. The Google host (../googleDocsHost.ts) hands the review
// only codes the Word host answers, plus 'suggest-not-allowed' and 'edited-meanwhile', which
// word/unapplied words.

import { APPLY_CODES, CODE_LEVEL } from '@/word/engine/apply/outcome/messages';
import { UNDO_CODES, UNDO_LEVELS } from '@/word/engine/undo/messages';
import type { ClauseRecords, EngineLevel, EngineOutcome } from '@/word/engine/types';

import type { DocsTransport } from '../bridge/transport';

export const GDOCS_APPLY_CODES = [
  ...APPLY_CODES,
  /**
   * The clause sits where Google takes no suggestion (a header or footer), or the batch held a
   * request Google refuses in suggest mode. Nothing was written. What the card offers then is
   * q.google-docs-add-on-apply-suggestion-where-suggest-is-not-allowed: the engine chooses no
   * fallback, and never writes a plain edit in its place.
   */
  'suggest-not-allowed',
  /**
   * requiredRevisionId refused the write twice: someone was editing the document (anywhere in it)
   * at the same moment, the engine read again and retried once, and clashed again. Nothing was
   * written. Not 'changed-since': the clause itself was re-checked and still read as the run saw
   * it, so the same apply can simply be tried again.
   */
  'edited-meanwhile',
] as const;
export type GdocsApplyCode = (typeof GDOCS_APPLY_CODES)[number];

export const GDOCS_APPLY_LEVELS: Record<GdocsApplyCode, EngineLevel> = {
  ...CODE_LEVEL,
  'suggest-not-allowed': 'error',
  'edited-meanwhile': 'error',
};

export const GDOCS_UNDO_CODES = [
  ...UNDO_CODES,
  /**
   * Someone accepted the suggestion the apply wrote, so there is none left to take out. What Undo
   * does then is q.google-docs-add-on-undo-suggestion-after-an-accept; the record is kept.
   */
  'accepted',
  /** Google refused the edit: comment or view access only. */
  'read-only',
  /** As the apply's 'edited-meanwhile': two revision clashes, nothing deleted, the row stays applied. */
  'edited-meanwhile',
] as const;
export type GdocsUndoCode = (typeof GDOCS_UNDO_CODES)[number];

export const GDOCS_UNDO_LEVELS: Record<GdocsUndoCode, EngineLevel> = {
  ...UNDO_LEVELS,
  accepted: 'warning',
  'read-only': 'error',
  'edited-meanwhile': 'error',
};

/** What every entry point is handed besides the clause: the document, and the records so far. */
export interface EngineArgs {
  records: ClauseRecords;
  docs: DocsTransport;
}

/** An engine outcome with its step trace (ids, counts and indexes, never clause words). */
export interface TracedOutcome<TCode extends string> extends EngineOutcome {
  code: TCode;
  reason: string;
  diag: string;
}

/**
 * Fields a Google apply keeps on its record, besides the Word record's own. Ids and hashes, so an
 * undo can find its own suggestions and tell whether anyone wrote inside them.
 */
export interface GdocsApplyDetails {
  host: 'gdocs';
  tabId: string;
  segmentId?: string;
  /** The ids Google answered for the suggestions this apply made (createdSuggestionIds). */
  suggestionIds: string[];
  /** Per suggestion id, a hash of the words it adds and the words it strikes, as written. */
  suggestionHashes: Record<string, string>;
  /** The comments this card's applies anchored (insertComment's commentThread.commentId). */
  commentIds: string[];
  /** The clause's first index once written. */
  regionStart: number;
  /**
   * Only with a flag on (GDOCS_FLAGS): the clause's words and text style before the apply, to
   * write back after an apply without tracking or once the suggestion was accepted. Holds contract
   * words, so it is never made while its flag is off.
   */
  restore?: SavedRestore;
}

/** What a restore writes back, and the range it writes over once the apply's words are plain. */
export interface SavedRestore {
  start: number;
  /** End of the clause's words once the apply's words are plain text (untracked, or accepted). */
  end: number;
  /** textHash of the clause's words then, squashed: a restore refuses once they read otherwise. */
  afterHash: string;
  runs: { text: string; style: Record<string, unknown> }[];
}
