// What the Intake screens are showing, kept in the address (LB-176), the way Atlas keeps a view,
// a tab and an open issue in its own: a reload, Back, Forward or a shared link lands on the same
// screen. Defaults are left out, so a plain /intake or /intake/RQ-1138 stays plain.

export type ListFilterKey = 'statuses' | 'assignees' | 'submitters' | 'sources' | 'due'

export interface ListUrlState<V extends string> {
  view: V
  picked: Record<ListFilterKey, string[]>
  q: string
}

const FILTER_PARAM: Record<ListFilterKey, string> = {
  statuses: 'status',
  assignees: 'assignee',
  submitters: 'submitter',
  sources: 'source',
  due: 'due',
}

const list = (raw: string | null) => (raw ? raw.split(',').map((s) => s.trim()).filter(Boolean) : [])

export function readListUrl<V extends string>(
  params: URLSearchParams,
  views: readonly V[],
  defaultView: V,
): ListUrlState<V> {
  const v = params.get('view') as V | null
  const picked = {} as Record<ListFilterKey, string[]>
  for (const [key, name] of Object.entries(FILTER_PARAM) as [ListFilterKey, string][]) picked[key] = list(params.get(name))
  return {
    view: v && views.includes(v) ? v : defaultView,
    picked,
    q: params.get('q') ?? '',
  }
}

/** The address for a list state; anything not about the list (other params) is kept as it was. */
export function writeListUrl<V extends string>(
  base: URLSearchParams,
  state: ListUrlState<V>,
  defaultView: V,
): URLSearchParams {
  const next = new URLSearchParams(base)
  const set = (name: string, value: string | undefined) => (value ? next.set(name, value) : next.delete(name))
  set('view', state.view === defaultView ? undefined : state.view)
  for (const [key, name] of Object.entries(FILTER_PARAM) as [ListFilterKey, string][]) set(name, state.picked[key].join(','))
  set('q', state.q.trim() || undefined)
  // the list loads as you scroll, so how far you scrolled is not part of the address; an old
  // link's `page` is dropped on the first change
  next.delete('page')
  return next
}

/**
 * THE SORT A COLUMN'S HEAD PICKED, IN THE ADDRESS TOO (LB-898): the PM chose that the list comes
 * back sorted as it was left, and a copied link carries the sort. `sort=due` is A to Z, `sort=-due`
 * turned round. No sort, or a key the list does not sort by, is the default: newest first.
 */
export type ListSort<K extends string> = { key: K; dir: 1 | -1 }

export function readListSort<K extends string>(params: URLSearchParams, keys: readonly K[]): ListSort<K> | null {
  const raw = params.get('sort') ?? ''
  const down = raw.startsWith('-')
  const key = (down ? raw.slice(1) : raw) as K
  return keys.includes(key) ? { key, dir: down ? -1 : 1 } : null
}

/** The address with this sort; anything else in it is kept, and an old link's `page` dropped. */
export function writeListSort<K extends string>(base: URLSearchParams, sort: ListSort<K> | null): URLSearchParams {
  const next = new URLSearchParams(base)
  if (sort) next.set('sort', `${sort.dir === -1 ? '-' : ''}${sort.key}`)
  else next.delete('sort')
  next.delete('page')
  return next
}

// ── A request page ─────────────────────────────────────────────────────────

export interface RequestUrlState<T extends string> {
  tab: T
  /** the open document's id, when one is chosen */
  doc?: string
  /** the open version, 1-based as the page shows it (v1, v2…); absent = the latest */
  v?: number
  /** that version with the words typed into it before the next was uploaded (LB-459): `v=3e` */
  edits?: boolean
}

/**
 * `aliases` sends a tab the page no longer has to the one that took its place: `?tab=sign`, the
 * Signatures tab LB-540 removed, opens Documents, where a document's signing now is.
 */
export function readRequestUrl<T extends string>(
  params: URLSearchParams,
  tabs: readonly T[],
  defaultTab: T,
  aliases: Readonly<Record<string, T>> = {},
): RequestUrlState<T> {
  const asked = params.get('tab')
  const tab = (asked != null && Object.hasOwn(aliases, asked) ? aliases[asked] : asked) as T | null
  const raw = params.get('v') ?? ''
  const v = Number.parseInt(raw, 10)
  const ok = Number.isFinite(v) && v >= 1
  return {
    tab: tab && tabs.includes(tab) ? tab : defaultTab,
    doc: params.get('doc') || undefined,
    v: ok ? v : undefined,
    ...(ok && /^\d+e$/.test(raw) ? { edits: true } : {}),
  }
}

export function writeRequestUrl<T extends string>(
  base: URLSearchParams,
  state: RequestUrlState<T>,
  defaultTab: T,
): URLSearchParams {
  const next = new URLSearchParams(base)
  const set = (name: string, value: string | undefined) => (value ? next.set(name, value) : next.delete(name))
  set('tab', state.tab === defaultTab ? undefined : state.tab)
  set('doc', state.doc)
  set('v', state.v ? `${state.v}${state.edits ? 'e' : ''}` : undefined)
  return next
}

/**
 * THE WAY BACK TO THE LIST A REQUEST WAS OPENED FROM (LB-898). The Intake list hands its own
 * address to the request it opens, as router state `{ from: '?view=…' }`, and the request's
 * ← Intake goes back to it (legal-request.r.the-intake-list-loads-in-three-reads). Only a query
 * string is taken, and it always lands on /intake: router state can hold anything, and a link,
 * a new tab or a chat brings none, so all of those go back to plain /intake.
 */
export function listFrom(state: unknown): string {
  const from = (state as { from?: unknown } | null | undefined)?.from
  return typeof from === 'string' && from.startsWith('?') ? from : ''
}

/** The address ← Intake goes to, for the router state the request page was opened with. */
export const backToList = (state: unknown) => `/intake${listFrom(state)}`

/**
 * The state to carry on a move that stays on the request, or goes on to another one: a move
 * with no state replaces the router's, and the way back would be lost.
 */
export function keepFrom(state: unknown): { from: string } | undefined {
  const from = listFrom(state)
  return from ? { from } : undefined
}
