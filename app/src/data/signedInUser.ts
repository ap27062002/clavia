// Who is signed in, from the platform session.
//
// THIS REPLACES A STORED FLAG. Until LB-106 the signed-in person was found with
// `members.find((m) => m.is_current_user === true)` — a per-viewer question answered by a
// per-row fact, so one row answered it for everybody. Then it was matched to an
// `OBJ_lb_member` row by platform user id or email. Since dec 2026-11-02 no member row is
// read at all: people are the app's platform users, so the session's user id IS the id every
// stored person field holds, and nothing needs matching.

import { useMemo } from 'react'
import { useGetApiUserContext } from '@unifyapps/app-builder-sdk/hooks/user'
import { useData } from '@/lib/data'
import type { StorageBinding } from '@/lib/data'
import { ENTITY } from './bindings'
import { legalAccessFromRead, type LegalAccess } from './access'

/** The signed-in person as the platform reports them. */
export interface SignedInUser {
  /** the platform user id — what every stored person field and `submitter.userId` hold */
  userId?: string
  email?: string
  name?: string
  /** the workspace's name — "Everyone at <workspace>" in the Publish dialog */
  workspace?: string
  /** the platform roles the person holds, by id — read against `access` for side and level */
  roleIds: string[]
  /** the teams (user groups) the person is on, by id. No gate reads these
   *  (dec.2026-11-19.side-and-level-roles-given-by-six-teams): side and level are roles. */
  teamIds: string[]
  /** this tenant's side and level role ids, the settings row's `legalAccess`
   *  (legal-intake-settings.f.legal-access). `NO_ACCESS` while it is read, on an error, or when
   *  the row holds none: every gate then refuses. */
  access: LegalAccess
  /** the settings read is still on its way: side and level are not known yet (also in `loading`) */
  accessLoading: boolean
  /** the settings read failed: side and level are unknown, and every gate refuses */
  accessError: unknown
  loading: boolean
  error: unknown
}

/** The settings row `legalAccess` lives on: legal_intake_settings, keyed `default`. The same
 *  read `useIntakeSettings` makes, so the two share one query. */
const SETTINGS_ROW: StorageBinding = {
  object: ENTITY.legalIntakeSettings,
  where: [{ property: 'properties.key', filter: { operator: 'EQUAL', value: 'default' } }],
  limit: 1,
}

/**
 * This tenant's `legalAccess` (dec.2026-11-19.side-and-level-roles-given-by-six-teams), read
 * strictly from the settings row (`legalAccessFromRead`). No fallback id: missing, unreadable or
 * still loading reads as `NO_ACCESS`, which refuses every gate.
 */
export function useLegalAccess(): { access: LegalAccess; loading: boolean; error: unknown } {
  const { data, loading, error } = useData<{ legalAccess?: unknown }[]>('intake-settings', 'storage', SETTINGS_ROW)
  return useMemo(() => legalAccessFromRead({ data, loading, error }), [data, loading, error])
}

/**
 * The signed-in user, from the platform's own session.
 *
 * `/api/user-context` is the platform's answer to "who is this", so it is the same source
 * the automations' `__RUN__.outputs.userId` and `__USER__.outputs.contactDetails.email`
 * come from. The one stored row read beside it is the settings row's `legalAccess`, which says
 * what this person's role ids mean on this tenant (`useLegalAccess`).
 */
export function useSignedInUser(): SignedInUser {
  const { data, isLoading, error } = useGetApiUserContext()
  const legalAccess = useLegalAccess()
  // Only the roles and teams assigned to the person: the app has no switch to act as
  // another role (LB-622 removed the rail's "Legal admin" dev switch).
  return useMemo(() => {
    const roleIds = data?.user?.roleIds ?? []
    const teamIds = (data?.user as { userGroups?: string[] } | undefined)?.userGroups ?? []
    return {
      userId: data?.user?.id,
      email: data?.user?.contactDetails?.email,
      name: data?.user?.name,
      workspace: (data as { customer?: { name?: string } } | undefined)?.customer?.name,
      roleIds,
      teamIds,
      access: legalAccess.access,
      accessLoading: legalAccess.loading,
      accessError: legalAccess.error,
      // not known until both are in: who the person is, and what their roles mean on this
      // tenant. Every screen that waits on `loading` before gating so waits on `legalAccess`.
      loading: isLoading || legalAccess.loading,
      error,
    }
  }, [data, isLoading, error, legalAccess])
}
