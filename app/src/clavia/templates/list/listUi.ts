// Area A — screen state of the Templates list that outlives one visit to it, but is not template data:
// which rows to highlight once, where a copy sits until a reload, the list's last address, and each person's
// column choice. Nothing here is a template row; the API owns those.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { create } from 'zustand'
import { cleanColumns, type ColumnKey } from '@/clavia/templates/list/listModel'

interface ListUi {
  /** rows to highlight once, by id or key (legal-template.r.a-new-template-is-highlighted-once) */
  flash: string[]
  /** a copy's key → its original's, until the list is reloaded (legal-template.clone.r.the-copy-sits-under-the-original-highlighted) */
  under: Record<string, string>
}

export const useListUi = create<ListUi>(() => ({ flash: [], under: {} }))

/** Highlight a template's row once, the next time the list draws it: a clone, an Undo, or one Clavia made. */
export function flashTemplate(id: string) {
  useListUi.setState((s) => ({ flash: [...s.flash.filter((x) => x !== id), id] }))
  // the glow runs 1.8 s (clavia.css pbGlow); the row loses its mark after it
  setTimeout(() => useListUi.setState((s) => ({ flash: s.flash.filter((x) => x !== id) })), 2000)
}

export function placeCopyUnder(copyKey: string, originalKey: string) {
  useListUi.setState((s) => ({ under: { ...s.under, [copyKey]: originalKey } }))
}

/**
 * The list's last address, so ‹ Back to Templates, × and Escape bring the list back as it was, with its view,
 * filters, search, grouping and sort (legal-template.r.the-list-comes-back-as-it-was), even when the page goes
 * back to a bare /templates.
 */
let lastSearch = ''
export const rememberListSearch = (s: string) => void (lastSearch = s)
export const rememberedListSearch = () => lastSearch

/**
 * legal-template.r.the-column-choice-is-kept-for-the-person. The book keeps it on the server for that person, on
 * any device; with no backend yet it is kept in this browser, per person.
 * PM: q.legal-template-where-a-persons-choices-are-kept is open; the real store replaces these two functions.
 */
const colKey = (userId: string) => `clavia.templates.columns.${userId}`
export function readColumns(userId: string): ColumnKey[] {
  try {
    const raw = localStorage.getItem(colKey(userId))
    return cleanColumns(raw ? (JSON.parse(raw) as string[]) : null)
  } catch {
    return cleanColumns(null)
  }
}
export function writeColumns(userId: string, keys: ColumnKey[] | null) {
  try {
    if (keys) localStorage.setItem(colKey(userId), JSON.stringify(keys))
    else localStorage.removeItem(colKey(userId))
  } catch {
    // a private window: the choice lasts this visit only
  }
}

/**
 * The writes this screen has sent to the page address that the address has not shown yet, oldest first.
 * react-router writes the address a beat after it is asked, and hands a change the address of the last render, so
 * a second change made in that beat would start from the old address and undo the first. `last` is what the next
 * change starts from; `arrived` is called with each address the screen draws: one of ours drops it and every older
 * one, and any other (Back, a link) means the address moved on without us, so nothing is pending any more.
 */
export function inFlight<T>() {
  const q: T[] = []
  return {
    sent: (v: T) => void q.push(v),
    last: (): T | undefined => q[q.length - 1],
    arrived: (v: T): boolean => {
      const i = q.lastIndexOf(v)
      q.splice(0, i < 0 ? q.length : i + 1)
      return i >= 0
    },
  }
}

/**
 * The list's state, kept in the page address (feat.templates-list.scope.same-as-intake). A change starts from the
 * newest state asked for, not the address of the last render, so a tick made just before a menu closes, or a search
 * written while a filter is still on its way, is never lost. `latest` is that newest state, to decide on before
 * asking for a change at all.
 */
export function useAddressState<S>(address: string, read: (q: string) => S, write: (s: S) => string, go: (q: string) => void) {
  const flight = useRef(inFlight<string>())
  const state = useMemo(() => read(address), [address, read])
  useEffect(() => void flight.current.arrived(address), [address])
  const goRef = useRef(go)
  useEffect(() => void (goRef.current = go), [go])
  const latest = useCallback(() => read(flight.current.last() ?? address), [address, read])
  const setState = useCallback(
    (change: (s: S) => S) => {
      const next = write(change(read(flight.current.last() ?? address)))
      flight.current.sent(next)
      goRef.current(next)
    },
    [address, read, write],
  )
  return { state, setState, latest }
}

/** How long Search templates waits after the last keystroke before it reads (Intake's SEARCH_PAUSE_MS). */
export const SEARCH_PAUSE_MS = 300

/**
 * Search templates as Intake's search box runs (legal-template.r.search-matches-name-type-owner-description-and-language
 * → feat.intake-list.scope.search): the box holds what is typed, and the list's search (the page address) takes it
 * after a pause in the typing, whenever it differs from the newest search asked for. A search changed from elsewhere
 * (Back, a link) comes into the box; the address catching up with what this box wrote does not, so a letter typed
 * meanwhile is never lost. `clear` empties both at once (Escape,
 * legal-template.r.escape-clears-search-and-clear-filters-keeps-it).
 */
/** Search templates' box shows open while it is opened or holds words: a search brought back on return to the
 *  list keeps its box open, so the list never looks narrowed by nothing (LB-2123, as Review Tables' box does). */
export const searchBoxOpen = (opened: boolean, typed: string) => opened || typed.trim() !== ''

export function usePausedSearch(search: string, write: (q: string) => void, pauseMs = SEARCH_PAUSE_MS) {
  const [typed, setTyped] = useState(search)
  const flight = useRef(inFlight<string>())
  const writeRef = useRef(write)
  useEffect(() => void (writeRef.current = write), [write])
  const searchRef = useRef(search)
  useEffect(() => {
    searchRef.current = search
    if (!flight.current.arrived(search)) setTyped(search)
  }, [search])
  const send = useCallback((q: string) => {
    if (q === (flight.current.last() ?? searchRef.current)) return
    flight.current.sent(q)
    writeRef.current(q)
  }, [])
  useEffect(() => {
    if (typed === (flight.current.last() ?? search)) return
    const t = setTimeout(() => send(typed), pauseMs)
    return () => clearTimeout(t)
    // only a keystroke restarts the pause
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [typed, pauseMs])
  const clear = useCallback(() => {
    setTyped('')
    send('')
  }, [send])
  return { typed, setTyped, clear }
}
