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

  /** The signed-in person, when a member row claims them. Automations take their key. */
  const currentMember = useMemo(() => members.find((row) => row.is_current_user), [members])

  return { names, members, currentMember, loading, error }
}

// A name for one stored key used to live here as `memberName(names, key)`. It was
// never called — the playbook screens read the `names` map directly — and it collided
// with intakeRecords' `memberName(index, ref)`, which resolves a row id OR a member key
// and is used by eleven call sites. One of the two had to go; this was the unused one.
