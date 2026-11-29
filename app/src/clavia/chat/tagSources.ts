// What @ in the chat box can tag, and the lists the @ menu and the Source picker draw from it
// (chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out). Only reads
// the app already makes: the people on this chat and the live playbooks this person may see.
// Agents, Skills and Projects are never listed; each has its own way in.
//
// Web, Templates, Review tables and Artifacts have no read in the app yet (the template list is
// the sample seed in `@/clavia/data/templateStore`), so they are named in `TAG_KINDS` for the
// order and the words, and appear only once a real read hands them rows.
import { useMemo } from 'react'

import { visiblePlaybooks } from '@/review/logic/livePlaybooks'
import { ENTITY, type LeafFilter } from '@/data/bindings'
import { peopleGrants, useCaseAccess, useChatRoleMappings } from '@/data/chatShare'
import { useSharingConfig } from '@/data/intakeRecords'
import { PLAYBOOKS_LIMIT, type PlaybookRow } from '@/data/playbooks'
import { sharingOn } from '@/data/sharingConfig'
import { useSignedInUser } from '@/data/signedInUser'
import { useUserNames } from '@/data/users'
import { useData } from '@/lib/data'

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
}

/** The resource kinds in the PM's tab order, with the heading and the one-word name each wears. */
export const TAG_KINDS: readonly { kind: TagKind; label: string; one: string }[] = [
  { kind: 'web', label: 'Web', one: 'Web' },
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
/** How many of each kind the Source picker's All tab shows: a sample, not an inventory. */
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
 * The Source picker's list. A search returns one flat list across every kind with the kind on
 * the right, whichever tab is open; with nothing typed, All shows three of each kind under
 * headings and a kind's tab shows all of that kind.
 */
export function sourceList(kinds: readonly TagKindList[], tab: SourceTab, query: string): SourceList {
  if (norm(query)) {
    return { mode: 'flat', items: kinds.flatMap((k) => k.items.filter((i) => matchesQuery(i, query))), showKind: true }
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

/** The picker's confirm button. */
export function sourceConfirmLabel(n: number): string {
  if (n <= 0) return 'Use none'
  return n === 1 ? 'Use 1 source' : `Use ${n} sources`
}

/** A person's row: their name, else their email, else nothing (no made-up name). */
export function personItem(id: string, names: ReadonlyMap<string, string>, emails: ReadonlyMap<string, string>): TagItem | undefined {
  const name = names.get(id)?.trim()
  const email = emails.get(id)?.trim()
  const label = name || email
  if (!label) return undefined
  return { id, kind: 'person', label, ...(name && email ? { sub: email } : {}) }
}

/** A live playbook's row, keyed by its `playbook_key` (the handle the app speaks, see playbooks.ts). */
export function playbookItem(row: PlaybookRow): TagItem | undefined {
  const id = row.playbook_key?.trim()
  const label = row.name?.trim()
  if (!id || !label) return undefined
  const sub = row.description?.trim()
  return { id, kind: 'playbook', label, ...(sub ? { sub } : {}) }
}

// ─── The reads ───────────────────────────────────────────────────────────────

const LIVE: LeafFilter[] = [{ property: 'properties.status', filter: { operator: 'EQUAL', value: 'live' } }]
const NEWEST_FIRST = [
  { field: 'properties.updated_at', order: 'DESC' as const },
  { field: 'id', order: 'ASC' as const },
]
const NO_PLAYBOOKS: PlaybookRow[] = []

/**
 * What @ can tag here. `enabled` false reads nothing, so the box reads these only once @ is
 * typed or Tag is pressed. `caseId` undefined is a new chat: nobody else is on it yet.
 *
 * People are the chat's owner and everyone it is shared with by name. The share lookup lists
 * those only for a person who may share the chat (chatShare.ts, LB-912), so anyone else sees
 * the owner alone. Playbooks are the live ones this person may see, by the rule the review
 * picker applies (`visiblePlaybooks`); the read is the same one `usePlaybooks('live')` makes.
 */
export function useTagSources(caseId: string | undefined, enabled = true) {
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

  const live = useData<PlaybookRow[]>('playbooks', 'storage', {
    // an empty object leaves the read off
    object: enabled ? ENTITY.playbook : '',
    where: LIVE,
    sort: NEWEST_FIRST,
    limit: PLAYBOOKS_LIMIT,
  })
  const me = useSignedInUser()
  const sharing = sharingOn(useSharingConfig())
  const rows = live.data ?? NO_PLAYBOOKS

  const people = useMemo(
    () => ids.flatMap((id) => personItem(id, users.names, users.emails) ?? []),
    [ids, users.names, users.emails],
  )
  const kinds = useMemo<TagKindList[]>(() => {
    if (!enabled || me.loading) return []
    const playbooks = visiblePlaybooks(rows, me.userId, sharing).flatMap((r) => playbookItem(r) ?? [])
    const lists: Partial<Record<TagKind, TagItem[]>> = { playbook: playbooks }
    return TAG_KINDS.flatMap((k) => (lists[k.kind]?.length ? [{ kind: k.kind, label: k.label, items: lists[k.kind]! }] : []))
  }, [enabled, rows, me.loading, me.userId, sharing])

  const loading = enabled && (live.loading || me.loading || (!!chatId && (access.loading || grants.loading || users.loading)))
  return { people, kinds, loading }
}
