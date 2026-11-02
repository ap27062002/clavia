import { fold, invisible, squash } from '../../text/normalize';
import { wordKeys } from '../../text/tokens';
import type { Op } from '../types';

/** Word's reported text with every run of whitespace as one space and no leading space. */
export function collapse(value: unknown): string {
  return invisible(String(value ?? ''))
    .replace(/\r/g, ' ')
    .replace(/[\s  -​  ]+/g, ' ')
    .replace(/^ /, '');
}

export interface TrackedChangeFacts {
  isInsertion: boolean;
  /** The change's text, collapsed and trimmed. */
  text: string;
  /** The clean text from its paragraph's start up to the change, collapsed. */
  prefix: string;
  /** Where its paragraph starts in BEFORE, and how long it is. */
  paraStart: number;
  paraLength: number;
}

export interface ClausePlan {
  before: string;
  spanS: number;
  spanE: number;
  ops: Op[];
}

// an insertion found by its text when the measured position does not line up: only if that text
// occurs exactly once in the paragraph
function findInsertion(
  change: TrackedChangeFacts,
  before: string,
  offset: number,
  placed: boolean,
): number {
  let start = placed ? before.indexOf(change.text, offset) : -1;
  if (start >= 0 && start > offset + 1) start = -1;
  if (start >= 0) return start;
  const paraEnd = change.paraStart + change.paraLength;
  const first = before.indexOf(change.text, change.paraStart);
  const unique =
    (first >= 0 &&
      first + change.text.length <= paraEnd &&
      before.indexOf(change.text, first + 1) < 0) ||
    (first >= 0 && before.indexOf(change.text, first + 1) > paraEnd);
  return unique ? first : -1;
}

/**
 * STEP 8b: a counterparty change inside the clause the proposal keeps exactly as it is. An
 * insertion no op touches, or a deletion an op at its place does not put back.
 */
export function isAgreedChange(change: TrackedChangeFacts, plan: ClausePlan): boolean {
  const { before, spanS, spanE, ops } = plan;
  if (!change.text) return false;
  const offset = change.paraStart + change.prefix.length;
  const placed = squash(before.slice(change.paraStart, offset)) === squash(change.prefix);
  if (change.isInsertion) {
    const start = findInsertion(change, before, offset, placed);
    if (start < 0) return false;
    const end = start + change.text.length;
    if (start < spanS || end > spanE) return false; // outside the clause
    return !ops.some(
      (op) =>
        (op.from < end && op.to > start) || (op.from === op.to && op.from > start && op.from < end),
    );
  }
  if (!placed) return false; // a deletion cannot be placed by its text
  if (offset < spanS || offset > spanE) return false;
  return !ops.some((op) => op.from <= offset && offset <= op.to && putsBack(op.text, change.text));
}

/**
 * Does an edit's new wording bring back a deleted passage? Compared by words, because the diff cuts
 * its edits at word and punctuation tokens: restoring a deleted "three (3)" over the inserted
 * "ten (10)" is the edit "ten (10" -> "three (3", the ")" both share left standing. Compared
 * letter for letter that edit did not "put back" the deletion, so the deletion was accepted and
 * the counterparty's struck "three (3)" vanished from the document. The diff now takes a
 * bracket's ")" into the edit that opens it (ops.ts `closeBrackets`), but other punctuation an
 * edit stops short of (a quote, a full stop) still needs the word compare.
 */
function putsBack(inserted: string, deleted: string): boolean {
  if (squash(fold(inserted)).includes(squash(fold(deleted)))) return true;
  const deletedWords = wordKeys(deleted);
  if (!deletedWords.length) return false;
  return ` ${wordKeys(inserted).join(' ')} `.includes(` ${deletedWords.join(' ')} `);
}
