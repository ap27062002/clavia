// Who may see one chat, and the writes that change it — the enterprise chat's "Share Chat"
// dialog (`www` carbon `ShareEntityRecordModal/components/ShareRecordModal`), call for call.
//
// Book: chat-thread.r.only-the-starter-may-read-it, and the choices behind it (three roles, link
// access, who may share, what each role may do) in
// prd/decisions/dec.2026-10-31.chat-sharing-follows-the-enterprise-chat.md.
// Roles: backend/docs/features/chat-sharing-roles.md.
//
// ── THE GRANTS ARE THE PLATFORM'S ──
//
// A chat is one `service_hub_case`. Who may open it is the case's role mappings: one row per
// person (`u`) or for everyone with the link (`g`, id `''`), each with the role it grants.
// `ROLE_MAPPING` reads them, `/api/governance/share` changes them. The owner holds no row of
// their own; the dialog shows them from the case's `ownerUserId`.
//
// ── EVERY WRITE NAMES THE WHOLE LIST THAT SURVIVES IT ──
//
// The write is worked out from two lists: the mappings the record has now and the complete list
// that should be left. Anyone missing from the second is REMOVED. So every builder below returns
// the full surviving list, never a patch — a builder that forgot someone would revoke them.
import { useMemo } from 'react'
import { useMutation, useQueries, useQuery, useQueryClient } from '@tanstack/react-query'
import { getExecuteWorkflowNodeQueryOptions, useExecuteWorkflowNode } from '@unifyapps/app-builder-sdk/hooks/workflow'

import { appHeaders } from './appHeaders'
import type { PlaybookChatRights } from './playbookAccess'
import { useSignedInUser } from './signedInUser'

const API_BASE = import.meta.env.VITE_ENTITY_API_BASE || ''
const FETCH_CREDENTIALS: RequestCredentials = API_BASE ? 'include' : 'same-origin'

export const SHARE_ENTITY = 'service_hub_case'

/** The three roles a chat is shared with, made for this app on orbit (2026-10-31). */
export const CHAT_ROLES = [
  { id: '6ae5d9479bb47a32e2e92165', label: 'Admin' },
  { id: '6ae5d9499bb47a32e2e92166', label: 'Contributor' },
  { id: '6ae5d94a9bb47a32e2e92167', label: 'Commenter' },
] as const
/** What a person or the link is given unless another role is picked — the enterprise chat's too. */
export const DEFAULT_CHAT_ROLE = CHAT_ROLES[0].id
/** What anyone with the link is given unless the owner picks more: read and comment, never the
 *  delete and re-share an Admin holds. */
export const DEFAULT_LINK_ROLE = CHAT_ROLES[2].id

export const roleLabel = (roleId: string | undefined) => CHAT_ROLES.find((r) => r.id === roleId)?.label

/** `u` a person, `ug` a team, `g` everyone with the link, `s` a space. */
export type PrincipalType = 'u' | 'ug' | 'g' | 's' | (string & {})

export interface RoleMapping {
  principalType?: PrincipalType
  principalId?: string
  roleIds?: string[]
  scopeType?: string
  scopeId?: string
}

export interface ShareWrite {
  /** the COMPLETE list that should survive the write — anyone left out is removed */
  roleMappings: RoleMapping[]
  /** people (or the link) to add, all with `roleId` */
  newAdded?: { principalId: string; principalType: PrincipalType }[]
  roleId?: string
}

export type AccessLevel = 'restricted' | 'link'

/** The read of one chat's grants, as the enterprise chat sends it. */
export const roleMappingRequest = (caseId: string) => ({
  type: 'ByQuery',
  lookupType: 'ROLE_MAPPING',
  options: { scopeType: SHARE_ENTITY, scopeId: caseId },
})

/**
 * The lookup's rows for this chat; anything else is no grants. The lookup also answers with
 * mappings the person inherits from wider scopes (the app's "all users" team on the
 * APPLICATION scope). Those are not the chat's grants: kept, the next write would list them
 * as removed and strip the app's own mapping.
 */
export function roleMappingsOf(answer: unknown, caseId?: string): RoleMapping[] {
  const objects = (answer as { response?: { objects?: unknown } } | undefined)?.response?.objects
  if (!Array.isArray(objects)) return []
  return (objects.filter((o) => o && typeof o === 'object') as RoleMapping[]).filter(
    (m) => (m.scopeType ?? SHARE_ENTITY) === SHARE_ENTITY && (!caseId || !m.scopeId || m.scopeId === caseId),
  )
}

/** One principal is its type and id together: a team, a space or the link may share an id with a person. */
const samePrincipal = (a: RoleMapping, b: RoleMapping) => a.principalType === b.principalType && a.principalId === b.principalId

const same = (a: RoleMapping | undefined, b: RoleMapping) =>
  !!a && samePrincipal(a, b) && JSON.stringify(a.roleIds ?? []) === JSON.stringify(b.roleIds ?? [])

const byType = (rows: { principalType?: PrincipalType; principalId?: string }[]) => {
  const out: Record<string, string[]> = {}
  for (const r of rows) (out[r.principalType ?? ''] ??= []).push(r.principalId ?? '')
  return out
}

/**
 * The `/api/governance/share` body for one write: the enterprise chat's
 * `getShareMutationObjectData`. Removed is every current mapping whose principal is not in the
 * surviving list; updated is every surviving mapping that differs from the current one.
 */
export function shareRequest(caseId: string, current: RoleMapping[], write: ShareWrite) {
  const updated = write.roleMappings.filter((m) => !same(current.find((c) => samePrincipal(c, m)), m))
  const removed = current.filter((c) => !write.roleMappings.some((m) => samePrincipal(m, c)))
  return {
    entityType: SHARE_ENTITY,
    entityId: caseId,
    ...(write.newAdded?.length ? { add: { principals: byType(write.newAdded), roleIds: write.roleId ? [write.roleId] : [] } } : {}),
    ...(removed.length ? { remove: { principals: byType(removed) } } : {}),
    ...(updated.length
      ? { update: updated.map((m) => ({ principals: { [m.principalType ?? '']: [m.principalId ?? ''] }, roleIds: m.roleIds })) }
      : {}),
  }
}

/** What the grants look like once a write lands, so the screen can show it before the answer. */
export function applyWrite(write: ShareWrite): RoleMapping[] {
  const added = (write.newAdded ?? []).map((a) => ({ ...a, roleIds: write.roleId ? [write.roleId] : [] }))
  return [...write.roleMappings, ...added]
}

const isLevel = (m: RoleMapping) => m.principalType === 'g' || m.principalType === 's'

/** The link grant, when it grants something. */
export const linkMapping = (mappings: RoleMapping[]) => mappings.find((m) => m.principalType === 'g' && !!m.roleIds?.length)

/** Restricted, or open to anyone with the link. A space is never offered: a chat has none here. */
export const accessLevelOf = (mappings: RoleMapping[]): AccessLevel => (linkMapping(mappings) ? 'link' : 'restricted')

/** Move the chat to a level. The levels exclude each other, so the other one is dropped. */
export function buildLevelChange(mappings: RoleMapping[], level: AccessLevel, roleId: string = DEFAULT_LINK_ROLE): ShareWrite {
  const rest = mappings.filter((m) => !isLevel(m))
  if (level === 'restricted') return { roleMappings: rest }
  const stored = mappings.filter((m) => m.principalType === 'g')
  if (stored.length) return { roleMappings: [...rest, ...stored.map((m) => ({ ...m, roleIds: [roleId] }))] }
  return { roleMappings: rest, newAdded: [{ principalId: '', principalType: 'g' }], roleId }
}

export const buildPersonRoleChange = (mappings: RoleMapping[], principalId: string, roleId: string): ShareWrite => ({
  roleMappings: mappings.map((m) => (m.principalType === 'u' && m.principalId === principalId ? { ...m, roleIds: [roleId] } : m)),
})

export const buildPersonRemoval = (mappings: RoleMapping[], principalId: string): ShareWrite => ({
  roleMappings: mappings.filter((m) => !(m.principalType === 'u' && m.principalId === principalId)),
})

export const buildInvite = (mappings: RoleMapping[], userIds: string[], roleId: string): ShareWrite => ({
  roleMappings: mappings,
  newAdded: userIds.map((id) => ({ principalId: id, principalType: 'u' })),
  roleId,
})

/** The people rows: named users only, in grant order, one row each. */
export function peopleGrants(mappings: RoleMapping[]): { principalId: string; roleId: string }[] {
  const seen = new Set<string>()
  const out: { principalId: string; roleId: string }[] = []
  for (const m of mappings) {
    const id = m.principalId
    const roleId = m.roleIds?.[0]
    if (m.principalType !== 'u' || !id || !roleId || seen.has(id)) continue
    seen.add(id)
    out.push({ principalId: id, roleId })
  }
  return out
}

/**
 * The header button's face, from the grants: a globe when the link opens it, people when someone
 * holds a grant, else a lock. The enterprise chat picks its icon off the same mappings.
 */
export function shareFaceOf(mappings: RoleMapping[]): 'link' | 'people' | 'me' {
  if (linkMapping(mappings)) return 'link'
  return peopleGrants(mappings).length ? 'people' : 'me'
}

/** The case read the enterprise chat's `fetchCase` makes: its owner and what the reader may do. */
export const caseAccessRequest = (caseId: string) => ({
  context: { appName: 'storage_by_unifyapps', resourceName: 'storage_by_unifyapps_get_record_by_id' },
  inputs: {
    includeCurrentUserPermissions: true,
    translationsOption: 'DEFAULT',
    id: caseId,
    readThroughSessionVariables: false,
    object_type: SHARE_ENTITY,
    includeRoleMappings: true,
  },
})

/**
 * What the reader may do in the chat, from the rights the case record gives them: the enterprise
 * chat's `getChatCapabilities`. `ALL` is every right. Until the record has been read every
 * capability is true, as there, so nothing flickers off and on for the owner.
 */
export interface ChatCapabilities {
  /** write in the composer and have the assistant answer (CREATE) */
  canSend: boolean
  /** add comments (COMMENT) */
  canComment: boolean
  /** rename the chat (EDIT) */
  canEdit: boolean
  /** delete the chat (DELETE) */
  canDelete: boolean
  /** open the Share dialog (SHARE) */
  canShare: boolean
}

const EVERY: ChatCapabilities = { canSend: true, canComment: true, canEdit: true, canDelete: true, canShare: true }

export function capabilitiesOf(permissions: readonly string[] | undefined): ChatCapabilities {
  if (!permissions) return EVERY
  const may = (right: string) => permissions.includes('ALL') || permissions.includes(right)
  return { canSend: may('CREATE'), canComment: may('COMMENT'), canEdit: may('EDIT'), canDelete: may('DELETE'), canShare: may('SHARE') }
}

const NOTHING: ChatCapabilities = { canSend: false, canComment: false, canEdit: false, canDelete: false, canShare: false }

/** What each chat role lets its holder do: the role table of dec.2026-10-31.chat-sharing-follows-the-enterprise-chat. */
const ROLE_CAN: Record<string, ChatCapabilities> = {
  [CHAT_ROLES[0].id]: EVERY,
  [CHAT_ROLES[1].id]: { canSend: true, canComment: true, canEdit: true, canDelete: false, canShare: false },
  [CHAT_ROLES[2].id]: { canSend: false, canComment: true, canEdit: false, canDelete: false, canShare: false },
}

/**
 * The row that decides what this person may do: their own `u` row, or the link's `g` row —
 * whichever actually grants something. An EMPTY `u` row (Remove access leaves it in place
 * with no roles, LB-912 round 2) is not "their row wins by presence alone": it grants
 * nothing, so it falls through to the link row exactly as having no row at all would (LB-913
 * round 2, found on QA 17 Nov — hk removed sujal, then shared the same chat by link, and
 * sujal's now-empty `u` row kept winning over the new `g` row, so the link share was ignored
 * and the chat read denied instead of Commenter).
 *
 * Combining the two — a person's own weaker role topped up by a stronger link role — is not
 * done here: nobody has decided that a person's own row and the link should ever add together
 * (CLAUDE.md: permissions is a one-way door, for a person to decide, never an agent). So
 * whichever row grants anything at all, however little, wins outright; the other is not read.
 */
function ownOrLinkGrant(mappings: readonly RoleMapping[], who: string): RoleMapping | undefined {
  const own = mappings.find((m) => m.principalType === 'u' && !!who && String(m.principalId) === who)
  if (own?.roleIds?.length) return own
  return mappings.find((m) => m.principalType === 'g')
}

/**
 * What the person may do from their own grant on the chat (LB-621): the owner everything; else
 * their `u` row, or failing that the link's `g` row, by role (`ownOrLinkGrant`). The record's
 * merged rights are not enough on their own: they add the app-wide role every user holds
 * (CREATE and EDIT on chats, to start their own), so a Commenter read as able to write to the
 * assistant.
 */
export function grantCapabilitiesOf(mappings: readonly RoleMapping[], me: string | undefined, ownerId: string | undefined): ChatCapabilities {
  const who = me == null ? '' : String(me)
  if (who && ownerId != null && String(ownerId) === who) return EVERY
  const mine = ownOrLinkGrant(mappings, who)
  return (mine?.roleIds ?? []).reduce<ChatCapabilities>((can, role) => either(can, ROLE_CAN[role] ?? NOTHING), NOTHING)
}

const either = (a: ChatCapabilities, b: ChatCapabilities): ChatCapabilities => ({
  canSend: a.canSend || b.canSend,
  canComment: a.canComment || b.canComment,
  canEdit: a.canEdit || b.canEdit,
  canDelete: a.canDelete || b.canDelete,
  canShare: a.canShare || b.canShare,
})

const both = (a: ChatCapabilities, b: ChatCapabilities): ChatCapabilities => ({
  canSend: a.canSend && b.canSend,
  canComment: a.canComment && b.canComment,
  canEdit: a.canEdit && b.canEdit,
  canDelete: a.canDelete && b.canDelete,
  canShare: a.canShare && b.canShare,
})

/**
 * The grants on the case record itself (`includeRoleMappings`), named by id the way the playbook
 * automations read them: `u_<user>_service_hub_case_<case>`, `g__service_hub_case_<case>`. Read
 * whenever the share lookup (ROLE_MAPPING) cannot be trusted for this person: it failed, or it
 * came back with nobody listed at all (see `caseAccessOf`).
 */
export function recordGrantsOf(rows: unknown, caseId: string | undefined): RoleMapping[] | undefined {
  if (!Array.isArray(rows)) return undefined
  const suffix = caseId ? `_${SHARE_ENTITY}_${caseId}` : ''
  return rows.flatMap((row): RoleMapping[] => {
    const m = row as { id?: unknown; principalType?: unknown; principalId?: unknown; roleIds?: unknown; userId?: unknown }
    const roleIds = Array.isArray(m.roleIds) ? m.roleIds.map(String) : []
    // Remove access leaves the row in place with an empty roleIds, rather than deleting it
    // (found on QA 17 Nov, LB-912, round 2); a row that grants no role is not a grant
    if (!roleIds.length) return []
    if (typeof m.principalType === 'string') return [{ principalType: m.principalType, principalId: m.principalId == null ? '' : String(m.principalId), roleIds }]
    const id = typeof m.id === 'string' ? m.id : ''
    const cut = id.indexOf('_')
    if (cut <= 0 || !suffix || !id.endsWith(suffix)) return []
    const principalId = id.slice(cut + 1, id.length - suffix.length) || (m.userId == null ? '' : String(m.userId))
    return [{ principalType: id.slice(0, cut), principalId, roleIds }]
  })
}

/** Someone who may only read and comment: what a person is held to while their grant is unknown. */
const COMMENT_ONLY: ChatCapabilities = { ...NOTHING, canComment: true }

/** The person's own grants on the chat, from the share lookup: `mappings` once read, else why not. */
export interface OwnGrants {
  mappings: readonly RoleMapping[]
  loading: boolean
  failed: boolean
}

/**
 * The case read's answer: who owns the chat and what the reader may do. With `me` (the signed-in
 * person) and their `grants`, each right needs both the record's merged rights and the person's
 * own grant on the chat (above); the owner keeps the merged rights. While the grants are read, or
 * when neither the share lookup nor the record's own grants can be read, someone else may read and
 * comment only. Until the record has been read, or
 * while `me` is unknown, the merged rights stand alone, so nothing flickers for the owner.
 *
 * The ROLE_MAPPING lookup (`grants.mappings`) only lists anyone for a person who may share the
 * chat (an Admin, in practice the owner); everyone else's lookup answers HTTP 200 with an empty
 * list, no error — found on QA 17 Nov, LB-912: a Contributor's own lookup for a chat they do not
 * own came back `{"objects":[]}`, which this code used to read as "holds no grant", so a
 * Contributor opened the chat read-only and did not even see the playbook on the Playbooks list.
 * An empty list is therefore treated the same as a failed one: fall back to the case record's own
 * `roleMappings` (`recordGrantsOf`), which the platform always scopes to what this person may
 * know about themselves, their own row included, whoever is asking.
 */
export function caseAccessOf(
  answer: unknown,
  me?: string,
  grants?: OwnGrants,
  caseId?: string,
): { ownerId?: string; permissions?: string[]; canRead: boolean } & ChatCapabilities {
  const r = (answer as { response?: { ownerUserId?: unknown; currentUserPermissions?: unknown; roleMappings?: unknown } } | undefined)?.response
  const permissions = Array.isArray(r?.currentUserPermissions) ? r.currentUserPermissions.filter((p): p is string => typeof p === 'string') : undefined
  const owner = r?.ownerUserId
  const ownerId = typeof owner === 'number' || typeof owner === 'string' ? String(owner) : undefined
  const merged = capabilitiesOf(r ? (permissions ?? []) : undefined)
  // Not yet known whether this is a chat to deny: the record has not loaded, the signed-in
  // person is not known yet, the grant lookup has not started, or this person owns the chat.
  // `canRead: true` here is never the final word on a stranger's chat — `useCaseAccess`'s
  // `denied` only trusts it once the record read has actually succeeded.
  if (!r || !me || !grants || (ownerId != null && ownerId === String(me))) return { ownerId, permissions, canRead: true, ...merged }
  // the lookup is unusable for this person — it failed, or it came back listing nobody at all —
  // so the record's own grants (scoped to this person) decide instead of an empty "nobody"
  const lookupUnusable = grants.failed || grants.mappings.length === 0
  const fromRecord = lookupUnusable ? recordGrantsOf(r.roleMappings, caseId) : undefined
  const own = grants.loading
    ? COMMENT_ONLY
    : lookupUnusable
      ? (fromRecord ? grantCapabilitiesOf(fromRecord, me, ownerId) : COMMENT_ONLY)
      : grantCapabilitiesOf(grants.mappings, me, ownerId)
  // `canRead` is `own.canComment` on purpose, never `both(merged, own).canComment` below:
  // `merged` comes from the record's `currentUserPermissions`, and the platform's app-wide
  // "everyone" role grants VIEW (+CREATE/EDIT/COMMENT) on every service_hub_case record, so
  // `merged.canComment` is true for literally any signed-in person whether or not the chat was
  // ever shared with them (found on QA 17 Nov: a chat never shared, and one whose share was
  // removed, both opened in full for a stranger). `own` alone is scoped to this chat's actual
  // grants — every real role (Admin, Contributor, Commenter) carries `canComment: true`, and
  // `NOTHING` (no grant anywhere, own row or link) is the only case it reads `false` — the same
  // signal `hasChatGrant` answers for the Playbooks list. While the grant itself cannot yet be
  // told apart from "loading" or "the record carries no roleMappings to fall back to", `own` is
  // `COMMENT_ONLY` (`canComment: true`), so this reads as not-yet-denied rather than denied; the
  // loading state itself is what keeps the conversation off screen meanwhile (`useCaseAccess`'s
  // `loading`), not a premature denial.
  return { ownerId, permissions, canRead: own.canComment, ...both(merged, own) }
}

/**
 * Who owns the chat and what the person looking may do in it. `denied` is the platform refusing
 * to show the chat at all, or this person holding no grant on it at all — owner, their own `u`
 * row, or the link's `g` row — once that can actually be told (chat-thread.r.only-the-starter-
 * may-read-it). The enterprise chat then quietly opens a new chat instead (dec.2026-10-31.chat-
 * sharing-follows-the-enterprise-chat): never a request for access, never the conversation shown
 * first and taken away.
 *
 * `loading` covers the record read AND the grant lookup: a case `denied` already, correctly,
 * waits for both (`caseAccessOf`'s `canRead`), but a case that will turn out readable must not
 * show the conversation before the grant itself is known either — found on QA 17 Nov (LB-912
 * round 3): the record read answers first, before the share lookup, and the platform's app-wide
 * role would otherwise let the conversation flash into view for a stranger before the real
 * grant (or its absence) has been read.
 */
export function useCaseAccess(caseId: string | undefined) {
  const request = useMemo(() => caseAccessRequest(caseId ?? ''), [caseId])
  const { data, isLoading, isSuccess, error } = useExecuteWorkflowNode(request, { query: { enabled: !!caseId, retry: false } })
  const me = useSignedInUser()
  const grants = useChatRoleMappings(caseId ?? '')
  const access = caseAccessOf(data, me.userId, { mappings: grants.mappings, loading: grants.loading, failed: !!grants.error }, caseId)
  // Answered with no record, or answered but this person holds no grant on it anywhere: the
  // person cannot open it. A refused read says nothing about the chat on its own: the platform
  // refuses this data source to the code app itself ("forbidden datasource: not found"), for
  // every chat — `refused` is not read here for that reason; `canRead` (off the record's own
  // roleMappings and the grant lookup, with its fallback) decides.
  return { ...access, loading: isLoading || grants.loading, refused: !!error, denied: isSuccess && (!access.ownerId || !access.canRead) }
}

/**
 * Whether a chat's own conversation (its turns and files, from the platform's own copilot
 * block) should stay off screen right now: a chat to resume (`caseId` set) whose access is
 * still loading, or that has come back denied. `undefined` `caseId` is a brand-new chat with no
 * case yet — always shown, nothing here applies to it. Shared by every mount point that resumes
 * a chat (`ClaviaCopilot`, `AssistantScreen`, `PlaybookAgentThread`, `AskAboutRequest`'s resumed
 * question) so none of them can flash a stranger's conversation while its grant is still being
 * read (chat-thread.r.only-the-starter-may-read-it).
 */
export function hideConversationWhile(caseId: string | undefined, access: { loading: boolean; denied: boolean }): boolean {
  return !!caseId && (access.loading || access.denied)
}

const mappingKey = (caseId: string) => ['chat-role-mapping', caseId] as const

async function post(path: string, body: unknown) {
  const response = await fetch(`${API_BASE}${path}`, {
    method: 'POST',
    // in the app, as the SDK's hooks are: outside it the chat roles cannot be seen
    headers: { 'Content-Type': 'application/json', ...appHeaders() },
    credentials: FETCH_CREDENTIALS,
    body: JSON.stringify(body),
  })
  if (!response.ok) throw new Error(`${path} answered ${response.status}`)
  const text = await response.text()
  return text ? JSON.parse(text) : undefined
}

/** The lookup for one chat's grants, shared by `useChatRoleMappings` and the list's bulk read below. */
function roleMappingQueryOptions(caseId: string) {
  return {
    queryKey: mappingKey(caseId),
    queryFn: async () => roleMappingsOf(await post('/api/lookup?ByQuery=ROLE_MAPPING', roleMappingRequest(caseId)), caseId),
  }
}

/** One chat's grants, read when the dialog or the button needs them. */
export function useChatRoleMappings(caseId: string) {
  const { data, isLoading, error } = useQuery({ ...roleMappingQueryOptions(caseId), enabled: !!caseId })
  return { mappings: data ?? NO_MAPPINGS, loading: isLoading, error }
}
const NO_MAPPINGS: RoleMapping[] = []

/**
 * Does this reader hold any grant at all on the chat's own mappings — their own `u` row, or
 * anyone with the link (`g`)? Enough for `canSee` ("the playbook's chat is shared with them, in
 * any role, Commenter included"): unlike `usePlaybookChatRights`, it needs no read of the chat's
 * owner, so the list below can ask it with one lookup per chat instead of two.
 */
export function hasChatGrant(mappings: readonly RoleMapping[], me: string | undefined): boolean {
  const who = me == null ? '' : String(me)
  // a row with no roles grants nothing — a removed share can leave such a row in place rather
  // than deleting it (LB-912, round 2), so presence of the row alone is never enough
  return mappings.some((m) => !!m.roleIds?.length && ((m.principalType === 'u' && !!who && String(m.principalId) === who) || m.principalType === 'g'))
}

/** A placeholder `PlaybookChatRights` for a row where all `canSee` needs is "some chat right",
 *  not what it is — `hasChatGrant` already answered that; the fields here are never read. */
export const SOME_CHAT_RIGHTS: PlaybookChatRights = { canSend: false, canComment: true }

/**
 * Chat rights for every row of the Playbooks list that needs them: a row this person does not
 * own, with a chat kept on it. Serves two rules from the same one fetch per chat:
 * - `canSee` (obj-lb-playbook.r.who-may-see-a-playbook, `hasChat`): a row the list's own audience
 *   and admin checks cannot already decide, and whose chat is shared with this person, now also
 *   shows for them (a draft someone else owns, shared through its chat).
 * - `canEdit` (obj-lb-playbook.c.may-edit, `rightsFor`): Edit with Chat on a row this person does
 *   not own, when their own grant on its chat is Admin or Contributor — never a Commenter, and
 *   never merely a Legal Admin, who is not a chat editor (obj-lb-playbook.r.an-admin-reads-drafts-too).
 *
 * Reads the CASE RECORD (`caseAccessRequest`), not the ROLE_MAPPING lookup: the lookup only lists
 * anyone for someone who may share the chat (in practice, its owner), so for every other person
 * it answers HTTP 200 with nobody listed — found on QA 17 Nov, LB-912, the same miss fixed in
 * `caseAccessOf`. The case record's own `roleMappings` is scoped to what this person may know
 * about themselves, their own row included, whoever is asking (`recordGrantsOf`).
 *
 * The record read only takes one chat at a time, so this fires one request per DISTINCT chat
 * among the rows named — never one per list row, and the caller is expected to name only the
 * rows a cheaper check (ownership, `canSee` without chat) could not already decide. On a list of
 * mostly-own or mostly-published rows with no chats started, that is zero requests; the worst
 * case is one request per distinct chat still undecided — the same count the ROLE_MAPPING lookup
 * this replaces would have made, just reading data this person can actually see.
 */
export function usePlaybooksChatAccess(
  chatIdsToCheck: readonly string[],
  me: string | undefined,
): { hasChat: (chatId: string | undefined) => boolean; rightsFor: (chatId: string | undefined, ownerId: string | undefined) => PlaybookChatRights; loading: boolean } {
  const ids = useMemo(() => [...new Set(chatIdsToCheck.map((id) => id.trim()).filter(Boolean))], [chatIdsToCheck])
  const results = useQueries({
    queries: ids.map((id) => getExecuteWorkflowNodeQueryOptions(caseAccessRequest(id), { query: { retry: false } })),
  })
  return useMemo(() => {
    const byId = new Map<string, readonly RoleMapping[]>()
    ids.forEach((id, i) => {
      const record = (results[i]?.data as { response?: { roleMappings?: unknown } } | undefined)?.response
      byId.set(id, recordGrantsOf(record?.roleMappings, id) ?? NO_MAPPINGS)
    })
    return {
      hasChat: (chatId) => (chatId ? hasChatGrant(byId.get(chatId.trim()) ?? NO_MAPPINGS, me) : false),
      rightsFor: (chatId, ownerId) => chatRightsOf(chatId ? byId.get(chatId.trim()) ?? NO_MAPPINGS : NO_MAPPINGS, me, ownerId),
      loading: results.some((r) => r.isLoading),
    }
  }, [ids, results, me])
}

/**
 * Sends one write. A change to someone already listed (a role, a removal, the level) shows at
 * once and is put back if the platform refuses; an invite waits for the answer, as the enterprise
 * chat's does. The grants are read again afterwards either way.
 */
export function useChatShare(caseId: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (input: { write: ShareWrite; current: RoleMapping[] }) =>
      post('/api/governance/share', shareRequest(caseId, input.current, input.write)),
    onMutate: async ({ write }) => {
      if (write.newAdded?.some((a) => a.principalType === 'u' || a.principalType === 'ug')) return { previous: undefined }
      await queryClient.cancelQueries({ queryKey: mappingKey(caseId) })
      const previous = queryClient.getQueryData<RoleMapping[]>(mappingKey(caseId))
      queryClient.setQueryData(mappingKey(caseId), applyWrite(write))
      return { previous }
    },
    onError: (_e, _v, ctx) => {
      if (ctx?.previous) queryClient.setQueryData(mappingKey(caseId), ctx.previous)
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: mappingKey(caseId) }),
  })
}

/**
 * What a person's own grant on one chat lets them do with its playbook, read from the chat's
 * rows as `LB | playbook.edit` reads them: their `u` row, else the link's `g` row. Admin and
 * Contributor work on it; Commenter reads and comments. Not the record's merged rights: those add
 * the app-wide role every user has (CREATE and EDIT on chats, to start their own), so a
 * Commenter would read as a Contributor there.
 */
export function chatRightsOf(mappings: readonly RoleMapping[], me: string | undefined, chatOwnerId: string | undefined): PlaybookChatRights {
  // ids come back as numbers or strings
  const who = me == null ? '' : String(me)
  if (who && chatOwnerId != null && String(chatOwnerId) === who) return { canSend: true, canComment: true }
  const mine = ownOrLinkGrant(mappings, who)
  const roles = mine?.roleIds ?? []
  const works = roles.includes(CHAT_ROLES[0].id) || roles.includes(CHAT_ROLES[1].id)
  return { canSend: works, canComment: works || roles.includes(CHAT_ROLES[2].id) }
}

/**
 * The signed-in person's rights on the chat kept on a playbook (`chat_id`, LB-637), for
 * `canEdit` and `canSee`. `rights` is absent while reading, when the playbook keeps no chat,
 * and when the chat is not theirs to open; `loading` holds the gate until it is known.
 *
 * Reads `useCaseAccess`'s own `canSend`/`canComment` rather than recomputing them from the raw
 * ROLE_MAPPING lookup: that lookup only lists anyone for someone who may share the chat, so a
 * Contributor's own lookup for a chat they do not own came back empty (LB-912, found on QA
 * 17 Nov), and this function used to read that straight into "no grant" — a Contributor opened
 * the chat read-only, with no composer. `useCaseAccess`/`caseAccessOf` already falls back to the
 * case record's own grants when the lookup lists nobody; this function just carries that through.
 * `me` is no longer read here (`useCaseAccess` reads the signed-in person itself), kept for every
 * caller's existing shape.
 */
export function usePlaybookChatRights(chatId: string | undefined, me: string | undefined): { rights: PlaybookChatRights | undefined; loading: boolean } {
  const id = chatId?.trim() || undefined
  const access = useCaseAccess(id)
  const grants = useChatRoleMappings(id ?? '')
  if (!id) return { rights: undefined, loading: false }
  if (access.loading || grants.loading) return { rights: undefined, loading: true }
  // a chat they cannot open, or a read the platform refused: no rights from it
  if (access.denied || access.refused || !access.ownerId || !access.permissions) return { rights: undefined, loading: false }
  return { rights: { canSend: access.canSend, canComment: access.canComment }, loading: false }
}
