// Area A — screen state of the Templates list that outlives one visit to it, but is not template data:
// which rows to highlight once, where a copy sits until a reload, the list's last address, and each person's
// column choice. Nothing here is a template row; the API owns those.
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
