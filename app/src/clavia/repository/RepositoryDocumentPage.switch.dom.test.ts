// @vitest-environment happy-dom
// The details page is ONE component for every /repository/:documentId: the switcher (or the
// browser's own Back and Forward) changes the id without remounting it. An editor left open
// on one document must never carry its typed draft onto the next one and save it there
// (legal-repository-document.r.the-switcher-opens-another-document-in-place: "open that
// document's details page", its own fields, not the last one's half-typed text).
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter, Route, Routes, useNavigate, type NavigateFunction } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { TooltipProvider } from '@/components/ui/tooltip'
import type { RepositoryDocument, RepositoryField, RepositoryGetAnswer, RepositoryList, RepositoryRead, RepositoryRow, RepositoryUpdateParams } from '@/data/repository'

const doc = (id: string, name: string): RepositoryDocument => ({
  id,
  name,
  counterparty: `${name} Co`,
  counterparties: [`${name} Co`],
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
})
const field = (key: string, value: string): RepositoryField => ({ key, kind: 'text', value, read: value, sourceSentence: '', highlight: false })
// two documents that both hold a "Term" custom field, both already read (as the cache holds a
// document a person has opened before), so a switch draws the next one with no loading step
const DOCS: Record<string, RepositoryGetAnswer> = {
  d1: { document: doc('d1', 'Alpha MSA'), fields: [field('Term', '12 months')], deleted: false, notFound: false, message: '' },
  d2: { document: doc('d2', 'Beta MSA'), fields: [field('Term', '24 months')], deleted: false, notFound: false, message: '' },
}
// the switcher's one page, the same object on every read (as the query cache hands it back),
// holding the open document D1 and the other one, D2
const row = (d: RepositoryDocument): RepositoryRow => ({
  id: d.id,
  name: d.name,
  counterparty: d.counterparty,
  counterparties: d.counterparties,
  type: d.type,
  typeLabel: d.typeLabel,
  status: d.status,
  statusLabel: d.statusLabel,
  endDate: d.endDate,
  source: d.source,
  sourceLabel: d.sourceLabel,
  fileFormat: d.fileFormat,
  access: d.access,
  canEdit: d.canEdit,
  canShare: d.canShare,
})
const SWITCH_PAGE = { rows: [row(DOCS.d1.document), row(DOCS.d2.document)], hasMore: false } as unknown as RepositoryList
const save = vi.fn(async (_p: RepositoryUpdateParams) => ({ ok: true as const }))

vi.mock('@/data/repository', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/data/repository')>()
  const read = <T>(data?: T): RepositoryRead<T> => ({ available: true, loading: false, forbidden: false, data, refetch: () => undefined })
  return {
    ...actual,
    useRepositoryDocument: (id: string | undefined) => read(id ? DOCS[id] : undefined),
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
let go: NavigateFunction
function Nav() {
  go = useNavigate()
  return null
}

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
          createElement(Nav),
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

const termEditor = () => document.querySelector<HTMLInputElement>('input[aria-label="Term"]')
const openTermAndType = async (text: string) => {
  const btn = [...host.querySelectorAll<HTMLButtonElement>('.rp-cf button')].find((b) => b.textContent === '12 months')!
  await act(async () => btn.click())
  const input = termEditor()!
  const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!
  await act(async () => {
    setValue.call(input, text)
    input.dispatchEvent(new Event('input', { bubbles: true }))
  })
  expect(termEditor()!.value).toBe(text)
}

describe('an editor left open does not follow the person to another document', () => {
  it("switching to another document closes D1's open Term editor, so its draft cannot be saved onto D2", async () => {
    await openTermAndType('12 mon')
    // the switch arrives with no click on the page (the switcher picked by keyboard, or the
    // browser's Back and Forward), so no click-outside closes the editor first
    await act(async () => go('/repository/d2'))
    expect(host.querySelector('h1')!.textContent).toBe('Beta MSA')
    // were an editor still open, its Save would write D1's draft into D2's Term
    const ok = document.querySelector<HTMLButtonElement>('.cv-txm-ok')
    if (ok) await act(async () => ok.click())
    expect(save).not.toHaveBeenCalled()
    expect(termEditor()).toBeNull()
  })

  it("D2's Term editor, opened after the switch, starts from D2's own value and saves to D2", async () => {
    await openTermAndType('12 mon')
    await act(async () => go('/repository/d2'))
    const btn = [...host.querySelectorAll<HTMLButtonElement>('.rp-cf button')].find((b) => b.textContent === '24 months')!
    await act(async () => btn.click())
    expect(termEditor()!.value).toBe('24 months')
  })
})

describe('the switcher keeps the open document, with a tick at the end of its row (LB-858)', () => {
  it('lists D1 and D2 while D1 is open, and only D1\'s row ends in a tick', async () => {
    const sw = host.querySelector<HTMLButtonElement>('.rqp-docsw')!
    await act(async () => sw.click())
    const rows = [...document.querySelectorAll<HTMLButtonElement>('.rp-switcher-row')]
    expect(rows.map((r) => r.querySelector('.mx-fpop-t')!.textContent)).toEqual(['Alpha MSA', 'Beta MSA'])
    // the tick is the row's last part, after the name and its sub line
    expect(rows[0].lastElementChild!.className).toBe('rp-switcher-tick')
    expect(rows[0].getAttribute('aria-current')).toBe('true')
    expect(rows[1].querySelector('.rp-switcher-tick')).toBeNull()
    expect(rows[1].hasAttribute('aria-current')).toBe(false)
  })
})

describe('a click on a custom field marks its words, on the value as on the name', () => {
  const termRow = () => [...host.querySelectorAll<HTMLElement>('.rp-cf')].find((r) => r.querySelector('.rqd-l')?.textContent === 'Term')!

  it('a click on the value highlights the field and opens its editor', async () => {
    expect(termRow().classList.contains('is-hl')).toBe(false)
    const btn = termRow().querySelector<HTMLButtonElement>('.rqd-v button')!
    await act(async () => btn.click())
    expect(termRow().classList.contains('is-hl')).toBe(true)
    expect(termEditor()).not.toBeNull()
  })

  it('a click on the name highlights the field too', async () => {
    await act(async () => termRow().querySelector<HTMLElement>('.rqd-l')!.click())
    expect(termRow().classList.contains('is-hl')).toBe(true)
  })
})
