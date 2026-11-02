// OBJ_lb_member — the people a playbook's owner, author and "by" line point at.
//
// Every lookup in this solution stores the TARGET ROW'S BUSINESS KEY, not an
// `e_…` record id. The seed report for these objects states it outright — "All
// records keep their source key as the record id" — so for the 20 seeded members
// `id` and `member_key` are the same string (`roger-bennett`). A row created
// later through `useCreateRecord` gets a generated `e_…` id while keeping its own
// `member_key`, so the two drift apart. `useMemberNames` therefore keys its map
// BOTH ways: whichever of the two a playbook's `owner` holds resolves to a name.

import { useMemo } from 'react'

import { useData } from '@/lib/data'

import { ENTITY } from './bindings'
import { resolveSignedInMember, useSignedInUser } from './signedInUser'

export interface MemberRow {
  id: string
  member_key: string
  full_name?: string
  title?: string
  email?: string
  role?: string
  side?: string
  team?: string
  photo_url?: string
  status?: string
  /** the platform user id, when the row carries one — how the signed-in person is matched */
  platform_user_id?: string
  /**
   * STORED, AND NOT READ ANY MORE. It answers "is this row the person looking?", which is a
   * per-viewer question held as a per-row fact, so one row answers it for everybody — on
   * this tenant `roger-bennett`, which made every user of the app Roger (LB-106). The
   * signed-in member now comes from the platform session via `resolveSignedInMember`.
   *
   * Kept on the type only because the column still exists on `OBJ_lb_member` and a reader
   * would otherwise not know what it is. Do not resolve anybody with it.
   */
  is_current_user?: boolean
  createdTime?: number
  modifiedTime?: number
}

export const MEMBERS_LIMIT = 200

export function useMembers() {
  const { data, loading, error } = useData<MemberRow[]>('members', 'storage', {
    object: ENTITY.member,
    sort: [
      { field: 'properties.full_name', order: 'ASC' },
      { field: 'id', order: 'ASC' },
    ],
    limit: MEMBERS_LIMIT,
  })
  return { members: data ?? [], loading, error }
}

/**
 * Member key (and record id) to the name a screen shows.
 *
 * A playbook row carries a key like `roger-bennett`; the Owner column must read
 * "Roger Bennett". Resolve it through this map rather than rendering the raw
 * value, and keep the key itself as the fallback — a key with no member row
 * behind it is exactly what an unenforced foreign key leaves, and a blank cell
 * would hide it.
 */
export function useMemberNames() {
  const { members, loading, error } = useMembers()

  const names = useMemo(() => {
    const map = new Map<string, string>()
    for (const row of members) {
      const label = row.full_name?.trim() || row.email?.trim() || ''
      if (row.id) map.set(row.id, label || row.id)
      if (row.member_key) map.set(row.member_key, label || row.member_key)
    }
    return map
  }, [members])

  /**
   * The signed-in person's member row, when one is theirs. Automations take their key.
   *
   * Resolved from the PLATFORM SESSION, matched the same way LB-84's authority gate matches
   * it — not from the stored `is_current_user` flag, which made this whichever single row
   * carried it for every user of the app (LB-106). `undefined` when no row is theirs, which
   * is the common case: only 4 of 24 rows carry a `platform_user_id`.
   */
  const me = useSignedInUser()
  const currentMember = useMemo(
    () => resolveSignedInMember(members, me.userId, me.email),
    [members, me.userId, me.email],
  )

  return { names, members, currentMember, loading: loading || me.loading, error: error ?? me.error }
}


// ─── The member index, for the screens that still read member rows ───────────
//
// Contracts, reviews, routing rules and the rail still name people through `OBJ_lb_member`.
// INTAKE DOES NOT (dec.2026-10-31.intake-people-are-platform-users): its people are platform
// users, read in `./intakeRecords`. This lived there until then and moved here unchanged.

/** A member row with the platform user id people are matched on, when it has one. */
export type IntakeMember = MemberRow & { platform_user_id?: string }

export interface MemberIndex {
  byId: Map<string, IntakeMember>
  byKey: Map<string, IntakeMember>
  /**
   * The signed-in person's member row, resolved from the PLATFORM SESSION (LB-106).
   * ABSENT IS A REAL ANSWER: most sessions match no row.
   */
  current?: IntakeMember
  members: IntakeMember[]
  loading: boolean
  error: unknown
}

/**
 * Members by row id AND by member key, because the two reach this app from different
 * places: a contract's `requester` is a row id, while an automation's `actor_member_key`
 * is the member key. `memberName` reads either.
 */
export function useMemberIndex(): MemberIndex {
  const { members, loading, error } = useMembers()
  const me = useSignedInUser()
  return useMemo(
    () => ({
      byId: new Map(members.map((m) => [m.id, m])),
      byKey: new Map(members.map((m) => [m.member_key, m])),
      current: resolveSignedInMember(members, me.userId, me.email),
      members,
      loading: loading || me.loading,
      error: error ?? me.error,
    }),
    [members, loading, error, me],
  )
}

/**
 * The Legal Brain app roles that count as legal for Open in Word: Legal, and the two Admin
 * roles. The same ids Legal Document | SharePoint (v7) checks the caller's app roles against, by id only.
 */
export const LEGAL_ROLE_IDS: ReadonlySet<string> = new Set([
  '6ae6e7c2bb03e47586493e1f', // Legal
  '66f6619ee1b7374cd11869e1', // Admin
  '69d62dc61f85b1915f7de6fd', // Admin
])

/**
 * Legal: an app user holding the Legal or Admin role — the test Legal Document | SharePoint
 * applies to Open in Word (legal-document.open-in-editor.r.who-may). The server refuses anyone
 * else; this only decides which controls a screen draws.
 */
export function isLegalUser(roleIds: readonly string[] | undefined): boolean {
  return (roleIds ?? []).some((id) => LEGAL_ROLE_IDS.has(id))
}

/**
 * The Admin app roles: a legal admin, for Email with Outlook. The same ids Legal Email | Create
 * checks the caller's app roles against; the member record is not read.
 */
export const ADMIN_ROLE_IDS: ReadonlySet<string> = new Set([
  '66f6619ee1b7374cd11869e1', // Admin
  '69d62dc61f85b1915f7de6fd', // Admin
])

/**
 * Who may email from a request (legal-email.create.r.who-may): the person it is assigned to,
 * or a legal admin. The server refuses anyone else; this only decides whether the Outlook
 * icon is drawn.
 */
export function canEmail(
  me: { userId?: string; roleIds?: readonly string[] },
  assigneeUserId: string | undefined | null,
): boolean {
  if (me.userId && assigneeUserId && me.userId === assigneeUserId) return true
  return (me.roleIds ?? []).some((id) => ADMIN_ROLE_IDS.has(id))
}

/** The Legal team of the Clavia Legal App (app-7d0745e1e831) on orbit. */
export const LEGAL_TEAM_ID = '6ae6e719bb03e47586493e1c'

/**
 * The Admin role of the app's Teams by Roles model (Admin, Senior, Junior), on orbit. Not the
 * workspace Admin roles in `ADMIN_ROLE_IDS`, and not the chat-sharing Admin in `CHAT_ROLES`.
 */
export const TEAM_ADMIN_ROLE_ID = '6ae6e7c19bb47a32e2e9219a'

/**
 * A legal admin for a request (dec.2026-11-02.who-may-change-a-request): on the Legal team AND
 * holding the Admin role of the Teams by Roles model. Both, not either: an Admin who is not on
 * the Legal team is not a legal admin, and neither is a Legal team member without the Admin role.
 * The Legal ROLE is not the team: a user can hold it without being on the team.
 */
export function isLegalAdmin(me: { roleIds?: readonly string[]; teamIds?: readonly string[] }): boolean {
  return (me.teamIds ?? []).includes(LEGAL_TEAM_ID) && (me.roleIds ?? []).includes(TEAM_ADMIN_ROLE_ID)
}

/**
 * Who may move a request's status, mark it completed and change its due date
 * (q.legal-activity-update-field-who-may-change-status-assignee-done, answered 2026-11-02): the
 * person it is assigned to, or a legal admin. Nobody else, not another lawyer and not the
 * requester. This only decides which controls a screen offers.
 */
export function canWorkRequest(
  me: { userId?: string; roleIds?: readonly string[]; teamIds?: readonly string[] },
  assigneeUserId: string | undefined | null,
): boolean {
  if (me.userId && assigneeUserId && me.userId === assigneeUserId) return true
  return isLegalAdmin(me)
}

/** Who may assign a request (same answer): a legal admin only. */
export function canAssign(me: { roleIds?: readonly string[]; teamIds?: readonly string[] }): boolean {
  return isLegalAdmin(me)
}


/** A member's name from a row id or a member key, falling back to the raw value. */
export function memberName(index: MemberIndex, ref: string | undefined | null) {
  if (!ref) return null
  const row = index.byId.get(ref) ?? index.byKey.get(ref)
  return row?.full_name ?? ref
}
