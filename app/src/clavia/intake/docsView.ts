// What a request's Documents tab draws from its documents read (LB-342).
//
// "No documents yet" is a claim: it says the request HAS no documents. It is only drawn when
// the read answered with rows and there were none. A refused read (the gated read's
// `success: false`, carried as the read's error with the automation's own sentence), a read that
// failed, and a read that answered with no rows at all are not "none" — they are "we could not
// look", and the tab says so with the reason (rule-differs:screen.request-page.not-ok-answer).
import { failureMessage } from '@/data/callable'

export const DOCS_READ_FAILED = 'The documents on this request could not be loaded.'

export type DocsView =
  | { kind: 'loading' }
  /** nothing to show, and why */
  | { kind: 'error'; reason: string }
  /** the read answered, with no documents */
  | { kind: 'empty' }
  /** documents to list; `reason` when a later read failed and these are the ones kept */
  | { kind: 'list'; reason?: string }

export function docsView({ loading, error, rows }: { loading: boolean; error: unknown; rows: unknown[] | undefined }): DocsView {
  if (error) {
    const reason = failureMessage(error, DOCS_READ_FAILED)
    return rows?.length ? { kind: 'list', reason } : { kind: 'error', reason }
  }
  if (loading && !rows) return { kind: 'loading' }
  // an answer with no rows and no refusal is not taken as "none"
  if (!rows) return { kind: 'error', reason: DOCS_READ_FAILED }
  return rows.length ? { kind: 'list' } : { kind: 'empty' }
}
