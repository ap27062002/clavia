// What @ in the chat box can tag, and the lists the @ menu and the Source picker draw from it
// (chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out). People are the
// chat's own, read as the share dialog reads them; every resource kind is read through
// `LB | Tag Source Search` (data/tagSourceSearch.ts), as the signed-in person, newest first.
// Agents, Skills and Projects are never listed; each has its own way in.
//
// A heading fills only from that kind's real read, never from sample data
// (dec.2026-11-29.the-at-menu-lists-every-source-kind-that-has-items-and-only-playbooks-fill-today),
// and a read that fails says so with its reason, never "Nothing matches." (k.a-read-fails).
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

import { failureMessage } from '@/data/callable'
import { peopleGrants, useCaseAccess, useChatRoleMappings } from '@/data/chatShare'
import type { ReferenceMention } from '@/data/composerAttachments'
import { type FailedKind, type SearchItem, type SearchKind, type TagSearchAnswer, useTagSourceSearch } from '@/data/tagSourceSearch'
import { useUserNames } from '@/data/users'

export type TagKind = 'web' | 'playbook' | 'template' | 'review-table' | 'artifact'

export interface TagItem {
  id: string
  kind: 'person' | TagKind
  label: string
  sub?: string
}

export interface TagKindList {
  kind: TagKind
  label: string
  items: TagItem[]
  /** how many of this kind the person may tag, matching what was asked; at least `items.length` */
  total: number
}

/**
 * The resource kinds @ and Add context list, in tab order, with the heading and the one-word name
 * each wears. Web is not one of them: the chat input prototype (prototype/chat-input-v1, LB-1562)
 * offers Web search only as a tool in the Add menu, never in the @ menu or the sources window, so
 * the PM's "Tabs: All, Web, …" (feat.chat-composer.scope.source-picker) is overruled here on
 * Harshal's ask to match the prototype.
 */
export const TAG_KINDS: readonly { kind: TagKind; label: string; one: string }[] = [
  { kind: 'playbook', label: 'Playbooks', one: 'Playbook' },
  { kind: 'template', label: 'Templates', one: 'Template' },
  { kind: 'review-table', label: 'Review tables', one: 'Review table' },
  { kind: 'artifact', label: 'Artifacts', one: 'Artifact' },
]

export const PEOPLE_HEADING = 'People'

/** The kind's one-word name, as a flat search row shows it on the right. */
export const kindName = (kind: TagItem['kind']): string =>
  kind === 'person' ? 'Person' : (TAG_KINDS.find((k) => k.kind === kind)?.one ?? '')

// ─── Pure lists ──────────────────────────────────────────────────────────────

const norm = (s: string) => s.trim().toLowerCase()

/** Does the item match what was typed? Name and sub line, any case; nothing typed matches all. */
export function matchesQuery(item: TagItem, query: string): boolean {
  const q = norm(query)
  if (!q) return true
  return `${item.label} ${item.sub ?? ''}`.toLowerCase().includes(q)
}

export interface TagSection {
  kind: 'person' | TagKind
  label: string
  items: TagItem[]
}

/** How many of each kind the @ menu shows under its heading. */
export const MENU_PER_KIND = 2
/** How many of each kind the Source picker's All tab shows: the three most recent (Harshal, 2026-11-30). */
export const ALL_PER_KIND = 3

/**
 * The @ menu: the people in this thread first, then two of each kind under its heading, all
 * narrowed by what was typed after the @; a heading with nothing left under it is dropped
 * (chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out).
 */
export function tagMenu(people: readonly TagItem[], kinds: readonly TagKindList[], query: string): TagSection[] {
  const out: TagSection[] = []
  const who = people.filter((p) => matchesQuery(p, query))
  if (who.length) out.push({ kind: 'person', label: PEOPLE_HEADING, items: who })
  for (const k of kinds) {
    const items = k.items.filter((i) => matchesQuery(i, query)).slice(0, MENU_PER_KIND)
    if (items.length) out.push({ kind: k.kind, label: k.label, items })
  }
  return out
}

export type SourceTab = 'all' | TagKind

export type SourceList =
  /** the All tab with nothing typed: a few of each kind under its heading */
  | { mode: 'sections'; sections: TagSection[] }
  /** one tab's full list, or a search across every kind (`showKind`: the kind on the right) */
  | { mode: 'flat'; items: TagItem[]; showKind: boolean }

/**
 * The Source picker's list. A search returns one flat list with the kind on the right, across
 * every kind on All and within the open tab's kind otherwise, as the prototype's openSources does;
 * with nothing typed, All shows three of each kind under headings and a kind's tab shows all of it.
 */
export function sourceList(kinds: readonly TagKindList[], tab: SourceTab, query: string): SourceList {
  if (norm(query)) {
    const within = tab === 'all' ? kinds : kinds.filter((k) => k.kind === tab)
    return { mode: 'flat', items: within.flatMap((k) => k.items.filter((i) => matchesQuery(i, query))), showKind: true }
  }
  if (tab === 'all') {
    return {
      mode: 'sections',
      sections: kinds.filter((k) => k.items.length).map((k) => ({ kind: k.kind, label: k.label, items: k.items.slice(0, ALL_PER_KIND) })),
    }
  }
  return { mode: 'flat', items: kinds.find((k) => k.kind === tab)?.items ?? [], showKind: false }
}

/** The rows a list draws, in order, for arrow keys to walk. */
export const listRows = (list: SourceList): TagItem[] => (list.mode === 'flat' ? list.items : list.sections.flatMap((s) => s.items))

/** The picker's confirm button, in the prototype's words: disabled at none, and counting from two. */
export function sourceConfirmLabel(n: number): string {
  return n > 1 ? `Add ${n} to chat` : 'Add to chat'
}

/** The footer's line left of the buttons: how many are picked, and nothing while none is. */
export function sourceSummary(n: number): string {
  return n > 0 ? `${n} selected` : ''
}

/** A person's row: their name, else their email, else nothing (no made-up name). */
export function personItem(id: string, names: ReadonlyMap<string, string>, emails: ReadonlyMap<string, string>): TagItem | undefined {
  const name = names.get(id)?.trim()
  const email = emails.get(id)?.trim()
  const label = name || email
  if (!label) return undefined
  return { id, kind: 'person', label, ...(name && email ? { sub: email } : {}) }
}

// ─── From the search's answer ────────────────────────────────────────────────

const KIND_OF: Record<SearchKind, TagKind> = { web: 'web', playbook: 'playbook', template: 'template', review_table: 'review-table', artifact: 'artifact' }
const SEARCH_KIND_OF: Record<TagKind, SearchKind> = { web: 'web', playbook: 'playbook', template: 'template', 'review-table': 'review_table', artifact: 'artifact' }
export const searchKindOf = (kind: TagKind): SearchKind => SEARCH_KIND_OF[kind]
export const kindLabel = (kind: TagKind): string => TAG_KINDS.find((k) => k.kind === kind)!.label

/** A row the search answered. A playbook's id is its `playbook_key`, the handle the app speaks. */
export function searchItem(item: SearchItem): TagItem {
  return { id: item.id, kind: KIND_OF[item.kind], label: item.name, ...(item.subtitle ? { sub: item.subtitle } : {}) }
}

/** The answer's groups as the kinds' lists, in tab order; a kind with nothing in it stays, with total 0. */
export function kindLists(answer: Pick<TagSearchAnswer, 'groups'>): TagKindList[] {
  return TAG_KINDS.flatMap((k) => {
    const g = answer.groups.find((x) => KIND_OF[x.kind] === k.kind)
    return g ? [{ kind: k.kind, label: k.label, items: g.items.map(searchItem), total: g.total }] : []
  })
}

/** One kind's next page appended to its list; a row already there is not drawn twice. */
export function appendPage(lists: readonly TagKindList[], page: readonly TagKindList[]): TagKindList[] {
  return lists.map((l) => {
    const more = page.find((p) => p.kind === l.kind)
    if (!more) return l
    const seen = new Set(l.items.map((i) => i.id))
    return { ...l, items: [...l.items, ...more.items.filter((i) => !seen.has(i.id))], total: Math.max(l.total, more.total) }
  })
}

/**
 * The lines a list shows when a read failed: each failed kind's own reason, or the whole call's.
 * `only` keeps the lines of one kind (a single tab).
 */
export function problemLines(failed: readonly FailedKind[], error: string | undefined, only?: TagKind): string[] {
  if (error) return [error]
  return failed.filter((f) => !only || KIND_OF[f.kind] === only).map((f) => f.message)
}

/**
 * What a send carries of the tagged resources, so the agent can read each one by its type and id
 * (`read_mentioned_item`). People and Web are not mentions: whom to notify is an open PM question,
 * and Web is a search, not a thing to read. Review tables have no store yet. `tagId` is the pill's
 * `kind:id`.
 */
export function tagMentions(tags: readonly { tagId?: string; label: string }[]): ReferenceMention[] {
  const TYPE: Partial<Record<TagItem['kind'], string>> = { playbook: 'PLAYBOOK', template: 'TEMPLATE', artifact: 'ARTIFACT' }
  const seen = new Set<string>()
  return tags.flatMap((t) => {
    const at = t.tagId?.indexOf(':') ?? -1
    if (!t.tagId || at <= 0) return []
    const type = TYPE[t.tagId.slice(0, at) as TagItem['kind']]
    const id = t.tagId.slice(at + 1)
    if (!type || !id || seen.has(t.tagId)) return []
    seen.add(t.tagId)
    return [{ type, id, metadata: { name: t.label } }]
  })
}

// ─── The reads ───────────────────────────────────────────────────────────────

/**
 * The thread's people. `caseId` undefined is a new chat (or a box with no conversation): nobody
 * else is on it yet. They are the chat's owner and everyone it is shared with by name; the share
 * lookup lists those only for a person who may share the chat (chatShare.ts, LB-912), so anyone
 * else sees the owner alone, and that lookup's refusal is not a failure.
 */
export function useTagPeople(caseId: string | undefined, enabled: boolean) {
  const chatId = enabled ? caseId : undefined
  const access = useCaseAccess(chatId)
  const grants = useChatRoleMappings(chatId ?? '')
  const ids = useMemo(() => {
    if (!chatId) return []
    const seen = new Set<string>()
    return [access.ownerId, ...peopleGrants(grants.mappings).map((g) => g.principalId)].filter(
      (id): id is string => !!id && !seen.has(id) && Boolean(seen.add(id)),
    )
  }, [chatId, access.ownerId, grants.mappings])
  const users = useUserNames(ids)
  const people = useMemo(
    () => ids.flatMap((id) => personItem(id, users.names, users.emails) ?? []),
    [ids, users.names, users.emails],
  )
  const loading = !!chatId && (access.loading || grants.loading || users.loading)
  const problem = chatId && (access.refused || users.error) ? 'The people in this chat could not be loaded.' : undefined
  return { people, loading, problem }
}

/** How long typing settles before the search goes, in ms. */
export const SEARCH_SETTLE_MS = 200

const NO_LISTS: TagKindList[] = []
const NO_FAILED: FailedKind[] = []

/**
 * One live search of the resource kinds. A new ask waits `settleMs` while typing goes on, and an
 * answer to an ask that has since changed is dropped, so a slow answer never paints over a newer
 * one. The last answer stays shown while the next is read. `loadMore` reads the next page of a
 * one-kind search.
 */
export function useSourceSearch({
  enabled,
  query = '',
  kinds,
  perKind,
  chatId,
  settleMs = 0,
}: {
  enabled: boolean
  query?: string
  kinds?: readonly TagKind[]
  perKind: number
  chatId?: string
  settleMs?: number
}) {
  const { search } = useTagSourceSearch()
  const [answer, setAnswer] = useState<{ lists: TagKindList[]; failed: FailedKind[]; cursor?: string; error?: string } | null>(null)
  const [pending, setPending] = useState(false)
  const [more, setMore] = useState(false)
  const turn = useRef(0)
  // no kinds named asks for every listed kind, so the search never reads Web
  const kindsKey = (kinds ?? TAG_KINDS.map((k) => k.kind)).join(',')
  const q = query.trim()
  const ask = useMemo(
    () => ({ query: q, kinds: kindsKey ? kindsKey.split(',').map((k) => searchKindOf(k as TagKind)) : undefined, perKind, chatId }),
    [q, kindsKey, perKind, chatId],
  )

  useEffect(() => {
    const mine = ++turn.current
    setMore(false)
    if (!enabled) {
      setPending(false)
      return
    }
    setPending(true)
    const t = setTimeout(() => {
      search(ask).then(
        (a) => mine === turn.current && setAnswer({ lists: kindLists(a), failed: a.failed, cursor: a.cursor }),
        (e: unknown) => mine === turn.current && setAnswer({ lists: NO_LISTS, failed: NO_FAILED, error: failureMessage(e, 'Sources could not be read.') }),
      ).finally(() => mine === turn.current && setPending(false))
    }, settleMs)
    return () => clearTimeout(t)
  }, [enabled, ask, search, settleMs])

  const cursor = answer?.cursor
  const loadMore = useCallback(() => {
    if (!cursor || more) return
    const mine = turn.current
    setMore(true)
    search({ ...ask, cursor }).then(
      (a) =>
        mine === turn.current &&
        setAnswer((now) => (now ? { lists: appendPage(now.lists, kindLists(a)), failed: a.failed, cursor: a.cursor } : now)),
      (e: unknown) => mine === turn.current && setAnswer((now) => (now ? { ...now, cursor: undefined, failed: [], error: failureMessage(e, 'More sources could not be read.') } : now)),
    ).finally(() => mine === turn.current && setMore(false))
  }, [ask, cursor, more, search])

  return {
    lists: answer?.lists ?? NO_LISTS,
    failed: answer?.failed ?? NO_FAILED,
    error: answer?.error,
    /** nothing answered yet for this ask, or the newest ask is still out */
    loading: enabled && pending,
    cursor,
    loadMore,
    loadingMore: more,
  }
}

/**
 * What the @ menu lists: the people in this thread, and two of each resource kind matching what
 * was typed after the @. `enabled` false reads nothing, so the box reads only once @ is typed or
 * Tag is pressed. `problems` are the reasons a list could not be read. `people` false is a menu
 * that lists no people (where an agent answers), so they are neither read nor reported.
 */
export function useTagSources(caseId: string | undefined, enabled = true, query = '', people = true) {
  const who = useTagPeople(caseId, enabled && people)
  const found = useSourceSearch({ enabled, query, perKind: MENU_PER_KIND, chatId: caseId, settleMs: SEARCH_SETTLE_MS })
  const problems = useMemo(
    () => [...(who.problem ? [who.problem] : []), ...problemLines(found.failed, found.error)],
    [who.problem, found.failed, found.error],
  )
  return { people: who.people, kinds: found.lists, loading: enabled && (who.loading || found.loading), problems }
}
