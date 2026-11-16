import { describe, expect, it } from 'vitest'
import {
  FILING_POLL_CAP_MS,
  REPOSITORY_FILING,
  filingParams,
  filingPollMs,
  filingReason,
  filingStateOf,
  filingStepAt,
  filingStillRuns,
  parseFiling,
  withoutStuckFiling,
} from './repositoryFiling'
import { CHECK_STEPS, SEND_FAILED, STATUS_POLL_MS } from './repositoryImport'

// LB-862 (legal-document.r.a-signed-document-shows-a-card-not-a-preview): Legal Repository |
// Filing (6afb4bfae4f41d16074228e3) answers where each signed document of one DocuSign envelope was filed.
describe('the filing call', () => {
  it('names the envelope by its DocuSign id, with no op', () => {
    expect(filingParams('199d23a9-dad9-85f0-81b9-a724acb510e6')).toEqual({ envelopeId: '199d23a9-dad9-85f0-81b9-a724acb510e6' })
  })

  it('asks Legal Repository | Filing through its own dataSource', () => {
    expect(REPOSITORY_FILING.automationId).toBe('6afb4bfae4f41d16074228e3')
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

  it('never after a failed read, even with a running answer still held from before', () => {
    expect(filingPollMs({ data: running, error: new Error('502') }, 'd1', false)).toBe(false)
  })

  it('never once it has run about two minutes; that running filing is then read as none, so the plain card shows', () => {
    expect(FILING_POLL_CAP_MS).toBe(120_000)
    expect(filingPollMs({ data: running }, 'd1', true)).toBe(false)
    const answer = parseFiling({ ok: true, filings: [...running.filings, { requestDocumentId: 'd2', state: 'in-process' }] })
    if (!answer.ok) throw new Error('parsed')
    expect(withoutStuckFiling(answer, 'd1').filings.map((f) => f.requestDocumentId)).toEqual(['d2'])
  })
})

describe('the filing’s step and reason, in the card’s words', () => {
  it('the six server steps under the design’s four: received, checking signatures, filing, (linking)', () => {
    expect(['reading', 'recognising-text', 'checking-signatures', 'checking-duplicates', 'matching', 'extracting'].map(filingStepAt)).toEqual([0, 0, 1, 2, 2, 2])
  })

  it('a step by its code, its label or its number; the first when none is known', () => {
    expect(filingStepAt('CHECKING-SIGNATURES')).toBe(1)
    expect(filingStepAt('Extracting fields')).toBe(2)
    expect(filingStepAt(CHECK_STEPS[1])).toBe(0)
    expect(filingStepAt('3')).toBe(1)
    expect(filingStepAt('4')).toBe(2)
    expect(filingStepAt('7')).toBe(0)
    expect(filingStepAt('')).toBe(0)
    expect(filingStepAt('something else')).toBe(0)
  })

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
