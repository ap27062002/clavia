// The chat composer's "Add from Repository" picker, without React: what the list draws from the
// server's groups (data/repositoryPicker.ts), what is selected and what the confirm says.
// RepositoryPicker.tsx draws it. The grouping, the counts and the search are the server's, over
// every document the person may see.
// Book: chat-thread.attach-context.r.a-group-heading-takes-the-whole-group and
// chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard.
import { isNoCounterparty } from '@/data/repository'
import type { GroupKind, PickerDoc, PickerGroup, RepositoryTotals } from '@/data/repositoryPicker'

export type { GroupKind, PickerDoc, PickerGroup } from '@/data/repositoryPicker'
export type PickerTab = 'all' | 'counterparty' | 'type'

export const PICKER_TEXT = {
  title: 'Add from Repository',
  // the prototype's words (proto:chat-input-v1/chat-input.html "Search by name, counterparty or type, or paste a link")
  search: 'Search by name, counterparty or type, or paste a link',
  searchLabel: 'Search the repository',
  loading: 'Loading the Repository…',
  loadingMore: 'Loading more…',
  readingLink: 'Reading the link…',
  empty: 'The Repository has no documents yet.',
  noMatch: (q: string) => `Nothing in the Repository matches “${q}”.`,
  failed: 'The Repository could not be read.',
  notConnected: "The Repository isn't connected yet.",
  tryAgain: 'Try again',
  cancel: 'Cancel',
  tooMany: (max: number) => `You can add up to ${max} ${max === 1 ? 'document' : 'documents'} at a time.`,
} as const

export const TAB_LABEL: Record<PickerTab, string> = { all: 'All', counterparty: 'Counterparty', type: 'Type' }

export type PickerItem =
  | { kind: 'heading'; key: string; group: PickerGroup }
  /** `under`: the heading it sits under, so the row can name the other of counterparty and type */
  | { kind: 'row'; key: string; row: PickerDoc; under?: GroupKind }

/** The ids picked. A document under two headings (two counterparties, or All's counterparty and type) is one pick. */
export type Selection = ReadonlySet<string>
export type GroupState = 'none' | 'some' | 'all'

/** The counts beside the tabs, the server's: documents for All, groups for Counterparty and Type. */
export const tabCounts = (totals: RepositoryTotals): Record<PickerTab, number> => ({
  all: totals.all,
  counterparty: totals.counterparty,
  type: totals.type,
})

/** The grey words beside a row: what its heading does not already say. */
export function rowMeta(row: PickerDoc, under?: GroupKind): string {
  const names = (row.counterparties.length ? row.counterparties : [row.counterparty]).filter((n) => !isNoCounterparty(n))
  const type = row.typeLabel || row.type
  if (under === 'counterparty') return type
  if (under === 'type') return names.join(', ')
  return [names.join(', '), type].filter(Boolean).join(' · ')
}

/** What the list draws, in keyboard order: headings and their rows, or a flat list for a search or a link. */
export function pickerItems(view: { groups: readonly PickerGroup[] } | { flat: readonly PickerDoc[] }): PickerItem[] {
  if ('flat' in view) return view.flat.map((row) => ({ kind: 'row', key: `q:${row.id}`, row }))
  // one document can sit under two headings (All's counterparty and type, or two counterparties), so a key names both
  return view.groups.flatMap((group): PickerItem[] => {
    const at = `${group.kind}:${group.value}`
    return [{ kind: 'heading', key: at, group }, ...group.shown.map((row): PickerItem => ({ kind: 'row', key: `${at}:${row.id}`, row, under: group.kind }))]
  })
}

/** A heading is ticked when its whole group is selected, and shows a dash when only some is. */
export function groupState(group: PickerGroup, selected: Selection): GroupState {
  const n = group.docIds.filter((id) => selected.has(id)).length
  return n === 0 ? 'none' : n === group.docIds.length ? 'all' : 'some'
}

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

/** A heading takes the whole group, every document in it and not only those drawn, or lets it all go when it is already whole. */
export function toggleGroup(selected: Selection, group: PickerGroup, maximumCount?: number): Toggled {
  const next = new Set(selected)
  if (groupState(group, selected) === 'all') {
    for (const id of group.docIds) next.delete(id)
    return { selected: next, refused: false }
  }
  for (const id of group.docIds) next.add(id)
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

/** How near the bottom (px) a scroll asks for the next page. */
export const MORE_AT_PX = 120

/** Whether a scrolled list is near enough its end to read the next page. */
export const nearEnd = (el: { scrollTop: number; clientHeight: number; scrollHeight: number }, within = MORE_AT_PX) =>
  el.scrollTop + el.clientHeight >= el.scrollHeight - within
