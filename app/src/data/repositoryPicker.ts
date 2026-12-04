// The chat composer's "Add from Repository" picker, read and copied on the server through three
// callable automations (backend/docs/features/chat-input, ledger-repo.json):
//
// - `Legal Repository | Groups` (6b0d2bb19e14ed1e16e39663): the picker's one flat list, most
//   recently changed first, narrowed by the search and the Counterparty, Type, Format, Owner and
//   Modified filters, page by page, with every filter's values and counts (`filters` in, `facets`
//   out), over every document the caller may see, with no read cap. Its older modes (the tab
//   counts, the All sample, the groups) are still answered but no longer asked. A group carries `docIds`, every document in it, so its heading takes the whole
//   group even when only a few rows are drawn. A document with several counterparties sits under
//   each of them, as the Repository list groups it.
// - `Legal Repository | Resolve Link` (6b0d2bc19e14ed1e16e39896): a pasted link or document id to
//   the one document it names, or NOT_FOUND / NOT_ALLOWED / BAD_INPUT.
// - `Legal Repository | Copy To Chat` (6b0d2bc39e14ed1e16e3993f): the picked documents copied into
//   chat storage on the server (at most 30), answered as the same files an upload gives, plus the
//   ones it could not copy and why. Nothing is downloaded into the browser.
//
// Unlike the Repository's own callables these answer `{success, reason, message}`, so they go
// through `useCallable`, which throws a `success: false` with the outcome on it (`failureResult`).
// Book: chat-thread.attach-context.
import { keepPreviousData, useInfiniteQuery, useQuery } from '@tanstack/react-query'
import type { UploadedFile } from '@unifyapps/app-builder-sdk/hooks/upload'
import { failureMessage, failureResult, useCallable, type AutomationOutcome, type CallableBinding } from './callable'
import { LEGAL_REPOSITORY_COPY_TO_CHAT, LEGAL_REPOSITORY_GROUPS, LEGAL_REPOSITORY_RESOLVE_LINK } from './callables'
import { contractTypeLabel } from './contractTypes'
import { NO_COUNTERPARTY, isNoCounterparty } from './repository'

/** Set one to `null` to switch it off: the picker then says the Repository is not connected yet. */
export const REPOSITORY_GROUPS: CallableBinding | null = LEGAL_REPOSITORY_GROUPS
export const REPOSITORY_RESOLVE_LINK: CallableBinding | null = LEGAL_REPOSITORY_RESOLVE_LINK
export const REPOSITORY_COPY_TO_CHAT: CallableBinding | null = LEGAL_REPOSITORY_COPY_TO_CHAT

/** The most documents Copy To Chat takes at once (TOO_MANY past it). */
export const COPY_MAX = 30

// ─── What the answers hold ──────────────────────────────────────────────────────────

/** One document as the picker draws it. */
export interface PickerDoc {
  id: string
  name: string
  /** the first counterparty name, or '' */
  counterparty: string
  counterparties: string[]
  type: string
  typeLabel: string
  /** the owner's user id ('' when none is kept); the picker shows the name */
  owner: string
  /** PDF, DOC, or the extension in capitals */
  format: string
  /** when it last changed, ms since 1970; 0 when unknown */
  modifiedAt: number
}

/** The picker's filters, as Groups takes them. A counterparty of '' is "No counterparty". */
export interface PickerFilters {
  counterparty: string[]
  type: string[]
  format: string[]
  owner: string[]
  /** 0 is Any time */
  modifiedDays: 0 | 7 | 30 | 365
}

export const NO_PICKER_FILTERS: PickerFilters = { counterparty: [], type: [], format: [], owner: [], modifiedDays: 0 }

/** One value of one filter, counted over what the search and the other filters leave. */
export interface PickerFacet {
  value: string
  label: string
  count: number
}

export type PickerFacetKey = 'counterparty' | 'type' | 'format' | 'owner'
export type PickerFacets = Record<PickerFacetKey, PickerFacet[]>
export const NO_PICKER_FACETS: PickerFacets = { counterparty: [], type: [], format: [], owner: [] }

export type GroupKind = 'counterparty' | 'type'

/** One group as Groups answers it: its count and every id are the server's, over every document. */
export interface PickerGroup {
  kind: GroupKind
  /** the counterparty name or the type value; '' is "No counterparty" */
  value: string
  label: string
  count: number
  /** every document in the group: the heading takes all of these, not only the ones drawn */
  docIds: string[]
  /** the documents drawn under the heading */
  shown: PickerDoc[]
}

export interface RepositoryTotals {
  /** documents the caller may see */
  all: number
  /** counterparty groups */
  counterparty: number
  /** type groups */
  type: number
  /** a search's matches */
  matched?: number
}

export interface GroupsPage {
  totals: RepositoryTotals
  groups: PickerGroup[]
  items: PickerDoc[]
  /** the next page's cursor; '' when nothing is left */
  cursor: string
  /** the filters' values and counts; absent from an answer to anything but `filters` */
  facets?: PickerFacets
}

type Raw = Record<string, unknown>
const str = (v: unknown) => (typeof v === 'string' ? v : typeof v === 'number' ? String(v) : '')
const arr = (v: unknown): unknown[] => (Array.isArray(v) ? v : [])
const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? v : 0)
const obj = (v: unknown): Raw => (v && typeof v === 'object' && !Array.isArray(v) ? (v as Raw) : {})

export function docOf(v: unknown): PickerDoc {
  const r = obj(v)
  const counterparties = arr(r.counterparties).map(str).filter(Boolean)
  return {
    id: str(r.id),
    name: str(r.name),
    counterparty: str(r.counterparty) || counterparties[0] || '',
    counterparties,
    type: str(r.type),
    typeLabel: contractTypeLabel(str(r.type), r.typeLabel),
    owner: str(r.owner),
    format: str(r.format).toUpperCase(),
    modifiedAt: num(r.modifiedAt) || num(r.updatedAt) || num(r.createdOn),
  }
}

function facetsOf(v: unknown): PickerFacets | undefined {
  if (!v || typeof v !== 'object' || Array.isArray(v)) return undefined
  const r = v as Raw
  const list = (key: PickerFacetKey) =>
    arr(r[key]).flatMap((x) => {
      const f = obj(x)
      if (!('value' in f)) return []
      const value = str(f.value)
      // a known type reads the app's own label, never the server's short one (LB-1654)
      const label = key === 'counterparty' && isNoCounterparty(value) ? NO_COUNTERPARTY : key === 'type' ? contractTypeLabel(value, f.label) : str(f.label) || value
      return [{ value: key === 'counterparty' && isNoCounterparty(value) ? '' : value, label, count: num(f.count) }]
    })
  return { counterparty: list('counterparty'), type: list('type'), format: list('format'), owner: list('owner') }
}

function groupOf(v: unknown): PickerGroup {
  const g = obj(v)
  const kind: GroupKind = g.by === 'type' ? 'type' : 'counterparty'
  const value = kind === 'counterparty' && isNoCounterparty(str(g.key)) ? '' : str(g.key)
  const docIds = arr(g.docIds).map(str).filter(Boolean)
  return {
    kind,
    value,
    label: kind === 'type' ? contractTypeLabel(value, g.label) : str(g.label) || (kind === 'counterparty' && !value ? NO_COUNTERPARTY : value),
    count: num(g.count) || docIds.length,
    docIds,
    shown: arr(g.items).map(docOf).filter((d) => d.id),
  }
}

/** One Groups answer, as the picker keeps it. */
export function parseGroups(out: unknown): GroupsPage {
  const r = obj(out)
  const t = obj(r.totals)
  return {
    totals: { all: num(t.all), counterparty: num(t.counterparty), type: num(t.type), ...(typeof t.matched === 'number' ? { matched: t.matched } : {}) },
    groups: arr(r.groups).map(groupOf),
    items: arr(r.items).map(docOf).filter((d) => d.id),
    cursor: str(r.cursor),
    ...(facetsOf(r.facets) ? { facets: facetsOf(r.facets) } : {}),
  }
}

/**
 * The pages read so far, joined: a group or a document a later page repeats (the list moved
 * between two reads) is kept once, where it first came. Totals are the latest page's.
 */
export function joinGroupPages(pages: readonly GroupsPage[]): GroupsPage | undefined {
  if (!pages.length) return undefined
  const seenGroups = new Set<string>()
  const seenItems = new Set<string>()
  const groups: PickerGroup[] = []
  const items: PickerDoc[] = []
  for (const p of pages) {
    for (const g of p.groups) {
      const key = `${g.kind}:${g.value}`
      if (!seenGroups.has(key)) (seenGroups.add(key), groups.push(g))
    }
    for (const d of p.items) if (!seenItems.has(d.id)) (seenItems.add(d.id), items.push(d))
  }
  const last = pages[pages.length - 1]!
  // the facets are the first page's: a later page answers the same ones
  const facets = pages[0]!.facets
  return { totals: last.totals, groups, items, cursor: last.cursor, ...(facets ? { facets } : {}) }
}

// ─── Groups ─────────────────────────────────────────────────────────────────────────

export type GroupsAsk =
  /** All: the top three groups of each kind, three documents under each */
  | { kind: 'all' }
  /** Counterparty or Type: every group, a page at a time, three documents under each */
  | { kind: 'groups'; by: GroupKind }
  /** a search: a flat list of what matched, a page at a time */
  | { kind: 'search'; q: string }
  /** the picker's list: what the search and the filters leave, most recently changed first, a page at a time, with the facets */
  | { kind: 'list'; q: string; filters: PickerFilters }

/** All's sample, and how many rows each group of a tab draws. */
export const SAMPLE_GROUPS = 3
export const SAMPLE_ROWS = 3
/** Groups or documents asked for at a time. */
export const GROUPS_PAGE = 50

type GroupsInput = {
  search?: string
  groupBy?: GroupKind
  sample?: { groups?: number; rows?: number }
  cursor?: string
  limit?: number
  filters?: PickerFilters
}

/** What one read sends, each value in its declared type. */
export function groupsInput(ask: GroupsAsk, cursor = ''): GroupsInput {
  const at = cursor ? { cursor } : {}
  if (ask.kind === 'all') return { sample: { groups: SAMPLE_GROUPS, rows: SAMPLE_ROWS } }
  if (ask.kind === 'groups') return { groupBy: ask.by, sample: { rows: SAMPLE_ROWS }, limit: GROUPS_PAGE, ...at }
  if (ask.kind === 'list') return { ...(ask.q ? { search: ask.q } : {}), filters: ask.filters, limit: GROUPS_PAGE, ...at }
  return { search: ask.q, limit: GROUPS_PAGE, ...at }
}

type GroupsAnswer = AutomationOutcome & Raw

export interface GroupsRead {
  available: boolean
  loading: boolean
  /** a new search or filter is being read; `data` is still the answer before it */
  refreshing: boolean
  /** the first page could not be read: the reason, in the automation's words when it gave any */
  error: string
  data: GroupsPage | undefined
  hasMore: boolean
  loadingMore: boolean
  /** a later page could not be read; the pages before it stay */
  moreError: string
  loadMore: () => void
  refetch: () => void
}

function useLiveGroups(ask: GroupsAsk, enabled: boolean): GroupsRead {
  const { call } = useCallable<GroupsAnswer, GroupsInput>(REPOSITORY_GROUPS!, 'The Repository could not be read.')
  const q = useInfiniteQuery({
    queryKey: ['repository-picker-groups', ask],
    enabled,
    // a picker opened again reads again: someone may have filed or shared a document meanwhile
    staleTime: 0,
    gcTime: 0,
    retry: false,
    // a filter or a search changed: the list read before stays until the new one answers, rather than a blank
    placeholderData: keepPreviousData,
    initialPageParam: '',
    queryFn: async ({ pageParam }) => parseGroups(await call(groupsInput(ask, pageParam))),
    getNextPageParam: (last) => last.cursor || undefined,
  })
  const pages = q.data?.pages ?? []
  const failed = q.isError && !pages.length
  return {
    available: true,
    loading: enabled && q.isPending && !failed,
    refreshing: q.isPlaceholderData,
    error: failed ? failureMessage(q.error, 'The Repository could not be read.') : '',
    data: joinGroupPages(pages),
    hasMore: !!q.hasNextPage,
    loadingMore: q.isFetchingNextPage,
    moreError: q.isFetchNextPageError ? failureMessage(q.error, 'More of the Repository could not be read.') : '',
    loadMore: () => {
      if (q.hasNextPage && !q.isFetchingNextPage) void q.fetchNextPage()
    },
    refetch: () => void (pages.length ? q.fetchNextPage() : q.refetch()),
  }
}

const NOT_CONNECTED: GroupsRead = {
  available: false,
  loading: false,
  refreshing: false,
  error: '',
  data: undefined,
  hasMore: false,
  loadingMore: false,
  moreError: '',
  loadMore: () => {},
  refetch: () => {},
}
const useNoGroups = (_ask: GroupsAsk, _enabled: boolean): GroupsRead => NOT_CONNECTED

/** One of the picker's reads (All, a tab, or a search), page after page. Chosen once. */
export const useRepositoryGroups: (ask: GroupsAsk, enabled: boolean) => GroupsRead = REPOSITORY_GROUPS ? useLiveGroups : useNoGroups

// ─── A pasted link ──────────────────────────────────────────────────────────────────

const DOC_ID = /^e_[0-9a-f]{24}$/i

/** Words the picker sends to Resolve Link rather than search: a web address, an app path, or a document id. */
export function looksLikeLink(text: string): boolean {
  const t = text.trim()
  if (!t || /\s/.test(t)) return false
  return DOC_ID.test(t) || /^https?:\/\//i.test(t) || /^www\./i.test(t) || /\/repository\/e_[0-9a-f]{24}/i.test(t)
}

export type ResolveResult = { ok: true; doc: PickerDoc } | { ok: false; reason: string; error: string }

/** What the empty-state area says for a link that names nothing the person may add. */
export function resolveRefusal(reason: string, message: string): string {
  if (reason === 'NOT_FOUND') return message || 'No Repository document matches that link.'
  if (reason === 'NOT_ALLOWED') return message || 'You do not have access to this document.'
  if (reason === 'BAD_INPUT') return message || 'That is not a Repository link.'
  return message || 'The link could not be read.'
}

type ResolveAnswer = AutomationOutcome & { reason?: string; doc?: unknown }

function useLiveResolve(url: string): { loading: boolean; result: ResolveResult | undefined } {
  const { call } = useCallable<ResolveAnswer, { url: string }>(REPOSITORY_RESOLVE_LINK!, 'The link could not be read.')
  const q = useQuery({
    queryKey: ['repository-picker-link', url],
    enabled: !!url,
    staleTime: 0,
    gcTime: 0,
    retry: false,
    queryFn: async (): Promise<ResolveResult> => {
      try {
        const doc = docOf((await call({ url })).doc)
        return doc.id ? { ok: true, doc } : { ok: false, reason: 'NOT_FOUND', error: resolveRefusal('NOT_FOUND', '') }
      } catch (failure) {
        const said = failureResult<ResolveAnswer>(failure)
        // NOT_ALLOWED from the gate (not on the legal side) says so in its own words too
        return { ok: false, reason: str(said?.reason), error: said ? resolveRefusal(str(said.reason), str(said.message)) : failureMessage(failure, 'The link could not be read.') }
      }
    },
  })
  return { loading: !!url && q.isPending, result: q.data }
}
const useNoResolve = (url: string) => ({
  loading: false,
  result: url ? ({ ok: false, reason: '', error: "The Repository isn't connected yet." } as ResolveResult) : undefined,
})

/** A pasted link or id, to the one document it names. `''` asks nothing. Chosen once. */
export const useRepositoryLink: (url: string) => { loading: boolean; result: ResolveResult | undefined } = REPOSITORY_RESOLVE_LINK ? useLiveResolve : useNoResolve

// ─── Copy To Chat ───────────────────────────────────────────────────────────────────

/** One document Copy To Chat could not copy, and why. */
export interface CopyFailure {
  docId: string
  reason: string
  message: string
}

export interface CopyAnswer {
  /** the copied files, as an upload's finished files are, ready to sit in the box as chips */
  files: UploadedFile[]
  /** the Repository document each of `files` was copied from, in the same order ('' when the answer did not say) */
  docIds: string[]
  failed: CopyFailure[]
}

/** A copied file as the composer's uploads keep theirs: already up, so done at once. */
export function copiedFile(v: unknown): UploadedFile | undefined {
  const f = obj(v)
  const id = str(f.id)
  const url = str(f.url) || str(f.source)
  if (!id || !url) return undefined
  const type = str(f.mimeType) || 'application/octet-stream'
  return {
    id,
    name: str(f.name) || 'document',
    size: num(f.size),
    type,
    status: 'success',
    progress: 100,
    url,
    // the chip draws a picture from it; the copy is the caller's own (accessScope USER)
    ...(type.startsWith('image/') ? { previewUrl: url } : {}),
  }
}

export function parseCopy(out: unknown): CopyAnswer {
  const r = obj(out)
  const files: UploadedFile[] = []
  const docIds: string[] = []
  const failed: CopyFailure[] = arr(r.failed).map((x) => {
    const f = obj(x)
    return { docId: str(f.docId), reason: str(f.reason) || 'FAILED', message: str(f.message) }
  })
  for (const x of arr(r.files)) {
    const file = copiedFile(x)
    if (file) {
      files.push(file)
      docIds.push(str(obj(x).docId))
    } else failed.push({ docId: str(obj(x).docId), reason: 'FAILED', message: '' })
  }
  return { files, docIds, failed }
}

const WHY: Record<string, string> = {
  NOT_FOUND: 'no longer in the Repository',
  NOT_ALLOWED: 'not shared with you',
}

/** The one toast for the documents that could not be added: how many, and why in plain words. */
export function copyFailedNote(failed: readonly CopyFailure[]): string {
  const n = failed.length
  const by = new Map<string, number>()
  for (const f of failed) {
    const why = WHY[f.reason] ?? 'the file could not be copied'
    by.set(why, (by.get(why) ?? 0) + 1)
  }
  const reasons = [...by].map(([why, k]) => (by.size > 1 ? `${k} ${why}` : why)).join(', ')
  return `${n} ${n === 1 ? 'document' : 'documents'} could not be added: ${reasons}.`
}

type CopyOut = AutomationOutcome & Raw

function useLiveCopy() {
  const { call } = useCallable<CopyOut, { docIds: string[] }>(REPOSITORY_COPY_TO_CHAT!, 'The Repository documents could not be added.')
  return async (docIds: string[]): Promise<CopyAnswer> => parseCopy(await call({ docIds }))
}
const useNoCopy = () => async (_docIds: string[]): Promise<CopyAnswer> => {
  throw new Error("The Repository isn't connected yet.")
}

/** Copy the picked documents into chat storage, on the server. Throws a refusal (TOO_MANY,
 * NOT_ALLOWED) or a call that never landed; read it with `failureMessage`. Chosen once. */
export const useRepositoryCopyToChat: () => (docIds: string[]) => Promise<CopyAnswer> = REPOSITORY_COPY_TO_CHAT ? useLiveCopy : useNoCopy
