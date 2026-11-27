// @vitest-environment happy-dom
// LB-925: a Clavia document's Request line (screen.repository-details.request), directly above
// Source. legal-repository-document.r.a-clavia-document-shows-its-request (a link, new tab),
// r.no-access-to-the-request-shows-a-message (same look, a press stays and says so),
// r.an-older-clavia-document-has-no-request ("—"), and no line at all for any other source.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { TooltipProvider } from '@/components/ui/tooltip'
import type { RepositoryDocument, RepositoryGetAnswer, RepositoryList, RepositoryRead } from '@/data/repository'

const BASE: RepositoryDocument = {
  id: 'd1',
  name: 'Birch Labs DPA',
  counterparty: 'Birch Labs',
  counterparties: ['Birch Labs'],
  type: 'dpa',
  typeLabel: 'DPA',
  status: 'active',
  statusLabel: 'Active',
  terminatedOn: '',
  endDate: '',
  signedDate: '',
  lastUpdated: '1',
  createdOn: '2026-11-19',
  source: 'clavia',
  sourceLabel: 'Clavia',
  fileFormat: 'pdf',
  fileUrl: '',
  requestNumber: 'RQ-1042',
  requestExists: true,
  requestCanOpen: true,
  hasCertificate: false,
  access: 'editor',
  canEdit: true,
  canShare: true,
}
let answer: RepositoryGetAnswer = { document: BASE, fields: [], deleted: false, notFound: false, message: '' }
const toastError = vi.fn()
const SWITCH_PAGE: RepositoryList = { rows: [], hasMore: false } as unknown as RepositoryList

vi.mock('@/data/repository', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/data/repository')>()
  const read = <T>(data?: T): RepositoryRead<T> => ({ available: true, loading: false, forbidden: false, data, refetch: () => undefined })
  return {
    ...actual,
    useRepositoryDocument: () => read(answer),
    useRepositoryUpdate: () => ({ save: vi.fn(), saving: false }),
    useRepositoryDownload: () => ({ run: async () => ({ ok: false as const, forbidden: false, deleted: false, error: '' }) }),
    useRepositorySwitcher: () => read(SWITCH_PAGE),
  }
})
vi.mock('@/components/FileViewer', () => ({ FileViewer: () => null }))
vi.mock('sonner', () => ({ toast: Object.assign(vi.fn(), { error: (m: string) => toastError(m), success: vi.fn() }) }))

const { default: RepositoryDocumentPage } = await import('./RepositoryDocumentPage')

let root: Root
let host: HTMLElement

async function render(doc: Partial<RepositoryDocument>) {
  answer = { document: { ...BASE, ...doc }, fields: [], deleted: false, notFound: false, message: '' }
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
  await act(async () => {
    root.render(
      createElement(
        TooltipProvider,
        null,
        createElement(
          MemoryRouter,
          { initialEntries: ['/repository/d1'] },
          createElement(Routes, null, createElement(Route, { path: '/repository/:documentId', element: createElement(RepositoryDocumentPage) })),
        ),
      ),
    )
  })
}

beforeEach(() => toastError.mockClear())
afterEach(async () => {
  await act(async () => root.unmount())
  host.remove()
  document.body.innerHTML = ''
})

const labels = () => [...host.querySelectorAll<HTMLElement>('.rqv-rows > .rqd-c .rqd-l')].map((l) => l.textContent)
const value = (label: string) =>
  [...host.querySelectorAll<HTMLElement>('.rqv-rows > .rqd-c')].find((r) => r.querySelector('.rqd-l')?.textContent === label)?.querySelector<HTMLElement>('.rqd-v')

describe('a Clavia document shows its request above Source (LB-925)', () => {
  it('puts Request directly above Source', async () => {
    await render({})
    const l = labels()
    expect(l.indexOf('Request')).toBe(l.indexOf('Source') - 1)
  })

  it('reads the number with a clip, as a link that opens the request in Intake in a new tab', async () => {
    await render({})
    const a = value('Request')!.querySelector<HTMLAnchorElement>('a.rp-req')!
    expect(a.textContent).toBe('RQ-1042')
    expect(a.querySelector('svg.rp-req-ic')).not.toBeNull()
    expect(a.getAttribute('href')).toBe('/intake/RQ-1042')
    expect(a.target).toBe('_blank')
    expect(a.rel).toContain('noopener')
  })

  it('for someone who may not open it: same look, a press opens nothing and says so', async () => {
    await render({ requestCanOpen: false })
    const v = value('Request')!
    expect(v.querySelector('a')).toBeNull()
    const b = v.querySelector<HTMLButtonElement>('button.rp-req')!
    expect(b.textContent).toBe('RQ-1042')
    expect(b.querySelector('svg.rp-req-ic')).not.toBeNull()
    await act(async () => b.click())
    expect(toastError).toHaveBeenCalledWith("You don't have access to RQ-1042.")
    expect(host.querySelector('.rqv-rows')).not.toBeNull()
  })

  it('a document that landed before 19 Nov reads "—", with no link', async () => {
    await render({ requestNumber: '', requestExists: false, requestCanOpen: false })
    const v = value('Request')!
    expect(v.textContent).toBe('—')
    expect(v.querySelector('a, button')).toBeNull()
    expect(value('Source')!.textContent).toBe('Clavia')
  })

  it.each([
    ['device-upload', 'Device upload'],
    ['sharepoint', 'SharePoint'],
    ['google-drive', 'Google Drive'],
  ])('a %s document has no Request line', async (source, sourceLabel) => {
    await render({ source, sourceLabel, requestNumber: '', requestExists: false, requestCanOpen: false })
    expect(labels()).not.toContain('Request')
  })
})
