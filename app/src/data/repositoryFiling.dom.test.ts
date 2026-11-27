// @vitest-environment happy-dom
// LB-862 review, LB-1047: `useSignedFiling` is drawn in a tiny component with the SDK's query hook
// stood in, so its answer and the poll it was given can be read: it asks every few seconds while
// the document is filed, every half minute once it has run about two minutes from its start, and
// keeps the filing as it is until it ends, so the card's "Filing in the Repository…" never goes
// with no word.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

type Q = { state: { data?: unknown; error?: unknown } }
const sdk = vi.hoisted(() => ({
  data: undefined as unknown,
  error: undefined as unknown,
  options: undefined as undefined | { query: { enabled: boolean; refetchInterval: (q: Q) => number | false } },
}))
vi.mock('@unifyapps/app-builder-sdk/hooks/workflow', () => ({
  useExecuteWorkflowNodeMutation: () => ({ mutateAsync: vi.fn(), isPending: false, error: null, reset: () => {} }),
  useExecuteWorkflowNode: (_request: unknown, options: typeof sdk.options) => {
    sdk.options = options
    return { data: sdk.data, isLoading: false, error: sdk.error, refetch: () => undefined }
  },
}))

import type { RepositoryRead } from './repository'
import { FILING_FAST_MS, FILING_SLOW_POLL_MS, useSignedFiling, type FilingAnswer } from './repositoryFiling'
import { STATUS_POLL_MS } from './repositoryImport'

let root: Root
let host: HTMLElement
let seen: RepositoryRead<FilingAnswer> | undefined
function Probe({ envelopeId, documentId, startedAt }: { envelopeId?: string; documentId: string; startedAt?: number }) {
  seen = useSignedFiling(envelopeId, documentId, startedAt)
  return null
}
const draw = (envelopeId: string | undefined, documentId: string, startedAt?: number) =>
  act(async () => root.render(createElement(Probe, { envelopeId, documentId, startedAt })))
const poll = () => sdk.options!.query.refetchInterval({ state: { data: sdk.data, error: sdk.error } })

beforeEach(() => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  vi.useFakeTimers()
  host = document.createElement('div')
  root = createRoot(host)
  sdk.data = undefined
  sdk.error = undefined
})
afterEach(async () => {
  await act(async () => root.unmount())
  vi.useRealTimers()
})

describe('useSignedFiling asks until the filing ends', () => {
  it('no envelope: nothing is asked', async () => {
    await draw(undefined, 'd1')
    expect(sdk.options!.query.enabled).toBe(false)
  })

  it('a running filing is asked every few seconds, then every half minute after about two minutes, and stays running', async () => {
    sdk.data = { ok: true, filings: [{ requestDocumentId: 'd1', state: 'in-process', step: 'reading' }] }
    await draw('env-cap', 'd1')
    expect(sdk.options!.query.enabled).toBe(true)
    expect(poll()).toBe(STATUS_POLL_MS)
    expect(seen?.data?.filings.map((f) => f.state)).toEqual(['in-process'])

    await act(async () => vi.advanceTimersByTime(FILING_FAST_MS - 1000))
    expect(poll()).toBe(STATUS_POLL_MS)

    await act(async () => vi.advanceTimersByTime(1000))
    expect(poll()).toBe(FILING_SLOW_POLL_MS)
    expect(seen?.data?.filings.map((f) => f.state)).toEqual(['in-process'])
  })

  it('a failed first read asks no more and draws no answer', async () => {
    sdk.error = new Error('Request failed')
    await draw('env-fail', 'd1')
    expect(poll()).toBe(false)
    expect(seen?.data).toBeUndefined()
    expect(seen?.error).toBeTruthy()
  })

  // LB-1047 review (code.1): one dropped call never ends the "Filing in the Repository…" line
  it('a failed read while the filing runs keeps the last answer and asks again slowly', async () => {
    sdk.data = { ok: true, filings: [{ requestDocumentId: 'd1', state: 'in-process' }] }
    sdk.error = new Error('Request failed')
    await draw('env-blip', 'd1')
    expect(poll()).toBe(FILING_SLOW_POLL_MS)
    expect(seen?.error).toBeUndefined()
    expect(seen?.data?.filings.map((f) => f.state)).toEqual(['in-process'])
  })

  it('a failed read after the filing ended shows the error as before', async () => {
    sdk.data = { ok: true, filings: [{ requestDocumentId: 'd1', state: 'added', repositoryDocumentId: 'r1' }] }
    sdk.error = new Error('Request failed')
    await draw('env-ended', 'd1')
    expect(poll()).toBe(false)
    expect(seen?.error).toBeTruthy()
  })

  it('an unknown state is no filing: nothing runs, nothing is asked again', async () => {
    sdk.data = { ok: true, filings: [{ requestDocumentId: 'd1', state: 'queued' }] }
    await draw('env-unknown', 'd1')
    expect(poll()).toBe(false)
    expect(seen?.data?.filings).toEqual([])
  })

  // LB-1047: the clock starts when the filing started, not when the page opened
  it('a filing that started long ago is asked every half minute at once, and stays running', async () => {
    sdk.data = { ok: true, filings: [{ requestDocumentId: 'd1', state: 'in-process', step: '' }] }
    await draw('env-old', 'd1', Date.now() - 10 * 60_000)
    expect(poll()).toBe(FILING_SLOW_POLL_MS)
    expect(seen?.data?.filings.map((f) => f.state)).toEqual(['in-process'])
  })

  it('a filing that started a minute ago is asked slowly a minute later, not two', async () => {
    sdk.data = { ok: true, filings: [{ requestDocumentId: 'd1', state: 'in-process', step: 'reading' }] }
    await draw('env-recent', 'd1', Date.now() - 60_000)
    expect(poll()).toBe(STATUS_POLL_MS)
    expect(seen?.data?.filings.map((f) => f.state)).toEqual(['in-process'])

    await act(async () => vi.advanceTimersByTime(60_000))
    expect(poll()).toBe(FILING_SLOW_POLL_MS)
  })

  it('a filing that lands is shown as it lands, however long ago it started', async () => {
    sdk.data = { ok: true, filings: [{ requestDocumentId: 'd1', state: 'added', repositoryDocumentId: 'r1' }] }
    await draw('env-landed', 'd1', Date.now() - 45 * 60_000)
    expect(seen?.data?.filings.map((f) => f.state)).toEqual(['added'])
  })
})
