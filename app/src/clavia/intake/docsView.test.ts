// LB-342: the Documents tab says "No documents yet" only when the read answered with none.
// A refused, failed or status-less read shows why instead (rule-differs:screen.request-page.not-ok-answer).
import { describe, expect, it } from 'vitest'
import { DOCS_READ_FAILED, docsView } from './docsView'

describe('docsView', () => {
  it('is empty only when the read answered with no rows', () => {
    expect(docsView({ loading: false, error: undefined, rows: [] })).toEqual({ kind: 'empty' })
  })
  it('shows a refused read with the automation’s own reason, not the empty state', () => {
    const refused = new Error('You may not read the documents on this request.')
    expect(docsView({ loading: false, error: refused, rows: undefined })).toEqual({
      kind: 'error',
      reason: 'You may not read the documents on this request.',
    })
  })
  it('shows a failed read as an error, never as none', () => {
    expect(docsView({ loading: false, error: { status: 500 }, rows: undefined })).toEqual({
      kind: 'error',
      reason: DOCS_READ_FAILED,
    })
  })
  it('does not take an answer with no rows and no status as none', () => {
    expect(docsView({ loading: false, error: undefined, rows: undefined })).toEqual({ kind: 'error', reason: DOCS_READ_FAILED })
  })
  it('keeps the documents already shown when a later read fails, and says so', () => {
    expect(docsView({ loading: false, error: new Error('busy'), rows: [{}] })).toEqual({ kind: 'list', reason: 'busy' })
  })
  it('is loading until the first answer', () => {
    expect(docsView({ loading: true, error: undefined, rows: undefined })).toEqual({ kind: 'loading' })
    expect(docsView({ loading: false, error: undefined, rows: [{}] })).toEqual({ kind: 'list' })
  })
})
