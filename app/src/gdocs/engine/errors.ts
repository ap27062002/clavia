import { isDocsError } from '../bridge/transport';

/** What a refusal from Google means for the card, before each engine words it as its own code. */
export type DocsFailure =
  /**
   * requiredRevisionId refused: someone edited ANYWHERE in the document between the engine's read
   * and its write. It says nothing about the clause: each engine reads again and retries once, and
   * its own re-check answers 'changed-since' when the clause itself moved.
   */
  | 'revision-clash'
  | 'read-only'
  | 'suggest-not-allowed'
  | 'unanswered'
  | 'save-problem'
  | 'error';

// Google's wording for these is not confirmed: requiredRevisionId's refusal is documented only as
// "400 bad request", and suggest mode's refusal not at all. The tests pin the fake's wording.
const REVISION_RE = /revision/i;
const SUGGEST_RE = /suggest/i;
const NO_ACCESS_RE = /permission|PERMISSION_DENIED|read.?only|insufficient|not allowed to edit|forbidden/i;

export function classifyFailure(error: unknown): DocsFailure {
  const message = error instanceof Error ? error.message : String(error);
  if (isDocsError(error)) {
    if (error.unanswered) return 'unanswered';
    if (error.status === 403 || NO_ACCESS_RE.test(message)) return 'read-only';
    if (error.status === 400 && REVISION_RE.test(message)) return 'revision-clash';
    if (error.status === 400 && SUGGEST_RE.test(message)) return 'suggest-not-allowed';
    if (error.status !== undefined && error.status >= 500) return 'save-problem';
    return 'error';
  }
  if (NO_ACCESS_RE.test(message)) return 'read-only';
  return 'error';
}

export const errorText = (error: unknown) => (error instanceof Error ? error.message : String(error));

/** How many times an engine writes after a revision clash before it gives up: once more. */
export const REVISION_RETRIES = 1;
