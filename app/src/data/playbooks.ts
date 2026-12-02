// OBJ_lb_playbook, OBJ_lb_playbook_clause and OBJ_lb_playbook_version — the
// reads and writes behind the Playbooks list and the playbook editor.
//
// THE HANDLE FOR A PLAYBOOK IS ITS `playbook_key`, NOT ITS RECORD ID.
// Three things force that, and getting it wrong shows an empty editor on a green
// build:
//
//   * The four playbook automations take `playbook_key` (`publish`, `duplicate`,
//     `archive`, `restore` all declare it), so the key is the id the server side
//     already speaks.
//   * `OBJ_lb_playbook_clause.playbook` is a lookup, and on all 58 seeded clause
//     rows it holds the playbook's KEY — the seed kept each row's source key as
//     its record id, so for seeded rows the two are the same string and the
//     automations read clauses by key. A clause this app creates must match that,
//     or the automations stop seeing it.
//   * A playbook made by `LB | playbook.create` gets a generated
//     `e_…` record id while keeping the `playbook_key` it was given, so after the
//     first new playbook the id and the key are NOT interchangeable.
//
// So: every read filters on `properties.playbook_key` / `properties.playbook`,
// and every WRITE addresses the row by `row.id`, which is what the update and
// delete bindings take as `recordId`. Never swap the two.

import { useCallback, useMemo } from 'react'

import { useData, useStorageChunks } from '@/lib/data'

import { ENTITY, extractPage, toPayload, type LeafFilter } from './bindings'

export type PlaybookStatus = 'live' | 'draft' | 'archived'

export const PLAYBOOK_STATUSES: PlaybookStatus[] = ['live', 'draft', 'archived']

export interface PlaybookRow {
  /** The record id — what an update or a delete takes. Not the handle. */
  id: string
  playbook_key: string
  name?: string
  description?: string
  status?: PlaybookStatus
  /**
   * NOT READ. It held a member key (a platform user id since dec 2026-11-02); the owner is
   * `ownerUserId`, the platform user who was signed in when the row was created. Kept on
   * the type because old rows still carry a value.
   */
  owner?: string
  version?: number
  /** The version number reviews use; empty when nothing is published. */
  published_version?: number
  /** Epoch milliseconds. */
  updated_at?: number
  applies_to?: string[]
  source_eb_playbook_id?: string
  source_eb_artifact_id?: string
  /**
   * Who may see it once it is published, as the owner set it in the Publish dialog. Empty
   * until the first publish; a published row with none reads as `workspace` (see
   * `@/data/playbookAccess`).
   */
  audience?: 'workspace' | 'restricted'
  /** Platform user ids the owner chose when `audience` is `restricted`. */
  shared_with?: string[]
  /** The public link name, `/playbooks/<unique_name>/details`. Set at the first publish, then locked. */
  unique_name?: string
  /**
   * The playbook's chat (obj-lb-playbook.save-chat-id): the conversation Edit with chat opens,
   * for any editor on any device. Written only by `LB | playbook.save_chat_id`, the owner's,
   * and the first id stored stays. A duplicate starts with none.
   */
  chat_id?: string
  createdTime?: number
  modifiedTime?: number
  /** The platform user who created the row — the playbook's owner. Stamped by the platform. */
  ownerUserId?: string
  /** The platform user who saved the row last. Stamped by the platform. */
  lastModifiedBy?: string
}

export interface PlaybookClauseRow {
  id: string
  /** `<playbook_key>-<clause id>`. */
  clause_key: string
  /** The owning playbook's KEY, not its record id. */
  playbook: string
  section: string
  section_order: number
  clause_order: number
  title?: string
  covers?: string
  starting_position?: string
  starting_drafting?: string
  not_acceptable?: string
  not_acceptable_drafting?: string
  fallback_1?: string
  fallback_1_drafting?: string
  fallback_2?: string
  fallback_2_drafting?: string
  fallback_3?: string
  fallback_3_drafting?: string
  fallback_4?: string
  fallback_4_drafting?: string
  createdTime?: number
  modifiedTime?: number
}

export interface PlaybookVersionRow {
  id: string
  /** `<playbook_key>-v<n>`. */
  version_key: string
  playbook: string
  number: number
  name?: string
  /** NOT READ: a platform user id since dec 2026-11-02 (was a member key). The author is `ownerUserId`. */
  by?: string
  /** A name the automations stored. Read only when `ownerUserId` names nobody this app can see. */
  by_label?: string
  /** Epoch milliseconds. */
  created_at?: number
  /** The playbook as it read then, as JSON text. */
  snapshot?: string
  /** The platform user whose run wrote this version — its author. Stamped by the platform. */
  ownerUserId?: string
}

/**
 * The clause object holds exactly four fallbacks (`fallback_1` … `fallback_4`), so the
 * editor must not offer a fifth: a fifth would type fine, save nothing, and vanish on reload.
 */
export const MAX_FALLBACKS = 4

/** Every field a clause write must carry. The update binding REPLACES the
 *  properties map, so a payload short of one of these blanks or refuses it. */
export const CLAUSE_FIELDS = [
  'clause_key',
  'playbook',
  'section',
  'section_order',
  'clause_order',
  'title',
  'covers',
  'starting_position',
  'starting_drafting',
  'not_acceptable',
  'not_acceptable_drafting',
  'fallback_1',
  'fallback_1_drafting',
  'fallback_2',
  'fallback_2_drafting',
  'fallback_3',
  'fallback_3_drafting',
  'fallback_4',
  'fallback_4_drafting',
] as const satisfies readonly (keyof PlaybookClauseRow)[]

const eq = (property: string, value: unknown): LeafFilter => ({
  property,
  filter: { operator: 'EQUAL', value },
})

export const PLAYBOOKS_LIMIT = 200
export const CLAUSES_LIMIT = 300
export const VERSIONS_LIMIT = 100

// ─── Reads ───────────────────────────────────────────────────────────────────

/**
 * The list, newest change first, narrowed to one status tab on the SERVER.
 * `status: undefined` reads every playbook — what the tab counts need.
 */
export function usePlaybooks(status?: PlaybookStatus) {
  const where = useMemo(() => (status ? [eq('properties.status', status)] : []), [status])
  const { data, loading, error, hasMore, refetch } = useData<PlaybookRow[]>(
    'playbooks',
    'storage',
    {
      object: ENTITY.playbook,
      where,
      sort: [
        { field: 'properties.updated_at', order: 'DESC' },
        // tie-break, so a page never repeats or skips a row
        { field: 'id', order: 'ASC' },
      ],
      limit: PLAYBOOKS_LIMIT,
    },
  )
  return { playbooks: data ?? [], loading, error, hasMore, refetch }
}

/** The most playbooks the list reads, page after page, before it says it was cut. */
export const PLAYBOOK_READ_LIMIT = PLAYBOOKS_LIMIT * 50

/**
 * Every playbook, `PLAYBOOKS_LIMIT` to a page (LB-569). The first page states how many there
 * are in all, and the rest are read to that total, as the clause counts are, so the list is not
 * cut at the first page. `hasMore` is true only past `PLAYBOOK_READ_LIMIT`, or when the first
 * page states no total, so a list can say it could not read them all.
 */
export function useAllPlaybooks() {
  // newest change first, then the record id, so a page never repeats or skips a row
  const sort = useMemo(
    () => [
      { field: 'properties.updated_at', order: 'DESC' as const },
      { field: 'id', order: 'ASC' as const },
    ],
    [],
  )
  const first = useData<PlaybookRow[]>('playbook-counts', 'storage', {
    object: ENTITY.playbook,
    sort,
    limit: PLAYBOOKS_LIMIT,
  })
  const offsets = useMemo(
    () => restOffsets(first.total, first.hasMore === true, PLAYBOOKS_LIMIT, PLAYBOOK_READ_LIMIT),
    [first.total, first.hasMore],
  )
  const rest = useStorageChunks<PlaybookRow>({ object: ENTITY.playbook, sort }, offsets, PLAYBOOKS_LIMIT)
  const playbooks = useMemo(() => {
    // a row an edit moved across two pages while they were read is kept once
    const seen = new Set<string>()
    return [...(first.data ?? []), ...(rest.rows ?? [])].filter((p) => !seen.has(p.id) && Boolean(seen.add(p.id)))
  }, [first.data, rest.rows])
  return {
    playbooks,
    loading: first.loading || rest.loading,
    error: first.error ?? rest.error,
    hasMore: first.hasMore === true && (first.total === undefined || first.total > PLAYBOOK_READ_LIMIT),
  }
}

/** One playbook, by its key. `object: ''` leaves the query disabled with no key. */
export function usePlaybook(playbookKey: string | undefined) {
  const where = useMemo(
    () => (playbookKey ? [eq('properties.playbook_key', playbookKey)] : []),
    [playbookKey],
  )
  const { data, loading, error, refetch } = useData<PlaybookRow[]>('playbook', 'storage', {
    object: playbookKey ? ENTITY.playbook : '',
    where,
    limit: 1,
  })
  /**
   * The row as it is stored NOW, read again rather than taken from the last render. A write
   * that replaces the whole properties map (every playbook update does) must start from this
   * after anything else has written the row — the editor's save, an automation — or it puts
   * the older values back.
   */
  const reread = useCallback(async (): Promise<PlaybookRow | undefined> => {
    const result = await (refetch as unknown as () => Promise<{ data?: unknown }>)()
    return result?.data ? extractPage<PlaybookRow>(result.data).records[0] : undefined
  }, [refetch])
  return { playbook: data?.[0], loading, error, reread }
}

/**
 * The playbooks holding one link name — none, or the one the link opens. More than one is
 * the store disagreeing with itself; the caller treats the first as the answer.
 * `object: ''` leaves the query disabled with no name.
 */
export function usePlaybookByUniqueName(uniqueName: string | undefined) {
  const name = (uniqueName ?? '').trim()
  const where = useMemo(() => (name ? [eq('properties.unique_name', name)] : []), [name])
  const { data, loading, error, refetch } = useData<PlaybookRow[]>('playbook-by-link', 'storage', {
    object: name ? ENTITY.playbook : '',
    where,
    limit: 2,
  })
  // Two rows can hold one name: nothing on the store stops it, so a link opens the live one
  // when there is a choice, and Publish reads the holders again after it writes (`reread`).
  const rows = data ?? []
  const playbook = rows.find((r) => r.status === 'live') ?? rows[0]
  /** Every row holding the name as it is stored now. */
  const reread = useCallback(async (): Promise<PlaybookRow[]> => {
    const result = await (refetch as unknown as () => Promise<{ data?: unknown }>)()
    return result?.data ? extractPage<PlaybookRow>(result.data).records : []
  }, [refetch])
  return { playbook, loading: Boolean(name) && loading, error, reread }
}

/** A playbook's clauses, in reading order: section, then clause. */
export function usePlaybookClauses(playbookKey: string | undefined) {
  const where = useMemo(
    () => (playbookKey ? [eq('properties.playbook', playbookKey)] : []),
    [playbookKey],
  )
  const { data, loading, error } = useData<PlaybookClauseRow[]>('playbook-clauses', 'storage', {
    object: playbookKey ? ENTITY.playbookClause : '',
    where,
    sort: [
      { field: 'properties.section_order', order: 'ASC' },
      { field: 'properties.clause_order', order: 'ASC' },
      { field: 'id', order: 'ASC' },
    ],
    limit: CLAUSES_LIMIT,
  })
  return { clauses: data ?? [], loading, error }
}

/** The most clause rows the clause counts read, page after page, before they say they were cut. */
export const CLAUSE_COUNT_LIMIT = CLAUSES_LIMIT * 20

/**
 * How many clauses each of these playbooks has.
 *
 * The list shows a Clauses count per row, and a read per row would be 20
 * requests for 20 playbooks. `IN` is the one operator whose `value` is an array,
 * so every visible playbook's clauses come back together and are counted here.
 * The first page states how many clause rows there are in all, and the rest are
 * read page by page to that total (LB-568): a list with more than one page of
 * clauses still counts every one. Only past `CLAUSE_COUNT_LIMIT` rows, or when
 * the first page states no total, is the count cut, and `complete` says so.
 */
export function usePlaybookClauseCounts(playbookKeys: string[]) {
  const key = playbookKeys.join(',')
  const where = useMemo<LeafFilter[]>(
    () =>
      playbookKeys.length > 0
        ? [{ property: 'properties.playbook', filter: { operator: 'IN', value: playbookKeys } }]
        : [],
    // the joined keys are the real identity; the array is rebuilt every render
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [key],
  )
  const object = playbookKeys.length > 0 ? ENTITY.playbookClause : ''
  // a fixed order, so no row moves between two pages while they are read
  const sort = useMemo(() => [{ field: 'id', order: 'ASC' as const }], [])
  const first = useData<PlaybookClauseRow[]>('playbook-clause-counts', 'storage', {
    object,
    where,
    sort,
    limit: CLAUSES_LIMIT,
  })
  const offsets = useMemo(() => restOffsets(first.total, first.hasMore === true), [first.total, first.hasMore])
  const rest = useStorageChunks<PlaybookClauseRow>({ object, where, sort }, offsets, CLAUSES_LIMIT)
  const counts = useMemo(() => {
    const by = new Map<string, number>()
    for (const clause of [...(first.data ?? []), ...(rest.rows ?? [])]) {
      if (!clause.playbook) continue
      by.set(clause.playbook, (by.get(clause.playbook) ?? 0) + 1)
    }
    return by
  }, [first.data, rest.rows])
  const cut = first.hasMore === true && (first.total === undefined || first.total > CLAUSE_COUNT_LIMIT)
  return {
    counts,
    complete: !cut,
    loading: first.loading || rest.loading,
    error: first.error ?? rest.error,
  }
}

/** The most version rows the published-clause read reads, page after page, before it says it was cut. */
export const VERSION_COUNT_LIMIT = VERSIONS_LIMIT * 20

/**
 * The version rows of these playbooks, grouped by playbook key.
 *
 * The list's Clauses figure for a row that is not the reader's own counts the clauses of the
 * published version — the version that reader may open, and the one the Version cell names — so
 * that figure needs those versions' saved text (obj-lb-playbook.r.the-list-figures, LB-1277). As
 * with the clause counts, one `IN` read covers every listed playbook, and the rest are read page by
 * page to the total the first page states, so a playbook with a long history is still counted.
 * `complete` is false only past `VERSION_COUNT_LIMIT` rows, or when the first page states no total.
 */
export function usePlaybookPublishedVersions(playbookKeys: string[]) {
  const key = playbookKeys.join(',')
  const where = useMemo<LeafFilter[]>(
    () =>
      playbookKeys.length > 0
        ? [{ property: 'properties.playbook', filter: { operator: 'IN', value: playbookKeys } }]
        : [],
    // the joined keys are the real identity; the array is rebuilt every render
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [key],
  )
  const object = playbookKeys.length > 0 ? ENTITY.playbookVersion : ''
  // a fixed order, so no row moves between two pages while they are read
  const sort = useMemo(() => [{ field: 'id', order: 'ASC' as const }], [])
  const first = useData<PlaybookVersionRow[]>('playbook-published-versions', 'storage', {
    object,
    where,
    sort,
    limit: VERSIONS_LIMIT,
  })
  const offsets = useMemo(
    () => restOffsets(first.total, first.hasMore === true, VERSIONS_LIMIT, VERSION_COUNT_LIMIT),
    [first.total, first.hasMore],
  )
  const rest = useStorageChunks<PlaybookVersionRow>({ object, where, sort }, offsets, VERSIONS_LIMIT)
  const versions = useMemo(() => {
    const by = new Map<string, PlaybookVersionRow[]>()
    for (const version of [...(first.data ?? []), ...(rest.rows ?? [])]) {
      if (!version.playbook) continue
      by.set(version.playbook, [...(by.get(version.playbook) ?? []), version])
    }
    return by
  }, [first.data, rest.rows])
  const cut = first.hasMore === true && (first.total === undefined || first.total > VERSION_COUNT_LIMIT)
  return {
    versions,
    complete: !cut,
    loading: first.loading || rest.loading,
    error: first.error ?? rest.error,
  }
}

/**
 * The offsets of the pages still to read after the first, from the total the first page
 * stated. None when the first page held them all, or when there is no total to read to.
 * The clause pages by default; the playbook list passes its own page size and limit.
 */
export function restOffsets(
  total: number | undefined,
  hasMore: boolean,
  page = CLAUSES_LIMIT,
  max = CLAUSE_COUNT_LIMIT,
): number[] {
  if (!hasMore || total === undefined || total > max) return []
  const offsets: number[] = []
  for (let offset = page; offset < total; offset += page) offsets.push(offset)
  return offsets
}

/** A playbook's history, oldest first — v1 is index 0, as the version menu reads it. */
export function usePlaybookVersions(playbookKey: string | undefined) {
  const where = useMemo(
    () => (playbookKey ? [eq('properties.playbook', playbookKey)] : []),
    [playbookKey],
  )
  const { data, loading, error } = useData<PlaybookVersionRow[]>('playbook-versions', 'storage', {
    object: playbookKey ? ENTITY.playbookVersion : '',
    where,
    sort: [{ field: 'properties.number', order: 'ASC' }],
    limit: VERSIONS_LIMIT,
  })
  return { versions: data ?? [], loading, error }
}

// ─── Writes ──────────────────────────────────────────────────────────────────
//
// A playbook is made, renamed, described and its clauses and sections written ONLY through
// automations that check the person (obj-lb-playbook.r.every-write-checks-the-editor):
// `useCreatePlaybookDraft` and `usePlaybookEdit` in ./playbookActions. No hook here creates,
// changes or deletes a clause row. Since LB-765, that automation also covers who may view a
// published playbook and its link name (`set_audience`, `set_link_name`, the Publish and
// Share dialogs) and the link to the agent's own playbook (`set_source_eb`, the chat's
// import): no hook in this file writes a playbook row straight from the browser any more.

/** The fields of a playbook a person can change in one write. The record id is never one. */
export type PlaybookEdits = Partial<Omit<PlaybookRow, 'id' | 'playbook_key'>>

/**
 * A playbook write's payload: the row AS STORED NOW, with only the edited fields laid on it
 * (obj-lb-playbook.r.a-write-changes-only-what-was-edited). An update replaces the whole
 * properties map, so every field the person did not touch has to ride along from `stored` —
 * and `stored` must be a fresh read, or a status, version, audience or link name written
 * since (a publish in another tab) is put back.
 */
export function playbookWriteOf(stored: PlaybookRow, edits: PlaybookEdits): Record<string, unknown> {
  return { ...toPayload(stored), ...edits }
}

/**
 * The name and the description as edited since `was`: a field left alone is not in the
 * answer, so a write built from it keeps whatever the row holds for it now.
 */
export function playbookTextEdits(
  was: { name?: string; description?: string },
  now: { name?: string; description?: string },
): PlaybookEdits {
  return {
    ...(now.name !== was.name ? { name: now.name } : {}),
    ...(now.description !== was.description ? { description: now.description } : {}),
  }
}

// ─── Keys ────────────────────────────────────────────────────────────────────

const token = () => Math.random().toString(36).slice(2, 8)

/** A new playbook's key, in the shape the object's own help asks for. */
export const newPlaybookKey = () => `playbook-${token()}`

/** A new clause's key: the object forms it `<playbook_key>-<clause id>`. */
export const newClauseKey = (playbookKey: string) => `${playbookKey}-${token()}`
