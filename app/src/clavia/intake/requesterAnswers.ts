// What the requester view says when an answer is not a plain success (LB-344,
// rule-differs:screen.requester-portal.not-ok-answer). Kept beside the screen, not in the
// shared data layer, so the request page's own answers are not changed from here.

/**
 * What the Documents section draws. A refused or failed read is said, with its reason —
 * never "No documents yet", which would tell the requester legal has shared nothing.
 * A read that has not answered yet is `loading`, never the empty state: "Nothing shared yet"
 * while the read runs is the same false statement. Only an answer with no rows is `empty`.
 */
export function documentsState(read: {
  data: readonly unknown[] | undefined
  error: unknown
}): 'failed' | 'loading' | 'list' | 'empty' {
  if (read.error) return 'failed'
  if (read.data === undefined) return 'loading'
  return read.data.length ? 'list' : 'empty'
}

/**
 * Send Answer's success test. `Legal Intake | Add Note` says `ok: true` on every path that
 * wrote the reply, so only that is a success: `ok: false`, and an answer with no status at
 * all (an envelope that could not be read comes back as `{}`), are failures, and the
 * requester keeps their text and is told it was not sent.
 */
export function sentAnswer<T extends { ok?: boolean; error?: string }>(
  result: T | null | undefined,
  /** what to say when the run gives no reason: a reply to a message says so in its own words */
  fallback = 'Your answer could not be sent.',
): T {
  if (result?.ok === true) return result
  throw new Error(result?.error || fallback)
}
