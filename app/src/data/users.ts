// Platform users by id — the names a screen shows for a row's `ownerUserId` and
// `lastModifiedBy`.
//
// A playbook's owner is whoever was signed in when it was created, and its last editor is
// whoever saved it last. The platform stamps both on every row (see `flattenRecord` in
// `@/data/bindings`), so nothing of the app's own is stored for either and no member
// record is involved. What the row holds is a user id; this turns it into a name, the way
// the enterprise chat's Playbooks page does, with the platform's USER lookup.
//
// NOT EVERY ID RESOLVES. The lookup answers for the users of this app; a person who is gone,
// a builder account that wrote a row from outside the app (a seed, a test run), and `-1` (the
// platform itself) are simply absent from its answer, and the app cannot tell them apart.
// `personLabel` says what a screen shows for each id (conv.deleted-link.r.a-person-with-no-name-
// reads-unknown-user and conv.deleted-link.r.a-name-still-loading-shows-no-name,
// dec.2026-11-03.a-person-with-no-name-reads-unknown-user):
//   * the name, when the lookup gave one;
//   * no words at all while the names load;
//   * else "Unknown user", whoever it is — gone, a builder account, or a failed read. Never a number.
//
// The ids are read with a query (`id IN …`), not by key: a by-key read answers only for the
// signed-in user and puts every other user of the app under `inaccessibleObjects`, so the
// people a playbook is shared with — and the owner of anyone else's row — came back nameless.

import { useMemo } from 'react'
import { useInfiniteQuery, useQuery } from '@tanstack/react-query'
import { appHeaders } from './appHeaders'

const API_BASE = import.meta.env.VITE_ENTITY_API_BASE || ''
const FETCH_CREDENTIALS: RequestCredentials = API_BASE ? 'include' : 'same-origin'

/** Ids the platform uses to mean "nobody" — never worth a lookup. */
const NOT_A_USER = new Set(['', '0', '-1'])

/** What a screen shows for a person the users lookup gives no name, whoever they are. */
export const UNKNOWN_USER = 'Unknown user'

/** One users lookup as a screen reads it: who it named, and whether it is still out. */
export interface UserLookup {
  names: ReadonlyMap<string, string>
  loading: boolean
}

function idText(id: string | number | null | undefined): string {
  return (id == null ? '' : String(id)).trim()
}

/**
 * The words a screen shows for one person id: the name; else a label stored beside the id (a
 * version's `by_label`), unless it is the "Unknown user" placeholder the automations write; else
 * nothing while the names load; else "Unknown user". Never the raw id.
 */
export function personLabel(lookup: UserLookup, id: string | number | null | undefined, stored?: string | null): string {
  const v = idText(id)
  const name = lookup.names.get(v)
  if (name) return name
  const label = stored?.trim()
  if (label && label !== UNKNOWN_USER) return label
  if (lookup.loading && !NOT_A_USER.has(v)) return ''
  return UNKNOWN_USER
}

/** The ids worth asking for: real, distinct and in a stable order (it is the query key). */
export function userIdsToLookUp(ids: readonly (string | number | null | undefined)[]): string[] {
  const out = new Set<string>()
  for (const id of ids) {
    // a stamp like ownerUserId arrives as a number; read every id as text
    const v = idText(id)
    if (!NOT_A_USER.has(v)) out.add(v)
  }
  return [...out].sort()
}

/** The users in a lookup answer, by id: a by-key answer maps them, a query answer lists them. */
function lookedUp(answer: unknown): [string, unknown][] {
  const objects = (answer as { response?: { objects?: unknown } } | undefined)?.response?.objects
  if (!objects || typeof objects !== 'object') return []
  if (Array.isArray(objects)) {
    return objects.flatMap((row) => {
      const id = (row as { id?: unknown } | undefined)?.id
      return typeof id === 'string' || typeof id === 'number' ? [[String(id), row] as [string, unknown]] : []
    })
  }
  return Object.entries(objects as Record<string, unknown>)
}

/** `/api/lookup`'s answer, as id → name. Ids it could not read are simply absent. */
export function userNamesOf(answer: unknown): Map<string, string> {
  const names = new Map<string, string>()
  for (const [id, row] of lookedUp(answer)) {
    const user = row as { name?: unknown; username?: unknown; contactDetails?: { email?: unknown } } | undefined
    const name = [user?.name, user?.username, user?.contactDetails?.email]
      .map((v) => (typeof v === 'string' ? v.trim() : ''))
      .find(Boolean)
    if (name) names.set(id, name)
  }
  return names
}

/**
 * `/api/lookup`'s answer, as id → the line under a person's name: their email, else their
 * username, as the enterprise chat's share list and people picker both show it.
 */
export function userEmailsOf(answer: unknown): Map<string, string> {
  const emails = new Map<string, string>()
  for (const [id, row] of lookedUp(answer)) {
    const r = row as { contactDetails?: { email?: unknown }; username?: unknown } | undefined
    const line = [r?.contactDetails?.email, r?.username].find((v): v is string => typeof v === 'string' && !!v.trim())
    if (line) emails.set(id, line.trim())
  }
  return emails
}

/** How many ids one lookup asks for: a long list is read a page at a time, so one refused
 *  or capped page costs only its own names. */
export const USER_LOOKUP_PAGE = 100

/** The ids, a page of them at a time. */
export function lookupPages(ids: readonly string[], size = USER_LOOKUP_PAGE): string[][] {
  const pages: string[][] = []
  for (let i = 0; i < ids.length; i += size) pages.push(ids.slice(i, i + size))
  return pages
}

async function lookUpPage(ids: string[]): Promise<unknown> {
  const response = await fetch(`${API_BASE}/api/lookup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: FETCH_CREDENTIALS,
    body: JSON.stringify({ type: 'ByQuery', lookupType: 'USER', filter: { field: 'id', op: 'IN', values: ids }, page: { limit: ids.length, offset: 0 } }),
  })
  if (!response.ok) throw new Error('Could not read the names of these users.')
  return response.json()
}

async function lookUpUsers(
  ids: string[],
): Promise<{ names: Map<string, string>; emails: Map<string, string>; partial: boolean }> {
  const pages = lookupPages(ids)
  const answers = await Promise.allSettled(pages.map(lookUpPage))
  const read = answers.flatMap((a) => (a.status === 'fulfilled' ? [a.value] : []))
  // every page refused: say so; a page or two refused costs only their names
  if (!read.length) throw new Error('Could not read the names of these users.')
  const names = new Map<string, string>()
  const emails = new Map<string, string>()
  for (const answer of read) {
    for (const [id, name] of userNamesOf(answer)) names.set(id, name)
    for (const [id, email] of userEmailsOf(answer)) emails.set(id, email)
  }
  return { names, emails, partial: read.length < answers.length }
}

/** A partial answer (a page refused) is stale at once and read again shortly, so the people on
 *  that page are not 'Unknown user' for the whole five minutes. */
const PARTIAL_RETRY_MS = 15_000

const NO_ONE = new Map<string, string>()

/**
 * Names (and emails) for these user ids, in one read. Empty maps while it loads or when it fails.
 * `lookup` is the same answer for `personLabel`, which shows no words while the names load.
 */
export function useUserNames(ids: readonly (string | undefined)[]) {
  const wanted = userIdsToLookUp(ids)
  const key = wanted.join(',')
  const { data, isLoading, error } = useQuery({
    queryKey: ['platform-users', key],
    queryFn: () => lookUpUsers(wanted),
    enabled: wanted.length > 0,
    staleTime: (q) => (q.state.data?.partial ? 0 : 5 * 60_000),
    refetchInterval: (q) => (q.state.data?.partial ? PARTIAL_RETRY_MS : false),
  })
  const names = data?.names ?? NO_ONE
  const emails = data?.emails ?? NO_ONE
  const loading = isLoading && wanted.length > 0
  const lookup = useMemo<UserLookup>(() => ({ names, loading }), [names, loading])
  return { names, emails, loading, error, lookup }
}

/** A platform user as the people picker shows one. */
export interface PlatformUser {
  id: string
  name: string
  email?: string
}

/** `/api/lookup`'s answer to a search: the users it found, in its order. */
export function usersOf(answer: unknown): PlatformUser[] {
  const objects = (answer as { response?: { objects?: unknown } } | undefined)?.response?.objects
  const rows = Array.isArray(objects) ? objects : objects && typeof objects === 'object' ? Object.values(objects) : []
  const out: PlatformUser[] = []
  for (const row of rows) {
    const u = row as { id?: unknown; name?: unknown; username?: unknown; contactDetails?: { email?: unknown } }
    const id = typeof u?.id === 'string' || typeof u?.id === 'number' ? String(u.id) : ''
    if (!id || NOT_A_USER.has(id)) continue
    const email = typeof u.contactDetails?.email === 'string' ? u.contactDetails.email : undefined
    const name = [u.name, u.username, email].map((v) => (typeof v === 'string' ? v.trim() : '')).find(Boolean)
    out.push({ id, name: name || id, ...(email ? { email } : {}) })
  }
  return out
}

/** How many people one page of the people search brings. */
export const USER_SEARCH_PAGE = 20

/**
 * The app's users that `query` finds, by name or email, for the Publish dialog's "Add people", a page at
 * a time: the list asks for the next page when it is scrolled to its end, as the enterprise
 * chat's picker does. The platform answers only for users of this app, which is who a
 * playbook can be shared with.
 */
export function useUserSearch(query: string, enabled = true) {
  const q = query.trim()
  const { data, isFetching, isPending, error, fetchNextPage, hasNextPage } = useInfiniteQuery({
    queryKey: ['platform-user-search', q],
    initialPageParam: 0,
    queryFn: async ({ pageParam }) => {
      const response = await fetch(`${API_BASE}/api/lookup`, {
        method: 'POST',
        // the app's id, so the platform answers for this app's users, not the whole tenant
        headers: { 'Content-Type': 'application/json', ...appHeaders() },
        credentials: FETCH_CREDENTIALS,
        body: JSON.stringify({
          type: 'ByQuery',
          lookupType: 'USER',
          // the platform's own text search, name and email alike, as the enterprise chat's
          // useUserSearch asks it (`query`), not a filter on the name alone
          query: q,
          page: { limit: USER_SEARCH_PAGE, offset: pageParam },
        }),
      })
      if (!response.ok) throw new Error('Could not search for people.')
      const answer = await response.json()
      // the page is judged by the rows the platform sent, not by the people kept from them:
      // a system user dropped by `usersOf` must not make a full page read as the last
      const objects = (answer as { response?: { objects?: unknown } } | undefined)?.response?.objects
      const sent = Array.isArray(objects) ? objects.length : objects && typeof objects === 'object' ? Object.keys(objects).length : 0
      return { users: usersOf(answer), sent }
    },
    // a full page may have more behind it; a short one is the end
    getNextPageParam: (last, pages) => (last.sent < USER_SEARCH_PAGE ? undefined : pages.length * USER_SEARCH_PAGE),
    enabled,
    staleTime: 60_000,
  })
  const users = useMemo(() => {
    const seen = new Set<string>()
    return (data?.pages ?? []).flatMap((p) => p.users).filter((u) => !seen.has(u.id) && !!seen.add(u.id))
  }, [data])
  return {
    users,
    // pending covers a new query's first page, before anything has come back
    searching: enabled && (isFetching || isPending),
    error,
    fetchNextPage: () => {
      if (hasNextPage && !isFetching) void fetchNextPage()
    },
  }
}

// ── THE SHARE DIALOG'S PEOPLE PICKER ──
//
// The enterprise chat's "Invite people" field, as its Share Chat dialog sends it (seen live on
// ChargePoint, 2026-10-31, and `www` carbon `UsersSelectWidget/hooks/useUserAndGroups.ts`): the
// platform's own search (`query`), everyone but the person looking (`NOT_IN` their id), 30 a
// page, with the total. It opens on a click with no words typed, so the first page is the
// app's people in the platform's order. Teams are not offered: the chat's dialog is users-only.

/** How many people one page of the share picker brings — the enterprise chat's 30. */
export const PEOPLE_PICKER_PAGE = 30

/** One page of the share picker's search, exactly as the enterprise chat asks for it. */
export function peoplePickerRequest(input: { query: string; excludeIds: readonly string[]; offset: number }) {
  const excluded = input.excludeIds.filter((id) => id && !NOT_A_USER.has(id))
  return {
    type: 'ByQuery',
    lookupType: 'USER',
    query: input.query.trim(),
    name: 'users',
    includeTotalHits: true,
    options: {},
    ...(excluded.length ? { filter: { op: 'NOT_IN', field: 'id', values: excluded } } : {}),
    page: { limit: PEOPLE_PICKER_PAGE, offset: input.offset },
  }
}

/** A person as the share picker lists one: the name, and under it their email, else their username. */
export interface PickerPerson {
  id: string
  name: string
  subtitle?: string
}

/** One page of the picker's answer: its people in order, whether more wait, and how many sent. */
export function pickerPageOf(answer: unknown): { people: PickerPerson[]; hasMore: boolean; sent: number } {
  const response = (answer as { response?: { objects?: unknown; hasMore?: unknown } } | undefined)?.response
  const objects = response?.objects
  const rows = Array.isArray(objects) ? objects : objects && typeof objects === 'object' ? Object.values(objects) : []
  const people: PickerPerson[] = []
  for (const row of rows) {
    const u = row as { id?: unknown; name?: unknown; username?: unknown; contactDetails?: { email?: unknown } }
    const id = typeof u?.id === 'string' || typeof u?.id === 'number' ? String(u.id) : ''
    if (!id || NOT_A_USER.has(id)) continue
    const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '')
    // the chat's `getUserSubtitle`: the email when there is one, else the username
    const subtitle = str(u.contactDetails?.email) || str(u.username) || undefined
    people.push({ id, name: str(u.name) || subtitle || id, ...(subtitle ? { subtitle } : {}) })
  }
  return { people, hasMore: response?.hasMore === true, sent: rows.length }
}

/**
 * The share picker's list for `query`, a page at a time; the next page is asked for when the
 * list is scrolled to its end. `enabled` is the list being open — nothing is fetched before.
 */
export function usePeoplePicker(query: string, excludeIds: readonly string[], enabled: boolean) {
  const q = query.trim()
  const exclude = [...excludeIds].sort()
  const { data, isFetching, isPending, error, fetchNextPage, hasNextPage } = useInfiniteQuery({
    queryKey: ['platform-people-picker', q, exclude.join(',')],
    initialPageParam: 0,
    queryFn: async ({ pageParam }) => {
      const response = await fetch(`${API_BASE}/api/lookup?ByQuery=USER`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: FETCH_CREDENTIALS,
        body: JSON.stringify(peoplePickerRequest({ query: q, excludeIds: exclude, offset: pageParam })),
      })
      if (!response.ok) throw new Error('Could not search for people.')
      return pickerPageOf(await response.json())
    },
    getNextPageParam: (last, pages) =>
      last.hasMore || last.sent >= PEOPLE_PICKER_PAGE ? pages.length * PEOPLE_PICKER_PAGE : undefined,
    enabled,
    staleTime: 60_000,
  })
  const people = useMemo(() => {
    const seen = new Set<string>()
    return (data?.pages ?? []).flatMap((p) => p.people).filter((u) => !seen.has(u.id) && !!seen.add(u.id))
  }, [data])
  return {
    people,
    // the first page of a new query, before anything has come back
    loading: enabled && isPending,
    error,
    fetchNextPage: () => {
      if (hasNextPage && !isFetching) void fetchNextPage()
    },
  }
}
