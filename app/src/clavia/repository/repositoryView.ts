// What the Repository list draws, decided without a component in the way so it can be tested
// (the app's tests run in node, with no DOM).
import { contractTypeLabel } from '@/data/contractTypes'
import {
  NO_COUNTERPARTY,
  formatDay,
  isNoCounterparty,
  type RepositoryGroup,
  type RepositoryGroupBy,
  type RepositoryGroupRowsBatch,
  type RepositoryRow,
  type RepositorySort,
  type RepositorySortField,
} from '@/data/repository'

/** A group's key, as the list keeps it open/closed/loading by (legal-repository-document.r.one-level-of-grouping). */
export const groupKey = (g: RepositoryGroup) => g.value || '~none'

/**
 * A group header's name: a Counterparty group with no letter or digit (blank, or a stored "-") is
 * "No counterparty", never "-" (legal-repository-document.r.one-level-of-grouping, LB-848).
 */
export function groupName(groupBy: RepositoryGroupBy | '', g: RepositoryGroup): string {
  if (groupBy === 'counterparty' && isNoCounterparty(g.name || g.value)) return NO_COUNTERPARTY
  // a Type group reads the app's own label, never the server's short one (LB-1654)
  if (groupBy === 'type') return contractTypeLabel(g.value, g.name)
  return g.name || g.value
}

/** A group header's picture: a building for a counterparty group, layers for a type group (legal-repository-document.r.a-group-header-says-its-name-and-count, LB-853). */
export const groupPicture = (groupBy: RepositoryGroupBy | ''): 'building' | 'layers' => (groupBy === 'counterparty' ? 'building' : 'layers')

/**
 * The fold button's two V marks, on a 24px grid (legal-repository-document.r.the-group-button-shows-it-is-on, LB-852):
 * Collapse all (every group open) points in to the middle, Expand all (any group shut) points out.
 */
export const foldMarks = (allOpen: boolean) => (allOpen ? 'm7 4 5 5 5-5M7 20l5-5 5 5' : 'm7 9 5-5 5 5M7 15l5 5 5-5')

export interface RepositoryColumn {
  key: 'name' | 'counterparty' | 'type' | 'status' | 'endDate' | 'source'
  label: string
  sort: RepositorySortField
  /** its grid track, as the prototype sizes it (repository.js RP_COLS) */
  track: string
}

/** Name, Counterparty, Type, Status, End date, Source (feat.repository-list.scope.table). */
export const COLUMNS: RepositoryColumn[] = [
  { key: 'name', label: 'Name', sort: 'name', track: 'minmax(180px, 2.4fr)' },
  { key: 'counterparty', label: 'Counterparty', sort: 'counterparty', track: 'minmax(120px, 1.4fr)' },
  { key: 'type', label: 'Type', sort: 'type', track: 'minmax(96px, 1fr)' },
  { key: 'status', label: 'Status', sort: 'status', track: 'minmax(100px, 0.9fr)' },
  { key: 'endDate', label: 'End date', sort: 'endDate', track: 'minmax(96px, 0.9fr)' },
  { key: 'source', label: 'Source', sort: 'source', track: 'minmax(120px, 1fr)' },
]

/** The column you group by is the group's name, so it leaves the table (legal-repository-document.r.one-level-of-grouping). */
export function columnsFor(group: RepositoryGroupBy | ''): RepositoryColumn[] {
  return COLUMNS.filter((c) => c.key !== group)
}

/** The grid: the columns shown, then the ⋯. */
export const gridOf = (cols: RepositoryColumn[]) => `${cols.map((c) => c.track).join(' ')} 32px`

/**
 * A heading's click: a new column sorts A to Z first, the same one again turns it round, and
 * no click goes back to unsorted (legal-repository-document.r.every-heading-sorts-and-blanks-go-last).
 */
export function nextSort(now: RepositorySort, field: RepositorySortField): RepositorySort {
  return now.field === field ? { field, dir: now.dir === 'asc' ? 'desc' : 'asc' } : { field, dir: 'asc' }
}

export type ListBody =
  | 'not-connected'
  | 'forbidden'
  | 'error'
  | 'loading'
  /** the Repository holds nothing the person can see */
  | 'none-yet'
  | 'no-match-filters'
  | 'no-match-search'
  | 'rows'

/**
 * Which of the list's states shows in place of the rows
 * (legal-repository-document.r.nothing-matches-says-why). The server states only the combined
 * total, so a search that finds nothing is said as a search even when filters are on too: the
 * text typed is the last thing the person did, and Clear filters is offered beside it.
 */
export function listBody(s: {
  available: boolean
  forbidden: boolean
  error: boolean
  loading: boolean
  /** rows, or groups when grouped, that the answer holds */
  shown: number
  all: number
  filtersOn: boolean
  query: string
}): ListBody {
  if (!s.available) return 'not-connected'
  if (s.forbidden) return 'forbidden'
  if (s.error) return 'error'
  if (s.loading) return 'loading'
  if (s.shown > 0) return 'rows'
  if (s.query.trim()) return 'no-match-search'
  if (s.filtersOn) return 'no-match-filters'
  return 'none-yet'
}

/** "1 document", "3 documents": what a group header says to a screen reader. */
export const documentsWord = (n: number) => `${n} ${n === 1 ? 'document' : 'documents'}`

/**
 * Grouped, whether the list should show its OWN loading state rather than any groups at all —
 * true until the current grouped read (this exact ask: filters, search, sort AND group) has its
 * own answer, even while an older answer (from before the grouping changed, or from no grouping
 * at all) is still held and faded in behind the table for the plain row view. Without this, a
 * switch into grouping — or between one grouping and another — would read the OLD held answer's
 * (empty, or wrongly-shaped) groups for a beat and flash "No documents yet." before the real
 * groups arrive (feature-repository-list item 1: "never flash the empty state while loading").
 */
export function groupsLoading(
  group: RepositoryGroupBy | '',
  hasCurrentAnswer: boolean,
  listLoading: boolean,
  firstScreenDone: boolean = true,
): boolean {
  return !!group && (!hasCurrentAnswer || listLoading || !firstScreenDone)
}

/**
 * Grouped, whether a new read keeps the groups last shown on screen, faded and taking no
 * clicks, until its own groups and first batches are back — as the plain list and Intake's list
 * keep their rows (feat.repository-list.scope.same-as-intake, LB-850). This covers a filter,
 * search or sort under the SAME grouping, and also a switch to a DIFFERENT grouping (Counterparty
 * to Type, or back): whatever was on screen stays, faded, until the newly grouped list answers
 * (LB-881 — grouping used to blank the table and show its own spinner, unlike every other change).
 * Only a failure, a refusal, or nothing held yet (a first switch into grouping, with no groups
 * shown before) falls back to the list's own state.
 */
export function keepHeldGroups(s: {
  group: RepositoryGroupBy | ''
  /** the grouping the held groups were read under, or '' when none are held */
  heldGroup: RepositoryGroupBy | ''
  /** the current grouped read is still out (groupsLoading) */
  waiting: boolean
  failed: boolean
  forbidden: boolean
}): boolean {
  return !!s.group && !!s.heldGroup && s.waiting && !s.failed && !s.forbidden
}

/** The "All N" the toolbar shows, and when the answer it came from was read from the server. */
export interface SeenCount {
  n?: number
  at: number
}

/**
 * "All N" is the number of documents the person can see, the same whatever the filters, search,
 * sort or grouping (legal-repository-document.r.all-n-clears-filters-only). So it takes the
 * NEWEST answer's number: an older answer the cache shows for a moment never puts back an older
 * N (12 grouped by Counterparty, 11 by Type at once, LB-850), and while a read is out the last N stays.
 */
export function newestCount(seen: SeenCount, n: number | undefined, at: number | undefined): SeenCount {
  if (n === undefined) return seen
  const t = at ?? 0
  return seen.n === undefined || t >= seen.at ? (seen.n === n && seen.at === t ? seen : { n, at: t }) : seen
}

/** A group's first batch (offset 0): still reading, back with rows, or back with an error. */
export type GroupBatchState = 'loading' | 'ready' | 'error'

/**
 * How many of the first OPEN groups start reading their first batch right away, without waiting
 * to come within reach, so the grouped list appears all at once on first show rather than group
 * headers first and a "Loading…" trickling in underneath them one by one as they scroll into
 * view. Chosen to comfortably cover a first screen; groups beyond it keep the lazy, scroll-in
 * behaviour (feature-repository-list item 1, PR 646 follow-up).
 */
export const FIRST_SCREEN_GROUPS = 12

/** The keys (`groupKey`-shaped) of the first-screen groups, in order: the first N open ones. */
export function firstScreenGroups(groupKeysInOrder: string[], closed: Record<string, true>, n: number = FIRST_SCREEN_GROUPS): string[] {
  return groupKeysInOrder.filter((k) => !closed[k]).slice(0, n)
}

/**
 * Whether every first-screen group's own first batch has come back — with rows or with an
 * error, never left on "loading" forever because one group failed. Until every one of them is
 * back, the page keeps its own single loading state instead of showing group headers with
 * "Loading…" trickling in underneath.
 */
export function firstScreenReady(firstScreenKeys: string[], firstBatch: Record<string, GroupBatchState | undefined>): boolean {
  return firstScreenKeys.every((k) => firstBatch[k] != null && firstBatch[k] !== 'loading')
}

/**
 * `groupRows`'s first batches, by `groupKey` (LB-921): a group this answer seeds needs no call
 * of its own for its first page — only for a later page ("more"), or when the server did not
 * seed it (an older server, or a group past `firstGroups`) and it comes into reach. `undefined`
 * (the server did not ask, or does not know `firstGroups`) seeds nothing: every group falls back
 * to its own read exactly as before this ticket.
 */
export function seedsByKey(groupRows: readonly RepositoryGroupRowsBatch[] | undefined): Record<string, { rows: RepositoryRow[]; hasMore: boolean }> {
  const out: Record<string, { rows: RepositoryRow[]; hasMore: boolean }> = {}
  for (const g of groupRows ?? []) out[g.value || '~none'] = { rows: g.rows, hasMore: g.hasMore }
  return out
}

/**
 * How far ahead of the visible screen a group's own row-read starts (`useInReach`'s
 * `rootMargin`), without the server's help: kept small so scrolling a long grouped list never
 * fires every group's call at once the way an 800px margin could (LB-921) — just enough to read
 * the next one or two groups ahead of a normal scroll so nothing visibly waits.
 */
export const GROUP_REACH_MARGIN = '200px'

// ─── The custom End date range (legal-repository-document.r.a-custom-range-includes-both-ends) ──

export interface RangePicks {
  start: string
  end: string
}

/** A day's click: the first picks the start, the second the end (swapped if earlier), a third starts over. */
export function pickDay(now: RangePicks, day: string): RangePicks {
  if (!now.start || now.end) return { start: day, end: '' }
  return day < now.start ? { start: day, end: now.start } : { start: now.start, end: day }
}

/** The range calendar's title, the month in full: "November 2026" (proto:src/modules.js "month: 'long', year: 'numeric'"). */
export const monthTitle = (d: Date) => d.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })

/** The line under the calendar. */
export function rangeLine(p: RangePicks): string {
  if (!p.start) return 'Pick a start date'
  if (!p.end) return `${formatDay(p.start)} – pick an end`
  return `${formatDay(p.start)} – ${formatDay(p.end)}`
}

/** Whether a day sits inside the picked range, both ends included. */
export const inRange = (p: RangePicks, day: string) => !!p.start && !!p.end && day >= p.start && day <= p.end
