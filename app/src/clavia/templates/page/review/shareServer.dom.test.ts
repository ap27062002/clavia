// @vitest-environment happy-dom
// LB-1588 — Share on a template the server holds: the list is Read shares, each change is Manage share, and the row
// ⋯ and the page header offer it to who the server's rights.share names. The server is faked
// (api/__fixtures__/fakeTemplateServer.ts); the platform's people picker and users lookup are faked here.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { TooltipProvider } from '@/components/ui/tooltip'
import { fakeTemplateServer, type FakeServer } from '@/clavia/templates/api/__fixtures__/fakeTemplateServer'
import { shareListOf } from '@/clavia/templates/api/shareServer'
import { rowMay } from '@/clavia/templates/list/listRead'
import ShareDialog from '@/clavia/templates/page/review/ShareDialog'
import { bindTemplateCalls } from '@/data/templateCall'
import listSource from '@/clavia/templates/list/TemplatesListScreen.tsx?raw'

vi.mock('sonner', () => ({ toast: Object.assign(vi.fn(), { dismiss: vi.fn() }) }))
vi.mock('@/data/signedInUser', () => ({ useSignedInUser: () => ({ userId: 'u-roger' }) }))
const COMPANY = [
  { id: 'u-priya', name: 'Priya Nair', subtitle: 'priya@acme.test' },
  { id: 'u-lena', name: 'Lena Ortiz', subtitle: 'lena@acme.test' },
  { id: 'u-matt', name: 'Matt Hill', subtitle: 'matt@acme.test' },
]
vi.mock('@/data/users', async (real) => ({
  ...(await real<object>()),
  // a person the server named with no name is looked up here
  useUserNames: () => ({ names: new Map([['u-sana', 'Sana Malik']]), emails: new Map([['u-roger', 'roger@acme.test']]), lookup: { names: new Map(), loading: false } }),
  usePeoplePicker: (_q: string, exclude: readonly string[]) => ({ people: COMPANY.filter((p) => !exclude.includes(p.id)), loading: false, error: null, fetchNextPage: () => {} }),
}))

let host: HTMLDivElement
let root: Root
let client: QueryClient
let server: FakeServer

const q = (sel: string) => document.body.querySelector<HTMLElement>(sel)
const qa = (sel: string) => [...document.body.querySelectorAll<HTMLElement>(sel)]
const byText = (sel: string, words: string) => qa(sel).find((e) => e.textContent?.includes(words))
const settle = () => act(async () => new Promise((r) => setTimeout(r, 5)))
const click = async (el: HTMLElement | null | undefined) => {
  expect(el).toBeTruthy()
  await act(async () => el!.click())
  await settle()
}
const manageCalls = () => server.calls.filter((c) => c.to === 'manage').map((c) => c.p)
const sharesReads = () => server.calls.filter((c) => c.to === 'read' && c.p.op === 'shares').length

const LIST = () => ({
  people: [
    { userId: 'u-roger', name: 'Roger Bennett', role: 'owner' },
    { userId: 'u-grace', name: 'Grace Coleman', role: 'editor' },
    { userId: 'u-sana', name: '', role: 'commenter' },
  ],
  sameChat: [] as { key: string; name: string }[],
})

const open = async (mayShare = true, onClose: () => void = () => {}) => {
  await act(async () =>
    root.render(
      createElement(
        QueryClientProvider,
        { client },
        createElement(TooltipProvider, null, createElement(ShareDialog, { templateId: 'e_tpl1', server: { key: 'tpl-1', name: 'Vendor MSA', mayShare }, onClose })),
      ),
    ),
  )
  await settle()
}
const openPicker = async () => {
  const input = q('.sh-search') as HTMLInputElement
  await act(async () => input.focus())
  await act(async () => input.dispatchEvent(new FocusEvent('focusin', { bubbles: true })))
}

beforeEach(() => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  client = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  server = fakeTemplateServer([])
  server.shares = LIST()
  bindTemplateCalls({ send: (r) => server.send(r), written: () => void client.invalidateQueries() })
  host = document.createElement('div')
  host.className = 'cv-app'
  document.body.appendChild(host)
  root = createRoot(host)
})
afterEach(async () => {
  await act(async () => root.unmount())
  bindTemplateCalls(null)
  host.remove()
  document.body.innerHTML = ''
  vi.clearAllMocks()
})

describe('Read shares as the dialog lists it (shareListOf)', () => {
  it('legal-template.share.r.the-owner-is-first-and-stays: the owner apart, then Editors and Commenters in order; a link grant is kept as a fixed row', () => {
    const l = shareListOf(
      {
        people: [...LIST().people, { groupId: '', name: '', role: 'commenter' }, { userId: 'u-x', role: 'viewer' }],
        sameChat: [{ key: 'tpl-1', name: 'Vendor MSA' }, { key: 'tpl-2', name: 'DPA (EU)' }],
      },
      'tpl-1',
    )
    expect(l.owner).toEqual({ id: 'u-roger', name: 'Roger Bennett' })
    expect(l.people).toEqual([
      { id: 'u-grace', name: 'Grace Coleman', role: 'editor', link: false },
      { id: 'u-sana', name: '', role: 'commenter', link: false },
      { id: 'g:', name: '', role: 'commenter', link: true },
    ])
    // the other templates on the chat, never this one
    expect(l.sameChat).toEqual(['DPA (EU)'])
    expect(shareListOf(undefined)).toEqual({ people: [], sameChat: [] })
  })
})

describe('the row ⋯ offers Share (feat.templates-list.scope.row-menu, legal-template.share.r.who-may)', () => {
  it('only with the row\'s rights.share, after Open and before Clone, opening the dialog on the server\'s list', () => {
    const none = { seeDraft: true, change: false, manage: false, comment: true, readOnly: false, clone: true, share: false }
    expect(rowMay.share({ rights: none })).toBe(false)
    expect(rowMay.share({ rights: { ...none, share: true } })).toBe(true)
    const menu = listSource.slice(listSource.indexOf('const rowMenu'), listSource.indexOf('return manage.length'))
    expect(menu).toMatch(/if \(rowMay\.share\(r\)\) out\.push\(\{ label: 'Share', icon: 'share', run: \(\) => setShareOf\(r\) \}\)/)
    expect(menu.indexOf("label: 'Open'")).toBeLessThan(menu.indexOf("label: 'Share'"))
    expect(menu.indexOf("label: 'Share'")).toBeLessThan(menu.indexOf("label: 'Clone'"))
    expect(listSource).toMatch(/<ShareDialog templateId=\{shareOf\.id\} server=\{\{ key: shareOf\.key, name: shareOf\.name, mayShare: rowMay\.share\(shareOf\) \}\}/)
  })
})

describe('the Share dialog on a server template (LB-1588)', () => {
  it('lists Read shares: the owner first with no role choice, then each person with their role; a missing name is looked up', async () => {
    await open()
    expect(server.calls.find((c) => c.to === 'read')?.p).toEqual({ op: 'shares', templateId: 'e_tpl1' })
    const rows = qa('.sh-row').map((r) => r.textContent)
    expect(rows[0]).toContain('Roger Bennett')
    expect(rows[0]).toContain('you')
    expect(rows[0]).toContain('roger@acme.test')
    expect(rows[0]).toContain('Owner')
    expect(qa('.sh-row')[0]!.querySelector('.sh-role')).toBeNull()
    expect(rows.slice(1).join('|')).toMatch(/Grace Coleman.*Editor.*Sana Malik.*Commenter/)
    expect(document.body.textContent).toContain('People with access (3)')
  })

  it('legal-template.share.r.anyone-in-the-company-with-a-role: Invite sends Manage share with the role for each picked person, then reads the list again', async () => {
    await open()
    const before = sharesReads()
    await openPicker()
    // the people already on the list are not offered
    expect(qa('.tpl-sh-pick .sh-pick').map((b) => b.querySelector('.sh-name')!.textContent)).toEqual(['Priya Nair', 'Lena Ortiz', 'Matt Hill'])
    await click(byText('.tpl-sh-pick .sh-pick', 'Priya Nair'))
    await click(byText('.tpl-sh-pick .sh-pick', 'Lena Ortiz'))
    // the role for all of them: Editor
    await click(q('.sh-compose-role .sh-role'))
    await click(byText('.dd-opt', 'Editor'))
    await click(byText('.btn--primary', 'Invite'))
    expect(manageCalls()).toEqual([
      { op: 'share', templateId: 'e_tpl1', userId: 'u-priya', role: 'editor' },
      { op: 'share', templateId: 'e_tpl1', userId: 'u-lena', role: 'editor' },
    ])
    expect(sharesReads()).toBeGreaterThan(before)
    // back on the list, with both on it
    expect(q('.sh-back')).toBeNull()
    expect(document.body.textContent).toContain('People with access (5)')
  })

  it('legal-template.share.r.a-removal-takes-access-at-once: Remove access sends role none; a role change sends the new role', async () => {
    await open()
    await click(q('[aria-label="Grace Coleman: Editor"]'))
    await click(byText('.dd-opt', 'Commenter'))
    expect(manageCalls()).toEqual([{ op: 'share', templateId: 'e_tpl1', userId: 'u-grace', role: 'commenter' }])
    await click(q('[aria-label="Sana Malik: Commenter"]'))
    await click(byText('.dd-danger', 'Remove access'))
    expect(manageCalls()[1]).toEqual({ op: 'share', templateId: 'e_tpl1', userId: 'u-sana', role: 'none' })
    expect(document.body.textContent).not.toContain('Sana Malik')
  })

  it('the shared-chat warning names the other templates of the chat, from sameChat, before anything is sent', async () => {
    server.shares = { ...LIST(), sameChat: [{ key: 'tpl-2', name: 'DPA (EU)' }] }
    await open()
    await click(q('[aria-label="Grace Coleman: Editor"]'))
    await click(byText('.dd-danger', 'Remove access'))
    expect(q('.tpl-sh-warn')?.textContent).toContain('This also changes access to DPA (EU), made in the same chat.')
    expect(manageCalls()).toEqual([])
    await click(byText('.tpl-sh-warn .btn--primary', 'Share'))
    expect(manageCalls()).toEqual([{ op: 'share', templateId: 'e_tpl1', userId: 'u-grace', role: 'none' }])
  })

  it('r.a-share-changes-only-the-list (part-done): a needs_chat refusal shows the server\'s words and keeps the picked people', async () => {
    const { toast } = await import('sonner')
    const words = 'This template has no chat yet: start one with Edit with Chat, then share it.'
    server.change.share = { ok: false, code: 'needs_chat', error: words }
    await open()
    await openPicker()
    await click(byText('.tpl-sh-pick .sh-pick', 'Priya Nair'))
    await click(byText('.btn--primary', 'Invite'))
    expect(vi.mocked(toast)).toHaveBeenCalledWith(words)
    expect(q('.sh-back')).toBeTruthy()
    expect(qa('.sh-person-x').map((b) => b.getAttribute('aria-label'))).toEqual(['Remove Priya Nair'])
  })

  it('part-done: the people saved before a refusal are listed, the rest stay picked', async () => {
    server.change.share = (p) => (p.userId === 'u-lena' ? { ok: false, code: 'not_found', error: 'That person is not in the company.' } : { ok: true, data: {} })
    await open()
    await openPicker()
    await click(byText('.tpl-sh-pick .sh-pick', 'Priya Nair'))
    await click(byText('.tpl-sh-pick .sh-pick', 'Lena Ortiz'))
    await click(byText('.btn--primary', 'Invite'))
    expect(manageCalls().map((p) => p.userId)).toEqual(['u-priya', 'u-lena'])
    expect(qa('.sh-person-x').map((b) => b.getAttribute('aria-label'))).toEqual(['Remove Lena Ortiz'])
  })

  it('a Read shares the server does not know yet ("Unknown op") shows its words and Try again, never a made-up list', async () => {
    server.shares = null
    await open()
    expect(q('.tpl-sh-fail')?.textContent).toContain('Unknown op: shares')
    expect(qa('.sh-row')).toEqual([])
    expect(q('.sh-search')).toBeNull()
    // once the server answers, Try again lists it
    server.shares = LIST()
    await click(byText('.tpl-sh-fail .btn', 'Try again'))
    expect(qa('.sh-row').length).toBe(3)
  })

  it('who may not share (no rights.share) sees the list with no field and no role menus', async () => {
    await open(false)
    expect(q('.sh-search')).toBeNull()
    expect(qa('.tpl-sh-role').every((b) => (b as HTMLButtonElement).disabled)).toBe(true)
  })

  it('an Editor who takes themselves off, or down to Commenter, sees the dialog close once the list is read again', async () => {
    // Roger is signed in; here Lena owns the template and Roger is an Editor
    server.shares = { people: [{ userId: 'u-lena', name: 'Lena Ortiz', role: 'owner' }, { userId: 'u-roger', name: 'Roger Bennett', role: 'editor' }], sameChat: [] }
    const closed = vi.fn()
    await open(true, closed)
    await click(q('[aria-label="Roger Bennett: Editor"]'))
    await click(byText('.dd-danger', 'Remove access'))
    expect(manageCalls()).toEqual([{ op: 'share', templateId: 'e_tpl1', userId: 'u-roger', role: 'none' }])
    expect(closed).toHaveBeenCalled()
  })

  it('sameChat that names this template itself, by key or by record id, warns about no one', async () => {
    server.shares = { ...LIST(), sameChat: [{ key: 'tpl-1', name: 'Vendor MSA' }, { key: 'e_tpl1', name: 'Vendor MSA' }] }
    await open()
    await click(q('[aria-label="Grace Coleman: Editor"]'))
    await click(byText('.dd-opt', 'Commenter'))
    expect(q('.tpl-sh-warn')).toBeNull()
    expect(manageCalls()).toEqual([{ op: 'share', templateId: 'e_tpl1', userId: 'u-grace', role: 'commenter' }])
  })
})
