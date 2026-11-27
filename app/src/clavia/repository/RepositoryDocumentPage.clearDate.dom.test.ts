// @vitest-environment happy-dom
// LB-872 (QA reopen): a custom DATE field has the same Clear End date has. Clear sends the
// empty-value `field` op, the row then shows "—", and a day can be picked again. A viewer sees
// the value only, no calendar and no Clear (legal-repository-field.edit.r.a-date-clears-like-end-date).
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { TooltipProvider } from '@/components/ui/tooltip'
import type { RepositoryDocument, RepositoryField, RepositoryGetAnswer, RepositoryRead, RepositoryUpdateParams } from '@/data/repository'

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
const PAYMENT: RepositoryField = { key: 'Payment date', kind: 'date', value: '2026-03-01', read: '2026-03-01', sourceSentence: '', highlight: false }

// what Get answers now; the Update mock writes into it as the server would (v18 `field` op)
let answer: RepositoryGetAnswer
const makeAnswer = (doc: RepositoryDocument, field: RepositoryField): RepositoryGetAnswer => ({ document: doc, fields: [field], deleted: false, message: '' })
// a STABLE object, or the switcher re-renders forever (see the clearfield test)
const SWITCH_PAGE = { rows: [], hasMore: false }

const save = vi.fn(async (p: RepositoryUpdateParams) => {
  const f = answer.fields[0]
  answer = makeAnswer({ ...answer.document, lastUpdated: '2' }, p.value ? { ...f, value: p.value, cleared: undefined } : { ...f, value: '', cleared: true })
  return { ok: true as const, changed: true, document: answer.document }
})
const toastSuccess = vi.fn()
const toastError = vi.fn()

vi.mock('@/data/repository', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/data/repository')>()
  const read = <T,>(data?: T): RepositoryRead<T> => ({ available: true, loading: false, forbidden: false, data, refetch: () => undefined })
  return {
    ...actual,
    useRepositoryDocument: () => read(answer),
    useRepositoryUpdate: () => ({ save, saving: false }),
    useRepositoryDownload: () => ({ run: async () => ({ ok: false as const, forbidden: false, deleted: false, error: '' }) }),
    useRepositorySwitcher: () => read(SWITCH_PAGE),
  }
})
vi.mock('@/components/FileViewer', () => ({ FileViewer: () => null }))
vi.mock('sonner', () => ({ toast: { error: (...a: unknown[]) => toastError(...a), success: (...a: unknown[]) => toastSuccess(...a) } }))

const { default: RepositoryDocumentPage } = await import('./RepositoryDocumentPage')

let root: Root
let host: HTMLElement
const draw = async () => {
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
const mount = async (doc: RepositoryDocument) => {
  answer = makeAnswer(doc, PAYMENT)
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
  await draw()
}
beforeEach(() => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  save.mockClear()
  toastSuccess.mockClear()
  toastError.mockClear()
})
afterEach(async () => {
  await act(async () => root.unmount())
  host.remove()
  document.body.innerHTML = ''
})

const row = () => [...host.querySelectorAll<HTMLElement>('.rp-cf')].find((r) => r.querySelector('.rqd-l')?.textContent === 'Payment date')!
const footLinks = () => [...document.querySelectorAll<HTMLButtonElement>('[data-calendar-foot] button')].map((b) => b.textContent)
const clearBtn = () => [...document.querySelectorAll<HTMLButtonElement>('[data-calendar-foot] button')].find((b) => b.textContent === 'Clear')

describe('a custom date field can be cleared, like End date (LB-872)', () => {
  it('shows Clear, sends the empty field op, then shows "—" and picks a day again', async () => {
    await mount(DOCUMENT)
    const valueBtn = row().querySelector<HTMLButtonElement>('.rqd-v button')!
    expect(valueBtn.textContent).toBe('1 Mar 2026')
    await act(async () => valueBtn.click())
    expect(footLinks()).toEqual(['Today', 'Clear'])
    await act(async () => clearBtn()!.click())
    expect(save).toHaveBeenCalledTimes(1)
    expect(save).toHaveBeenCalledWith(expect.objectContaining({ op: 'field', key: 'Payment date', value: '' }))
    expect(toastSuccess).toHaveBeenCalledWith('Payment date cleared.')
    // the calendar closed with the Clear
    expect(document.querySelector('[data-calendar]')).toBeNull()

    await draw() // the page's refetch: Get now answers value "", cleared: true
    const blank = row().querySelector<HTMLButtonElement>('.rqd-v button')!
    expect(blank.textContent).toBe('—')
    await act(async () => blank.click())
    // already empty: nothing to clear, so no Clear
    expect(footLinks()).toEqual(['Today'])
    const day = document.querySelector<HTMLButtonElement>('[data-calendar-day]:not([data-outside])')!
    await act(async () => day.click())
    expect(save).toHaveBeenCalledTimes(2)
    const sent = save.mock.calls[1][0]
    expect(sent).toMatchObject({ op: 'field', key: 'Payment date' })
    expect(sent.value).toMatch(/^\d{4}-\d{2}-\d{2}$/)
  })

  it('a failed clear shows the error and leaves the value as it was', async () => {
    await mount(DOCUMENT)
    save.mockImplementationOnce(async () => ({ ok: false as const, error: 'Could not save. Try again.' }) as never)
    await act(async () => row().querySelector<HTMLButtonElement>('.rqd-v button')!.click())
    await act(async () => clearBtn()!.click())
    expect(toastError).toHaveBeenCalledWith('Could not save. Try again.')
    expect(toastSuccess).not.toHaveBeenCalled()
    await draw()
    expect(row().querySelector('.rqd-v')!.textContent).toBe('1 Mar 2026')
  })

  it('a viewer sees the day only: no calendar, no Clear', async () => {
    await mount({ ...DOCUMENT, access: 'viewer', canEdit: false })
    expect(row().querySelector('.rqd-v button')).toBeNull()
    expect(row().querySelector('.rqd-v')!.textContent).toBe('1 Mar 2026')
  })
})
