// @vitest-environment happy-dom
// LB-862 review: a filing that never lands stops being asked. `useSignedFiling` is drawn in a tiny
// component with the SDK's query hook stood in, so its answer and the poll it was given can be read:
// it asks every few seconds while the document is filed, and after about two minutes it asks no
// more and reads that filing as none, so the card is the plain one.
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
import { FILING_POLL_CAP_MS, useSignedFiling, type FilingAnswer } from './repositoryFiling'
import { STATUS_POLL_MS } from './repositoryImport'

let root: Root
let host: HTMLElement
let seen: RepositoryRead<FilingAnswer> | undefined
function Probe({ envelopeId, documentId }: { envelopeId?: string; documentId: string }) {
  seen = useSignedFiling(envelopeId, documentId)
  return null
}
const draw = (envelopeId: string | undefined, documentId: string) => act(async () => root.render(createElement(Probe, { envelopeId, documentId })))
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

describe('useSignedFiling stops asking', () => {
  it('no envelope: nothing is asked', async () => {
    await draw(undefined, 'd1')
    expect(sdk.options!.query.enabled).toBe(false)
  })

  it('a running filing is asked every few seconds, then after about two minutes is read as none', async () => {
    sdk.data = { ok: true, filings: [{ requestDocumentId: 'd1', state: 'in-process', step: 'reading' }] }
    await draw('env-cap', 'd1')
    expect(sdk.options!.query.enabled).toBe(true)
    expect(poll()).toBe(STATUS_POLL_MS)
    expect(seen?.data?.filings.map((f) => f.state)).toEqual(['in-process'])

    await act(async () => vi.advanceTimersByTime(FILING_POLL_CAP_MS - 1000))
    expect(poll()).toBe(STATUS_POLL_MS)

    await act(async () => vi.advanceTimersByTime(1000))
    expect(poll()).toBe(false)
    expect(seen?.data?.filings).toEqual([])
  })

  it('a failed read asks no more and draws no answer', async () => {
    sdk.data = { ok: true, filings: [{ requestDocumentId: 'd1', state: 'in-process' }] }
    sdk.error = new Error('Request failed')
    await draw('env-fail', 'd1')
    expect(poll()).toBe(false)
    expect(seen?.data).toBeUndefined()
    expect(seen?.error).toBeTruthy()
  })

  it('an unknown state is no filing: nothing runs, nothing is asked again', async () => {
    sdk.data = { ok: true, filings: [{ requestDocumentId: 'd1', state: 'queued' }] }
    await draw('env-unknown', 'd1')
    expect(poll()).toBe(false)
    expect(seen?.data?.filings).toEqual([])
  })
})
