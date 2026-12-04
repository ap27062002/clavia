// @vitest-environment happy-dom
// Area B on screen: Details read only for a Commenter, an archived template and an older version on show;
// changeable for the owner. (Settings › Templates is tested in settings/TemplateEditModeSection.dom.test.ts.)
// LB-1546: on a template the server read, who may change a detail is its rights and a pick is Change set-detail;
// the server is faked here. A template only the in-memory store holds shows its details read only.
import { act, createElement, type ReactNode } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { afterEach, beforeEach, describe, expect, it, onTestFinished, vi } from 'vitest'
import { TooltipProvider } from '@/components/ui/tooltip'
import { useTemplateStore } from '@/clavia/data/templateStore'
import type { TemplateVersion } from '@/clavia/data/templates'
import { setLatency } from '@/clavia/templates/api/_shared'
import { PageContext, type PageCtx } from '@/clavia/templates/page/context'
import DetailsTab from '@/clavia/templates/page/details/DetailsTab'
import ActivityTab from '@/clavia/templates/page/details/ActivityTab'
import SidePanel from '@/clavia/templates/page/SidePanel'
import { serverMay, type GetAnswer, type PageRights } from '@/clavia/templates/page/pageRead'
import { can, isReadOnly, isWordMode, mayChangeRole, viewerNow } from '@/clavia/templates/who'
import { bindTemplateCalls } from '@/data/templateCall'

// the users lookup: a server template's owner is a user id
vi.mock('@/data/users', async (real) => ({
  ...(await real<object>()),
  useUserNames: () => ({ lookup: { names: new Map([['u-roger', 'Roger Bennett']]), loading: false } }),
}))
// the signed-in person, for "You" on a server template's Activity line (LB-1569)
vi.mock('@/data/signedInUser', () => ({ useSignedInUser: () => ({ userId: 'u-roger' }) }))

const s = () => useTemplateStore.getState()
let root: Root
let host: HTMLElement

/** Read get for a template, with these rights: the server's say on the page (W1's PageShell does the same). */
const serverOf = (id: string, rights: PageRights): GetAnswer => {
  const t = s().templates.find((x) => x.id === id)!
  return { rights, template: { id, key: id, status: t.status, latestVersion: 5, publishedVersion: 4 }, hasUnpublishedChanges: true, publish: { nothing: false, next: 5 } }
}
const OWNER: PageRights = { owner: true, seeDraft: true, change: true, manage: true, publish: true }

function ctxFor(id: string, viewing?: TemplateVersion, serverRead?: GetAnswer): PageCtx {
  const t = s().templates.find((x) => x.id === id)!
  const viewer = viewerNow()
  const older = !!viewing
  const noop = () => {}
  return {
    serverRead,
    t,
    viewer,
    viewing,
    setViewing: noop,
    readOnly: isReadOnly(t, older),
    readOnlyForMe: !mayChangeRole(t, viewer.person) || isReadOnly(t, older),
    wordMode: isWordMode(viewer.settings),
    can: (a) => (serverRead ? !older && serverMay(a, serverRead.rights, t.status) : can(a, t, viewer, older)),
    shown: t,
    sideTab: 'details',
    setSideTab: noop,
    commentsOpen: false,
    setCommentsOpen: noop,
    lit: null,
    setLit: noop,
    caret: { current: null },
    sheet: { current: null },
    selection: null,
    setSelection: noop,
  }
}

let client: QueryClient
// the app's root gives every Tooltip its provider; a cut value's full text is one (LB-1599)
const render = (node: ReactNode) => act(() => root.render(createElement(QueryClientProvider, { client }, createElement(TooltipProvider, null, node))))
const page = (id: string, child: () => ReactNode, viewing?: TemplateVersion, server?: GetAnswer) =>
  render(createElement(PageContext.Provider, { value: ctxFor(id, viewing, server) }, child()))
let sent: Record<string, unknown>[]
/** what the faked server answers one call; every call answers ok with no data unless a test says otherwise */
let reply: (p: Record<string, unknown>) => unknown
const picks = () => [...host.querySelectorAll<HTMLButtonElement>('button[aria-haspopup="listbox"]')].map((b) => b.getAttribute('aria-label'))

beforeEach(() => {
  setLatency(0)
  s().reset()
  client = new QueryClient({ defaultOptions: { queries: { retry: false, enabled: false } } })
  sent = []
  reply = () => ({ ok: true, data: {} })
  bindTemplateCalls({
    send: async (request) => {
      const { __internals__, ...p } = request.inputs.parameters as Record<string, unknown>
      void __internals__
      sent.push(p)
      return { response: reply(p) }
    },
  })
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
})
afterEach(() => {
  act(() => root.unmount())
  host.remove()
  bindTemplateCalls(null)
})

describe('Details (LB-1460, LB-1461)', () => {
  it('the owner changes Type, Jurisdiction and Language; Owner and the worked-out rows read only; Version from Read get', async () => {
    await page('mutual-nda', () => createElement(DetailsTab), undefined, serverOf('mutual-nda', OWNER))
    expect(picks()).toEqual(['Change type', 'Change jurisdiction', 'Change language'])
    expect(host.textContent).toContain('Roger Bennett')
    expect(host.textContent).toContain('v5 · v4 published')
  })

  it('legal-template.set-detail.x.lena-reads-details: a Commenter (no rights.change) opens no list', async () => {
    await page('mutual-nda', () => createElement(DetailsTab), undefined, serverOf('mutual-nda', { seeDraft: true, comment: true }))
    expect(picks()).toEqual([])
    expect(host.textContent).toContain('United Kingdom — England and Wales')
  })

  it('legal-template.set-detail.x.old-msa-details-are-read-only: an archived template opens no list', async () => {
    await page('supplier-nda-2024', () => createElement(DetailsTab), undefined, serverOf('supplier-nda-2024', OWNER))
    expect(picks()).toEqual([])
  })

  it('proof.tp-an-older-version-on-show-is-read-only-and-back-to-latest-takes-typing-again: the version’s details, read only', async () => {
    s().update('mutual-nda', { jurisdiction: 'Germany' })
    const v3 = s().templates.find((x) => x.id === 'mutual-nda')!.versions[2]!
    await page('mutual-nda', () => createElement(DetailsTab), v3, serverOf('mutual-nda', OWNER))
    expect(picks()).toEqual([])
    expect(host.textContent).toContain('England and Wales')
    expect(host.textContent).not.toContain('Germany')
  })

  it('a template only the in-memory store holds shows its details read only: no call can save them', async () => {
    await page('mutual-nda', () => createElement(DetailsTab))
    expect(picks()).toEqual([])
  })

  it('proof.tp-jurisdiction-is-picked-from-a-searchable-list-with-flags-and-saves-at-once: one Change set-detail, shown at once', async () => {
    await page('msa-short', () => createElement(DetailsTab), undefined, serverOf('msa-short', OWNER))
    const btn = host.querySelector<HTMLButtonElement>('button[aria-label="Change jurisdiction"]')!
    await act(async () => btn.click())
    const q = document.querySelector<HTMLInputElement>('.mx-tpk-q')!
    expect(q).toBeTruthy()
    const germany = [...document.querySelectorAll<HTMLButtonElement>('.mx-tpk-row')].find((b) => b.textContent?.includes('Germany') && !b.textContent.includes('—'))!
    await act(async () => germany.click())
    await act(async () => {})
    expect(sent).toEqual([{ op: 'set-detail', templateId: 'msa-short', detail: 'jurisdiction', value: 'Germany' }])
    expect(s().templates.find((x) => x.id === 'msa-short')!.jurisdiction).toBe('Germany')
  })

  // the keys are the prototype's picker (template-chat.js tplPicker), a standard UI detail the book leaves to us
  const typeList = async () => {
    await page('msa-short', () => createElement(DetailsTab), undefined, serverOf('msa-short', OWNER))
    await act(async () => host.querySelector<HTMLButtonElement>('button[aria-label="Change type"]')!.click())
    return document.querySelector<HTMLInputElement>('.mx-tpk-q')!
  }
  const key = (el: HTMLElement, k: string) => act(async () => void el.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true })))
  const lit = () => document.querySelector('.tpl-pick .mx-tpk-row.is-at')?.textContent

  it('the list opens on the current type, lit; ↓ and ↑ move the light and wrap; Enter picks the lit one and saves it', async () => {
    const q = await typeList()
    expect(q.placeholder).toBe('Search')
    expect(lit()).toBe('Master Services Agreement')
    await key(q, 'ArrowDown')
    expect(lit()).toBe('Data Processing Agreement')
    await key(q, 'ArrowUp')
    await key(q, 'ArrowUp')
    expect(lit()).toBe('One-way Non-Disclosure Agreement')
    await key(q, 'Enter')
    await act(async () => {})
    expect(sent).toEqual([{ op: 'set-detail', templateId: 'msa-short', detail: 'type', value: 'one_way_nda' }])
    expect(document.querySelector('.tpl-pick')).toBeNull()
  })

  it('typing lights the first match; Enter on the value already set closes the list and saves nothing', async () => {
    const q = await typeList()
    await act(async () => {
      const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!
      set.call(q, 'master')
      q.dispatchEvent(new Event('input', { bubbles: true }))
    })
    expect(lit()).toBe('Master Services Agreement')
    await key(q, 'Enter')
    expect(sent).toEqual([])
    expect(document.querySelector('.tpl-pick')).toBeNull()
  })
})

describe('Activity (legal-template.r.who-sees-activity)', () => {
  it('the reader is You, newest first', async () => {
    await page('mutual-nda', () => createElement(ActivityTab))
    const first = host.querySelector('.tpl-act-i')!.textContent
    expect(first).toContain('Clavia saved v5 on Grace Coleman’s ask')
    expect(host.textContent).toContain('You published v4')
  })
  it('someone who sees only the published version gets no Activity', async () => {
    s().signInAs('u-ben')
    await page('mutual-nda', () => createElement(ActivityTab))
    expect(host.querySelector('.tpl-act')).toBeNull()
  })
})

describe('Activity of a template the server read (LB-1569)', () => {
  // the read, its answer and the re-render each take a turn of the event loop
  const settle = async () => {
    for (let i = 0; i < 5; i++) await act(() => new Promise((r) => setTimeout(r, 0)))
  }
  const LINES = {
    lines: [
      { id: 'l2', who: { userId: 'u-matt', name: 'Matt Rivera' }, what: 'opened in Word', at: new Date(2026, 10, 29, 12).getTime() },
      { id: 'l1', who: { userId: 'u-roger', name: 'Roger Bennett' }, what: 'published v4', at: new Date(2026, 10, 28, 12).getTime() },
    ],
  }

  it('legal-template.x.published-then-opened: Read activity, newest first, the reader as You and v4 as a tag', async () => {
    // a fixed today, so the lines read as days of this year (LB-1672: "29 Nov, 12:00")
    vi.useFakeTimers({ toFake: ['Date'] })
    vi.setSystemTime(new Date(2026, 11, 1, 12))
    onTestFinished(() => vi.useRealTimers())
    reply = (p) => (p.op === 'activity' ? { ok: true, data: LINES } : { ok: true, data: {} })
    await page('mutual-nda', () => createElement(ActivityTab), undefined, serverOf('mutual-nda', OWNER))
    await settle()
    expect(sent).toEqual([{ op: 'activity', templateId: 'mutual-nda' }])
    const items = [...host.querySelectorAll('.tpl-act-i')].map((li) => li.textContent)
    // the lines are at local noon, so the day and time read the same in every time zone
    const hm = '12:00'
    expect(items).toEqual([`Matt Rivera opened in Word29 Nov, ${hm}`, `You published v428 Nov, ${hm}`])
    expect(host.querySelector('.tpl-act-tag')!.textContent).toBe('v4')
    // never the store's lines on a server template
    expect(host.textContent).not.toContain('Clavia saved')
  })

  it('legal-template.x.priya-opens-a-published-template-side-panel: who sees only the published version gets no lines and no read', async () => {
    reply = () => ({ ok: true, data: LINES })
    await page('mutual-nda', () => createElement(ActivityTab), undefined, serverOf('mutual-nda', { seeDraft: false }))
    await settle()
    expect(sent).toEqual([])
    expect(host.querySelector('.tpl-act')).toBeNull()
  })

  it('no lines: the empty words', async () => {
    reply = () => ({ ok: true, data: { lines: [] } })
    await page('mutual-nda', () => createElement(ActivityTab), undefined, serverOf('mutual-nda', OWNER))
    await settle()
    expect(host.textContent).toBe('Nothing has happened here yet.')
  })

  it('legal-template.r.the-template-page-loads-in-pieces: a failed read says Couldn’t load, and Try again reads it again', async () => {
    reply = () => ({ ok: false, code: 'oops', error: 'down' })
    await page('mutual-nda', () => createElement(ActivityTab), undefined, serverOf('mutual-nda', OWNER))
    await settle()
    expect(host.textContent).toContain("Couldn't load")
    reply = () => ({ ok: true, data: LINES })
    const again = [...host.querySelectorAll<HTMLButtonElement>('button')].find((b) => b.textContent === 'Try again')!
    await act(async () => again.click())
    await settle()
    expect(sent.filter((p) => p.op === 'activity')).toHaveLength(2)
    expect(host.querySelectorAll('.tpl-act-i')).toHaveLength(2)
  })
})

describe('Activity time, as the prototype says it (LB-1672)', () => {
  const settle = async () => {
    for (let i = 0; i < 5; i++) await act(() => new Promise((r) => setTimeout(r, 0)))
  }
  // only the clock is faked: the read still answers on real timers. The times are the person's own clock.
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] })
    vi.setSystemTime(new Date(2026, 10, 29, 15, 0))
  })
  afterEach(() => vi.useRealTimers())

  it('Today, Yesterday, a day this year and a day of another year, each with its time', async () => {
    const at = (...a: [number, number, number, number, number]) => new Date(...a).getTime()
    reply = (p) =>
      p.op === 'activity'
        ? {
            ok: true,
            data: {
              lines: [
                { id: 'l4', who: { userId: 'u-roger', name: 'Roger Bennett' }, what: 'published v4', at: at(2026, 10, 29, 13, 5) },
                { id: 'l3', who: { userId: 'u-matt', name: 'Matt Rivera' }, what: 'opened in Word', at: at(2026, 10, 28, 9, 7) },
                { id: 'l2', who: { userId: 'u-matt', name: 'Matt Rivera' }, what: 'saved v3', at: at(2026, 10, 12, 18, 30) },
                { id: 'l1', who: { userId: 'u-matt', name: 'Matt Rivera' }, what: 'created the template', at: at(2025, 10, 12, 8, 0) },
              ],
            },
          }
        : { ok: true, data: {} }
    await page('mutual-nda', () => createElement(ActivityTab), undefined, serverOf('mutual-nda', OWNER))
    await settle()
    const when = [...host.querySelectorAll('.tpl-ev-meta')].map((m) => m.textContent)
    expect(when).toEqual(['Today, 13:05', 'Yesterday, 09:07', '12 Nov, 18:30', '12 Nov 2025, 08:00'])
  })

  it('a template only the store holds says its times the same way', async () => {
    const when = new Date(2026, 10, 29, 8, 4).toISOString()
    act(() => useTemplateStore.setState((st) => ({ activity: [...st.activity, { id: 'a-now', templateId: 'mutual-nda', kind: 'opened-in-word', who: 'u-roger', at: when }] })))
    await page('mutual-nda', () => createElement(ActivityTab))
    expect(host.querySelector('.tpl-ev-meta')!.textContent).toBe('Today, 08:04')
  })
})

describe('Side panel tabs (LB-1666)', () => {
  it('reads Fields, Details and Activity, with no counts', async () => {
    await page('mutual-nda', () => createElement(SidePanel), undefined, serverOf('mutual-nda', OWNER))
    const tabs = [...host.querySelectorAll('[role="tab"]')].map((b) => b.textContent)
    expect(tabs).toEqual(['Fields', 'Details', 'Activity'])
  })
})

describe("Details › Status opens the list's Status menu", () => {
  it('offers only the change its status allows: Archived for the Published template, with its mark', async () => {
    await page('mutual-nda', () => createElement(DetailsTab), undefined, serverOf('mutual-nda', OWNER))
    const btn = host.querySelector<HTMLButtonElement>('button[aria-label="Change status"]')!
    await act(async () => btn.click())
    const rows = [...document.querySelectorAll('[role="menu"] [role="menuitem"], [role="menu"] [role="menuitemradio"]')]
    expect(rows.map((r) => r.textContent?.trim())).toEqual(['Archived'])
    expect(rows.every((r) => r.querySelector('.mx-st-mi svg'))).toBe(true)
  })
})

describe('Details › Language picker', () => {
  it('each language has its code tile before the name, as the prototype draws it', async () => {
    await page('mutual-nda', () => createElement(DetailsTab), undefined, serverOf('mutual-nda', OWNER))
    const btn = host.querySelector<HTMLButtonElement>('button[aria-label="Change language"]')!
    await act(async () => btn.click())
    const rows = [...document.querySelectorAll<HTMLElement>('[role="option"]')]
    const english = rows.find((r) => r.querySelector('.tpl-pick-l')?.textContent === 'English')!
    expect(english.querySelector('.tpl-lang')?.textContent).toBe('EN')
    expect(rows.every((r) => r.querySelector('.tpl-lang') || r.textContent === 'Leave blank')).toBe(true)
  })
})
