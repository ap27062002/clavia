import { describe, expect, it } from 'vitest'
import {
  FILING_FAST_MS,
  FILING_SLOW_POLL_MS,
  REPOSITORY_FILING,
  filingParams,
  filingPollMs,
  filingRanLong,
  filingReason,
  filingSince,
  filingStateOf,
  filingStillRuns,
  parseFiling,
} from './repositoryFiling'
import { SEND_FAILED, STATUS_POLL_MS } from './repositoryImport'

// LB-862 (legal-document.r.a-signed-document-shows-a-card-not-a-preview): Legal Repository |
// Filing (6afb456e3f798f3a6f5f5042) answers where each signed document of one DocuSign envelope was filed.
describe('the filing call', () => {
  it('names the envelope by its DocuSign id, with no op', () => {
    expect(filingParams('199d23a9-dad9-85f0-81b9-a724acb510e6')).toEqual({ envelopeId: '199d23a9-dad9-85f0-81b9-a724acb510e6' })
  })

  it('asks Legal Repository | Filing through its own dataSource', () => {
    expect(REPOSITORY_FILING.automationId).toBe('6afb456e3f798f3a6f5f5042')
    expect(REPOSITORY_FILING.overridable).toEqual(['envelopeId'])
  })

  it('a filing with no step or reason reads them as empty (the server leaves them out)', () => {
    const answer = parseFiling({
      response: {
        ok: true,
        error: '',
        forbidden: false,
        filings: [{ requestDocumentId: 'd1', state: 'added', repositoryDocumentId: 'e_r1', documentName: 'Mutual NDA.pdf' }],
      },
    })
    expect(answer).toEqual({
      ok: true,
      filings: [{ requestDocumentId: 'd1', state: 'added', step: '', reason: '', repositoryDocumentId: 'e_r1', documentName: 'Mutual NDA.pdf' }],
    })
  })

  it('reads every filing, dropping one with no request document', () => {
    const answer = parseFiling({
      response: {
        ok: true,
        error: '',
        filings: [
          { requestDocumentId: 'd1', state: 'added', step: '', reason: '', repositoryDocumentId: 'e_r1', documentName: 'Mutual NDA' },
          { requestDocumentId: 'd2', state: 'in_process', step: 'checking-signatures' },
          { requestDocumentId: 'd3', state: 'GONE' },
          { state: 'added' },
        ],
      },
    })
    expect(answer.ok).toBe(true)
    if (!answer.ok) return
    expect(answer.filings.map((f) => [f.requestDocumentId, f.state])).toEqual([
      ['d1', 'added'],
      ['d2', 'in-process'],
      ['d3', 'gone'],
    ])
    expect(answer.filings[0]).toMatchObject({ repositoryDocumentId: 'e_r1', documentName: 'Mutual NDA' })
  })

  it('a caller outside legal is refused, as every Repository call refuses them', () => {
    expect(parseFiling({ response: { ok: false, forbidden: true, error: 'Only the legal team can use the Repository.', filings: [] } })).toEqual({
      ok: false,
      forbidden: true,
      error: 'Only the legal team can use the Repository.',
    })
  })

  it('a blank id is a refusal with the server’s words, not a forbidden one', () => {
    expect(parseFiling({ response: { ok: false, error: 'Give the envelope’s DocuSign id.', filings: [] } })).toEqual({
      ok: false,
      forbidden: false,
      error: 'Give the envelope’s DocuSign id.',
    })
  })

  it('an unknown envelope is no filing; an answer with no ok is a refusal', () => {
    expect(parseFiling({ response: { ok: true, error: '', forbidden: false, filings: [] } })).toEqual({ ok: true, filings: [] })
    expect(parseFiling({})).toMatchObject({ ok: false })
  })

  it('another document’s filing is never this one’s', () => {
    const answer = parseFiling({ ok: true, filings: [{ requestDocumentId: 'd2', state: 'in-process', step: 'reading' }] })
    expect(answer.ok && answer.filings.map((f) => f.requestDocumentId)).toEqual(['d2'])
    expect(filingStillRuns(answer, 'd1')).toBe(false)
  })
})

describe('a filing’s state', () => {
  it('the four states, and the upload’s words for a refused file', () => {
    expect(['added', 'In_Process', 'not added', 'GONE', 'failed', 'refused'].map(filingStateOf)).toEqual(['added', 'in-process', 'not-added', 'gone', 'not-added', 'not-added'])
  })

  it('a blank or unknown state is no filing — never “being filed”, which would show Filing and ask for ever', () => {
    expect(filingStateOf('')).toBeNull()
    expect(filingStateOf(undefined)).toBeNull()
    expect(filingStateOf('queued')).toBeNull()
    const answer = parseFiling({ ok: true, filings: [{ requestDocumentId: 'd1', state: 'queued' }, { requestDocumentId: 'd2' }, { requestDocumentId: 'd3', state: 'added' }] })
    expect(answer.ok && answer.filings.map((f) => f.requestDocumentId)).toEqual(['d3'])
    expect(filingStillRuns(answer, 'd1')).toBe(false)
  })
})

describe('asking again', () => {
  const running = { ok: true, filings: [{ requestDocumentId: 'd1', state: 'in-process', step: 'reading' }] }

  it('every few seconds while this document is being filed', () => {
    expect(filingPollMs({ data: running }, 'd1', false)).toBe(STATUS_POLL_MS)
  })

  it('never once it lands, for another document, or before an answer', () => {
    expect(filingPollMs({ data: { ok: true, filings: [{ requestDocumentId: 'd1', state: 'added' }] } }, 'd1', false)).toBe(false)
    expect(filingPollMs({ data: running }, 'd2', false)).toBe(false)
    expect(filingPollMs({}, 'd1', false)).toBe(false)
  })

  it('never after a failed first read; a failed read with a running answer held from before asks again slowly', () => {
    expect(filingPollMs({ error: new Error('502') }, 'd1', false)).toBe(false)
    expect(filingPollMs({ data: running, error: new Error('502') }, 'd1', false)).toBe(FILING_SLOW_POLL_MS)
    expect(filingPollMs({ data: { ok: true, filings: [{ requestDocumentId: 'd1', state: 'added' }] }, error: new Error('502') }, 'd1', false)).toBe(false)
  })

  // LB-1047: never given up on with no word; the backend ends every filing (LB-1044)
  it('every half minute once it has run about two minutes, until it ends', () => {
    expect(FILING_FAST_MS).toBe(120_000)
    expect(filingPollMs({ data: running }, 'd1', true)).toBe(FILING_SLOW_POLL_MS)
    expect(filingPollMs({ data: { ok: true, filings: [{ requestDocumentId: 'd1', state: 'not-added' }] } }, 'd1', true)).toBe(false)
  })
})

describe('the filing’s reason, in the card’s words', () => {
  it('a reason code in the words the Repository’s upload uses; anything else as given', () => {
    expect(filingReason({ state: 'not-added', reason: 'not-signed' })).toBe('Not signed by all parties')
    expect(filingReason({ state: 'not-added', reason: 'unreadable' })).toBe(SEND_FAILED)
    expect(filingReason({ state: 'not-added', reason: 'The Repository didn’t respond' })).toBe('The Repository didn’t respond')
    expect(filingReason({ state: 'gone', reason: '' })).toBe('It is no longer in the Repository')
    expect(filingReason({ state: 'not-added', reason: '' })).toBe('The Repository did not take it')
  })

  it('reads again only while this document is still being filed', () => {
    const answer = parseFiling({ ok: true, filings: [{ requestDocumentId: 'd1', state: 'in-process' }, { requestDocumentId: 'd2', state: 'added' }] })
    expect(filingStillRuns(answer, 'd1')).toBe(true)
    expect(filingStillRuns(answer, 'd2')).toBe(false)
    expect(filingStillRuns(parseFiling({ ok: false, forbidden: true }), 'd1')).toBe(false)
    expect(filingStillRuns(undefined, 'd1')).toBe(false)
  })
})

describe('the filing’s clock (LB-1047)', () => {
  it('starts at the filing’s own start, or when the page first saw it run, whichever is earlier', () => {
    expect(filingSince(1_000, undefined, 9_000)).toBe(1_000)
    expect(filingSince(1_000, 500, 9_000)).toBe(500)
    expect(filingSince(undefined, 4_000, 9_000)).toBe(4_000)
    expect(filingSince(0, undefined, 9_000)).toBe(9_000)
  })

  it('has run long at two minutes, not before', () => {
    expect(filingRanLong(0, FILING_FAST_MS - 1)).toBe(false)
    expect(filingRanLong(0, FILING_FAST_MS)).toBe(true)
  })
})
