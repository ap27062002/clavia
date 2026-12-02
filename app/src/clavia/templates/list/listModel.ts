// Area A — what the Templates list shows, worked out with no screen: the state of the list and its address, the
// filters' choices from the server's facets, grouping, the columns, dates and the empty states.
// Book: feat.templates-list; legal-template/00-about.md section 9 (the list rules), each named where it is used.
//
// LB-1544: the server (Legal Template | Read, op list) narrows, searches, sorts, pages and COUNTS. Nothing here counts
// a row or decides who may see one: the counts, the facets, the group headings' numbers and each row's rights are
// the server's answer (listRead.ts). What is left here is how the answer is laid out.
import type { ContractType, TemplateStatus } from '@/clavia/data/templates'
import { typeLabel } from '@/clavia/data/templates'

/* ------------------------------------------------------------------ rows */

/** What this person may do on one row, as the server says (legal-template.r.the-server-checks-every-action). */
export interface RowRights {
  seeDraft: boolean
  change: boolean
  manage: boolean
  comment: boolean
  readOnly: boolean
  clone: boolean
  share: boolean
}

/** One row of the list, as the person reading it sees the template. */
export interface Row {
  /** the record's id: what a call names */
  id: string
  /** the template's key: what the page address names (legal-template.r.the-template-page-has-its-own-address) */
  key: string
  name: string
  status: TemplateStatus
  type: ContractType
  typeName: string
  language: string
  jurisdiction: string
  fields: number
  ownerId: string
  ownerName: string
  /** legal-template.r.the-version-cell: the version in use, worked out by the server */
  version: number
  /** ISO */
  lastUpdated: string
  rights: RowRights
}

/** What a template's status is changed through: its id, its name for the messages, its status now. */
export type StatusTarget = { id: string; name: string; status: TemplateStatus }

/* ------------------------------------------------------------------ the state of the list */

export type StatusView = 'all' | TemplateStatus
export const STATUS_ORDER: TemplateStatus[] = ['draft', 'published', 'archived']
export const STATUS_LABEL: Record<TemplateStatus, string> = { draft: 'Draft', published: 'Published', archived: 'Archived' }
export const viewLabel = (v: StatusView) => (v === 'all' ? 'All Status' : STATUS_LABEL[v])

/**
 * The status view's rows for one person (legal-template.r.the-status-view-counts): All Status first, then the
 * statuses in STATUS_ORDER. A Legal person is offered all three; a Non-legal person is offered Published, and
 * Draft or Archived only while they are on the share list of a template that row holds
 * (legal-template.r.a-non-legal-person-sees-published-and-shared-drafts).
 *
 * `maySee` is that read: the counts over every template the person may see, with nothing narrowing them. The
 * counts the rows SHOW are the list's own, narrowed by the search and the filters
 * (legal-template.r.the-list-counts-follow-the-other-narrowing); a narrowed count cannot decide the row, since a
 * search matching none of the drafts shared with them would read 0 and take the row away although the share
 * stands. While that read has not answered, or after it fails, every row is offered, as main did (the PM's Q4,
 * prd-work/pm/request-2026-12-02-lb-1781-status-view-questions.md): the menu never drops a row it cannot yet judge.
 */
export function viewChoices(legal: boolean, maySee: Partial<Record<StatusView, number>> | undefined): StatusView[] {
  if (!legal && maySee === undefined) return ['all', ...STATUS_ORDER]
  return ['all', ...STATUS_ORDER.filter((s) => legal || s === 'published' || (maySee?.[s] ?? 0) > 0)]
}

export type FilterKey = 'type' | 'owner' | 'language' | 'jurisdiction' | 'updated'
/** On the bar from the start (feat.templates-list.scope.filters). */
export const BAR_FILTERS: FilterKey[] = ['type', 'owner', 'language']
/** Under + Add (feat.templates-list.scope.add-filter). */
export const ADD_FILTERS: ('jurisdiction' | 'updated')[] = ['jurisdiction', 'updated']
export const FILTER_LABEL: Record<FilterKey, string> = { type: 'Type', owner: 'Owner', language: 'Language', jurisdiction: 'Jurisdiction', updated: 'Last updated' }

export type GroupKey = 'status' | 'type' | 'owner' | 'language' | 'jurisdiction'
export const GROUPS: GroupKey[] = ['status', 'type', 'owner', 'language', 'jurisdiction']
export const GROUP_LABEL: Record<GroupKey, string> = { status: 'Status', type: 'Type', owner: 'Owner', language: 'Language', jurisdiction: 'Jurisdiction' }

export type ColumnKey = 'name' | 'status' | 'version' | 'owner' | 'updated' | 'type' | 'jurisdiction' | 'language' | 'fields'
/** legal-template.r.the-default-columns: Name always first, never hidden. Drafts made was taken out on 2026-11-28. */
export const DEFAULT_COLUMNS: ColumnKey[] = ['name', 'status', 'version', 'owner', 'updated']
export const ALL_COLUMNS: ColumnKey[] = ['name', 'status', 'version', 'owner', 'updated', 'type', 'jurisdiction', 'language', 'fields']
export const COLUMN_LABEL: Record<ColumnKey, string> = {
  name: 'Name',
  status: 'Status',
  version: 'Version',
  owner: 'Owner',
  updated: 'Last updated',
  type: 'Type',
  jurisdiction: 'Jurisdiction',
  language: 'Language',
  fields: 'Fields',
}
/** The prototype's column widths (modules.js templateList columns). */
export const COLUMN_TRACK: Record<ColumnKey, string> = {
  name: 'minmax(190px, 2.2fr)',
  status: 'minmax(118px, 1fr)',
  version: 'minmax(60px, .8fr)',
  owner: 'minmax(132px, 1fr)',
  updated: 'minmax(112px, 1fr)',
  type: 'minmax(150px, 1.4fr)',
  jurisdiction: 'minmax(130px, 1.1fr)',
  language: 'minmax(96px, 1fr)',
  fields: 'minmax(56px, .7fr)',
}
export const NUM_COLUMNS = new Set<ColumnKey>(['version', 'fields'])

/** The shown columns, Name first and once, unknown keys dropped. */
export function cleanColumns(keys: readonly string[] | null | undefined): ColumnKey[] {
  const known = (keys ?? DEFAULT_COLUMNS).filter((k): k is ColumnKey => (ALL_COLUMNS as string[]).includes(k) && k !== 'name')
  return ['name', ...new Set(known)]
}
export const isDefaultColumns = (keys: ColumnKey[]) => keys.join() === DEFAULT_COLUMNS.join()

export interface Sort {
  key: ColumnKey
  dir: 1 | -1
}
/** legal-template.r.the-list-sorts-newest-updated-first */
export const DEFAULT_SORT: Sort = { key: 'updated', dir: -1 }

export interface ListState {
  view: StatusView
  filters: Partial<Record<FilterKey, string[]>>
  /** the added filters on the bar, in the order added */
  extra: ('jurisdiction' | 'updated')[]
  search: string
  group: GroupKey | null
  sort: Sort
}
export const EMPTY_STATE: ListState = { view: 'all', filters: {}, extra: [], search: '', group: null, sort: DEFAULT_SORT }

export const filtersOn = (s: Pick<ListState, 'filters'>) => Object.values(s.filters).some((v) => !!v?.length)

/**
 * legal-template.r.an-added-filter-left-empty-goes, legal-template.r.a-filter-menu-closes: when the open menu moves
 * from `was` to `now` (closed by a click outside, Escape, its own button or another menu opening), an added filter
 * whose menu closed with nothing ticked comes off the bar. Anything else leaves the state as it is.
 */
export function dropEmptyAdded(s: ListState, was: string | null, now: string | null): ListState {
  if (!was?.startsWith('filter:') || was === now) return s
  const key = was.slice(7) as FilterKey
  if (!(ADD_FILTERS as string[]).includes(key) || s.filters[key]?.length || !s.extra.includes(key as 'jurisdiction' | 'updated')) return s
  return { ...s, extra: s.extra.filter((k) => k !== key) }
}

/* ------------------------------------------------------------------ values, filters and their choices */

/** Last updated's windows (legal-template.r.the-custom-range-calendar). */
export const WHEN_WINDOWS = ['This week', 'This month', 'Past 3 months', 'Older'] as const
const DAY = 86_400_000
/** Each window's age, in days back from now: [newest, oldest). The stand-in's buckets, kept as they were. */
const WINDOW_DAYS: Record<(typeof WHEN_WINDOWS)[number], [number, number]> = {
  'This week': [0, 7],
  'This month': [7, 31],
  'Past 3 months': [31, 92],
  Older: [92, Infinity],
}
/** A custom range is kept as the value `range:<from>:<to>` (local days, YYYY-MM-DD). */
export const rangeValue = (from: string, to: string) => `range:${from}:${to}`
export const isRange = (v: string) => v.startsWith('range:')
const localDay = (ymd: string, end: boolean) => {
  const [y, m, d] = ymd.split('-').map(Number)
  return new Date(y!, m! - 1, d!, end ? 23 : 0, end ? 59 : 0, end ? 59 : 0, end ? 999 : 0).getTime()
}
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
/**
 * "3–17 Nov", "28 Oct – 3 Nov" across two months, or the single day "3 Dec" when both ends are the
 * same day (dec.2026-12-02.a-one-day-range-reads-its-day).
 */
export function rangeLabel(v: string): string {
  const [, a, b] = v.split(':')
  const A = new Date(localDay(a!, false))
  const B = new Date(localDay(b!, false))
  if (a === b) return `${A.getDate()} ${MONTHS[A.getMonth()]}`
  return A.getMonth() === B.getMonth() && A.getFullYear() === B.getFullYear()
    ? `${A.getDate()}–${B.getDate()} ${MONTHS[B.getMonth()]}`
    : `${A.getDate()} ${MONTHS[A.getMonth()]} – ${B.getDate()} ${MONTHS[B.getMonth()]}`
}

/** One tick of Last updated as epoch ms, both ends kept: a window from the browser's clock, a range in local days. */
export function tickSpan(v: string, now = Date.now()): { from: number; to: number } | null {
  if (isRange(v)) {
    const [, a, b] = v.split(':')
    return { from: localDay(a!, false), to: localDay(b!, true) }
  }
  const days = WINDOW_DAYS[v as (typeof WHEN_WINDOWS)[number]]
  if (!days) return null
  return { from: days[1] === Infinity ? 0 : now - days[1] * DAY, to: now - days[0] * DAY }
}

/**
 * The Last updated ticks as the ONE range the server's read takes ({from, to}, epoch ms). Several ticks are OR
 * (legal-template.r.filters-tick-at-once-or-within-and-across); while they touch they make one range, exactly.
 * Ticks with a gap between them cannot be one range: the read then gets the range that holds them all, and
 * `exact` is false (a finding: the read takes one range, the book's filter takes several ticks).
 */
export function updatedRange(ticks: string[] | undefined, now = Date.now()): { from: number; to: number; exact: boolean } | undefined {
  const spans = (ticks ?? []).map((v) => tickSpan(v, now)).filter((x): x is { from: number; to: number } => !!x)
  if (!spans.length) return undefined
  spans.sort((x, y) => x.from - y.from)
  let exact = true
  let reach = spans[0]!.to
  for (const sp of spans.slice(1)) {
    if (sp.from > reach + 1) exact = false
    reach = Math.max(reach, sp.to)
  }
  return { from: spans[0]!.from, to: reach, exact }
}

export interface Choice {
  value: string
  label: string
  /** the server's count; none for Last updated, whose windows the server does not count */
  count?: number
  on: boolean
}

/** One value of a facet, as the server counts it. */
export type Facet = { value: string; count: number }

const ENGLISH_FIRST = (a: string, b: string) => (a === 'English' ? -1 : b === 'English' ? 1 : 0)

/** A person's name for a user id; `meId` reads "(You)" on top of it. */
export type NameOf = (userId: string) => string

/**
 * A filter's choices: the values the server's facet offers, each with the server's count
 * (legal-template.r.a-filter-offers-only-values-in-use-with-counts, legal-template.r.the-list-counts-follow-the-other-narrowing).
 * A ticked value the facet no longer has stays, at 0, so it can be unticked. Owner lists the signed-in person
 * first, as "<Name> (You)"; Language English first; the rest A to Z (legal-template.r.owner-and-language-filter-order).
 * Last updated lists its four windows, then a custom range when one is set; the server counts neither.
 */
export function choicesFrom(key: FilterKey, facets: Partial<Record<FilterKey, Facet[]>> | undefined, s: ListState, meId: string | undefined, nameOf: NameOf): Choice[] {
  const on = s.filters[key] ?? []
  if (key === 'updated') {
    const fixed = WHEN_WINDOWS.map((w) => ({ value: w, label: w, on: on.includes(w) }))
    const ranges = on.filter(isRange).map((v) => ({ value: v, label: rangeLabel(v), on: true }))
    return [...fixed, ...ranges]
  }
  const counts = new Map<string, number>()
  // a blank is no value: the filters offer no None (6.1 F.11)
  for (const f of facets?.[key] ?? []) if (f.value) counts.set(f.value, (counts.get(f.value) ?? 0) + f.count)
  for (const v of on) if (!counts.has(v)) counts.set(v, 0)
  const list = [...counts.entries()].map(([value, count]) => ({ value, label: choiceLabel(key, value, meId, nameOf), count, on: on.includes(value) }))
  return list.sort((a, b) => {
    if (key === 'owner') {
      if (a.value === meId) return -1
      if (b.value === meId) return 1
    }
    if (key === 'language') {
      const e = ENGLISH_FIRST(a.value, b.value)
      if (e) return e
    }
    return a.label.localeCompare(b.label)
  })
}

/** What a value reads as in a menu, on the bar and on a heading. An empty value is "None". */
export function choiceLabel(key: FilterKey | GroupKey, value: string, meId: string | undefined, nameOf: NameOf): string {
  if (key === 'updated') return isRange(value) ? rangeLabel(value) : value
  if (!value) return 'None'
  if (key === 'status') return STATUS_LABEL[value as TemplateStatus] ?? value
  if (key === 'type') return typeLabel(value as ContractType)
  if (key === 'owner') {
    const name = nameOf(value)
    return value === meId ? `${name} (You)` : name
  }
  return value
}

/** legal-template.r.a-filter-reads-its-ticks: "<Filter>", "<Filter>: <value>", "<Filter>: <value> +N". */
export function filterButtonLabel(key: FilterKey, ticks: string[] | undefined, meId: string | undefined, nameOf: NameOf): string {
  if (!ticks?.length) return FILTER_LABEL[key]
  const first = choiceLabel(key, ticks[0]!, meId, nameOf)
  return `${FILTER_LABEL[key]}: ${first}${ticks.length > 1 ? ` +${ticks.length - 1}` : ''}`
}

/* ------------------------------------------------------------------ sort, group, place */

/** legal-template.r.every-heading-sorts: A to Z first, newest first for dates, largest first for numbers; a second click reverses. */
export function nextSort(s: Sort, key: ColumnKey): Sort {
  if (s.key === key) return { key, dir: s.dir === 1 ? -1 : 1 }
  return { key, dir: key === 'updated' || NUM_COLUMNS.has(key) ? -1 : 1 }
}

/**
 * legal-template.clone.r.the-copy-sits-under-the-original-highlighted: until the list is reloaded a copy sits just
 * under its original; `under` maps a copy's key to its original's.
 */
export function placeUnder(rows: Row[], under: Record<string, string>): Row[] {
  const copies = rows.filter((r) => under[r.key] && rows.some((o) => o.key === under[r.key]))
  if (!copies.length) return rows
  const out = rows.filter((r) => !copies.includes(r))
  // the newest copy goes straight under the original, so copies of one original read newest first
  for (const c of [...copies].reverse()) {
    const at = out.findIndex((o) => o.key === under[c.key])
    out.splice(at + 1, 0, c)
  }
  return out
}

export interface Group {
  value: string
  label: string
  /** the server's count for the heading: every template under it, not only the rows loaded */
  count: number
  rows: Row[]
}

const rowValue = (r: Row, key: GroupKey): string =>
  key === 'status' ? r.status : key === 'type' ? r.type : key === 'owner' ? r.ownerId : key === 'language' ? r.language : r.jurisdiction

/**
 * legal-template.r.grouped-headings-and-their-order: one level; Status groups Draft, Published, Archived;
 * Language English first; the rest A to Z by the name shown, "None" for an empty value read by its name.
 * The headings and their numbers are the server's `groups`; the loaded rows go under them.
 */
export function groupRows(rows: Row[], key: GroupKey, counted: Facet[] | undefined, meId: string | undefined, nameOf: NameOf): Group[] {
  const buckets = new Map<string, Row[]>()
  for (const g of counted ?? []) buckets.set(g.value ?? '', [])
  for (const r of rows) {
    const v = rowValue(r, key)
    if (!buckets.has(v)) buckets.set(v, [])
    buckets.get(v)!.push(r)
  }
  const countOf = new Map((counted ?? []).map((g) => [g.value ?? '', g.count]))
  const groups = [...buckets.entries()].map(([value, rs]) => ({ value, label: choiceLabel(key, value, meId, nameOf), count: countOf.get(value) ?? rs.length, rows: rs }))
  return groups.sort((a, b) => {
    if (key === 'status') return STATUS_ORDER.indexOf(a.value as TemplateStatus) - STATUS_ORDER.indexOf(b.value as TemplateStatus)
    if (key === 'language') {
      const e = ENGLISH_FIRST(a.value, b.value)
      if (e) return e
    }
    return a.label.localeCompare(b.label)
  })
}

/* ------------------------------------------------------------------ dates */

const pad = (n: number) => String(n).padStart(2, '0')
/** legal-template.r.dates-in-the-list: "Today, 14:05", "Yesterday, 09:10", "24 Sep", "2 Mar 2025". */
export function listDate(iso: string, now = new Date()): string {
  const d = new Date(iso)
  const start = (x: Date) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime()
  const days = Math.round((start(now) - start(d)) / DAY)
  const time = `${pad(d.getHours())}:${pad(d.getMinutes())}`
  if (days === 0) return `Today, ${time}`
  if (days === 1) return `Yesterday, ${time}`
  return `${d.getDate()} ${MONTHS[d.getMonth()]}${d.getFullYear() === now.getFullYear() ? '' : ` ${d.getFullYear()}`}`
}

/* ------------------------------------------------------------------ empty states */

export type Empty =
  | { kind: 'none-yet' }
  | { kind: 'no-match-search'; text: string }
  | { kind: 'no-match-filters' }
  | { kind: 'nothing-under'; label: string }

/**
 * Which empty state the list shows, or null when it has rows. The server's counts follow the search and the
 * filters, so `all` (every status) says whether anything is left once they are on: no templates at all
 * (legal-template.r.empty-no-templates-yet), a search that finds nothing (…-nothing-matches-the-search), filters
 * that match nothing (…-no-templates-match-these-filters), and a status view with nothing in it
 * (…-nothing-under-a-status). With both a search and filters on, one read cannot tell which of the two left the
 * list empty; it says the filters, whose state offers Clear filters.
 */
export function emptyFor(shown: number, counts: Pick<Record<StatusView, number>, 'all'> | undefined, s: ListState): Empty | null {
  if (shown) return null
  const searching = !!s.search.trim()
  if (filtersOn(s)) return { kind: 'no-match-filters' }
  if (searching) return { kind: 'no-match-search', text: s.search.trim() }
  if (!counts?.all) return { kind: 'none-yet' }
  return { kind: 'nothing-under', label: viewLabel(s.view) }
}

/* ------------------------------------------------------------------ the address */

/** What the page address keeps (feat.templates-list.scope.same-as-intake): the view, filters, search, grouping and sort. */
export function toSearch(s: ListState): string {
  const p = new URLSearchParams()
  if (s.view !== 'all') p.set('view', s.view)
  for (const k of Object.keys(s.filters) as FilterKey[]) if (s.filters[k]?.length) p.set(k, s.filters[k]!.join('|'))
  if (s.extra.length) p.set('add', s.extra.join('|'))
  if (s.search) p.set('q', s.search)
  if (s.group) p.set('group', s.group)
  if (s.sort.key !== DEFAULT_SORT.key || s.sort.dir !== DEFAULT_SORT.dir) p.set('sort', `${s.sort.key}:${s.sort.dir}`)
  const out = p.toString()
  return out ? `?${out}` : ''
}

/** The state as the page address's own query reads back (URLSearchParams.toString(): no leading "?"). */
export const paramsOf = (s: ListState) => toSearch(s).replace(/^\?/, '')

export function fromSearch(search: string): ListState {
  const p = new URLSearchParams(search)
  const view = p.get('view')
  const filters: ListState['filters'] = {}
  for (const k of ['type', 'owner', 'language', 'jurisdiction', 'updated'] as FilterKey[]) {
    const v = p.get(k)
    if (v != null) filters[k] = v.split('|')
  }
  const extra = (p.get('add')?.split('|') ?? []).filter((k): k is 'jurisdiction' | 'updated' => k === 'jurisdiction' || k === 'updated')
  for (const k of ADD_FILTERS) if (filters[k]?.length && !extra.includes(k)) extra.push(k)
  const group = p.get('group')
  const [sk, sd] = (p.get('sort') ?? '').split(':')
  const sort: Sort = (ALL_COLUMNS as string[]).includes(sk ?? '') ? { key: sk as ColumnKey, dir: sd === '1' ? 1 : -1 } : DEFAULT_SORT
  return {
    view: view === 'draft' || view === 'published' || view === 'archived' ? view : 'all',
    filters,
    extra,
    search: p.get('q') ?? '',
    group: (GROUPS as string[]).includes(group ?? '') ? (group as GroupKey) : null,
    sort,
  }
}
