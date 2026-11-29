// @vitest-environment happy-dom
// LB-1348 (legal-request.r.a-cancelled-request-shows-one-line): the requester view of a request
// whose status is Cancelled draws one line, "This request was cancelled.", and neither the
// five-step tracker nor the line naming who has the request.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const ME = { id: 'u1', name: 'Roger', email: 'roger@example.com', roles: [], teams: [] }
const NONE = { data: undefined, loading: false, error: undefined, refetch: () => undefined }
const refresh = () => undefined

let request: Record<string, unknown>

vi.mock('@/data', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/data')>()
  return {
    ...actual,
    // the real hooks read live automations through a platform this test has none of
    useRequest: () => ({ data: [request], loading: false, error: undefined }),
    useSignedInUser: () => ME,
    useCompanyName: () => '',
    useRequestActivity: () => ({ ...NONE, hasMore: false }),
    useRequestDocuments: () => NONE,
    useRequestComments: () => ({ ...NONE, loading: false }),
    useDocumentVersions: () => ({ data: [] }),
    useAddRequestNote: () => ({ addNote: async () => undefined, isPending: false }),
    useChangeComment: () => ({ changeComment: async () => undefined }),
    usePeople: () => ({ me: ME, users: [], byId: new Map(), loading: false, error: undefined }),
    useRefresh: () => refresh,
    useForgetFailed: () => () => undefined,
    // the deal-team step reaches the platform's mutation runtime, which this test has none of
    useChangeDealTeam: () => ({ changeDealTeam: async () => undefined, isPending: false }),
  }
})

const { default: RequesterPortal } = await import('./RequesterPortal')

let root: Root
let host: HTMLElement

beforeEach(async () => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
})
afterEach(async () => {
  await act(async () => root.unmount())
  host.remove()
  document.body.innerHTML = ''
})

/** A request as the store adapts it, with whatever this case fixes. */
const aRequest = (over: Record<string, unknown>) => ({
  id: 'r1',
  request_key: 'RQ-1052',
  title: 'Vendor MSA',
  status: 'negotiation',
  legal_status: 'negotiation',
  pipeline: 'draft',
  stage: 'Negotiation',
  stage_index: 2,
  waiting_on: 'legal',
  submitter_name: 'Roger',
  submitter_email: 'roger@example.com',
  ...over,
})

async function draw(over: Record<string, unknown>) {
  request = aRequest(over)
  await act(async () => {
    root.render(
      createElement(
        MemoryRouter,
        { initialEntries: ['/intake/RQ-1052/requester'] },
        createElement(Routes, null, createElement(Route, { path: '/intake/:requestId/requester', element: createElement(RequesterPortal) })),
      ),
    )
  })
  return host.textContent ?? ''
}

/** The Documents and the Messages the page draws, whatever stands above them. */
const sectionsOf = () => [...host.querySelectorAll('section')].map((s) => s.textContent ?? '')

describe('the requester view of a cancelled request (LB-1348)', () => {
  it('shows one line, and hides the tracker and the who-has-it line', async () => {
    const said = await draw({ status: 'cancelled', legal_status: 'cancelled' })
    expect(said).toContain('This request was cancelled.')
    expect(host.querySelector('.rqo-steps')).toBeNull()
    expect(said).not.toContain('has this')
    expect(said).not.toContain('With legal')
    expect(said).not.toContain('Waiting to be picked up by legal')
  })

  it('hides the who-has-it line on a cancelled request that still carries a wait', async () => {
    // the store clears `waitingOn` when a request is cancelled; this case holds the wait on the
    // record anyway, so the half of the line that used to read "Waiting on you" is checked too
    const said = await draw({ status: 'cancelled', legal_status: 'cancelled', waiting_on: 'requester' })
    expect(said).toContain('This request was cancelled.')
    expect(said).not.toContain('Waiting on you')
    expect(said).not.toContain('With legal')
  })

  it('still draws the tracker and the who-has-it line on a request that is not cancelled', async () => {
    const said = await draw({})
    expect(said).not.toContain('This request was cancelled.')
    expect(host.querySelectorAll('.rqo-steps .rqo-step')).toHaveLength(5)
    expect(said).toContain('With legal')
  })

  it("draws the request's number and its title, and the same Documents and Messages as any other request", async () => {
    const said = await draw({ status: 'cancelled', legal_status: 'cancelled' })
    expect(said).toContain('RQ-1052')
    expect(said).toContain('Vendor MSA')
    const cancelledSections = sectionsOf()
    expect(cancelledSections.join(' ')).toContain('Documents')
    expect(cancelledSections.join(' ')).toContain('Messages')
    await draw({})
    expect(sectionsOf()).toEqual(cancelledSections)
  })

  it('shows the one line and no tracker on a cancelled request that has no stage stored', async () => {
    const said = await draw({ status: 'cancelled', legal_status: 'cancelled', stage_index: undefined })
    expect(said).toContain('This request was cancelled.')
    expect(host.querySelector('.rqo-steps')).toBeNull()
  })
})
