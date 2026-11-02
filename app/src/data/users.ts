// Platform users by id — the names a screen shows for a row's `ownerUserId` and
// `lastModifiedBy`.
//
// A playbook's owner is whoever was signed in when it was created, and its last editor is
// whoever saved it last. The platform stamps both on every row (see `flattenRecord` in
// `@/data/bindings`), so nothing of the app's own is stored for either and no member
// record is involved. What the row holds is a user id; this turns it into a name, the way
// the enterprise chat's Playbooks page does, with the platform's USER lookup.
//
// TWO READS, BECAUSE NEITHER ANSWERS FOR EVERYONE. The ids are read first with a query
// (`id IN …`): it answers for the users of this app, and a by-key read has been seen to put
// other users of the app under `inaccessibleObjects`. But the query searches only this app's
// users, so a builder account that wrote a row from outside the app (a seed, Sujal's test
// playbook) never comes back from it — seen on orbit on 2026-11-02, `id IN` for seven owners
// answered three, all with this app's `applicationId`. The ids the query did not answer are
// then read by key, which does answer for those accounts (the same day, all seven).
//
// `-1` is the platform itself, and an id neither read answers is still nobody this app can
// name: `userLabel` says "Unknown user" for those rather than printing a number.

import { useMemo } from 'react'
import { useInfiniteQuery, useQuery } from '@tanstack/react-query'

const API_BASE = import.meta.env.VITE_ENTITY_API_BASE || ''
const FETCH_CREDENTIALS: RequestCredentials = API_BASE ? 'include' : 'same-origin'

/** Ids the platform uses to mean "nobody" — never worth a lookup. */
const NOT_A_USER = new Set(['', '0', '-1'])

export const UNKNOWN_USER = 'Unknown user'

/** The ids worth asking for: real, distinct and in a stable order (it is the query key). */
export function userIdsToLookUp(ids: readonly (string | number | null | undefined)[]): string[] {
  const out = new Set<string>()
  for (const id of ids) {
    // a stamp like ownerUserId arrives as a number; read every id as text
    const v = (id == null ? '' : String(id)).trim()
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

/** The name for one id, or "Unknown user" when the platform would not say. */
export function userLabel(names: ReadonlyMap<string, string>, id: string | number | null | undefined): string {
  const v = (id == null ? '' : String(id)).trim()
  return names.get(v) ?? UNKNOWN_USER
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

/** One page of the query read: the users of this app among these ids. */
export const userQueryRequest = (ids: readonly string[]) => ({
  type: 'ByQuery',
  lookupType: 'USER',
  filter: { field: 'id', op: 'IN', values: ids },
  page: { limit: ids.length, offset: 0 },
})

/** One page of the by-key read: the ids the query did not answer, a builder account among them. */
export const userKeysRequest = (ids: readonly string[]) => ({ type: 'ByKeys', lookupType: 'USER', keys: ids })

async function lookUpPage(request: object): Promise<unknown> {
  const response = await fetch(`${API_BASE}/api/lookup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: FETCH_CREDENTIALS,
    body: JSON.stringify(request),
  })
  if (!response.ok) throw new Error('Could not read the names of these users.')
  return response.json()
}

/** Names and emails for these ids: the query first, then by key for the ids it did not answer. */
export async function lookUpUsers(ids: string[]): Promise<{ names: Map<string, string>; emails: Map<string, string>; partial: boolean }> {
  const names = new Map<string, string>()
  const emails = new Map<string, string>()
  const take = (answer: unknown) => {
    for (const [id, name] of userNamesOf(answer)) if (!names.has(id)) names.set(id, name)
    for (const [id, email] of userEmailsOf(answer)) if (!emails.has(id)) emails.set(id, email)
  }
  const answers = await Promise.allSettled(lookupPages(ids).map((page) => lookUpPage(userQueryRequest(page))))
  const read = answers.flatMap((a) => (a.status === 'fulfilled' ? [a.value] : []))
  read.forEach(take)
  // the ids a query page answered without a name, and those a refused page asked for, alike
  const unanswered = ids.filter((id) => !names.has(id))
  const byKey = unanswered.length ? await Promise.allSettled(lookupPages(unanswered).map((page) => lookUpPage(userKeysRequest(page)))) : []
  const keyed = byKey.flatMap((a) => (a.status === 'fulfilled' ? [a.value] : []))
  keyed.forEach(take)
  // every read refused: say so; a page or two refused costs only their names
  if (!read.length && !keyed.length) throw new Error('Could not read the names of these users.')
  // partial only while a refused read still leaves somebody nameless: those are worth asking again
  const refused = read.length < answers.length || keyed.length < byKey.length
  return { names, emails, partial: refused && ids.some((id) => !names.has(id)) }
}

/** A partial answer (a page refused) is stale at once and read again shortly, so the people on
 *  that page are not 'Unknown user' for the whole five minutes. */
const PARTIAL_RETRY_MS = 15_000

/** How many times a partial answer is asked again before it is left as it is: a read refused
 *  for good (a tenant that answers 4xx) must not cost two lookups every 15 s while a list is open. */
export const PARTIAL_RETRIES = 4

/** Ask again in 15 s while the answer is partial, at most `PARTIAL_RETRIES` times. */
export const partialRetryIn = (partial: boolean | undefined, reads: number) =>
  partial && reads <= PARTIAL_RETRIES ? PARTIAL_RETRY_MS : false

const NO_ONE = new Map<string, string>()

/** Names (and emails) for these user ids, in one read. Empty maps while it loads or when it fails. */
export function useUserNames(ids: readonly (string | undefined)[]) {
  const wanted = userIdsToLookUp(ids)
  const key = wanted.join(',')
  const { data, isLoading, error } = useQuery({
    queryKey: ['platform-users', key],
    queryFn: () => lookUpUsers(wanted),
    enabled: wanted.length > 0,
    staleTime: (q) => (q.state.data?.partial ? 0 : 5 * 60_000),
    refetchInterval: (q) => partialRetryIn(q.state.data?.partial, q.state.dataUpdateCount),
  })
  const names = data?.names ?? NO_ONE
  const emails = data?.emails ?? NO_ONE
  return { names, emails, loading: isLoading && wanted.length > 0, error }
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
        headers: { 'Content-Type': 'application/json' },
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
