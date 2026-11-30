// @vitest-environment happy-dom
// Area A — Search templates waits for a pause in the typing before the list reads, and never loses a letter typed
// while the page address catches up (legal-template.r.search-matches-name-type-owner-description-and-language,
// feat.intake-list.scope.search; legal-template.r.escape-clears-search-and-clear-filters-keeps-it for clear).
import { act, createElement, useState } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { SEARCH_PAUSE_MS, usePausedSearch } from '@/clavia/templates/list/listUi'

type Handle = ReturnType<typeof usePausedSearch> & { search: string; setSearch: (q: string) => void; writes: string[] }
let host: HTMLDivElement
let root: Root
let h: Handle

/** The list's search as the page address holds it, written a beat after the hook asks (as setParams does). */
function Box() {
  const [search, setSearch] = useState('')
  const [writes] = useState<string[]>([])
  const hook = usePausedSearch(search, (q) => {
    writes.push(q)
    setTimeout(() => setSearch(q), 5)
  })
  h = { ...hook, search, setSearch, writes }
  return null
}

beforeEach(() => {
  vi.useFakeTimers()
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  host = document.createElement('div')
  root = createRoot(host)
  act(() => root.render(createElement(Box)))
})

afterEach(() => {
  act(() => root.unmount())
  vi.useRealTimers()
})

const type = (q: string) => act(() => h.setTyped(q))
const wait = (ms: number) => act(() => void vi.advanceTimersByTime(ms))

describe('Search templates', () => {
  it('reads once, after the typing pauses, not on every key', () => {
    type('n')
    wait(100)
    type('nd')
    wait(100)
    type('nda')
    wait(SEARCH_PAUSE_MS - 1)
    expect(h.writes).toEqual([])
    wait(1)
    expect(h.writes).toEqual(['nda'])
    wait(10)
    expect(h.search).toBe('nda')
    expect(h.typed).toBe('nda')
  })

  it('keeps a letter typed while the address catches up with the last write', () => {
    type('zz')
    wait(SEARCH_PAUSE_MS)
    expect(h.writes).toEqual(['zz'])
    type('zzq') // before the address has 'zz'
    wait(10) // the address now says 'zz'
    expect(h.search).toBe('zz')
    expect(h.typed).toBe('zzq')
    wait(SEARCH_PAUSE_MS)
    expect(h.writes).toEqual(['zz', 'zzq'])
  })

  it('takes a search changed from elsewhere (Back, a link) into the box', () => {
    act(() => h.setSearch('lease'))
    expect(h.typed).toBe('lease')
    wait(SEARCH_PAUSE_MS)
    expect(h.writes).toEqual([])
  })

  it('reads again when the same word comes back: "a", backspace, "a"', () => {
    type('a')
    wait(SEARCH_PAUSE_MS + 10)
    type('')
    wait(SEARCH_PAUSE_MS + 10)
    type('a')
    wait(SEARCH_PAUSE_MS + 10)
    expect(h.writes).toEqual(['a', '', 'a'])
    expect(h.search).toBe('a')
  })

  it('after Escape on an unread word, typing "x" then backspace leaves the list unfiltered', () => {
    type('q')
    act(() => h.clear()) // before the pause: nothing to undo, nothing written
    expect(h.writes).toEqual([])
    type('x')
    wait(SEARCH_PAUSE_MS + 10)
    type('')
    wait(SEARCH_PAUSE_MS + 10)
    expect(h.writes).toEqual(['x', ''])
    expect(h.search).toBe('')
  })

  it('clear empties the box and the list search at once, with no pause', () => {
    type('msa')
    wait(SEARCH_PAUSE_MS + 10)
    act(() => h.clear())
    expect(h.typed).toBe('')
    expect(h.writes).toEqual(['msa', ''])
    wait(10)
    expect(h.search).toBe('')
    wait(SEARCH_PAUSE_MS)
    expect(h.writes).toEqual(['msa', ''])
  })
})
