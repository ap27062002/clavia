// The chat composer's "Add from Repository" picker, without React: the groups, All's sample, the
// search, what is selected and what the confirm says. RepositoryPicker.tsx draws it.
// Book: chat-thread.attach-context.r.a-group-heading-takes-the-whole-group and
// chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard.
import { NO_COUNTERPARTY, isNoCounterparty, type RepositoryRow } from '@/data/repository'

export type PickerTab = 'all' | 'counterparty' | 'type'
export type GroupKind = 'counterparty' | 'type'

export const PICKER_TEXT = {
  title: 'Add from Repository',
  search: 'Search the repository or paste a link',
  loading: 'Loading the Repository…',
  empty: 'The Repository has no documents yet.',
  noMatch: (q: string) => `Nothing in the Repository matches “${q}”.`,
  failed: 'The Repository could not be read.',
  notConnected: "The Repository isn't connected yet.",
  tryAgain: 'Try again',
  cancel: 'Cancel',
  tooMany: (max: number) => `You can add up to ${max} ${max === 1 ? 'document' : 'documents'} at a time.`,
} as const

export const TAB_LABEL: Record<PickerTab, string> = { all: 'All', counterparty: 'Counterparty', type: 'Type' }

/** All's sample: this many groups of each kind, this many documents under each. */
export const SAMPLE_GROUPS = 3
export const SAMPLE_ROWS = 3

export interface PickerGroup {
  kind: GroupKind
  /** the counterparty name or the type value; '' is "No counterparty" */
  value: string
  label: string
  /** every document in the group: the heading takes all of these, not only the ones shown */
  rows: RepositoryRow[]
  /** the documents drawn under the heading */
  shown: RepositoryRow[]
}

export type PickerItem =
  | { kind: 'heading'; key: string; group: PickerGroup }
  /** `under`: the heading it sits under, so the row can name the other of counterparty and type */
  | { kind: 'row'; key: string; row: RepositoryRow; under?: GroupKind }

export type Selection = ReadonlyMap<string, RepositoryRow>
export type GroupState = 'none' | 'some' | 'all'

const groupValue = (row: RepositoryRow, kind: GroupKind) =>
  kind === 'type' ? row.type : isNoCounterparty(row.counterparty) ? '' : row.counterparty

const groupLabel = (row: RepositoryRow, kind: GroupKind) =>
  kind === 'type' ? row.typeLabel || row.type : isNoCounterparty(row.counterparty) ? NO_COUNTERPARTY : row.counterparty

/** Every group of one kind, the biggest first and then by name; rows keep their order. */
export function groupRows(rows: readonly RepositoryRow[], kind: GroupKind): PickerGroup[] {
  const groups = new Map<string, PickerGroup>()
  for (const row of rows) {
    const value = groupValue(row, kind)
    let g = groups.get(value)
    if (!g) groups.set(value, (g = { kind, value, label: groupLabel(row, kind), rows: [], shown: [] }))
    g.rows.push(row)
  }
  return [...groups.values()]
    .map((g) => ({ ...g, shown: g.rows }))
    .sort((a, b) => b.rows.length - a.rows.length || a.label.localeCompare(b.label))
}

/** All: the top three counterparties and the top three types, three documents under each. */
export function sampleGroups(rows: readonly RepositoryRow[], groups = SAMPLE_GROUPS, perGroup = SAMPLE_ROWS): PickerGroup[] {
  const take = (kind: GroupKind) => groupRows(rows, kind).slice(0, groups).map((g) => ({ ...g, shown: g.rows.slice(0, perGroup) }))
  return [...take('counterparty'), ...take('type')]
}

/** The counts beside the tabs: documents for All, groups for Counterparty and Type. */
export function tabCounts(rows: readonly RepositoryRow[]): Record<PickerTab, number> {
  return { all: rows.length, counterparty: groupRows(rows, 'counterparty').length, type: groupRows(rows, 'type').length }
}

/** A search matches the name, any counterparty and the type's label, whatever the case. */
export function matchesSearch(row: RepositoryRow, q: string): boolean {
  const needle = q.trim().toLowerCase()
  if (!needle) return true
  const hay = [row.name, row.counterparty, ...row.counterparties, row.typeLabel || row.type]
  return hay.some((s) => s.toLowerCase().includes(needle))
}

/** The grey words beside a row: what its heading does not already say. */
export function rowMeta(row: RepositoryRow, under?: GroupKind): string {
  const counterparty = isNoCounterparty(row.counterparty) ? '' : row.counterparty
  const type = row.typeLabel || row.type
  if (under === 'counterparty') return type
  if (under === 'type') return counterparty
  return [counterparty, type].filter(Boolean).join(' · ')
}

export const searchRows = (rows: readonly RepositoryRow[], q: string) => rows.filter((r) => matchesSearch(r, q))

/** What the list draws, in keyboard order: a flat list while searching, otherwise headings and their rows. */
export function pickerItems(rows: readonly RepositoryRow[], tab: PickerTab, q: string): PickerItem[] {
  if (q.trim()) return searchRows(rows, q).map((row) => ({ kind: 'row', key: `q:${row.id}`, row }))
  const groups = tab === 'all' ? sampleGroups(rows) : groupRows(rows, tab)
  // in All one document can sit under its counterparty and under its type, so a key names both
  return groups.flatMap((group): PickerItem[] => {
    const at = `${group.kind}:${group.value}`
    return [{ kind: 'heading', key: at, group }, ...group.shown.map((row): PickerItem => ({ kind: 'row', key: `${at}:${row.id}`, row, under: group.kind }))]
  })
}

/** A heading is ticked when its whole group is selected, and shows a dash when only some is. */
export function groupState(group: PickerGroup, selected: Selection): GroupState {
  const n = group.rows.filter((r) => selected.has(r.id)).length
  return n === 0 ? 'none' : n === group.rows.length ? 'all' : 'some'
}

export interface Toggled {
  selected: Selection
  /** the toggle would pass maximumCount, so nothing changed */
  refused: boolean
}

/** One row on or off. Past `maximumCount` nothing changes and the toggle is refused. */
export function toggleRow(selected: Selection, row: RepositoryRow, maximumCount?: number): Toggled {
  const next = new Map(selected)
  if (next.has(row.id)) next.delete(row.id)
  else {
    if (maximumCount !== undefined && next.size + 1 > maximumCount) return { selected, refused: true }
    next.set(row.id, row)
  }
  return { selected: next, refused: false }
}

/** A heading takes the whole group, or lets it all go when it is already whole. */
export function toggleGroup(selected: Selection, group: PickerGroup, maximumCount?: number): Toggled {
  const next = new Map(selected)
  if (groupState(group, selected) === 'all') {
    for (const r of group.rows) next.delete(r.id)
    return { selected: next, refused: false }
  }
  for (const r of group.rows) next.set(r.id, r)
  if (maximumCount !== undefined && next.size > maximumCount) return { selected, refused: true }
  return { selected: next, refused: false }
}

/** "Add to chat" for one (and for none, when it is dead), "Add 3 to chat" for more. */
export const confirmLabel = (count: number) => (count > 1 ? `Add ${count} to chat` : 'Add to chat')

/** The next row for an arrow key, wrapping at both ends; -1 when the list is empty. */
export function stepIndex(at: number, delta: number, length: number): number {
  if (length <= 0) return -1
  if (at < 0) return delta > 0 ? 0 : length - 1
  return (at + delta + length) % length
}

/** The most documents the picker reads, page by page; past it a search goes to the server. */
export const READ_CAP = 200

/** One page of List as the picker keeps it; `undefined` while that page has not answered. */
export interface PickerPage {
  rows: RepositoryRow[]
  hasMore: boolean
}

/**
 * The pages read so far, joined in order: the rows up to the first page not yet in, which page
 * to ask next (null when nothing is left or the cap is reached), and whether the Repository holds
 * more than was read. List answers at most a page whatever limit is asked, so every page is read.
 */
export function joinPages(pages: readonly (PickerPage | undefined)[], cap = READ_CAP): { rows: RepositoryRow[]; next: number | null; truncated: boolean } {
  const seen = new Set<string>()
  const rows: RepositoryRow[] = []
  let at = 0
  for (; at < pages.length; at++) {
    const page = pages[at]
    if (!page) return { rows, next: null, truncated: false }
    // a document that moved between two reads is kept once
    for (const r of page.rows) if (!seen.has(r.id) && rows.length < cap) (seen.add(r.id), rows.push(r))
    if (!page.hasMore) return { rows, next: null, truncated: false }
    if (rows.length >= cap) return { rows, next: null, truncated: true }
  }
  return { rows, next: at, truncated: false }
}
