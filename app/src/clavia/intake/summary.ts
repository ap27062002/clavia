// The Overview's AI Summary box (LB-129, LB-174).
//
// THE SERVER WRITES THE WHOLE BOX. `Legal Intake | Request Summary` answers the intro, the
// points and the stored "Where it stands" line for the signed-in reader (`useRequestSummary`),
// and the page draws what comes. No sentence of the box is composed here: a missing or wrong
// line is fixed in that automation, once, for the page and Clavia together. The page's own
// summary code (`requestSummary`, a port of the prototype's `mxSummary`) is gone with it.
//
// What is left is the one choice the page still makes: which gist line to show.

/** A gist that has come back from `Legal Intake | Refresh Summary` during this visit. */
export interface FetchedGist {
  /** the request it was asked for — NOT assumed to be the one on screen */
  id: string
  text: string
  at?: number
}

/** The gist line as stored on the request row. */
export interface StoredGist {
  gist?: string
  gist_at?: number
}

/**
 * Which gist line the Overview shows: this visit's answer, or the one already on the row.
 *
 * THE ID CHECK IS THE POINT. `/intake/:requestId` keeps one component instance while the
 * param moves, so a reply for RQ-1041 can land after the reader has opened RQ-1052. Without
 * the check it would be drawn under RQ-1052's heading, attributed to Clavia, reading as a
 * judgement about a request it was never about. Pure and tested for that one reason.
 *
 * The stored line is the fallback rather than a loading state because it is also the answer
 * on every refusal: `busy`, `fresh`, `failed` and `not_found` all hand back what is stored.
 */
export function gistToShow(
  requestId: string,
  row: StoredGist,
  fetched: FetchedGist | null,
): { text: string; at?: number } | null {
  if (fetched && fetched.id === requestId) return { text: fetched.text, at: fetched.at }
  if (row.gist) return { text: row.gist, at: row.gist_at }
  return null
}
