// @vitest-environment happy-dom
// LB-872: Custom Fields -> click a value (e.g. Purpose) -> delete all the text. Save must turn
// on for the emptied box, and saving it must send an empty value, so a wrong value can be
// cleared and not only ever replaced.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { TooltipProvider } from '@/components/ui/tooltip'
import type { RepositoryDocument, RepositoryGetAnswer, RepositoryRead, RepositoryUpdateParams } from '@/data/repository'

const DOCUMENT: RepositoryDocument = {
  id: 'd1',
  name: 'Acme MSA',
  counterparty: 'Acme Co',
  counterparties: ['Acme Co'],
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
const ANSWER: RepositoryGetAnswer = {
  document: DOCUMENT,
  fields: [
    { key: 'Purpose', kind: 'text', value: 'Software', read: 'Software', sourceSentence: '', highlight: false },
    // cleared earlier by a Legal user: Get (v17) keeps it, `value: ""`, `cleared: true`
    { key: 'Governing law', kind: 'text', value: '', read: 'New York', sourceSentence: '', highlight: false, cleared: true },
    { key: 'Payment date', kind: 'date', value: '', read: '2026-03-01', sourceSentence: '', highlight: false, cleared: true },
    // a blank the extractor left behind, never cleared by a person: stays hidden
    { key: 'Notice period', kind: 'text', value: '', read: '', sourceSentence: '', highlight: false },
  ],
  deleted: false,
  message: '',
}
// a STABLE object: DocumentSwitcher's own `read.data !== merged` guard never settles, and the
// page loops forever re-rendering, if this is a fresh object literal on every render
const SWITCH_PAGE = { rows: [], hasMore: false }

const save = vi.fn(async (_p: RepositoryUpdateParams) => ({ ok: true as const, changed: true, document: { ...DOCUMENT, lastUpdated: '2' } }))

vi.mock('@/data/repository', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/data/repository')>()
  const read = <T,>(data?: T): RepositoryRead<T> => ({ available: true, loading: false, forbidden: false, data, refetch: () => undefined })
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
beforeEach(async () => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  save.mockClear()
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
})
afterEach(async () => {
  await act(async () => root.unmount())
  host.remove()
  document.body.innerHTML = ''
})

const rowOf = (key: string) => [...host.querySelectorAll<HTMLElement>('.rp-cf')].find((r) => r.querySelector('.rqd-l')?.textContent === key)
const purposeRow = () => rowOf('Purpose')!
const saveBtn = () => document.querySelector<HTMLButtonElement>('.cv-txm-ok')

describe('a custom field box, emptied, can be saved (LB-872)', () => {
  it('Save turns on once the box is empty, and saving sends the empty value', async () => {
    const valueBtn = purposeRow().querySelector<HTMLButtonElement>('.rqd-v button')!
    expect(valueBtn.textContent).toBe('Software')
    await act(async () => valueBtn.click())
    const textInput = document.querySelector<HTMLInputElement>('.cv-txm-in')!
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!
    await act(async () => {
      setter.call(textInput, '')
      textInput.dispatchEvent(new Event('input', { bubbles: true }))
    })
    expect(saveBtn()!.disabled).toBe(false)
    await act(async () => saveBtn()!.click())
    expect(save).toHaveBeenCalledWith(expect.objectContaining({ op: 'field', key: 'Purpose', value: '' }))
  })
})

describe('a cleared custom field still shows, blank (legal-repository-field.r.a-cleared-pair-still-shows)', () => {
  it('keeps the cleared rows in document order with the "—" placeholder; a never-held blank stays hidden', () => {
    expect([...host.querySelectorAll('.rp-cf .rqd-l')].map((l) => l.textContent)).toEqual(['Purpose', 'Governing law', 'Payment date'])
    expect(rowOf('Governing law')!.querySelector('.rqd-v button')!.textContent).toBe('—')
    expect(rowOf('Payment date')!.querySelector('.rqd-v button')!.textContent).toBe('—')
    expect(rowOf('Notice period')).toBeUndefined()
  })

  it('a cleared text field opens again, Save stays off while it is still empty, and a new value saves', async () => {
    await act(async () => rowOf('Governing law')!.querySelector<HTMLButtonElement>('.rqd-v button')!.click())
    const textInput = document.querySelector<HTMLInputElement>('.cv-txm-in')!
    expect(textInput.value).toBe('')
    // legal-repository-field.edit.x.enter-on-an-already-empty-value: unchanged (blank) -> Save off
    expect(saveBtn()!.disabled).toBe(true)
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!
    await act(async () => {
      setter.call(textInput, 'Delaware')
      textInput.dispatchEvent(new Event('input', { bubbles: true }))
    })
    expect(saveBtn()!.disabled).toBe(false)
    await act(async () => saveBtn()!.click())
    expect(save).toHaveBeenCalledWith(expect.objectContaining({ op: 'field', key: 'Governing law', value: 'Delaware' }))
  })
})
