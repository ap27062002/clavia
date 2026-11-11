import { useCallback, useMemo } from 'react'
import { useQueries, useQueryClient, type Query } from '@tanstack/react-query'
import {
  getExecuteWorkflowNodeQueryKey,
  getExecuteWorkflowNodeQueryOptions,
  useExecuteWorkflowNode,
  useExecuteWorkflowNodeMutation,
} from '@unifyapps/app-builder-sdk/hooks/workflow'

import {
  CREATE,
  DELETE,
  FETCH,
  UPDATE,
  andFilter,
  extractPage,
  extractRecord,
  pageInput,
  type LeafFilter,
} from '@/data/bindings'
import { internals, type CallableBinding } from '@/data/callable'

export type BindingKind = 'seed' | 'storage' | 'callable'

export interface UseDataResult<T> {
  data: T | undefined
  loading: boolean
  error: unknown
  refetch: () => void
  total?: number
  hasMore?: boolean
}

const NOOP = () => {}

/** Config for `kind: 'storage'` — records read from a backend object. */
export interface StorageBinding {
  /** the entityType `create_object` returned, e.g. ENTITY.ticket */
  object: string
  /** filter leaves; [] or omitted means "no filter" */
  where?: LeafFilter[]
  /** one box over several fields: the backend ORs `ICONTAINS` across them, ANDed with `where` */
  search?: { fields: string[]; expression: string }
  sort?: Array<{ field: string; order: 'ASC' | 'DESC' }>
  limit?: number
  offset?: number
}

/**
 * Config for `kind: 'callable'` — rows read through a GATED callable automation (LB-109).
 *
 * The generic FETCH above takes the object and the whole filter from the browser, so it can
 * only ever be a convenience, never a boundary: a hand-sent call reads any row. A gated read
 * runs the test on the server instead — who is signed in, and whether they may see the
 * row — and the browser can only narrow what comes back.
 */
export interface CallableReadBinding {
  /** the generated binding from `@/data/callables`; `null` leaves the read disabled */
  binding: CallableBinding | null
  /** the object the rows belong to, so `useRefresh(object)` refetches this read too */
  object: string
  /** the automation's own parameters, named and typed as it declares them */
  parameters: Record<string, unknown>
  /** for `hasMore`, when the automation states no total */
  limit?: number
  offset?: number
}

/**
 * Which gated reads serve which object. `useRefresh` invalidates by object, and a callable
 * read's inputs carry an automation id rather than an `object_type`, so each read says here
 * what it reads. Filled as the reads mount; a read never mounted has nothing to refresh.
 */
const READS_BY_OBJECT = new Map<string, Set<string>>()

/**
 * Say that a read made outside `useData` (an automation whose answer is not a page of rows)
 * derives from `objects`, so `useRefresh(...objects)` refetches it too.
 */
export function readsFrom(automationId: string, ...objects: string[]) {
  for (const o of objects) {
    const ids = READS_BY_OBJECT.get(o) ?? new Set<string>()
    ids.add(automationId)
    READS_BY_OBJECT.set(o, ids)
  }
}

function useCallableRead<T>(config: CallableReadBinding | null): UseDataResult<T> {
  const binding = config?.binding ?? null
  if (binding && config) readsFrom(binding.automationId, config.object)
  const inputs = useMemo(
    () =>
      binding
        ? {
            // the whole stored set, then the real parameters over the `{{ }}` templates —
            // the two envelope rules `@/data/callable` explains
            ...binding.storedInputs,
            parameters: { ...(config?.parameters ?? {}), __internals__: internals() },
          }
        : {},
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [binding, JSON.stringify(config?.parameters ?? {})],
  )
  const query = useExecuteWorkflowNode(
    { id: binding?.id ?? '', context: binding?.context ?? {}, inputs },
    { query: { enabled: Boolean(binding) } },
  )
  // A refused read still answers 200 with `success: false` and the automation's own
  // sentence — "Request not found" for a row that is missing and for one that is not
  // yours alike. That is an error to the caller, never an empty page…
  //
  // …except the one refusal every gated read gives for a row that is missing or not yours:
  // that reads as no rows, so a screen shows its own "not found" rather than a failure, and
  // "not yours" stays indistinguishable from "not there" all the way to the screen.
  //
  // ONE ARRAY PER RESPONSE. Rows are derived from `query.data` inside a memo, so the same
  // response hands back the same array on every render. A fresh array each render reads as
  // new data to every effect downstream, and the request page then renders without end.
  const out = (query.data as { response?: GatedPage<T> } | null | undefined)?.response
  const { rows, refused } = useMemo(() => gatedRowsOf(out as GatedPage<unknown[]> | undefined), [out])
  const total = typeof out?.total === 'number' ? out.total : undefined
  return {
    data: rows as T | undefined,
    loading: query.isLoading ?? false,
    error: query.error ?? refused,
    refetch: query.refetch ?? NOOP,
    total,
    hasMore:
      rows === undefined
        ? undefined
        : pageHasMore(rows.length, config?.limit ?? 200, config?.offset ?? 0, total, out?.hasMore === true),
  }
}

/**
 * MORE OF ONE GATED READ, at fixed offsets (LB-133).
 *
 * A gated read answers at most what its automation allows in one call (List Activity: 100
 * rows), so a list that must reach its end cannot only grow one read's `limit`. This reads the
 * same automation with the same parameters at each of `offsets`, `limit` rows each, as
 * separate cache entries that `useRefresh(object)` re-reads with the rest. Rows come back in
 * offset order; the caller removes any a later write pushed into two chunks.
 */
export function useCallableReadChunks<T>(
  config: CallableReadBinding | null,
  offsets: number[],
  limit: number,
): { rows: T[] | undefined; loading: boolean; error: unknown; refetch: () => void; lastFull: boolean } {
  const binding = config?.binding ?? null
  if (binding && config) {
    const ids = READS_BY_OBJECT.get(config.object) ?? new Set<string>()
    ids.add(binding.automationId)
    READS_BY_OBJECT.set(config.object, ids)
  }
  const params = JSON.stringify(config?.parameters ?? {})
  const results = useQueries({
    queries: (binding ? offsets : []).map((offset) =>
      getExecuteWorkflowNodeQueryOptions({
        id: binding!.id,
        context: binding!.context ?? {},
        inputs: {
          ...binding!.storedInputs,
          parameters: { ...JSON.parse(params), offset, limit, __internals__: internals() },
        },
      }),
    ),
  })
  const outs = results.map((q) => (q.data as { response?: GatedPage<T[]> } | null | undefined)?.response)
  // what the memo below reads: each chunk's state, when its data and its error last changed
  const key = results.map((q) => `${q.status}:${q.isLoading ? 1 : 0}:${q.dataUpdatedAt}:${q.errorUpdatedAt}`).join(',')
  return useMemo(() => {
    let refused: unknown
    const rows: unknown[] = []
    let lastFull = false
    for (const [i, out] of outs.entries()) {
      if (!out) return { rows: undefined, loading: results[i]!.isLoading, error: results[i]!.error, refetch: () => results.forEach((q) => void q.refetch()), lastFull: false }
      if (out.success === false && !/not found/i.test(out.message ?? '')) {
        refused = new Error(out.message || 'This could not be read.')
        break
      }
      const page = extractPage<unknown>(out.rows ?? []).records
      rows.push(...page)
      lastFull = page.length >= limit
    }
    return {
      rows: refused ? undefined : (rows as T[]),
      loading: false,
      error: refused,
      refetch: () => results.forEach((q) => void q.refetch()),
      lastFull,
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])
}

/**
 * MORE OF ONE STORAGE READ, at fixed offsets (LB-568).
 *
 * The storage twin of `useCallableReadChunks`: the same object, filter and sort read at each
 * of `offsets`, `limit` rows each, as separate cache entries that `useRefresh(object)`
 * re-reads with the rest. Rows come back in offset order. `object: ''` or no offsets reads
 * nothing and answers an empty, finished read.
 */
export function useStorageChunks<T>(
  config: StorageBinding,
  offsets: number[],
  limit: number,
): { rows: T[] | undefined; loading: boolean; error: unknown } {
  const enabled = Boolean(config.object) && Boolean(FETCH.id)
  const results = useQueries({
    queries: (enabled ? offsets : []).map((offset) =>
      getExecuteWorkflowNodeQueryOptions({
        id: FETCH.id,
        context: FETCH.context,
        inputs: {
          ...FETCH.storedInputs,
          object_type: config.object,
          triggerInputCondition: andFilter(config.where ?? []),
          sortBy: config.sort ?? [],
          page: pageInput(limit, offset),
          searchField:
            config.search?.expression && config.search.fields.length > 0 ? config.search : {},
        },
      }),
    ),
  })
  // what the memo below reads: each chunk's state, when its data and its error last changed
  const key = results.map((q) => `${q.status}:${q.isLoading ? 1 : 0}:${q.dataUpdatedAt}:${q.errorUpdatedAt}`).join(',')
  return useMemo(() => {
    const rows: unknown[] = []
    for (const q of results) {
      if (q.error) return { rows: undefined, loading: false, error: q.error }
      if (!q.data) return { rows: undefined, loading: q.isLoading, error: undefined }
      try {
        rows.push(...extractPage<unknown>(q.data).records)
      } catch (error) {
        return { rows: undefined, loading: false, error }
      }
    }
    return { rows: rows as T[], loading: false, error: undefined }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])
}

/**
 * The rows of one gated read's answer, or why it was refused (LB-342).
 *
 * `success: true` with no `rows` key is an EMPTY page, not a missing one: the gated reads
 * answer `rows` through a mapped array, and a mapped array over an empty collection may leave
 * the key out of the reply. Only an answer with no status at all and no rows stays `undefined`
 * (nothing was read), so a screen does not take it as "none".
 */
export function gatedRowsOf(out: GatedPage<unknown[]> | undefined): { rows: unknown[] | undefined; refused: Error | undefined } {
  if (!out) return { rows: undefined, refused: undefined }
  const notFound = out.success === false && /not found/i.test(out.message ?? '')
  if (out.success === false && !notFound) {
    return { rows: undefined, refused: new Error(out.message || 'This could not be read.') }
  }
  const raw = notFound ? [] : (out.rows ?? (out.row ? [out.row] : out.success === true ? [] : undefined))
  // the same flat row the generic FETCH hands back (`properties` lifted to the top), so the
  // adapters read a gated row and a fetched one alike
  return { rows: raw ? extractPage<unknown>(raw).records : undefined, refused: undefined }
}

/** What every gated read returns: a page, or one row, or a refusal. */
interface GatedPage<T> {
  success?: boolean
  message?: string
  rows?: T extends Array<infer E> ? E[] : never
  row?: T extends Array<infer E> ? E : never
  total?: number
  hasMore?: boolean
}

/** Inert stand-in for a non-storage read: `object: ''` leaves the query disabled. */
const NO_BINDING: StorageBinding = { object: '' }

// The one convention the generator calls. The binding lives INLINE in the call, and the
// call lives in a WRAPPER in `src/data/`, never in a component:
//
//   // src/data/products.ts
//   export const useProducts = () => useData('products', 'seed', [ ... ])
//   // src/data/tickets.ts
//   export const useTickets = () => useData('tickets', 'storage', { object: ENTITY.ticket })
//
// The Data panel shows each exported wrapper as one named function (`useTickets`), tied
// to its object. A `useData` call written straight into a component works, but surfaces
// only as an anonymous `useData('obj_…')` entry — so the `build` tool refuses any call
// outside `src/data/` and names each one to move. `id` is the stable key the property
// panel / extractor use to locate this binding. A component that reaches for
// `useExecuteWorkflowNode` itself works at run time and is INVISIBLE to the panel.
//
// For 'seed', the third argument IS the data — returned as-is, no fetch.
// For 'storage', the read executes the app's FETCH dataSource binding (see
// `@/data/bindings`, written by provision_data_sources). For 'callable', it runs one
// gated read automation (`CallableReadBinding`, LB-109).
export function useData<T>(id: string, kind: 'seed', seed: T): UseDataResult<T>
export function useData<T>(
  id: string,
  kind: 'storage',
  config: StorageBinding,
): UseDataResult<T>
export function useData<T>(
  id: string,
  kind: 'callable',
  config: CallableReadBinding,
): UseDataResult<T>
export function useData<T>(id: string, kind: BindingKind, config: unknown): UseDataResult<T>
export function useData<T>(
  _id: string,
  kind: BindingKind,
  config: unknown,
): UseDataResult<T> {
  // `useStorage` runs on EVERY path, not only 'storage'. The third overload takes a
  // `kind` that is not a literal, so a caller can vary it between renders — and a hook
  // behind `if (kind === 'storage')` would then change the hook count mid-component,
  // which is React #310 in the data layer itself. `NO_BINDING` leaves `enabled` false,
  // so the query is registered and never issued.
  const stored = useStorage<T>(kind === 'storage' ? (config as StorageBinding) : NO_BINDING)
  // the same reason as above: both hooks run on every path, each disabled when not its kind
  const called = useCallableRead<T>(kind === 'callable' ? (config as CallableReadBinding) : null)
  if (kind === 'callable') {
    return called
  }
  if (kind === 'seed') {
    return { data: config as T, loading: false, error: undefined, refetch: NOOP }
  }
  if (kind === 'storage') {
    return stored
  }
  return { data: undefined, loading: false, error: undefined, refetch: NOOP }
}

/**
 * A full page is not evidence of another page. The node sets `response.hasMore` from
 * "this page came back FULL", so an exactly-full LAST page claims a page that does not
 * exist — 120 records read 15 at a time answered `hasMore: true` at offset 105, and the
 * app paged into an empty one (TTS-2213). A stated `total` settles it; with none, keep
 * the server's answer, because stopping early would hide rows.
 *
 * `total` here is the one the RESPONSE stated, never `extractPage`'s — that substitutes
 * the page size when none came back, which on a single full page is indistinguishable
 * from a real total.
 */
function pageHasMore(
  rows: number,
  limit: number,
  offset: number,
  total: number | undefined,
  serverHasMore: boolean,
): boolean {
  if (rows < limit) return false
  if (total !== undefined) return offset + rows < total
  return serverHasMore
}

function useStorage<T>(config: StorageBinding): UseDataResult<T> {
  const enabled = Boolean(config?.object) && Boolean(FETCH.id)
  const inputs = useMemo(
    () => ({
      // the WHOLE stored set — a subset is refused as "forbidden datasource :
      // invalid input", even one made only of overridable fields
      ...FETCH.storedInputs,
      object_type: config?.object,
      triggerInputCondition: andFilter(config?.where ?? []),
      sortBy: config?.sort ?? [],
      page: pageInput(config?.limit ?? 200, config?.offset ?? 0),
      // templated, so it must be SENT on every call; `{}` is "no search"
      searchField:
        config?.search?.expression && config.search.fields.length > 0 ? config.search : {},
    }),
    [config?.object, config?.where, config?.search, config?.sort, config?.limit, config?.offset],
  )

  const query = useExecuteWorkflowNode(
    { id: FETCH.id, context: FETCH.context, inputs },
    { query: { enabled } },
  )

  const page = useMemo(() => {
    if (!query.data) return undefined
    try {
      return extractPage<T extends Array<infer E> ? E : never>(query.data)
    } catch (error) {
      return { error } as never
    }
  }, [query.data])

  // what the RESPONSE stated, or nothing — see `pageHasMore`
  const envelope = query.data as { response?: { total?: unknown } } | null | undefined
  const rawTotal = envelope?.response?.total
  const statedTotal = typeof rawTotal === 'number' ? rawTotal : undefined

  return {
    data: (page && 'records' in page ? page.records : undefined) as T | undefined,
    loading: query.isLoading ?? false,
    error: query.error ?? (page && 'error' in page ? page.error : undefined),
    refetch: query.refetch ?? NOOP,
    // THE ONE THE RESPONSE STATED, never `extractPage`'s. That one substitutes
    // `records.length` and says so — so reading it here made `total` always equal the rows on
    // this page, and a footer saying "of N" would have printed the page size on every full
    // page while looking like a real count. `pageHasMore` below already took `statedTotal`
    // for exactly this reason; the returned value now agrees with it.
    total: statedTotal,
    hasMore:
      page && 'records' in page
        ? pageHasMore(
            page.records.length,
            config?.limit ?? 200,
            config?.offset ?? 0,
            statedTotal,
            page.hasMore,
          )
        : undefined,
  }
}

// ─── Writes ──────────────────────────────────────────────────────────────────
// The write side of `useData`. Every create/update/delete goes through these so the
// execute-node ENVELOPE is owned here, exactly as `useData` owns it for reads — that
// symmetry is the whole point. The envelope's top-level `id` is the dataSource (node)
// id, NOT the row. Nor do the three writes agree on where the row IS: a create returns it
// bare at `response`, an update nests it at `response.object` beside a `success` flag, and
// a delete returns none — see `extractRecord` in `@/data/bindings`, which is the one place
// that knows all four shapes. A component that calls `useExecuteWorkflowNodeMutation`
// itself and reads `.id` gets the node id and, used as a `recordId`, the update fails with
// "Entity … does not exist". Returning `extractRecord(envelope)` here makes both mistakes
// unreachable from app code.
//
// Each writer below is returned through `useCallback`: React Query rebuilds the result
// object around `mutateAsync` on every state transition, so a bare arrow — or a closure
// over the mutation itself — is a new function after each call and defeats any memo that
// lists it (TTS-2319). `options` stays out of the deps; `options.refresh` reaches the
// mutation through React Query's own per-render setOptions.

const ENDPOINT = getExecuteWorkflowNodeQueryKey()[0]

export interface WriteOptions {
  // Objects OTHER than the one being written that a screen derives from it — an audit
  // row, a rollup, a count. The written object always refreshes; name the extras here.
  refresh?: string[]
}

/**
 * Re-read every list and detail of the named objects. Built into the write hooks below,
 * so a save refreshes what it changed on its own. A read and a write are the same POST to
 * the same endpoint, filed by React Query as unrelated cache entries — without this the
 * saved record stays off-screen until a reload, the most common defect in a backend app.
 */
/** Whether a cached read is one of the named objects' lists or details. */
function readsObjects(query: Query, objects: string[]): boolean {
  const request = query.queryKey[1] as { inputs?: { object_type?: string; automationId?: string } } | undefined
  const object = request?.inputs?.object_type
  const automation = request?.inputs?.automationId
  if (query.queryKey[0] !== ENDPOINT) return false
  if (object !== undefined) return objects.includes(object)
  // a gated read: refreshed with the objects it reads (READS_BY_OBJECT)
  return automation !== undefined && objects.some((o) => READS_BY_OBJECT.get(o)?.has(automation))
}

export function useRefresh() {
  const queryClient = useQueryClient()
  const refresh = (...objects: string[]) =>
    queryClient.invalidateQueries({ predicate: (query) => readsObjects(query, objects) })
  return useCallback(refresh, [queryClient])
}

/**
 * `useRefresh`, and the named objects' reads no screen shows now are read again too; it answers
 * once they are all read. For a screen about to open on a record that is new: `useRefresh` only
 * marks a read off screen stale, so the screen would draw the old rows first, without it.
 */
export function useRefreshCached() {
  const queryClient = useQueryClient()
  const refresh = (...objects: string[]) =>
    queryClient.invalidateQueries({ predicate: (query) => readsObjects(query, objects), refetchType: 'all' })
  return useCallback(refresh, [queryClient])
}

/**
 * Drop the FAILED reads of the named objects from the cache, so the next time a screen asks
 * for one it is read afresh. A failed read stays cached as a failure (a refused gated read
 * is even cached as a success, since it answered 200), and asking for that
 * same page again hands the failure straight back without a request — so a "Try again" that
 * goes back to a page that failed has to forget it first (LB-133).
 */
/** A read that failed: the request itself, or a gated read that answered with a refusal. */
function failed(query: Query): boolean {
  if (query.state.status === 'error') return true
  const out = (query.state.data as { response?: { success?: boolean } } | null | undefined)?.response
  return out?.success === false
}

export function useForgetFailed() {
  const queryClient = useQueryClient()
  const forget = (...objects: string[]) =>
    queryClient.removeQueries({ predicate: (query) => failed(query) && readsObjects(query, objects) })
  return useCallback(forget, [queryClient])
}

/**
 * Create a record and get the NEW RECORD back — its real id at `response.id`, flattened.
 * Not the envelope's top-level id (that is the dataSource/node id). Refreshes `object`
 * (plus any `options.refresh`) so the new row appears without a reload.
 */
export function useCreateRecord<T>(object: string, options?: WriteOptions) {
  const refresh = useRefresh()
  const { mutateAsync } = useExecuteWorkflowNodeMutation({
    mutation: { onSuccess: () => void refresh(object, ...(options?.refresh ?? [])) },
  })
  const create = async (payload: Record<string, unknown>): Promise<T | undefined> => {
    const envelope = await mutateAsync({
      data: {
        id: CREATE.id,
        context: CREATE.context,
        inputs: { ...CREATE.storedInputs, object_type: object, rawPayload: payload },
      },
    })
    return extractRecord<T>(envelope)
  }
  return useCallback(create, [mutateAsync, object])
}

/**
 * Update a record by id. The endpoint REPLACES the properties map, so `payload` is the
 * WHOLE record — build it with `toPayload(current)` from `@/data/bindings` spread plus
 * your edits. Returns the updated record — which the node nests under `object`, not bare
 * like a create; `extractRecord` unwraps it. Refreshes `object` (plus `options.refresh`).
 */
export function useUpdateRecord<T>(object: string, options?: WriteOptions) {
  const refresh = useRefresh()
  const { mutateAsync } = useExecuteWorkflowNodeMutation({
    mutation: { onSuccess: () => void refresh(object, ...(options?.refresh ?? [])) },
  })
  const update = async (
    recordId: string,
    payload: Record<string, unknown>,
  ): Promise<T | undefined> => {
    const envelope = await mutateAsync({
      data: {
        id: UPDATE.id,
        context: UPDATE.context,
        inputs: { ...UPDATE.storedInputs, object_type: object, recordId, rawPayload: payload },
      },
    })
    return extractRecord<T>(envelope)
  }
  return useCallback(update, [mutateAsync, object])
}

/** Delete a record by id. Refreshes `object` (plus any `options.refresh`). */
export function useDeleteRecord(object: string, options?: WriteOptions) {
  const refresh = useRefresh()
  const { mutateAsync } = useExecuteWorkflowNodeMutation({
    mutation: { onSuccess: () => void refresh(object, ...(options?.refresh ?? [])) },
  })
  const remove = async (recordId: string): Promise<void> => {
    await mutateAsync({
      data: {
        id: DELETE.id,
        context: DELETE.context,
        inputs: { ...DELETE.storedInputs, object_type: object, entityId: recordId },
      },
    })
  }
  return useCallback(remove, [mutateAsync, object])
}
