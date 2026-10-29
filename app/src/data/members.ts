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

// A name for one stored key used to live here as `memberName(names, key)`. It was
// never called — the playbook screens read the `names` map directly — and it collided
// with intakeRecords' `memberName(index, ref)`, which resolves a row id OR a member key
// and is used by eleven call sites. One of the two had to go; this was the unused one.
