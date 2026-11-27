// @vitest-environment happy-dom
// LB-877: End date before the document's own Signed date is refused in the picker, with the
// signed date the page just read from Get, and the server is never called.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { TooltipProvider } from '@/components/ui/tooltip'
import type { RepositoryDocument, RepositoryGetAnswer, RepositoryRead, RepositoryUpdateParams } from '@/data/repository'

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
  // 20 Nov 2026 — inside the month the calendar opens on, so the repro needs no extra
  // navigation to reach an invalid day; a valid day (December) is one "next month" click away
  endDate: '2026-11-20',
  // the document was signed 1 Dec 2026 (the ticket's own example)
  signedDate: '2026-12-01',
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
// a STABLE object: the switcher's read.data must keep the same reference across renders, or
// DocumentSwitcher's own `read.data !== merged` guard never settles (infinite re-render)
const SWITCH_PAGE = { rows: [], hasMore: false }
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

const endDateButton = () => {
  const row = [...host.querySelectorAll<HTMLElement>('.rqv-rows > .rqd-c')].find((r) => r.querySelector('.rqd-l')?.textContent === 'End date')!
  return row.querySelector<HTMLButtonElement>('.rqd-v button')!
}
// a day button in the open calendar, matched by its full accessible label (e.g. "20 November 2026")
const dayButton = (date: Date) =>
  [...document.querySelectorAll<HTMLButtonElement>('[data-calendar-day]')].find((b) =>
    b.getAttribute('aria-label')?.endsWith(date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })),
  )!
const nextMonth = () => document.querySelector<HTMLButtonElement>('[data-calendar] [aria-label="Next month"]')!

describe('End date vs the Signed date (LB-877)', () => {
  it('refuses a day before the Signed date, shows the inline error, and sends nothing', async () => {
    await act(async () => endDateButton().click())
    // 15 Nov 2026 is in the month already shown (the current End date, 20 Nov 2026) and before
    // the Signed date (1 Dec 2026)
    await act(async () => dayButton(new Date(2026, 10, 15)).click())
    const err = document.querySelector('[data-calendar-error]')
    expect(err?.textContent).toBe("End date can't be before the signed date (1 Dec 2026).")
    // refused in place: the calendar is still open, and no save was attempted
    expect(document.querySelector('[data-calendar]')).not.toBeNull()
    expect(save).not.toHaveBeenCalled()
  })

  it('lets a day on or after the Signed date through, with no error', async () => {
    await act(async () => endDateButton().click())
    await act(async () => nextMonth().click())
    // 1 Dec 2026 — exactly the Signed date, not before it
    await act(async () => dayButton(new Date(2026, 11, 1)).click())
    expect(document.querySelector('[data-calendar-error]')).toBeNull()
    expect(save).toHaveBeenCalledWith(expect.objectContaining({ op: 'endDate', value: '2026-12-01' }))
    // a successful pick closes the calendar
    expect(document.querySelector('[data-calendar]')).toBeNull()
  })

  it('refuses from the "Today" shortcut too, when today is before the Signed date', async () => {
    vi.setSystemTime(new Date(2026, 10, 16))
    await act(async () => endDateButton().click())
    await act(async () => document.querySelector<HTMLButtonElement>('[data-calendar-foot] button')!.click())
    expect(document.querySelector('[data-calendar-error]')?.textContent).toBe("End date can't be before the signed date (1 Dec 2026).")
    expect(save).not.toHaveBeenCalled()
    vi.useRealTimers()
  })
})
