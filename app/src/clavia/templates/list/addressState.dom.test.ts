// @vitest-environment happy-dom
// Area A — the list's state in the page address: a change starts from the newest state asked for, so a tick just
// before a menu closes is kept, and a menu closing that drops nothing writes nothing (feat.templates-list.scope.same-as-intake,
// legal-template.r.the-list-comes-back-as-it-was, legal-template.r.an-added-filter-left-empty-goes).
import { act, createElement, useState } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { type ListState, EMPTY_STATE, dropEmptyAdded, fromSearch, paramsOf } from '@/clavia/templates/list/listModel'
import { inFlight, useAddressState } from '@/clavia/templates/list/listUi'

describe('inFlight', () => {
  it('drops ours and every older one when it arrives, and everything on an address not ours', () => {
    const f = inFlight<string>()
    f.sent('a')
    f.sent('b')
    expect(f.last()).toBe('b')
    expect(f.arrived('a')).toBe(true)
    expect(f.last()).toBe('b')
    expect(f.arrived('b')).toBe(true)
    expect(f.last()).toBeUndefined()
    f.sent('c')
    expect(f.arrived('elsewhere')).toBe(false)
    expect(f.last()).toBeUndefined()
  })
})

type Handle = ReturnType<typeof useAddressState<ListState>> & { address: string; gos: string[] }
let host: HTMLDivElement
let root: Root
let h: Handle

/** The address as react-router keeps it: written a beat after it is asked. */
function Page({ start }: { start: string }) {
  const [address, setAddress] = useState(start)
  const [gos] = useState<string[]>([])
  const hook = useAddressState(address, fromSearch, paramsOf, (q) => {
    gos.push(q)
    // as useSearchParams reads it back after setParams(new URLSearchParams(q))
    setTimeout(() => setAddress(new URLSearchParams(q).toString()), 5)
  })
  h = { ...hook, address, gos }
  return null
}

const mount = (start = '') => act(() => root.render(createElement(Page, { start })))
const wait = (ms: number) => act(() => void vi.advanceTimersByTime(ms))

beforeEach(() => {
  vi.useFakeTimers()
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  host = document.createElement('div')
  root = createRoot(host)
})

afterEach(() => {
  act(() => root.unmount())
  vi.useRealTimers()
})

describe('the list state in the address', () => {
  it('a tick, then the menu closing before the address shows it: the tick stays and the filter stays', () => {
    const withDate: ListState = { ...EMPTY_STATE, extra: ['updated'] }
    mount(paramsOf(withDate))
    act(() => h.setState((s) => ({ ...s, filters: { ...s.filters, updated: ['last-7'] } })))
    // the menu closes now, while h.state still has no tick
    expect(h.state.filters.updated).toBeUndefined()
    const cur = h.latest()
    expect(dropEmptyAdded(cur, 'filter:updated', null)).toBe(cur)
    wait(10)
    expect(h.state.filters.updated).toEqual(['last-7'])
    expect(h.state.extra).toEqual(['updated'])
  })

  it('two changes in one beat both land', () => {
    mount('')
    act(() => h.setState((s) => ({ ...s, view: 'draft' })))
    act(() => h.setState((s) => ({ ...s, search: 'nda' })))
    wait(10)
    expect(h.state.view).toBe('draft')
    expect(h.state.search).toBe('nda')
  })

  it('the address coming back as written clears what is pending; one written elsewhere (Back) wins', () => {
    mount('')
    act(() => h.setState((s) => ({ ...s, search: 'nda' })))
    wait(10)
    expect(h.address).toBe('q=nda')
    expect(h.latest().search).toBe('nda')
    act(() => h.setState((s) => ({ ...s, group: 'status' })))
    wait(10)
    expect(h.address).toBe('q=nda&group=status')
    expect(h.gos).toEqual(['q=nda', 'q=nda&group=status'])
  })
})
