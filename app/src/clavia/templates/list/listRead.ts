// Area A — the Templates list's read (LB-1544): Legal Template | Read, op list. The server narrows, searches,
// sorts, pages and counts; this file turns the list's state into the read's parameters and the answer into rows.
// Book: feat.templates-list, legal-template.r.the-list-loads-as-the-intake-list-does,
// legal-template.r.the-list-counts-follow-the-other-narrowing, legal-template.r.the-server-checks-every-action.
import { useMemo } from 'react'
import { keepPreviousData, useInfiniteQuery, useQuery } from '@tanstack/react-query'
import type { ContractType, TemplateStatus } from '@/clavia/data/templates'
import { contractTypeLabel } from '@/data/contractTypes'
import type { LegalTemplateGroupBy, LegalTemplateListFilters, LegalTemplateReadInput, LegalTemplateSortField } from '@/data/automationTypes'
import { LEGAL_TEMPLATE_READ } from '@/data/callables'
import { TEMPLATE_READS, callTemplate, templateRetry } from '@/data/templateCall'
import { useSignedInUser } from '@/data/signedInUser'
import { EMPTY_STATE, updatedRange, type ColumnKey, type Facet, type FilterKey, type ListState, type Row, type RowRights, type StatusView } from '@/clavia/templates/list/listModel'

/** Rows per read: Intake's piece (feat.intake-list.scope.paging, "25 requests per read"). */
export const LIST_PIECE = 25

/** The may-see read wants only the counts, so one row is enough. */
const MAY_SEE_PIECE = 1

/* ------------------------------------------------------------------ the answer, as the server sends it */

/** A list row as Read list sends it. Times are epoch ms; `fields` is a count; `version` is the version in use. */
export interface ServerListRow {
  id: string
  key: string
  name?: string
  status: TemplateStatus
  version?: number
  latestVersion?: number
  publishedVersion?: number
  /** a user id; "-1" is the system (a seeded template) */
  owner?: string
  type?: string
  typeLabel?: string
  language?: string
  jurisdiction?: string
  placeholderStyle?: string
  description?: string
  fields?: number
  lastUpdated?: number
  createdOn?: number
  clonedFrom?: string
  chatId?: string
  rights?: Partial<RowRights>
}

/** Who is reading, as the server says: Legal, Legal Admin, and whether New Template is theirs. */
export interface ListMe {
  legal: boolean
  admin: boolean
  canCreate: boolean
}

export interface ListAnswer {
  rows: ServerListRow[]
  total: number
  counts: Record<StatusView, number>
  facets: Partial<Record<'type' | 'owner' | 'language' | 'jurisdiction', Facet[]>>
  groups?: Facet[]
  offset: number
  limit: number
  me?: ListMe
  mode?: string
}

/* ------------------------------------------------------------------ the request */

const SORT_FIELD: Record<ColumnKey, LegalTemplateSortField> = {
  name: 'name',
  status: 'status',
  version: 'version',
  owner: 'owner',
  updated: 'lastUpdated',
  type: 'type',
  jurisdiction: 'jurisdiction',
  language: 'language',
  fields: 'fields',
}

const TICKED: Exclude<FilterKey, 'updated'>[] = ['type', 'owner', 'language', 'jurisdiction']

/** The read's parameters for one piece of the list as its state stands. `now` dates the Last updated windows. */
export function listParams(s: ListState, offset: number, now = Date.now(), limit = LIST_PIECE): LegalTemplateReadInput {
  const filters: LegalTemplateListFilters = {}
  for (const k of TICKED) if (s.filters[k]?.length) filters[k] = [...s.filters[k]!]
  const when = updatedRange(s.filters.updated, now)
  if (when) filters.lastUpdated = { from: when.from, to: when.to }
  return {
    op: 'list',
    view: s.view,
    ...(s.search.trim() ? { search: s.search.trim() } : {}),
    ...(Object.keys(filters).length ? { filters } : {}),
    sort: { field: SORT_FIELD[s.sort.key], order: s.sort.dir === 1 ? 'asc' : 'desc' },
    ...(s.group ? { groupBy: s.group as LegalTemplateGroupBy } : {}),
    offset,
    limit,
  }
}

/** The read's parameters for the person's may-see counts: the same list op with nothing narrowing it. */
export function maySeeParams(now = Date.now()): LegalTemplateReadInput {
  return { ...listParams(EMPTY_STATE, 0, now, MAY_SEE_PIECE) }
}

/* ------------------------------------------------------------------ the answer, as the screen reads it */

const NO_RIGHTS: RowRights = { seeDraft: false, change: false, manage: false, comment: false, readOnly: false, clone: false, share: false }

const iso = (ms: number | undefined) => (typeof ms === 'number' && Number.isFinite(ms) ? new Date(ms).toISOString() : '')

/** One server row as the list draws it. A right the server leaves out is not given. */
export function rowOf(r: ServerListRow, nameOf: (userId: string) => string): Row {
  return {
    id: r.id,
    key: r.key || r.id,
    name: r.name || 'Untitled template',
    status: r.status,
    type: (r.type || 'other') as ContractType,
    // a known type reads the app's own label, never the server's words (LB-1654)
    typeName: contractTypeLabel(r.type || 'other', r.typeLabel),
    language: r.language ?? '',
    jurisdiction: r.jurisdiction ?? '',
    fields: r.fields ?? 0,
    ownerId: r.owner ?? '',
    ownerName: nameOf(r.owner ?? ''),
    version: r.version ?? 1,
    lastUpdated: iso(r.lastUpdated),
    rights: { ...NO_RIGHTS, ...r.rights },
  }
}

/** What the row ⋯ and the Status cell offer, from the server's rights (legal-template.r.every-control-shows-only-to-who-may). */
export const rowMay = {
  clone: (r: Pick<Row, 'rights'>) => r.rights.clone,
  // every row the server lists is one the person may see, so each may be downloaded (legal-template.download.r.who-may);
  // the server gives the draft or the published version (r.who-gets-which-version) and refuses one they may no longer see
  download: (_r: Pick<Row, 'rights'>) => true,
  share: (r: Pick<Row, 'rights'>) => r.rights.share,
  archive: (r: Pick<Row, 'rights' | 'status'>) => r.rights.manage && r.status !== 'archived',
  restore: (r: Pick<Row, 'rights' | 'status'>) => r.rights.manage && r.status === 'archived',
  delete: (r: Pick<Row, 'rights'>) => r.rights.manage,
  changeStatus: (r: Pick<Row, 'rights'>) => r.rights.manage,
}

const ZERO: Record<StatusView, number> = { all: 0, draft: 0, published: 0, archived: 0 }

/**
 * The list as the screen reads it: the rows loaded so far, piece by piece, and the first piece's counts, facets,
 * groups and `me`. A new view, filter, search, sort or grouping is a new list, read from the top
 * (feat.intake-list.scope.paging); the rows on screen stay until its answer lands.
 */
export function useTemplateList(state: ListState) {
  const key = useMemo(() => [TEMPLATE_READS, 'list', state] as const, [state])
  const q = useInfiniteQuery({
    queryKey: key,
    initialPageParam: 0,
    // the windows are dated when the read is sent, so the key does not change every render
    // `meta` is the provider's: passed on as the SDK's own query does (data/templateCall.ts)
    queryFn: ({ pageParam, signal, meta }) => callTemplate<ListAnswer>(LEGAL_TEMPLATE_READ, listParams(state, pageParam), { signal, meta }),
    // a refusal is an answer: never retried (the page's read retries the same way)
    retry: templateRetry,
    getNextPageParam: (last) => {
      const next = (last.offset ?? 0) + (last.rows?.length ?? 0)
      return last.rows?.length && next < (last.total ?? 0) ? next : undefined
    },
    placeholderData: keepPreviousData,
  })
  const first = q.data?.pages[0]
  const rows = useMemo(() => {
    const seen = new Set<string>()
    return (q.data?.pages ?? []).flatMap((p) => p.rows ?? []).filter((r) => !seen.has(r.id) && !!seen.add(r.id))
  }, [q.data])
  return {
    rows,
    total: first?.total ?? 0,
    counts: first?.counts ?? ZERO,
    facets: first?.facets,
    groups: first?.groups,
    me: first?.me,
    /** the first piece is out: nothing to show yet */
    loading: q.isPending,
    /** the first piece failed: the list could not be loaded */
    failed: q.isError && !q.data,
    error: q.error,
    hasMore: !!q.hasNextPage,
    loadingMore: q.isFetchingNextPage,
    moreFailed: q.isFetchNextPageError,
    loadMore: () => {
      if (q.hasNextPage && !q.isFetchingNextPage) void q.fetchNextPage()
    },
    retry: () => void q.refetch(),
  }
}

/**
 * The counts over every template the person may see, with nothing narrowing them, for the status view's rows
 * (legal-template.r.the-status-view-counts): a row is offered while a template of that status is shared with
 * them, and a search or a filter that matches none of them must not take the row away, while the counts the rows
 * SHOW still follow the narrowing (legal-template.r.the-list-counts-follow-the-other-narrowing).
 *
 * `enabled` is false for a Legal person, who is offered every row anyway, so no read is sent for them.
 */
export function useTemplateMaySee(enabled: boolean): Partial<Record<StatusView, number>> | undefined {
  // keyed by the person, so a sign-in as someone else in the same tab never reads the last person's counts
  const me = useSignedInUser().userId
  const q = useQuery({
    queryKey: [TEMPLATE_READS, 'may-see', me] as const,
    queryFn: ({ signal, meta }) => callTemplate<ListAnswer>(LEGAL_TEMPLATE_READ, maySeeParams(), { signal, meta }),
    retry: templateRetry,
    enabled,
  })
  return q.data?.counts
}
