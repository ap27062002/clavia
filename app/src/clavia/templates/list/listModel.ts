// Area A — what the Templates list shows, worked out with no screen: the rows a person may see, the status view,
// the filters and their counts, search, grouping, sorting, the columns, dates and the empty states.
// Book: feat.templates-list; legal-template/00-about.md section 9 (the list rules), each named where it is used.
import type { ContractType, Template, TemplatePerson, TemplateStatus } from '@/clavia/data/templates'
import { latestVersion, publishedVersion, typeLabel } from '@/clavia/data/templates'
import { maySee, maySeeDraft } from '@/clavia/templates/who'

/* ------------------------------------------------------------------ rows */

/** One row of the list, as the person reading it sees the template. */
export interface Row {
  id: string
  t: Template
  name: string
  status: TemplateStatus
  type: ContractType
  typeName: string
  language: string
  jurisdiction: string
  fields: number
  ownerId: string
  ownerName: string
  description: string
  /** legal-template.r.the-version-cell */
  version: number
  lastUpdated: string
}

/**
 * legal-template.r.the-version-cell: the version in use, the last published one, even when Clavia saved a newer
 * one; for a template never published, the newest version Clavia saved, or 1.
 */
export const listVersion = (t: Template) => publishedVersion(t)?.number ?? latestVersion(t)?.number ?? 1

/**
 * The rows a person may see (legal-template.c.may-see: every Published template, plus the drafts and archived
 * ones they own, are shared on, or see as a Legal Admin), no deleted one. Someone who sees only the published
 * version, not the draft, reads that version's name and details, never the draft's.
 */
export function rowsFor(templates: Template[], people: TemplatePerson[], me: TemplatePerson | undefined): Row[] {
  return templates
    .filter((t) => maySee(t, me))
    .map((t) => {
      const pub = publishedVersion(t)
      const d = !maySeeDraft(t, me) && pub ? { ...pub.details, fields: pub.fields } : { ...t, fields: t.fields }
      return {
        id: t.id,
        t,
        name: d.name || 'Untitled template',
        status: t.status,
        type: d.type,
        typeName: typeLabel(d.type),
        language: d.language,
        jurisdiction: d.jurisdiction,
        fields: d.fields.length,
        ownerId: t.owner,
        ownerName: people.find((p) => p.id === t.owner)?.name ?? 'Someone',
        description: t.description,
        version: listVersion(t),
        lastUpdated: t.lastUpdated,
      }
    })
}

/* ------------------------------------------------------------------ the state of the list */

export type StatusView = 'all' | TemplateStatus
export const STATUS_ORDER: TemplateStatus[] = ['draft', 'published', 'archived']
export const STATUS_LABEL: Record<TemplateStatus, string> = { draft: 'Draft', published: 'Published', archived: 'Archived' }
export const viewLabel = (v: StatusView) => (v === 'all' ? 'All Status' : STATUS_LABEL[v])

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

/* ------------------------------------------------------------------ values, filters and counts */

/** Last updated's windows (legal-template.r.the-custom-range-calendar). */
export const WHEN_WINDOWS = ['This week', 'This month', 'Past 3 months', 'Older'] as const
const DAY = 86_400_000
export function whenWindow(iso: string, now = Date.now()): (typeof WHEN_WINDOWS)[number] {
  const d = (now - Date.parse(iso)) / DAY
  return d <= 7 ? 'This week' : d <= 31 ? 'This month' : d <= 92 ? 'Past 3 months' : 'Older'
}
/** A custom range is kept as the value `range:<from>:<to>` (local days, YYYY-MM-DD). */
export const rangeValue = (from: string, to: string) => `range:${from}:${to}`
export const isRange = (v: string) => v.startsWith('range:')
const localDay = (ymd: string, end: boolean) => {
  const [y, m, d] = ymd.split('-').map(Number)
  return new Date(y!, m! - 1, d!, end ? 23 : 0, end ? 59 : 0, end ? 59 : 0, end ? 999 : 0).getTime()
}
function inRange(v: string, iso: string) {
  const [, a, b] = v.split(':')
  const t = Date.parse(iso)
  return t >= localDay(a!, false) && t <= localDay(b!, true)
}
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
/** "3–17 Nov", or "28 Oct – 3 Nov" across two months. */
export function rangeLabel(v: string): string {
  const [, a, b] = v.split(':')
  const A = new Date(localDay(a!, false))
  const B = new Date(localDay(b!, false))
  return A.getMonth() === B.getMonth() && A.getFullYear() === B.getFullYear()
    ? `${A.getDate()}–${B.getDate()} ${MONTHS[B.getMonth()]}`
    : `${A.getDate()} ${MONTHS[A.getMonth()]} – ${B.getDate()} ${MONTHS[B.getMonth()]}`
}

/** A row's value for a filter or a grouping. */
export function valueOf(r: Row, key: FilterKey | GroupKey, now = Date.now()): string {
  switch (key) {
    case 'status':
      return r.status
    case 'type':
      return r.type
    case 'owner':
      return r.ownerId
    case 'language':
      return r.language
    case 'jurisdiction':
      return r.jurisdiction
    case 'updated':
      return whenWindow(r.lastUpdated, now)
  }
}

/** Does a row pass one filter's ticks? Several ticks in one filter are OR (legal-template.r.filters-tick-at-once-or-within-and-across). */
function passes(r: Row, key: FilterKey, ticks: string[] | undefined, now: number) {
  if (!ticks?.length) return true
  if (key === 'updated') return ticks.some((v) => (isRange(v) ? inRange(v, r.lastUpdated) : whenWindow(r.lastUpdated, now) === v))
  return ticks.includes(valueOf(r, key, now))
}

/** legal-template.r.search-matches-name-type-owner-description-and-language: upper and lower case the same. */
export function matchesSearch(r: Row, q: string) {
  const k = q.trim().toLowerCase()
  if (!k) return true
  return [r.name, r.typeName, r.ownerName, r.description, r.language].join(' ').toLowerCase().includes(k)
}

/** The rows narrowed by a view, the search and the filters (all AND), skipping one filter when asked. */
export function narrow(rows: Row[], s: Pick<ListState, 'filters' | 'search'> & { view: StatusView }, now = Date.now(), skip?: FilterKey): Row[] {
  return rows.filter(
    (r) =>
      (s.view === 'all' || r.status === s.view) &&
      matchesSearch(r, s.search) &&
      (Object.keys(s.filters) as FilterKey[]).every((k) => k === skip || passes(r, k, s.filters[k], now)),
  )
}

/** legal-template.r.the-status-view-counts: each view's count with the search and the filters ticked now. */
export function viewCounts(rows: Row[], s: ListState, now = Date.now()): Record<StatusView, number> {
  const base = narrow(rows, { ...s, view: 'all' }, now)
  return {
    all: base.length,
    draft: base.filter((r) => r.status === 'draft').length,
    published: base.filter((r) => r.status === 'published').length,
    archived: base.filter((r) => r.status === 'archived').length,
  }
}

export interface Choice {
  value: string
  label: string
  count: number
  on: boolean
}

const ENGLISH_FIRST = (a: string, b: string) => (a === 'English' ? -1 : b === 'English' ? 1 : 0)

/**
 * A filter's choices: only the values some template the person can see has, in the view and search, with the
 * other filters as ticked, each with its count (legal-template.r.a-filter-offers-only-values-in-use-with-counts,
 * legal-template.r.the-list-counts-follow-the-other-narrowing). A ticked value no template has now stays, at 0, so
 * it can be unticked. Owner lists the signed-in person first, as "<Name> (You)"; Language English first; the
 * rest A to Z (legal-template.r.owner-and-language-filter-order). Last updated lists its four windows, then a
 * custom range when one is set.
 */
export function choicesFor(key: FilterKey, rows: Row[], s: ListState, meId: string | undefined, people: TemplatePerson[], now = Date.now()): Choice[] {
  const base = narrow(rows, s, now, key)
  const on = s.filters[key] ?? []
  if (key === 'updated') {
    const fixed = WHEN_WINDOWS.map((w) => ({ value: w, label: w, count: base.filter((r) => whenWindow(r.lastUpdated, now) === w).length, on: on.includes(w) }))
    const ranges = on.filter(isRange).map((v) => ({ value: v, label: rangeLabel(v), count: base.filter((r) => inRange(v, r.lastUpdated)).length, on: true }))
    return [...fixed, ...ranges]
  }
  const counts = new Map<string, number>()
  for (const r of base) counts.set(valueOf(r, key, now), (counts.get(valueOf(r, key, now)) ?? 0) + 1)
  for (const v of on) if (!counts.has(v)) counts.set(v, 0)
  const list = [...counts.entries()].map(([value, count]) => ({ value, label: choiceLabel(key, value, meId, people), count, on: on.includes(value) }))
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
export function choiceLabel(key: FilterKey | GroupKey, value: string, meId: string | undefined, people: TemplatePerson[]): string {
  if (key === 'updated') return isRange(value) ? rangeLabel(value) : value
  if (!value) return 'None'
  if (key === 'status') return STATUS_LABEL[value as TemplateStatus] ?? value
  if (key === 'type') return typeLabel(value as ContractType)
  if (key === 'owner') {
    const name = people.find((p) => p.id === value)?.name ?? 'Someone'
    return value === meId ? `${name} (You)` : name
  }
  return value
}

/** legal-template.r.a-filter-reads-its-ticks: "<Filter>", "<Filter>: <value>", "<Filter>: <value> +N". */
export function filterButtonLabel(key: FilterKey, ticks: string[] | undefined, meId: string | undefined, people: TemplatePerson[]): string {
  if (!ticks?.length) return FILTER_LABEL[key]
  const first = choiceLabel(key, ticks[0]!, meId, people)
  return `${FILTER_LABEL[key]}: ${first}${ticks.length > 1 ? ` +${ticks.length - 1}` : ''}`
}

/* ------------------------------------------------------------------ sort, group, place */

function sortValue(r: Row, key: ColumnKey): string | number {
  switch (key) {
    case 'name':
      return r.name.toLowerCase()
    case 'status':
      return STATUS_ORDER.indexOf(r.status)
    case 'version':
      return r.version
    case 'owner':
      return r.ownerName.toLowerCase()
    case 'updated':
      return r.lastUpdated
    case 'type':
      return r.typeName.toLowerCase()
    case 'jurisdiction':
      return r.jurisdiction.toLowerCase()
    case 'language':
      return r.language.toLowerCase()
    case 'fields':
      return r.fields
  }
}

/** legal-template.r.every-heading-sorts: A to Z first, newest first for dates, largest first for numbers; a second click reverses. */
export function nextSort(s: Sort, key: ColumnKey): Sort {
  if (s.key === key) return { key, dir: s.dir === 1 ? -1 : 1 }
  return { key, dir: key === 'updated' || NUM_COLUMNS.has(key) ? -1 : 1 }
}

export function sortRows(rows: Row[], s: Sort): Row[] {
  return [...rows].sort((a, b) => {
    const x = sortValue(a, s.key)
    const y = sortValue(b, s.key)
    return (x < y ? -1 : x > y ? 1 : 0) * s.dir || (a.lastUpdated < b.lastUpdated ? 1 : a.lastUpdated > b.lastUpdated ? -1 : 0)
  })
}

/**
 * legal-template.clone.r.the-copy-sits-under-the-original-highlighted: until the list is reloaded a copy sits just
 * under its original; `under` maps a copy's id to its original's.
 */
export function placeUnder(rows: Row[], under: Record<string, string>): Row[] {
  const copies = rows.filter((r) => under[r.id] && rows.some((o) => o.id === under[r.id]))
  if (!copies.length) return rows
  const out = rows.filter((r) => !copies.includes(r))
  // the newest copy goes straight under the original, so copies of one original read newest first
  for (const c of [...copies].reverse()) {
    const at = out.findIndex((o) => o.id === under[c.id])
    out.splice(at + 1, 0, c)
  }
  return out
}

export interface Group {
  value: string
  label: string
  rows: Row[]
}

/**
 * legal-template.r.grouped-headings-and-their-order: one level; Status groups Draft, Published, Archived;
 * Language English first; the rest A to Z by the name shown, "None" for an empty value read by its name.
 */
export function groupRows(rows: Row[], key: GroupKey, meId: string | undefined, people: TemplatePerson[]): Group[] {
  const buckets = new Map<string, Row[]>()
  for (const r of rows) {
    const v = valueOf(r, key)
    if (!buckets.has(v)) buckets.set(v, [])
    buckets.get(v)!.push(r)
  }
  const groups = [...buckets.entries()].map(([value, rs]) => ({ value, label: choiceLabel(key, value, meId, people), rows: rs }))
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
 * Which empty state the list shows, or null when it has rows: no templates at all
 * (legal-template.r.empty-no-templates-yet), a search that finds nothing (…-nothing-matches-the-search), filters
 * that match nothing (…-no-templates-match-these-filters), and a status view with nothing in it
 * (…-nothing-under-a-status).
 */
export function emptyFor(all: Row[], shown: Row[], s: ListState, now = Date.now()): Empty | null {
  if (shown.length) return null
  if (!all.length) return { kind: 'none-yet' }
  if (s.search.trim() && !narrow(all, { view: s.view, search: s.search, filters: {} }, now).length) return { kind: 'no-match-search', text: s.search.trim() }
  if (filtersOn(s)) return { kind: 'no-match-filters' }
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
