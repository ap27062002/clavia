// @vitest-environment happy-dom
// Versions ▸ and the band on a template the server read (LB-1546): the rows are Read versions, the one picked is
// Read version n and its wording shows read only, and Restore this version is Manage restore-version, offered by the
// server's rights. The server is faked here (executeWorkflowNode), with the wiring guide's reply shapes.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { toast } from 'sonner'
import { TooltipProvider } from '@/components/ui/tooltip'
import { useTemplateStore } from '@/clavia/data/templateStore'
import { setLatency } from '@/clavia/templates/api/_shared'
import PageShell from '@/clavia/templates/page/PageShell'
import { PageContext, type PageCtx } from '@/clavia/templates/page/context'
import VersionPicker from '@/clavia/templates/page/versions/VersionPicker'
import { VersionsList } from '@/clavia/templates/page/versions/versionsEntries'
import { viewerNow } from '@/clavia/templates/who'
import { useTemplateCalls } from '@/data/templateCall'

vi.mock('sonner', () => ({ toast: Object.assign(vi.fn(), { dismiss: vi.fn() }) }))
// the users lookup: a server version names people by user id
vi.mock('@/data/users', async (real) => ({
  ...(await real<object>()),
  useUserNames: () => ({ lookup: { names: new Map([['518514', 'Roger Bennett']]), loading: false } }),
}))
vi.mock('@unifyapps/app-builder-sdk/hooks/workflow', async (real) => ({ ...(await real<object>()), executeWorkflowNode: vi.fn() }))

const RIGHTS = { owner: true, seeDraft: true, change: true, manage: true, publish: true, clone: true }
/** Read get; once v3 is published (`v3Out`), it is in use and nothing is left to publish. */
const GET = (rights: Record<string, boolean>) => ({
  ok: true,
  data: {
    template: { id: 'e_6b0c1', key: 'tpl-6b0c9f', name: 'Server NDA', status: 'published', latestVersion: 3, publishedVersion: v3Out ? 3 : 2, owner: '518514', type: 'mutual_nda', fields: [], lastUpdated: 1796000000000, createdOn: 1795000000000 },
    rights,
    hasUnpublishedChanges: !v3Out,
    publish: { nothing: v3Out, next: 3, makesNew: false, firstTime: false },
  },
})
/** How Manage publish ends: an answer, a call that never lands, or an envelope with no answer in it. */
let publishEnds: 'answer' | 'throw' | 'empty'
let v3Out: boolean
const VERSIONS = {
  ok: true,
  data: {
    rows: [
      { n: 1, madeBy: 'publish', madeOn: Date.parse('2026-09-05T10:00:00Z'), publishedBy: '518514', publishedOn: Date.parse('2026-09-05T10:00:00Z') },
      { n: 2, madeBy: 'publish', madeOn: Date.parse('2026-10-05T10:00:00Z'), publishedBy: '518514', publishedOn: Date.parse('2026-10-05T10:00:00Z'), inUse: true },
      { n: 3, madeBy: 'clavia', askedBy: '518515', madeOn: Date.parse('2026-11-27T10:00:00Z') },
    ],
  },
}
const V1 = { ok: true, data: { n: 1, madeBy: 'publish', madeOn: Date.parse('2026-09-05T10:00:00Z'), publishedBy: '518514', publishedOn: Date.parse('2026-09-05T10:00:00Z'), blocks: [{ id: 'b1', t: 'p', v: 'The first wording of the NDA.' }], fields: [] } }

let rights: Record<string, boolean>
/** Read versions fails while this is set */
let versionsFail: boolean
/** LB-1571: Read versions answers by page when this is set (its input, with its offset, in; the answer out) */
let versionsPage: ((p: Record<string, unknown>) => unknown) | null
let sent: Record<string, unknown>[]
let host: HTMLDivElement
let root: Root
const s = () => useTemplateStore.getState()

beforeEach(async () => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  setLatency(0)
  s().reset()
  rights = RIGHTS
  sent = []
  publishEnds = 'answer'
  v3Out = false
  versionsFail = false
  versionsPage = null
  vi.mocked(toast).mockReset()
  host = document.createElement('div')
  document.body.append(host)
  root = createRoot(host)
  const { executeWorkflowNode } = await import('@unifyapps/app-builder-sdk/hooks/workflow')
  vi.mocked(executeWorkflowNode).mockImplementation(async (request) => {
    const p = (request as { inputs: { parameters: Record<string, unknown> } }).inputs.parameters
    const { __internals__, ...rest } = p
    void __internals__
    sent.push(rest)
    if (p.op === 'publish') {
      v3Out = true // the write lands on the server, whatever reaches the browser
      if (publishEnds === 'throw') throw Object.assign(new Error('[UAFetchError] Failed to fetch'), { payload: { message: 'Gateway Timeout' } })
      if (publishEnds === 'empty') return '' as never
      return { response: { ok: true, data: { version: 3, made: true } } } as never
    }
    const answer = p.op === 'get' ? GET(rights) : p.op === 'versions' ? (versionsFail ? { ok: false, code: 'internal', error: 'Down.' } : versionsPage ? versionsPage(p) : VERSIONS) : p.op === 'version' ? V1 : p.op === 'restore-version' ? { ok: true, data: { artifactId: 'doc-2', version: 3 } } : { ok: false, code: 'not_found' }
    return { response: answer } as never
  })
})
afterEach(async () => {
  await act(async () => root.unmount())
  host.remove()
})

const settle = () => act(async () => new Promise((r) => setTimeout(r, 0)))
const draw = async () => {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  const routes = createElement(Routes, null, createElement(Route, { path: '/templates/:templateId', element: createElement(PageShell) }))
  await act(async () =>
    root.render(createElement(QueryClientProvider, { client }, createElement(TooltipProvider, null, createElement(MemoryRouter, { initialEntries: ['/templates/tpl-6b0c9f'] }, routes)))),
  )
  await settle()
}
const click = async (el: Element | null | undefined) => {
  expect(el).toBeTruthy()
  await act(async () => (el as HTMLElement).click())
  await settle()
}
const byText = (sel: string, text: string) => [...document.querySelectorAll(sel)].find((b) => b.textContent?.includes(text))
const openVersions = async () => {
  await click(document.querySelector('button[aria-label="Template menu"]'))
  await click(byText('button, [role="menuitem"]', 'Versions'))
}

describe('Versions ▸ on a server template (feat.template-page.scope.versions)', () => {
  it('proof.versions-an-older-version-opens-read-only-with-its-band: Read versions lists v3, v2 and v1, no Draft row; v1 opens with Read version', async () => {
    await draw()
    await openVersions()
    expect(sent).toContainEqual({ op: 'versions', templateId: 'e_6b0c1' })
    const rows = [...document.querySelectorAll('.tpl-vers [role="menuitemradio"]')].map((b) => b.textContent)
    // LB-2136: every row reads its number and its date only, no "by Clavia" and no "in use"
    expect(rows).toEqual(['v3 · 27 Nov 2026', 'v2 · 05 Oct 2026', 'v1 · 05 Sep 2026'])
    await click(byText('.tpl-vers [role="menuitemradio"]', 'v1 ·'))
    expect(sent).toContainEqual({ op: 'version', templateId: 'e_6b0c1', n: 1 })
    expect(host.querySelector('.tpl-band')?.textContent).toContain('Viewing v1 · 05 Sep 2026 · Roger Bennett')
    expect(host.textContent).toContain('The first wording of the NDA.')
  })

  it('proof.tp-restore-this-version-writes-it-into-the-draft-and-publishes-nothing: one Manage restore-version, "v1 is restored into the draft."', async () => {
    await draw()
    await openVersions()
    await click(byText('.tpl-vers [role="menuitemradio"]', 'v1 ·'))
    await click(byText('.tpl-band button', 'Restore this version'))
    expect(sent).toContainEqual({ op: 'restore-version', templateId: 'e_6b0c1', n: 1 })
    expect(toast).toHaveBeenCalledWith('v1 is restored into the draft.')
    expect(host.querySelector('.tpl-band')).toBeNull()
  })

  it('proof.tp-an-editor-sees-no-restore-this-version-and-the-server-refuses: no rights.manage, no Restore this version', async () => {
    rights = { seeDraft: true, change: true }
    await draw()
    await openVersions()
    await click(byText('.tpl-vers [role="menuitemradio"]', 'v1 ·'))
    expect(host.querySelector('.tpl-band')?.textContent).toContain('Back to latest')
    expect(byText('.tpl-band button', 'Restore this version')).toBeUndefined()
  })

  it('proof.publish-the-owner-and-a-legal-admin-only-an-editor-sees-no-publish: Publish follows rights.publish', async () => {
    await draw()
    expect(byText('button', 'Publish')).toBeTruthy()
    await act(async () => root.unmount())
    root = createRoot(host)
    rights = { seeDraft: true, change: true }
    await draw()
    expect([...host.querySelectorAll('button')].some((b) => b.textContent === 'Publish')).toBe(false)
  })

  it('a publish puts v3 in use: the band over an older version closes', async () => {
    await draw()
    await openVersions()
    await click(byText('.tpl-vers [role="menuitemradio"]', 'v1 ·'))
    expect(host.querySelector('.tpl-band')).toBeTruthy()
    await click([...host.querySelectorAll('button')].find((b) => b.textContent === 'Publish'))
    await click(byText('.tpl-pub button', 'Publish v3'))
    expect(toast).toHaveBeenCalledWith('v3 is published.')
    expect(host.querySelector('.tpl-band')).toBeNull()
  })
})

describe('a lost answer to Publish (legal-template-version.publish.r.a-lost-answer-looks-again)', () => {
  for (const how of ['throw', 'empty'] as const)
    it(`proof.publish-a-lost-answer-looks-again-and-makes-one-version: a call that ${how === 'throw' ? 'never lands' : 'comes back empty'}; Read get shows v3 in use, so "v3 is published." and the page reads again`, async () => {
      publishEnds = how
      await draw()
      await click([...host.querySelectorAll('button')].find((b) => b.textContent === 'Publish'))
      await click(byText('.tpl-pub button', 'Publish v3'))
      await settle()
      expect(sent.filter((p) => p.op === 'publish')).toHaveLength(1)
      // looked again with Read get by the template's id, then the page itself read again
      expect(sent).toContainEqual({ op: 'get', templateId: 'e_6b0c1' })
      expect(sent.filter((p) => p.op === 'get' && p.key === 'tpl-6b0c9f').length).toBeGreaterThan(1)
      expect(toast).toHaveBeenCalledWith('v3 is published.')
      expect(document.querySelector('.tpl-pub')).toBeNull()
      expect([...host.querySelectorAll('button')].some((b) => b.textContent === 'Published')).toBe(true)
    })

  it('legal-template.r.the-template-page-loads-in-pieces: a Versions read that fails says Couldn\'t load in its own place, and Try again reads it again', async () => {
    versionsFail = true
    await draw()
    await openVersions()
    const err = document.querySelector('.tpl-vers-err')
    expect(err?.textContent).toContain("Couldn't load")
    // no Draft row is drawn while the read is down
    expect(byText('.tpl-vers [role="menuitemradio"]', 'Draft')).toBeUndefined()
    versionsFail = false
    await click(byText('.tpl-vers-err button', 'Try again'))
    await settle()
    expect(document.querySelector('.tpl-vers-err')).toBeNull()
    expect([...document.querySelectorAll('.tpl-vers [role="menuitemradio"]')].map((b) => b.textContent)).toContain('v2 · 05 Oct 2026')
  })
})

describe('Versions ▸ on a template only the store holds (no server read)', () => {
  const drawStoreList = async () => {
    const t = s().templates.find((x) => x.id === 'mutual-nda')!
    const ctx = { t, viewer: viewerNow(), viewing: undefined, setViewing: () => {}, serverRead: undefined } as unknown as PageCtx
    const List = () => createElement(VersionsList, { ctx, close: () => {} })
    await act(async () => root.render(createElement(List)))
    await settle()
  }

  it('feat.template-page.scope.versions: the rows are the versions, newest first, with no Draft row', async () => {
    await drawStoreList()
    const rows = [...document.querySelectorAll('.tpl-vers [role="menuitemradio"]')].map((b) => b.textContent)
    expect(rows.length).toBeGreaterThan(0)
    expect(rows[0]).toMatch(/^v5 · /)
    expect(rows.some((r) => r === 'Draft')).toBe(false)
    expect(byText('.tpl-vers [role="menuitemradio"]', 'Draft')).toBeUndefined()
  })
})

describe('Versions ▸ loads more as you scroll (LB-1571, legal-template-version.r.how-many-versions-the-list-reads)', () => {
  type Watch = { cb: IntersectionObserverCallback; el?: Element; on: boolean }
  /** Each observer ScrollMore makes on the list's end, so a test can bring the end into view. */
  let seen: Watch[]
  const RealIO = globalThis.IntersectionObserver
  beforeEach(() => {
    seen = []
    globalThis.IntersectionObserver = class {
      private me: Watch
      constructor(cb: IntersectionObserverCallback) {
        this.me = { cb, on: true }
        seen.push(this.me)
      }
      observe(el: Element) {
        this.me.el = el
      }
      disconnect() {
        this.me.on = false
      }
      unobserve() {}
      takeRecords() {
        return []
      }
    } as unknown as typeof IntersectionObserver
  })
  afterEach(() => {
    globalThis.IntersectionObserver = RealIO
  })
  const watching = () => seen.filter((o) => o.on && o.el)
  /** Scrolls the list to its end: each live observer sees its line. */
  const scrollToEnd = async () => {
    const live = watching()
    expect(live.length).toBeGreaterThan(0)
    await act(async () => live.forEach((o) => o.cb([{ isIntersecting: true, target: o.el } as unknown as IntersectionObserverEntry], {} as IntersectionObserver)))
    await settle()
  }
  const T0 = Date.parse('2026-09-05T10:00:00Z')
  /** 130 published versions, newest first as the server sends them; v130 is in use. */
  const ALL = Array.from({ length: 130 }, (_, i) => 130 - i).map((n) => ({ n, madeBy: 'publish', madeOn: T0 + n * 60000, publishedBy: '518514', publishedOn: T0 + n * 60000, inUse: n === 130 }))
  /** The server's own page size (its default): the screen sends none, as the book names none. */
  const PAGE = 100
  const paged = (p: Record<string, unknown>) => {
    const off = Number(p.offset ?? 0)
    const vs = ALL.slice(off, off + PAGE)
    return { ok: true, data: { versions: vs, total: ALL.length, hasMore: off + vs.length < ALL.length, draft: true } }
  }
  const reads = () => sent.filter((p) => p.op === 'versions')
  const numbers = () => [...document.querySelectorAll('.tpl-vers [role="menuitemradio"]')].map((b) => b.textContent?.split(' · ')[0])
  const EVERY = ALL.map((v) => `v${v.n}`)

  it('proof.versions-a-list-of-130-loads-more-as-it-scrolls: the first page is v130 down; the end asks from the rows already sent, down to v1', async () => {
    versionsPage = paged
    await draw()
    await openVersions()
    expect(reads()).toEqual([{ op: 'versions', templateId: 'e_6b0c1' }])
    // before any scroll the list holds fewer than 130 versions: v130 in use first
    expect(numbers()).toHaveLength(PAGE)
    expect(numbers().slice(0, 1)).toEqual(['v130'])
    expect(byText('.tpl-vers [role="menuitemradio"]', 'v130 ·')?.textContent).toBe('v130 · 05 Sep 2026') // LB-2136: no "in use"
    await scrollToEnd()
    expect(reads()).toEqual([
      { op: 'versions', templateId: 'e_6b0c1' },
      { op: 'versions', templateId: 'e_6b0c1', offset: PAGE },
    ])
    // 130 versions, each number once, newest first
    expect(numbers()).toEqual(EVERY)
    // nothing more is asked once the server says there is no more
    expect(watching()).toHaveLength(0)
  })

  it('a later page that fails keeps the rows shown and says so at the end with Retry; Retry loads it', async () => {
    let failOnce = true
    versionsPage = (p) => (p.offset && failOnce ? ((failOnce = false), { ok: false, code: 'internal', error: 'Down.' }) : paged(p))
    await draw()
    await openVersions()
    await scrollToEnd()
    // page 1 stays, with no "Couldn't load" over the list; the end says what failed
    expect(numbers()).toHaveLength(PAGE)
    expect(document.querySelector('.tpl-vers-err')).toBeNull()
    expect(document.querySelector('.tpl-vers')?.textContent).toContain('More could not be loaded.')
    // a failed page is not asked for again on scroll: it waits for Retry
    expect(watching()).toHaveLength(0)
    await click(byText('.tpl-vers button', 'Retry'))
    expect(reads().filter((p) => p.offset === PAGE)).toHaveLength(2)
    expect(numbers()).toEqual(EVERY)
    expect(document.querySelector('.tpl-vers')?.textContent).not.toContain('More could not be loaded.')
  })

  it('the beside-chat picker lists the same pages: its end asks for the next one', async () => {
    versionsPage = paged
    const t = { ...s().templates[0]!, id: 'e_6b0c1' }
    const ctx = { t, viewing: undefined, setViewing: () => {}, serverRead: GET(RIGHTS).data } as unknown as PageCtx
    const client = new QueryClient({ defaultOptions: { queries: { retry: false } } })
    // the picker alone, in the page's context, with the caller bound as the page binds it
    const Picker = () => (useTemplateCalls(), createElement(VersionPicker))
    await act(async () => root.render(createElement(QueryClientProvider, { client }, createElement(PageContext.Provider, { value: ctx }, createElement(Picker)))))
    await settle()
    await click(document.querySelector('button[aria-label="Version history"]'))
    expect(document.querySelector('.ver-list .tpl-vers')).toBeTruthy()
    expect(numbers()).toHaveLength(PAGE)
    await scrollToEnd()
    expect(reads()).toContainEqual({ op: 'versions', templateId: 'e_6b0c1', offset: PAGE })
    expect(numbers()).toEqual(EVERY)
  })
})
