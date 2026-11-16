// @vitest-environment happy-dom
// LB-881: switching "Group by" (Counterparty, or Type) used to blank the table and show the
// list's own spinner for a beat — unlike every other change (a sort, a filter, a search), which
// keeps the rows already on screen, faded, until the new read answers. Reproduced here with a
// fake `useRepositoryList` whose per-ask loading is controlled by the test, so the table's own
// class (`is-stale`, from `repositoryView.keepHeldGroups`/the plain `stale` fallback) can be
// checked while a grouped read is deliberately left "out".
import { act, createElement, useEffect, useReducer } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { TooltipProvider } from '@/components/ui/tooltip'
import type { RepositoryList, RepositoryListParams, RepositoryRead, RepositoryRow } from '@/data/repository'

const row = (id: string, name: string): RepositoryRow => ({
  id,
  name,
  counterparty: '',
  counterparties: [],
  type: 'msa',
  typeLabel: 'MSA',
  status: 'active',
  statusLabel: 'Active',
  endDate: '',
  source: 'device-upload',
  sourceLabel: 'Device upload',
  fileFormat: 'pdf',
  access: 'editor',
  canEdit: true,
  canShare: true,
})

const answer = (patch: Partial<RepositoryList>): RepositoryList => ({
  rows: [],
  total: 0,
  all: 2,
  facets: { counterparty: [], type: [], status: [], source: [], endDate: [] },
  groups: [],
  inProcess: [],
  hasMore: false,
  ...patch,
})

const FLAT_ROWS = [row('r1', 'Alpha doc'), row('r2', 'Beta doc')]
const CP_GROUPS = [
  { value: 'acme', name: 'Acme', count: 1 },
  { value: 'globex', name: 'Globex', count: 1 },
]
const CP_ROWS: Record<string, RepositoryRow[]> = { acme: [row('c1', 'Acme doc')], globex: [row('c2', 'Globex doc')] }
const TYPE_GROUPS = [
  { value: 'msa', name: 'MSA', count: 1 },
  { value: 'nda', name: 'NDA', count: 1 },
]
const TYPE_ROWS: Record<string, RepositoryRow[]> = { msa: [row('t1', 'MSA doc')], nda: [row('t2', 'NDA doc')] }

// a fake server: the test moves it through each read's loading/ready state by hand, and every
// mounted fake hook re-renders when it does (as a real cache's subscribers would)
type Phase = 'flat' | 'cp-loading' | 'cp-ready' | 'type-loading' | 'type-ready'
let phase: Phase = 'flat'
const listeners = new Set<() => void>()
const setPhase = (p: Phase) => {
  phase = p
  listeners.forEach((l) => l())
}

const refetch = () => undefined
// the real hook (useLiveList) memoizes its read, so it hands back the SAME object across
// renders until the underlying data actually changes; a fresh object every render would make
// `ListBatch`'s effect (deps: [at, read, onRead]) fire every render and loop forever. This
// cache gives the fake hook the same stable-identity behaviour, keyed by what was asked and
// the server's current phase.
const cache = new Map<string, RepositoryRead<RepositoryList>>()
function computeRead(params: RepositoryListParams | null): RepositoryRead<RepositoryList> {
  if (!params) return { available: false, loading: false, forbidden: false, refetch }
  if (params.groupBy === '') {
    return { available: true, loading: false, forbidden: false, data: answer({ rows: FLAT_ROWS, total: FLAT_ROWS.length }), refetch }
  }
  if (params.groupBy === 'counterparty') {
    const loading = phase === 'cp-loading'
    if (params.group !== undefined) {
      const rows = CP_ROWS[params.group] ?? []
      return { available: true, loading, forbidden: false, data: loading ? undefined : answer({ rows, total: rows.length }), refetch }
    }
    return { available: true, loading, forbidden: false, data: loading ? undefined : answer({ groups: CP_GROUPS, total: 2 }), refetch }
  }
  if (params.groupBy === 'type') {
    const loading = phase === 'type-loading'
    if (params.group !== undefined) {
      const rows = TYPE_ROWS[params.group] ?? []
      return { available: true, loading, forbidden: false, data: loading ? undefined : answer({ rows, total: rows.length }), refetch }
    }
    return { available: true, loading, forbidden: false, data: loading ? undefined : answer({ groups: TYPE_GROUPS, total: 2 }), refetch }
  }
  return { available: true, loading: false, forbidden: false, data: answer({}), refetch }
}

function useFakeRepositoryList(params: RepositoryListParams | null): RepositoryRead<RepositoryList> {
  const [, force] = useReducer((c: number) => c + 1, 0)
  useEffect(() => {
    listeners.add(force)
    return () => {
      listeners.delete(force)
    }
  }, [force])
  const key = `${JSON.stringify(params)}|${phase}`
  let got = cache.get(key)
  if (!got) {
    got = computeRead(params)
    cache.set(key, got)
  }
  return got
}

vi.mock('@/data/repository', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/data/repository')>()
  return {
    ...actual,
    REPOSITORY_LIST: {} as unknown,
    useRepositoryList: useFakeRepositoryList,
    useRepositoryDelete: () => ({ run: async () => ({ ok: false as const, forbidden: false, deleted: false, error: '' }), deleting: false }),
    useRepositoryDownload: () => ({ run: async () => ({ ok: false as const, forbidden: false, deleted: false, error: '' }), downloading: false }),
  }
})
vi.mock('sonner', () => {
  const toast = Object.assign(vi.fn(), { error: vi.fn(), success: vi.fn() })
  return { toast }
})

// LB-731: Head now reads the person's own SharePoint connection the way the chat composer does
// (useSharePoint.ts, which calls useSignedInUser -> a live query client this narrow screen test
// has none of); not what this ticket tests, so it stands in as always hidden.
vi.mock('@/clavia/chat/useSharePoint', () => ({
  useSharePoint: () => ({ row: 'hidden' as const, baseUrl: undefined, refetchToken: async () => undefined, connect: () => undefined, own: 'none' as const, ownLoading: false }),
}))

const { default: RepositoryListScreen } = await import('./RepositoryListScreen')

let root: Root
let host: HTMLElement

beforeEach(async () => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  phase = 'flat'
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
  await act(async () => {
    root.render(
      createElement(TooltipProvider, null, createElement(MemoryRouter, { initialEntries: ['/repository'] }, createElement(RepositoryListScreen))),
    )
  })
})
afterEach(async () => {
  await act(async () => root.unmount())
  host.remove()
  document.body.innerHTML = ''
  listeners.clear()
})

const card = () => host.querySelector('.rp-card')!
const groupButton = () => [...host.querySelectorAll<HTMLButtonElement>('button.rp-group')][0]
const pickGroup = async (label: 'Counterparty' | 'Type') => {
  await act(async () => groupButton().click())
  // the Group menu is a Popover, portalled onto document.body, not under `host`
  const opt = [...document.querySelectorAll<HTMLButtonElement>('button[role="menuitemradio"]')].find((b) => b.textContent === label)!
  await act(async () => opt.click())
}

describe('LB-881: Group by keeps the rows on screen, faded, instead of blanking the table', () => {
  it('starts with the flat rows, no grouping', () => {
    expect(card().querySelector('[role="status"]')).toBeNull()
    expect(host.querySelectorAll('.pb-row, .rp-grp').length).toBeGreaterThan(0)
  })

  it('switching to Group by Counterparty keeps the flat rows on screen, faded, while the groups are still out', async () => {
    await act(async () => setPhase('cp-loading'))
    await pickGroup('Counterparty')
    // the bug: the table used to unmount (hidden) and the list's own loading state took over —
    // no is-stale card, no rows, nothing of what was on screen a moment before
    expect(card().className).toContain('is-stale')
    expect(host.querySelectorAll('.rp-grp').length).toBe(0) // no group headers drawn yet
    expect(card().textContent).toContain('Alpha doc') // the flat rows are still there, faded
    expect(card().querySelector('[role="status"]')).toBeNull() // no "Loading…" wipe
  })

  it('once Counterparty answers, the groups replace the faded rows', async () => {
    await act(async () => setPhase('cp-loading'))
    await pickGroup('Counterparty')
    await act(async () => setPhase('cp-ready'))
    expect(card().className).not.toContain('is-stale')
    expect([...host.querySelectorAll('.rp-grp-t')].map((n) => n.textContent)).toEqual(['Acme', 'Globex'])
  })

  it('switching from Counterparty to Type keeps the Counterparty groups on screen, faded, instead of blanking (the exact LB-881 repro)', async () => {
    await act(async () => setPhase('cp-loading'))
    await pickGroup('Counterparty')
    await act(async () => setPhase('cp-ready'))
    expect(card().textContent).toContain('Acme')

    await act(async () => setPhase('type-loading'))
    await pickGroup('Type')
    // still the Counterparty groups, faded — not a blank table with the page's own spinner
    expect(card().className).toContain('is-stale')
    expect(card().textContent).toContain('Acme')
    expect(card().textContent).toContain('Globex')
    expect(host.querySelectorAll('.rp-grp-t').length).toBe(2)
  })

  it('once Type answers, its own groups take over', async () => {
    await act(async () => setPhase('cp-loading'))
    await pickGroup('Counterparty')
    await act(async () => setPhase('cp-ready'))
    await act(async () => setPhase('type-loading'))
    await pickGroup('Type')
    await act(async () => setPhase('type-ready'))
    expect(card().className).not.toContain('is-stale')
    expect([...host.querySelectorAll('.rp-grp-t')].map((n) => n.textContent)).toEqual(['MSA', 'NDA'])
  })
})
