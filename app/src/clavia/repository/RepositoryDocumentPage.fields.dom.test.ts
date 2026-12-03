// @vitest-environment happy-dom
// Document Fields order (LB-887: "Expected order: Counterparty, Type, Status, End date,
// Renewal, Last renewal, Source, Last updated"). Signed date is dropped from the row list but
// stays in the fetched data (legal-repository-document.r still reads and stores it); the
// subtitle line, which can also show a signed date, is a separate "r" and is not touched here.
// Renewal itself is dropped from this row list by LB-894 — not every document type has one, so
// it is no longer a Document Field; a document that has it carries it as a custom field like
// any other (Pranshu: "Renewal arrives in fields like any other custom field"). Last renewal
// goes too (dec.2026-11-18.renewal-is-only-a-custom-field). The order below is LB-887's order
// with those two rows removed.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { TooltipProvider } from '@/components/ui/tooltip'
import type { RepositoryDocument, RepositoryGetAnswer, RepositoryList, RepositoryRead, RepositoryUpdateParams } from '@/data/repository'

const DOC: RepositoryDocument = {
  id: 'd1',
  name: 'Alpha MSA',
  counterparty: 'Alpha Co',
  counterparties: ['Alpha Co'],
  type: 'msa',
  typeLabel: 'MSA',
  status: 'active',
  statusLabel: 'Active',
  terminatedOn: '',
  endDate: '',
  signedDate: '2026-01-01',
  lastUpdated: '1',
  createdOn: '2026-01-01',
  source: 'device-upload',
  sourceLabel: 'Device upload',
  fileFormat: 'pdf',
  fileUrl: '',
  requestNumber: '',
  requestExists: false,
  requestCanOpen: false,
  access: 'editor',
  canEdit: true,
  canShare: true,
}
const ANSWER: RepositoryGetAnswer = { document: DOC, fields: [], deleted: false, message: '' }
const SWITCH_PAGE: RepositoryList = { rows: [], hasMore: false } as unknown as RepositoryList
const save = vi.fn(async (_p: RepositoryUpdateParams) => ({ ok: true as const }))

vi.mock('@/data/repository', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/data/repository')>()
  const read = <T>(data?: T): RepositoryRead<T> => ({ available: true, loading: false, forbidden: false, data, refetch: () => undefined })
  return {
    ...actual,
    useRepositoryDocument: () => read(ANSWER),
    useRepositoryUpdate: () => ({ save, saving: false }),
    useRepositoryDownload: () => ({ run: async () => ({ ok: false as const, forbidden: false, deleted: false, error: '' }) }),
    useRepositorySwitcher: () => read(SWITCH_PAGE),
  }
})
vi.mock('@/components/FileViewer', () => ({ FileViewer: () => null }))
vi.mock('sonner', () => ({ toast: { error: vi.fn(), success: vi.fn() } }))

const { default: RepositoryDocumentPage } = await import('./RepositoryDocumentPage')

let root: Root
let host: HTMLElement

async function render() {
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

beforeEach(async () => {
  save.mockClear()
  await render()
})
afterEach(async () => {
  await act(async () => root.unmount())
  host.remove()
  document.body.innerHTML = ''
})

const fieldLabels = () => [...host.querySelectorAll<HTMLElement>('.rqv-rows > .rqd-c .rqd-l')].map((l) => l.textContent)
const rowFor = (label: string) => [...host.querySelectorAll<HTMLElement>('.rqv-rows > .rqd-c')].find((r) => r.querySelector('.rqd-l')?.textContent === label)!

describe('Document Fields order (LB-887, minus Renewal and Last renewal per LB-894)', () => {
  it('lists the rows in the expected order, with no Signed date, Renewal or Last renewal row', () => {
    expect(fieldLabels()).toEqual(['Counterparty', 'Type', 'Status', 'End date', 'Source', 'Last updated'])
  })

  it('places Last updated after Source, at the bottom', () => {
    const labels = fieldLabels()
    expect(labels.indexOf('Last updated')).toBe(labels.length - 1)
    expect(labels.indexOf('Source')).toBe(labels.length - 2)
  })

  it('End date opens its date picker on click, with an empty End date showing a Set control', async () => {
    const btn = rowFor('End date').querySelector<HTMLButtonElement>('.rqd-v button')!
    expect(btn.textContent).toBe('Set')
    await act(async () => btn.click())
    expect(document.querySelector('[data-calendar]')).not.toBeNull()
  })
})

// LB-892 (QA, 16 Nov): "Device upload" was cut to "Device uplo" with no "…" — words sitting loose
// in a nowrap flex box can't end in an ellipsis. Each value's words sit in their own span, which
// repository.css cuts with "…", and that span's title gives the full text on hover.
describe('every value can end in "…" with its full text on hover (LB-892)', () => {
  it.each([
    ['Type', 'Master Services Agreement'],
    ['Status', 'Active'],
    ['Source', 'Device upload'],
  ])('%s keeps its words in a .mx-cell-t span titled with them', (label, words) => {
    const t = rowFor(label).querySelector<HTMLElement>('.mx-cell-t')!
    expect(t.textContent).toBe(words)
    expect(t.title).toBe(words)
  })
})
