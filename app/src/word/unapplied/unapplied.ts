import { inHost, type HostKind } from '@/review/logic/hostWords';

import type { ApplyCode } from '../engine/apply/outcome/messages';
import { type ClauseRecord, type ClauseRecords, isAcceptRecordKey } from '../engine/types';


/**
 * Which of the card's three states one apply gets.
 *
 * `failed` is the alarm: the document would not take the edit. `no-change` is the quiet half — the
 * engine did the right thing and there was nothing to write — and it must not accuse the engine of
 * failing. What a reader needs from either is the same fact: their contract is as it was.
 *
 * `may-have-changed` is the one where that fact does not hold, so neither of the others can carry
 * it: the write was rejected PART WAY and the read-back could not prove the clause is still as it
 * was. The reader needs the opposite advice — check the clause, and take back what landed — which
 * is why it is a state of its own rather than a third shade of `failed`.
 */
export type ApplyCardState = 'failed' | 'may-have-changed' | 'no-change';

/**
 * What the reader is shown for each code the apply engine can answer, and nothing for the codes
 * where the document really did take the edit.
 *
 * It is keyed by CODE rather than read off `CODE_LEVEL`, and that is the point of the table: four
 * codes at `info` level wrote nothing at all, and both blocks branched on `level === 'error'` — so
 * an apply the engine had correctly declined collapsed the card to the settled "Applied" row and
 * told the host it had succeeded. The level cannot tell those apart from a success, because at the
 * engine's end they are not failures.
 *
 * `Record<ApplyCode, …>` is the guard: a code added to the engine cannot compile until somebody has
 * decided what the reader sees for it.
 *
 * Two codes are deliberately NOT here. `mismatch` (warning) and `comment-only` (success) both
 * CHANGED the document — tracked changes that do not quite match the suggestion, and a comment on a
 * clause that already read as proposed — so "nothing changed" would be the lie this table exists to
 * stop. They stay with the applied card, which has the undo their sentences ask for; the advisory
 * half of them is still unreported, and `ContractReview/changelog/2026-10-19-no-snackbars.md` keeps
 * that list.
 *
 * `partial` and `unconfirmed` are the two codes that reach the document and still land here. The
 * engine only answers either after `probeAfterFailure` has failed to prove the clause is as it was,
 * so some of the tracked changes may already be in the contract — the same reasoning that keeps
 * `mismatch` out, except that these two cannot go to the applied card either: their record is at
 * error level, and the applied set is the success-level records, so the clause would land back on
 * the plain proposal with no undo at all. They get `may-have-changed`, which says so and carries
 * the undo.
 */
const CARD_STATE: Record<string, ApplyCardState | undefined> = {
  done: undefined,
  'done-untracked': undefined,
  'comment-only': undefined,
  'accepted-only': undefined,
  mismatch: undefined,
  'no-change': 'no-change',
  'no-row': 'no-change',
  'no-original': 'no-change',
  'no-proposal': 'no-change',
  'not-found': 'failed',
  ambiguous: 'failed',
  'low-match': 'failed',
  'too-large': 'failed',
  'old-word': 'failed',
  'unmatched-part': 'failed',
  'already-elsewhere': 'failed',
  partial: 'may-have-changed',
  'read-only': 'failed',
  'save-problem': 'failed',
  error: 'failed',
  unconfirmed: 'may-have-changed',
  'track-unknown': 'failed',
  'changed-since': 'failed',
} satisfies Record<ApplyCode, ApplyCardState | undefined>;

/**
 * Codes only the Google Docs host answers (gdocs/engine/types.ts). 'suggest-not-allowed': the
 * clause sits where Google takes no suggestion, so Apply as tracked change and Apply with comment
 * wrote nothing and Apply without tracking stays (the PM's answer to
 * q.google-docs-add-on-apply-suggestion-where-suggest-is-not-allowed).
 */
const GOOGLE_CARD_STATE: Record<string, ApplyCardState> = {
  'suggest-not-allowed': 'failed',
  // someone edited the document twice over between the engine's read and its write; the clause
  // itself still read as the run saw it, so the card offers Try again, never Re-run
  'edited-meanwhile': 'failed',
};

/**
 * The Google Docs sidebar's own sentences: for its own codes, and for a Word code whose advice
 * cannot work in Google Docs. Shown only for the google host; the Word pane keeps APPLY_MESSAGES.
 */
const GOOGLE_MESSAGES: Record<string, string> = {
  'suggest-not-allowed':
    'Google Docs takes no suggestion here, so nothing was changed. Apply it without tracking instead.',
  'edited-meanwhile': 'The document was being edited at the same moment, so nothing was changed. Try again.',
  // the add-on takes at most 200 requests in one write (gdocs/engine/docsApi.ts MAX_BATCH_REQUESTS),
  // and the apply is never split, so it stays all or nothing
  'too-large': 'This change is too large for one Google Docs edit. Shorten the wording, or apply it in parts.',
  // Word breaks the tie by where the cursor is; Google tells an add-on nothing about the cursor
  // (gdocs/engine/locate.ts), so "go to the clause and apply it there" would be refused again
  ambiguous:
    'The clause\'s words appear more than once in the document, so nothing was changed. Make the wording unique in the document, or change it there by hand.',
};

/** The card one apply code gets, or nothing where the edit reached the document. */
export function applyCardStateFor(code: string): ApplyCardState | undefined {
  return CARD_STATE[code] ?? GOOGLE_CARD_STATE[code];
}

/**
 * The record one clause's last apply left behind, where that apply did not settle as applied.
 *
 * The records are the only place either block writes an apply's answer down, and reading them is
 * what makes this survive the add-in's tab bar: `buildOutcome` always writes an entry under the
 * clause id, whatever the level, and both blocks keep the engine's answer. An UNDO never writes one
 * — it either clears the apply's entry or leaves it alone — so an entry here is always the last
 * apply's, and its `code` is always an apply code.
 */
export function unappliedIn(records: ClauseRecords, clauseId: string): ClauseRecord | undefined {
  const record = records[clauseId];
  return record && applyCardStateFor(record.code) ? record : undefined;
}

/** The same rule over a whole playbook: which clauses the proposal is not settled in, and why. */
export function unappliedCodesIn(records: ClauseRecords): ReadonlyMap<string, string> {
  const unapplied = new Map<string, string>();
  for (const [key, record] of Object.entries(records)) {
    // an accept's entry is a different write with its own vocabulary
    if (isAcceptRecordKey(key)) continue;
    if (applyCardStateFor(record.code)) unapplied.set(key, record.code);
  }
  return unapplied;
}

/**
 * What each apply code means, in words for the reader. Never the engine's reason or trace.
 * `Record<ApplyCode, string>` makes a new engine code fail to compile until it has a sentence.
 */
export const APPLY_MESSAGES: Record<ApplyCode, string> = {
  done: 'The wording was added to the document as a tracked change.',
  'done-untracked': 'The wording was added to the document without tracking.',
  'comment-only': 'The clause already read as proposed, so only your comment was added.',
  'accepted-only': 'The other side\'s matching changes were accepted, so nothing else was needed.',
  'no-change': 'The clause already says this, so nothing in the document changed.',
  'no-row': 'This clause is not linked to a row in the review, so nothing was changed.',
  'no-original': 'The analysis did not send the clause\'s current wording, so there was nothing to change.',
  'no-proposal': 'There is no proposed wording for this clause, so nothing was changed.',
  'not-found': 'Word could not find this clause in the document. The document is unchanged.',
  ambiguous: 'This wording appears in more than one place, so nothing was changed. Go to the clause and apply it there.',
  'low-match': 'The clause in the document is too different from the analysed text to change safely. The document is unchanged.',
  'too-large': 'This clause is too long to change in one step. The document is unchanged.',
  'old-word': 'This version of Word cannot make this change. The document is unchanged.',
  'unmatched-part': 'Part of the clause could not be matched in the document, so nothing was changed.',
  mismatch: 'The changes were added, but the clause does not read exactly as proposed. Check it in Word.',
  partial: 'Word stopped part way. Some changes may already be in the clause. Check it, then undo what landed.',
  'read-only': 'The document is read-only, so nothing was changed.',
  'save-problem': 'Word could not save the change. The document is unchanged.',
  error: 'Something went wrong in Word. The document is unchanged.',
  'already-elsewhere': 'This wording is already somewhere else in the document, so nothing was changed.',
  unconfirmed: 'Word did not confirm the change. Some of it may be in the clause. Check it, then undo what landed.',
  'track-unknown': 'Word did not say whether Track Changes is on, so nothing was changed. Try again.',
  'changed-since': 'This clause changed in the document since the playbook ran, so nothing was changed. Run the playbook again.',
};

/**
 * What happened, as a sentence, in the host's words (Word's sentences name Word; the Google Docs
 * sidebar's name Google Docs). An unknown code gets a general sentence.
 */
export function applyOutcomeMessage(code: string, kind?: HostKind): string {
  const word = (APPLY_MESSAGES as Record<string, string>)[code];
  const sentence = (kind === 'google' ? (GOOGLE_MESSAGES[code] ?? word) : (word ?? GOOGLE_MESSAGES[code])) ?? APPLY_MESSAGES.error;
  return inHost(sentence, kind);
}
