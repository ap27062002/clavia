// How the contract page pages back through its linked request's thread (LB-328).
//
// The contract page read only the newest ACTIVITY_PAGE_SIZE lines of the request's thread and
// had no control for more, so a long thread looked complete when it was not
// (legal-activity.r.the-thread-must-page-to-its-end). It now pages the same way the request
// page does: "Show earlier activity", one page more each press, the thread already drawn kept
// on screen while the bigger page loads, and a failed press said beside the control.
//
// The decisions are pure so they can be tested without rendering the page.

export type EarlierControl = {
  /** the words on the button */
  label: string
  /** pressed while a read runs, it would ask twice */
  disabled: boolean
}

/**
 * The "Show earlier activity" button, or null when there is nothing older to fetch.
 *
 * `held` means a thread for THIS request is already on screen. Offering the control when
 * nothing is hidden would make a complete thread look shortened, so it shows only when the
 * read says more exist, a bigger page is on its way, or the last press failed.
 */
export function earlierControl(s: {
  hasMore: boolean | undefined
  loading: boolean
  pages: number
  failed: boolean
  held: boolean
}): EarlierControl | null {
  const pending = s.loading && s.pages > 1 && s.held
  if (!s.hasMore && !pending && !s.failed) return null
  return {
    label: s.loading ? 'Loading earlier activity…' : s.failed ? 'Try again' : 'Show earlier activity',
    disabled: s.loading,
  }
}

/**
 * A press of "Show earlier activity" failed: the read for more pages than last loaded came
 * back with an error while a thread is on screen. The page count then goes back to what
 * worked, so a later refresh (after a post) does not repeat the failure.
 */
export function earlierPressFailed(s: { error: unknown; held: boolean; pages: number; keptPages: number }): boolean {
  return !!s.error && s.held && s.pages > s.keptPages
}

/**
 * Which request lines to draw. While a read runs or after one fails, the lines last drawn for
 * this request stay, so the thread is not swapped for a loader or an error box.
 */
export function shownRequestLines<R>(s: {
  fresh: R[] | undefined
  kept: R[]
  held: boolean
  loading: boolean
  error: unknown
}): R[] {
  return (s.loading || !!s.error) && s.held ? s.kept : (s.fresh ?? [])
}
