// @vitest-environment happy-dom
// LB-1781 — the Templates status view offers a Non-legal person only All Status and Published, and Draft or
// Archived only while a template of that status is shared with them (legal-template.r.the-status-view-counts,
// dec.2026-12-02.non-legal-status-view-hides-draft-and-archived, screen.templates-list.status-option). The list
// is the server's read, faked here (bindTemplateCalls), as shareServer.dom.test.ts fakes it.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { bindTemplateCalls } from '@/data/templateCall'
import TemplatesListScreen from '@/clavia/templates/list/TemplatesListScreen'

vi.mock('sonner', () => ({ toast: Object.assign(vi.fn(), { dismiss: vi.fn() }) }))
vi.mock('@/data/signedInUser', () => ({ useSignedInUser: () => ({ userId: 'u-nora' }) }))
vi.mock('@/data/users', async (real) => ({
  ...(await real<object>()),
  useUserNames: () => ({ names: new Map(), emails: new Map(), lookup: { names: new Map(), loading: false } }),
  usePeoplePicker: () => ({ people: [], loading: false, error: null, fetchNextPage: () => {} }),
}))

type Counts = { all: number; draft: number; published: number; archived: number }
type Me = { legal: boolean; admin: boolean; canCreate: boolean }

let host: HTMLDivElement
let root: Root
let client: QueryClient
let counts: Counts
/** The counts a narrowed list reads (a search matching none of the person's drafts) — the list's own answer. */
let searchCounts: Counts | null
let me: Me

const ROW = { id: 'e_t1', key: 'tpl-1', name: 'Mutual NDA', status: 'published', owner: 'u-roger', type: 'mutual_nda', language: 'English', version: 1, lastUpdated: 1796000000000 }

/**
 * The server's Read list answer: the counts and `me` say what this person may see. The status view's rows are
 * decided by an unnarrowed read (no `search`, no `filters`), while the rows SHOW the list's own counts, which
 * follow the search and the filters (legal-template.r.the-list-counts-follow-the-other-narrowing).
 */
const answerOf = (params: Record<string, unknown>) => {
  const narrowed = !!(params.search || params.filters)
  const shown = narrowed && searchCounts ? searchCounts : counts
  return {
    response: {
      ok: true,
      data: {
        rows: shown.all ? [ROW] : [],
        total: shown.all,
        counts: shown,
        me,
        offset: 0,
        limit: 25,
      },
    },
  }
}

const settle = () => act(async () => new Promise((r) => setTimeout(r, 5)))

const draw = async (address = '', query = false) => {
  await act(async () =>
    root.render(
      createElement(
        QueryClientProvider,
        { client },
        createElement(MemoryRouter, { initialEntries: [query ? `/templates?q=${encodeURIComponent(address)}` : `/templates${address}`] }, createElement(TemplatesListScreen)),
      ),
    ),
  )
  await settle()
}

/** The status view's button, and the rows its open menu shows. */
const viewButton = () => document.body.querySelector<HTMLButtonElement>('.mx-dd.is-view')!
const openMenu = async () => {
  await act(async () => viewButton().click())
  await settle()
}
const menuRows = () =>
  [...document.body.querySelectorAll<HTMLButtonElement>('.mx-fpop-opt')].map((b) => ({
    label: b.querySelector('.mx-fpop-t')?.textContent ?? '',
    count: b.querySelector('.mx-fpop-n')?.textContent ?? '',
  }))

beforeEach(() => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  client = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  counts = { all: 7, draft: 0, published: 7, archived: 0 }
  searchCounts = null
  me = { legal: false, admin: false, canCreate: false }
  bindTemplateCalls({
    send: (r) => Promise.resolve(answerOf(r.inputs.parameters as Record<string, unknown>)),
    written: () => void client.invalidateQueries(),
  })
  host = document.createElement('div')
  document.body.append(host)
  root = createRoot(host)
})

afterEach(async () => {
  await act(async () => root.unmount())
  bindTemplateCalls(null)
  host.remove()
  document.body.innerHTML = ''
})

describe('the Templates status view (legal-template.r.the-status-view-counts)', () => {
  it('a Non-legal person who may see no draft or archived template is offered All Status and Published only', async () => {
    await draw()
    expect(viewButton().textContent).toContain('All Status')
    await openMenu()
    expect(menuRows()).toEqual([
      { label: 'All Status', count: '7' },
      { label: 'Published', count: '7' },
    ])
  })

  // the menu narrows on who the read says is reading, so it must not narrow before the read answers, or
  // when it fails: a Legal person would lose the Draft and Archived rows they may see (regression: the
  // first read still in flight, and a failed read, both read All Status and Published only)
  it('a Legal person sees all four rows while the first read is still in flight', async () => {
    me = { legal: true, admin: false, canCreate: true }
    counts = { all: 126, draft: 93, published: 32, archived: 1 }
    bindTemplateCalls({ send: () => new Promise(() => {}), written: () => void client.invalidateQueries() })
    await draw()
    await openMenu()
    expect(menuRows()).toEqual([
      { label: 'All Status', count: '0' },
      { label: 'Draft', count: '0' },
      { label: 'Published', count: '0' },
      { label: 'Archived', count: '0' },
    ])
  })

  it('a Legal person sees all four rows when the read failed', async () => {
    me = { legal: true, admin: false, canCreate: true }
    bindTemplateCalls({
      send: async () => {
        throw new Error('aborted')
      },
      written: () => void client.invalidateQueries(),
    })
    await draw()
    await openMenu()
    expect(menuRows()).toEqual([
      { label: 'All Status', count: '0' },
      { label: 'Draft', count: '0' },
      { label: 'Published', count: '0' },
      { label: 'Archived', count: '0' },
    ])
  })

  it('a draft shared with them puts the Draft row back, with its count, and leaves Archived out', async () => {
    counts = { all: 8, draft: 1, published: 7, archived: 0 }
    await draw()
    await openMenu()
    expect(menuRows()).toEqual([
      { label: 'All Status', count: '8' },
      { label: 'Draft', count: '1' },
      { label: 'Published', count: '7' },
    ])
  })

  // the row is kept by the share, not by the count the search narrowed: a search matching none of their shared
  // drafts reads Draft 0 and must not take the row away (legal-template.r.the-status-view-counts)
  it('keeps the Draft row while the share stands although a search narrowed its count to 0', async () => {
    counts = { all: 8, draft: 1, published: 7, archived: 0 }
    searchCounts = { all: 7, draft: 0, published: 7, archived: 0 }
    await draw('QA-1202 Supplier', true)
    await openMenu()
    expect(menuRows()).toEqual([
      { label: 'All Status', count: '7' },
      { label: 'Draft', count: '0' },
      { label: 'Published', count: '7' },
    ])
  })

  it('a Legal person still sees all four rows, each with its mark and its count', async () => {
    counts = { all: 12, draft: 4, published: 7, archived: 1 }
    me = { legal: true, admin: false, canCreate: true }
    await draw()
    await openMenu()
    expect(menuRows()).toEqual([
      { label: 'All Status', count: '12' },
      { label: 'Draft', count: '4' },
      { label: 'Published', count: '7' },
      { label: 'Archived', count: '1' },
    ])
    // each row's own status mark, and the chosen one ticked
    expect([...document.body.querySelectorAll('.mx-fpop-opt .pb-st')].map((s) => s.getAttribute('data-st'))).toEqual(['draft', 'live', 'archived'])
    expect(document.body.querySelector('.mx-fpop-opt[aria-checked="true"] .mx-fpop-t')?.textContent).toBe('All Status')
  })

  it('picking a view leaves the button reading it, and All Status stays the default', async () => {
    await draw()
    await openMenu()
    const published = [...document.body.querySelectorAll<HTMLButtonElement>('.mx-fpop-opt')].find((b) => b.textContent?.includes('Published'))!
    await act(async () => published.click())
    await settle()
    expect(viewButton().textContent).toContain('Published')
    expect(document.body.querySelector('.mx-fpop-opt')).toBeNull()
  })

  // the view lives in the page address, so a Non-legal person left on ?view=draft when the draft's share is
  // taken away must fall back to All Status rather than read a view the menu no longer offers (LB-1781 Q3)
  it('falls the view back to All Status when the row the address names has gone', async () => {
    counts = { all: 7, draft: 0, published: 7, archived: 0 }
    await draw('?view=draft')
    // the fall happens once the may-see read has answered
    await settle()
    expect(viewButton().textContent).toContain('All Status')
    await openMenu()
    expect(menuRows()).toEqual([
      { label: 'All Status', count: '7' },
      { label: 'Published', count: '7' },
    ])
  })

  // a Legal person is offered Draft anyway, so the address is left exactly as it is
  it('leaves a Legal person on the view the address names', async () => {
    counts = { all: 12, draft: 4, published: 7, archived: 1 }
    me = { legal: true, admin: false, canCreate: true }
    await draw('?view=draft')
    expect(viewButton().textContent).toContain('Draft')
  })
})
