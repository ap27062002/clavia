// The requester view's header name and its one Messages list (LB-523), kept apart from the
// screen so they can be tested without a DOM.
//
// ONE SECTION, MESSAGES (legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags,
// pm:request-2026-11-07-lb-523-requester-view.md "the comments and messages should come under one
// section messages only"). The document comments that reach this person and the lines that reach
// them are drawn in one list, newest first. Nothing new is read: each half is still read and
// narrowed as before (List Comments (gated), List Activity (gated)), so merging them shows nobody
// anything they did not already see.

/** Who the header says is signed in: the session's own person, never the request's submitter. */
export function signedInAs(me: { name?: string; email?: string }): string {
  return me.name?.trim() || me.email?.trim() || 'you'
}

export type FeedItem<C, L> = { kind: 'comment'; at: number; item: C } | { kind: 'line'; at: number; item: L }

/**
 * The comment threads and the message threads in one list, newest first. A thread is placed by
 * when it was started (its root line, or the comment itself), so a reply never moves it. Something
 * with no time goes last; ties keep their order, comments before lines.
 *
 * THE LINES ARE PAGED AND THE COMMENTS ARE NOT. `heldBefore` is the time the lines read has
 * reached: a comment older than it is held back, so the list is in its true order and Show
 * earlier messages only ever adds to its foot. See `linesReachBack`.
 */
export function oneFeed<C extends { at?: number }, L extends { at?: number }>(
  comments: readonly C[],
  lines: readonly L[],
  heldBefore = -Infinity,
): FeedItem<C, L>[] {
  const time = (at?: number) => (typeof at === 'number' && Number.isFinite(at) ? at : -Infinity)
  const all: FeedItem<C, L>[] = [
    ...comments.flatMap((item) => (time(item.at) >= heldBefore ? [{ kind: 'comment' as const, at: time(item.at), item }] : [])),
    ...lines.map((item) => ({ kind: 'line' as const, at: time(item.at), item })),
  ]
  return all
    .map((x, i) => ({ x, i }))
    .sort((a, b) => (b.x.at === a.x.at ? a.i - b.i : b.x.at > a.x.at ? 1 : -1))
    .map(({ x }) => x)
}

/**
 * How far back the lines read has reached, for `oneFeed`'s `heldBefore`. It is taken from every
 * row the read returned, not only the ones drawn as messages, so a page of status moves still
 * counts. Before the first read answers every comment waits (Infinity), so nothing is drawn and
 * then moved; once every page is read, or the read failed, nothing is held back (-Infinity).
 */
export function linesReachBack(rows: readonly { at?: number }[] | undefined, more: boolean, failed: boolean): number {
  if (failed) return -Infinity
  if (!rows) return Infinity
  if (!more) return -Infinity
  const times = rows.flatMap((r) => (typeof r.at === 'number' && Number.isFinite(r.at) ? [r.at] : []))
  return times.length ? Math.min(...times) : -Infinity
}
