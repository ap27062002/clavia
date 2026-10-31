// What the Intake screens are showing, kept in the address (LB-176), the way Atlas keeps a view,
// a tab and an open issue in its own: a reload, Back, Forward or a shared link lands on the same
// screen. Defaults are left out, so a plain /intake or /intake/RQ-1138 stays plain.

export type ListFilterKey = 'statuses' | 'assignees' | 'submitters' | 'sources' | 'due'

export interface ListUrlState<V extends string> {
  view: V
  picked: Record<ListFilterKey, string[]>
  /** 0-based in the screen; 1-based in the address, as people count pages */
  page: number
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
  const page = Number.parseInt(params.get('page') ?? '', 10)
  const picked = {} as Record<ListFilterKey, string[]>
  for (const [key, name] of Object.entries(FILTER_PARAM) as [ListFilterKey, string][]) picked[key] = list(params.get(name))
  return {
    view: v && views.includes(v) ? v : defaultView,
    picked,
    page: Number.isFinite(page) && page > 1 ? page - 1 : 0,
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
  set('page', state.page > 0 ? String(state.page + 1) : undefined)
  return next
}

// ── A request page ─────────────────────────────────────────────────────────

export interface RequestUrlState<T extends string> {
  tab: T
  /** the open document's id, when one is chosen */
  doc?: string
  /** the open version, 1-based as the page shows it (v1, v2…); absent = the latest */
  v?: number
}

export function readRequestUrl<T extends string>(
  params: URLSearchParams,
  tabs: readonly T[],
  defaultTab: T,
): RequestUrlState<T> {
  const tab = params.get('tab') as T | null
  const v = Number.parseInt(params.get('v') ?? '', 10)
  return {
    tab: tab && tabs.includes(tab) ? tab : defaultTab,
    doc: params.get('doc') || undefined,
    v: Number.isFinite(v) && v >= 1 ? v : undefined,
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
  set('v', state.v ? String(state.v) : undefined)
  return next
}
