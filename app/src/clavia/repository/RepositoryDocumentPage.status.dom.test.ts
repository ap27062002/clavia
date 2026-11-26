// @vitest-environment happy-dom
// LB-871 (legal-repository-document.set-terminated.r.the-dropdown-has-three-choices,
// r.hand-set-active-or-expired-storage, r.only-the-owner-or-a-legal-admin-sets-it;
// legal-repository-document.r.an-end-date-or-renewal-edit-drops-a-hand-set-status;
// screen.repository-status-warning): the Status field is one dropdown of Active, Expired and
// Terminated, with no Undo next to it. An Editor may pick any of them; Active or Expired sends
// Update `status` (the server stores every pick; on a hand-set document, picking the dates' own
// status sends value '' instead, the way back). A save that would clear a hand-set status is held back by the server
// (`needsConfirm`, `confirmFor`) and asked about first.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { TooltipProvider } from '@/components/ui/tooltip'
import type { RepositoryDocument, RepositoryGetAnswer, RepositoryRead, RepositoryUpdateParams, RepositoryUpdateResult } from '@/data/repository'

const BASE: RepositoryDocument = {
  id: 'd1',
  name: 'Acme MSA',
  counterparty: 'Acme Co',
  counterparties: ['Acme Co'],
  type: 'sow',
  typeLabel: 'SoW',
  status: 'active',
  statusLabel: 'Active',
  statusSet: '',
  statusSetOn: '',
  statusWorkedOut: 'active',
  terminatedOn: '',
  endDate: '2099-06-30',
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
const STATES: Record<string, Partial<RepositoryDocument>> = {
  active: {},
  expiredByDate: { status: 'expired', statusLabel: 'Expired', statusWorkedOut: 'expired', endDate: '2020-03-31' },
  // stored only because the dates say Expired: a hand-set Active is kept only when it differs
  handActive: { statusSet: 'active', statusSetOn: '2026-11-17', statusWorkedOut: 'expired', endDate: '2020-03-31' },
  handExpired: { status: 'expired', statusLabel: 'Expired', statusSet: 'expired', statusSetOn: '2026-11-17' },
  terminated: { status: 'terminated', statusLabel: 'Terminated', statusWorkedOut: 'terminated', terminatedOn: '2099-11-15' },
}
// the document the mocked Get answers; set per test before render. A STABLE object per test,
// like SWITCH_PAGE below
let answer: RepositoryGetAnswer = { document: BASE, fields: [], deleted: false, notFound: false, message: '' }
const SWITCH_PAGE = { rows: [], hasMore: false }

const success = vi.fn()
const toastError = vi.fn()
const saved = (d: Partial<RepositoryDocument>): RepositoryUpdateResult => ({
  ok: true,
  deleted: false,
  stale: false,
  needsConfirm: false,
  confirmFor: [],
  warning: '',
  changed: true,
  document: { ...BASE, ...d },
  message: 'ignored: the page writes its own words',
})
const held = (confirmFor: ('status' | 'erase')[], warning: string): RepositoryUpdateResult => ({
  ok: true,
  deleted: false,
  stale: false,
  needsConfirm: true,
  confirmFor,
  warning,
  changed: false,
  document: BASE,
  message: '',
})
const save = vi.fn(async (_p: RepositoryUpdateParams): Promise<RepositoryUpdateResult> => saved({}))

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
vi.mock('sonner', () => ({ toast: { success, error: toastError } }))

const { default: RepositoryDocumentPage } = await import('./RepositoryDocumentPage')

let root: Root | undefined
let host: HTMLElement
const mount = async (d: Partial<RepositoryDocument>) => {
  answer = { document: { ...BASE, ...d }, fields: [], deleted: false, notFound: false, message: '' }
  host = document.createElement('div')
  // ClaviaDialog portals into the nearest `.cv-app`; the real app always has one (Shell.tsx).
  // Without it, the dialog can land in the End date calendar's own popover as that closes
  host.className = 'cv-app'
  document.body.appendChild(host)
  root = createRoot(host)
  await act(async () => {
    root!.render(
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
beforeEach(() => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  success.mockClear()
  toastError.mockClear()
  save.mockReset()
  save.mockImplementation(async () => saved({}))
})
afterEach(async () => {
  if (root) await act(async () => root!.unmount())
  root = undefined
  host.remove()
  document.body.innerHTML = ''
})

const statusRow = () => [...host.querySelectorAll<HTMLElement>('.rqd-c')].find((r) => r.querySelector('.rqd-l')?.textContent === 'Status')!
const endDateRow = () => [...host.querySelectorAll<HTMLElement>('.rqd-c')].find((r) => r.querySelector('.rqd-l')?.textContent === 'End date')!
const menuItems = () => [...document.querySelectorAll<HTMLElement>('[role="menu"] [role="menuitem"]')]
const menuNames = () => menuItems().map((m) => m.textContent)
const ticked = () => menuItems().filter((m) => m.querySelector('.menu-tick')).map((m) => m.textContent)
const openStatus = async () => {
  const button = statusRow().querySelector<HTMLButtonElement>('button')!
  await act(async () => button.click())
}
const pick = async (name: string) => {
  await openStatus()
  const item = menuItems().find((m) => m.textContent === name)!
  await act(async () => item.click())
}
const dialog = () => document.querySelector<HTMLElement>('[role="alertdialog"]')
const dialogButton = (name: string) => [...(dialog()?.querySelectorAll<HTMLButtonElement>('button') ?? [])].find((b) => b.textContent === name)!

describe('the Status dropdown, per state (LB-871)', () => {
  it('Active (worked out): three choices, Active ticked; Expired sends status:expired', async () => {
    await mount(STATES.active!)
    await openStatus()
    expect(menuNames()).toEqual(['Active', 'Expired', 'Terminated'])
    expect(ticked()).toEqual(['Active'])
    await act(async () => menuItems()[1]!.click())
    expect(save.mock.calls[0]![0]).toMatchObject({ documentId: 'd1', op: 'status', value: 'expired' })
  })
  it('Expired by its date: Active sends status:active, "Status set to Active."', async () => {
    await mount(STATES.expiredByDate!)
    save.mockImplementation(async () => saved({ statusSet: 'active' }))
    await pick('Active')
    expect(save.mock.calls[0]![0]).toMatchObject({ op: 'status', value: 'active' })
    expect(success).toHaveBeenCalledTimes(1)
    const [message, options] = success.mock.calls[0]!
    expect(message).toBe('Status set to Active.')
    expect(options?.action).toBeUndefined()
  })
  it('Active set by hand: picking Expired (what the dates say) sends status:\'\', the way back', async () => {
    await mount(STATES.handActive!)
    await openStatus()
    expect(menuNames()).toEqual(['Active', 'Expired', 'Terminated'])
    expect(document.body.textContent).not.toContain('Work it out')
    save.mockImplementation(async () => saved({ status: 'expired', statusLabel: 'Expired', statusSet: '', statusSetOn: '', statusWorkedOut: 'expired' }))
    await act(async () => menuItems()[1]!.click())
    expect(save.mock.calls[0]![0]).toMatchObject({ op: 'status', value: '' })
    expect(success.mock.calls[0]![0]).toBe('Status set to Expired.')
  })
  it('Expired set by hand on an Active-by-dates document: picking Active sends status:\'\', "Status set to Active."', async () => {
    await mount(STATES.handExpired!)
    save.mockImplementation(async () => saved({ statusSet: '', statusSetOn: '' }))
    await pick('Active')
    expect(save.mock.calls[0]![0]).toMatchObject({ op: 'status', value: '' })
    expect(success.mock.calls[0]![0]).toBe('Status set to Active.')
  })
  // legal-repository-document.f.status-set-on is "Not shown"; the book names no note for a
  // hand-set status either: the row reads the status alone, as any other
  it('a hand-set status reads as the status alone: no "set by hand" note, no set-on day', async () => {
    await mount(STATES.handActive!)
    expect(statusRow().textContent).not.toContain('set by hand')
    expect(statusRow().textContent).not.toContain('17 Nov 2026')
    expect(statusRow().textContent).toContain('Active')
  })
  it('Expired set by hand: Expired ticked, Terminated sends terminated:terminated', async () => {
    await mount(STATES.handExpired!)
    await openStatus()
    expect(ticked()).toEqual(['Expired'])
    await act(async () => menuItems()[2]!.click())
    expect(save.mock.calls[0]![0]).toMatchObject({ op: 'terminated', value: 'terminated' })
  })
  it('Terminated: "Terminated" with no date, no Undo; Active sends status:active', async () => {
    await mount(STATES.terminated!)
    const row = statusRow()
    expect(row.textContent).not.toContain('15 Nov 2099')
    expect(row.textContent).not.toContain('·')
    expect(row.textContent).not.toContain('Undo')
    expect([...row.querySelectorAll('button')].map((b) => b.textContent)).toEqual(['Terminated'])
    await openStatus()
    expect(menuNames()).toEqual(['Active', 'Expired', 'Terminated'])
    await act(async () => menuItems()[0]!.click())
    expect(save.mock.calls[0]![0]).toMatchObject({ op: 'status', value: 'active' })
  })
  it('picking the current status sends nothing', async () => {
    await mount(STATES.terminated!)
    await pick('Terminated')
    expect(save).not.toHaveBeenCalled()
  })
  it('no choice is disabled or says "Not available yet"', async () => {
    await mount(STATES.active!)
    await openStatus()
    expect(menuItems().some((m) => m.getAttribute('aria-disabled') === 'true')).toBe(false)
    expect(document.body.textContent).not.toContain('Not available yet')
  })
  it('a viewer sees the status as plain words, with no dropdown', async () => {
    await mount({ ...STATES.handExpired!, access: 'viewer', canEdit: false })
    const row = statusRow()
    expect(row.querySelector('button')).toBeNull()
    expect(row.textContent).toContain('Expired')
    expect(row.textContent).not.toContain('set by hand')
  })
  it('a viewer of a terminated document sees "Terminated" with no date', async () => {
    await mount({ ...STATES.terminated!, access: 'viewer', canEdit: false })
    const row = statusRow()
    expect(row.querySelector('button')).toBeNull()
    expect(row.textContent).toContain('Terminated')
    expect(row.textContent).not.toContain('15 Nov 2099')
  })
  // legal-repository-document.set-terminated.t.refused: the refusal's reason, on the page; Status keeps its value
  it('a refused pick shows the server\'s reason and no success toast', async () => {
    await mount(STATES.active!)
    save.mockImplementationOnce(async () => ({ ok: false, forbidden: false, error: 'Only the owner or a Legal Admin can change this document.' }))
    await pick('Expired')
    expect(toastError).toHaveBeenCalledWith('Only the owner or a Legal Admin can change this document.')
    expect(success).not.toHaveBeenCalled()
    expect(statusRow().textContent).toContain('Active')
  })
  it('a stale pick (changed by someone else) shows the server\'s message and no success toast', async () => {
    await mount(STATES.active!)
    save.mockImplementationOnce(async () => ({ ok: true, deleted: false, stale: true, needsConfirm: false, confirmFor: [], warning: '', changed: false, message: 'Someone else changed this document. It now shows their changes.' }))
    await pick('Expired')
    expect(toastError).toHaveBeenCalledWith('Someone else changed this document. It now shows their changes.')
    expect(success).not.toHaveBeenCalled()
  })
})

describe('a save held back to ask first (LB-871)', () => {
  // the End date's own calendar, and its Clear: an End date edit a click can make here
  const clearEndDate = async () => {
    await act(async () => endDateRow().querySelector<HTMLButtonElement>('button')!.click())
    const clear = [...document.querySelectorAll<HTMLButtonElement>('button')].find((b) => b.textContent === 'Clear')
    expect(clear, 'the End date calendar has a Clear button').toBeTruthy()
    await act(async () => clear!.click())
    await act(async () => new Promise((r) => setTimeout(r, 0)))
  }
  const STATUS_WARNING = 'End date affects Status. Saving this clears the Status set by hand (Active); Status will be worked out again from End date and Renewal.'

  it('the Status warning: its own title, the server\'s words; Save resends with confirmStatus only', async () => {
    await mount(STATES.handActive!)
    save.mockImplementationOnce(async () => held(['status'], STATUS_WARNING))
    await clearEndDate()
    expect(save).toHaveBeenCalledTimes(1)
    expect(save.mock.calls[0]![0]).toMatchObject({ op: 'endDate', value: '' })
    expect(save.mock.calls[0]![0].confirmStatus).toBeUndefined()
    expect(dialog()?.querySelector('h2')?.textContent).toBe('Clear the Status set by hand?')
    expect(dialog()?.textContent).toContain(STATUS_WARNING)
    await act(async () => dialogButton('Save').click())
    expect(save).toHaveBeenCalledTimes(2)
    expect(save.mock.calls[1]![0]).toMatchObject({ op: 'endDate', value: '', confirmStatus: true })
    expect(save.mock.calls[1]![0].confirm).toBeUndefined()
  })
  it('Cancel saves nothing', async () => {
    await mount(STATES.handActive!)
    save.mockImplementationOnce(async () => held(['status'], STATUS_WARNING))
    await clearEndDate()
    await act(async () => dialogButton('Cancel').click())
    await act(async () => new Promise((r) => setTimeout(r, 400)))
    expect(save).toHaveBeenCalledTimes(1)
    expect(success).not.toHaveBeenCalled()
  })
  it('both at once: one dialog, the combined title; Save resends with confirmStatus and confirm', async () => {
    await mount(STATES.handActive!)
    save.mockImplementationOnce(async () => held(['status', 'erase'], 'Both sentences.'))
    await clearEndDate()
    expect(document.querySelectorAll('[role="alertdialog"]')).toHaveLength(1)
    expect(dialog()?.querySelector('h2')?.textContent).toBe('Clear the hand-set Status and erase in 24 hours?')
    expect(dialog()?.textContent).toContain('Both sentences.')
    await act(async () => dialogButton('Save').click())
    expect(save.mock.calls[1]![0]).toMatchObject({ confirmStatus: true, confirm: true })
  })
  it('the erase warning alone is unchanged: its title, and Save resends with confirm only', async () => {
    await mount(STATES.active!)
    save.mockImplementationOnce(async () => held(['erase'], 'Acme MSA ended more than 7 years ago.'))
    await clearEndDate()
    expect(dialog()?.querySelector('h2')?.textContent).toBe('Erase this document in 24 hours?')
    await act(async () => dialogButton('Save').click())
    expect(save.mock.calls[1]![0]).toMatchObject({ confirm: true })
    expect(save.mock.calls[1]![0].confirmStatus).toBeUndefined()
  })
  it('asked twice (Status, then the erase): the second resend carries both flags the person agreed to', async () => {
    await mount(STATES.handActive!)
    save.mockImplementationOnce(async () => held(['status'], STATUS_WARNING))
    save.mockImplementationOnce(async () => held(['erase'], 'Acme MSA ended more than 7 years ago.'))
    await clearEndDate()
    await act(async () => dialogButton('Save').click())
    expect(save.mock.calls[1]![0]).toMatchObject({ confirmStatus: true })
    expect(save.mock.calls[1]![0].confirm).toBeUndefined()
    // past the first dialog's fade-out (150ms): its close must not take the second ask with it
    await act(async () => new Promise((r) => setTimeout(r, 400)))
    expect(document.querySelectorAll('[role="alertdialog"]')).toHaveLength(1)
    expect(dialog()?.querySelector('h2')?.textContent).toBe('Erase this document in 24 hours?')
    await act(async () => dialogButton('Save').click())
    expect(save.mock.calls[2]![0]).toMatchObject({ op: 'endDate', value: '', confirmStatus: true, confirm: true })
    expect(success).toHaveBeenCalledWith('End date cleared.')
  })
  it('the Status warning alone has the primary Save (nothing is lost); the erase one stays red', async () => {
    await mount(STATES.handActive!)
    save.mockImplementationOnce(async () => held(['status'], STATUS_WARNING))
    save.mockImplementationOnce(async () => held(['status', 'erase'], 'Both sentences.'))
    await clearEndDate()
    expect(dialogButton('Save').className).toContain('pb-btn--primary')
    await act(async () => dialogButton('Save').click())
    await act(async () => new Promise((r) => setTimeout(r, 400)))
    expect(dialogButton('Save').className).toContain('pb-btn--danger')
  })
  it('a resend after an ask keeps the first send\'s Last updated, so a change made meanwhile comes back stale', async () => {
    await mount(STATES.handActive!)
    save.mockImplementationOnce(async () => {
      // someone else saves while the dialog is open: the page re-reads a newer Last updated
      answer = { ...answer, document: { ...answer.document, lastUpdated: '2' } }
      return held(['status'], STATUS_WARNING)
    })
    save.mockImplementationOnce(async () => ({ ok: true, deleted: false, stale: true, needsConfirm: false, confirmFor: [], warning: '', changed: false, message: 'Someone else changed this document. It now shows their changes.' }))
    await clearEndDate()
    expect(save.mock.calls[0]![0].expectedLastUpdated).toBe(1)
    await act(async () => dialogButton('Save').click())
    expect(save.mock.calls[1]![0]).toMatchObject({ confirmStatus: true, expectedLastUpdated: 1 })
    expect(toastError).toHaveBeenCalledWith('Someone else changed this document. It now shows their changes.')
    expect(success).not.toHaveBeenCalled()
  })
  it('an old server\'s answer, with no confirmFor, still shows the erase dialog and resends with confirm', async () => {
    const { parseUpdateAnswer } = await import('@/data/repository')
    await mount(STATES.active!)
    save.mockImplementationOnce(async () => parseUpdateAnswer({ response: { ok: false, needsConfirm: true, warning: 'Acme MSA ended more than 7 years ago.', document: { id: 'd1' } } }))
    await clearEndDate()
    expect(dialog()?.querySelector('h2')?.textContent).toBe('Erase this document in 24 hours?')
    await act(async () => dialogButton('Save').click())
    expect(save.mock.calls[1]![0]).toMatchObject({ confirm: true })
    expect(save.mock.calls[1]![0].confirmStatus).toBeUndefined()
  })
})
