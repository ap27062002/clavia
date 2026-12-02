// The composer's "Add from Repository" picker, without React: the filters, the words on the
// chips and the count line, the grey line under each row, what is selected and what the confirm
// says. RepositoryPicker.tsx draws it. The list, its order, the filtering and every count are the
// server's, over every document the person may see (data/repositoryPicker.ts).
// Screens: proto:chat-input-v1/chat-input.html "Add from Repository" (openRepo).
// Book: chat-thread.attach-context.r.a-group-heading-takes-the-whole-group (the confirm, the
// search, the two empty states) and
// chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard.
import { counterpartyCell, isNoCounterparty } from '@/data/repository'
import type { PickerDoc, PickerFacet, PickerFacetKey, PickerFilters } from '@/data/repositoryPicker'
import { NO_PICKER_FILTERS } from '@/data/repositoryPicker'

export type { PickerDoc, PickerFacet, PickerFacetKey, PickerFilters } from '@/data/repositoryPicker'

export const PICKER_TEXT = {
  title: 'Add from Repository',
  // the prototype's words (proto:chat-input-v1/chat-input.html "Search by name, counterparty or type, or paste a link")
  search: 'Search by name, counterparty or type, or paste a link',
  searchLabel: 'Search the repository',
  loading: 'Loading the Repository…',
  loadingMore: 'Loading more…',
  readingLink: 'Reading the link…',
  empty: 'The Repository has no documents yet.',
  // proto: "Nothing matches “…” with these filters." and its "Clear filters"
  noMatch: (q: string) => (q ? `Nothing matches “${q}” with these filters.` : 'Nothing matches with these filters.'),
  clearFilters: 'Clear filters',
  clear: 'Clear',
  // ours: a filter with no value on any document the person may see (the prototype has none)
  noValues: 'Nothing to choose from yet',
  failed: 'The Repository could not be read.',
  notConnected: "The Repository isn't connected yet.",
  tryAgain: 'Try again',
  cancel: 'Cancel',
  tooMany: (max: number) => `You can add up to ${max} ${max === 1 ? 'document' : 'documents'} at a time.`,
} as const

/** The filter chips, in the prototype's order. */
export type FilterKey = PickerFacetKey | 'modified'
export const FILTERS: readonly { key: FilterKey; label: string }[] = [
  { key: 'counterparty', label: 'Counterparty' },
  { key: 'type', label: 'Type' },
  { key: 'format', label: 'Format' },
  { key: 'owner', label: 'Owner' },
  { key: 'modified', label: 'Modified' },
]

/** The Modified menu: one choice, Any time first. */
export const MODIFIED: readonly { days: PickerFilters['modifiedDays']; label: string }[] = [
  { days: 0, label: 'Any time' },
  { days: 7, label: 'Last 7 days' },
  { days: 30, label: 'Last 30 days' },
  { days: 365, label: 'Last 12 months' },
]

export const filterLabel = (key: FilterKey) => FILTERS.find((f) => f.key === key)!.label

export function isActive(filters: PickerFilters, key: FilterKey): boolean {
  return key === 'modified' ? filters.modifiedDays !== 0 : filters[key].length > 0
}

export const anyActive = (filters: PickerFilters) => FILTERS.some((f) => isActive(filters, f.key))

/** One filter back to nothing chosen. */
export function clearFilter(filters: PickerFilters, key: FilterKey): PickerFilters {
  return key === 'modified' ? { ...filters, modifiedDays: 0 } : { ...filters, [key]: [] }
}

export const clearAll = (): PickerFilters => NO_PICKER_FILTERS

/** One value of a many-choice filter on or off. */
export function toggleValue(filters: PickerFilters, key: PickerFacetKey, value: string): PickerFilters {
  const was = filters[key]
  return { ...filters, [key]: was.includes(value) ? was.filter((v) => v !== value) : [...was, value] }
}

/**
 * The words on a chip: its name while nothing is chosen, the one value's label for one, and
 * "Counterparty · 3" for more; Modified names its choice.
 */
export function chipLabel(filters: PickerFilters, key: FilterKey, labelOf: (key: PickerFacetKey, value: string) => string): string {
  if (!isActive(filters, key)) return filterLabel(key)
  if (key === 'modified') return MODIFIED.find((m) => m.days === filters.modifiedDays)!.label
  const values = filters[key]
  return values.length === 1 ? labelOf(key, values[0]!) : `${filterLabel(key)} · ${values.length}`
}

/** "21 documents · most recent first" with nothing narrowing the list, "4 documents" once something does. */
export function countLine(count: number, narrowed: boolean): string {
  return `${count} document${count === 1 ? '' : 's'}${narrowed ? '' : ' · most recent first'}`
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** "25 Nov" this year, "3 Oct 2025" before it; '' when unknown. */
export function shortDay(ms: number, now: Date = new Date()): string {
  if (!ms) return ''
  const d = new Date(ms)
  if (Number.isNaN(d.getTime())) return ''
  return `${d.getDate()} ${MONTHS[d.getMonth()]}${d.getFullYear() < now.getFullYear() ? ` ${d.getFullYear()}` : ''}`
}

/** The grey line under a row: counterparty · type · owner's first name · when it last changed. */
export function rowMeta(row: PickerDoc, ownerName: string, now: Date = new Date()): string {
  const names = (row.counterparties.length ? row.counterparties : [row.counterparty]).filter((n) => n && !isNoCounterparty(n))
  const first = ownerName.trim().split(/\s+/)[0] ?? ''
  return [counterpartyCell(names), row.typeLabel || row.type, first, shortDay(row.modifiedAt, now)].filter(Boolean).join(' · ')
}

/** The ids picked. */
export type Selection = ReadonlySet<string>

export interface Toggled {
  selected: Selection
  /** the toggle would pass maximumCount, so nothing changed */
  refused: boolean
}

/** One document on or off. Past `maximumCount` nothing changes and the toggle is refused. */
export function toggleRow(selected: Selection, id: string, maximumCount?: number): Toggled {
  const next = new Set(selected)
  if (next.has(id)) next.delete(id)
  else {
    if (maximumCount !== undefined && next.size + 1 > maximumCount) return { selected, refused: true }
    next.add(id)
  }
  return { selected: next, refused: false }
}

/** "Add to chat" for one (and for none, when it is dead), "Add 3 to chat" for more. */
export const confirmLabel = (count: number) => (count > 1 ? `Add ${count} to chat` : 'Add to chat')

/** The next row for an arrow key, wrapping at both ends; -1 when the list is empty (the drive pickers). */
export function stepIndex(at: number, delta: number, length: number): number {
  if (length <= 0) return -1
  if (at < 0) return delta > 0 ? 0 : length - 1
  return (at + delta + length) % length
}

/** The next row for an arrow key, stopping at both ends, as the prototype's Repository window does. */
export function clampIndex(at: number, delta: number, length: number): number {
  if (length <= 0) return -1
  return Math.max(0, Math.min(length - 1, (at < 0 ? -1 : at) + delta))
}

/** How near the bottom (px) a scroll asks for the next page. */
export const MORE_AT_PX = 120

/** Whether a scrolled list is near enough its end to read the next page. */
export const nearEnd = (el: { scrollTop: number; clientHeight: number; scrollHeight: number }, within = MORE_AT_PX) =>
  el.scrollTop + el.clientHeight >= el.scrollHeight - within

/** A facet's values in the menu's order: most documents first, then A to Z (the server's order kept when it gave one). */
export function menuValues(facets: readonly PickerFacet[]): PickerFacet[] {
  return [...facets].sort((a, b) => b.count - a.count || a.label.localeCompare(b.label, undefined, { sensitivity: 'base' }))
}
