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
import { ADMIN_ROLE_IDS, LEGAL_TEAM_ID, TEAM_ADMIN_ROLE_ID } from './members'
import { useMimicLegalAdmin } from './mimicLegalAdmin'

/** The signed-in person as the platform reports them. */
export interface SignedInUser {
  /** the platform user id — what every stored person field and `submitter.userId` hold */
  userId?: string
  email?: string
  name?: string
  /** the workspace's name — "Everyone at <workspace>" in the Publish dialog */
  workspace?: string
  /** the platform roles the person holds, by id — `isLegalUser` reads these */
  roleIds: string[]
  /** the teams (user groups) the person is on, by id — `isLegalAdmin` reads the Legal team */
  teamIds: string[]
  loading: boolean
  error: unknown
}

/**
 * The signed-in user, from the platform's own session.
 *
 * `/api/user-context` is the platform's answer to "who is this", so it is the same source
 * the automations' `__RUN__.outputs.userId` and `__USER__.outputs.contactDetails.email`
 * come from. Nothing here reads a stored row.
 */
export function useSignedInUser(): SignedInUser {
  const { data, isLoading, error } = useGetApiUserContext()
  // Mimic the legal admin (the rail's dev switch, ./mimicLegalAdmin): the session's roles
  // and teams are widened with the Legal team and the Admin roles, so every screen test
  // that reads this hook answers as it would for a real legal admin. UI only — the server
  // still checks the real session.
  const mimic = useMimicLegalAdmin((s) => s.on)
  return useMemo(() => {
    let roleIds = data?.user?.roleIds ?? []
    let teamIds = (data?.user as { userGroups?: string[] } | undefined)?.userGroups ?? []
    if (mimic) {
      roleIds = [...new Set([...roleIds, TEAM_ADMIN_ROLE_ID, ...ADMIN_ROLE_IDS])]
      teamIds = [...new Set([...teamIds, LEGAL_TEAM_ID])]
    }
    return {
      userId: data?.user?.id,
      email: data?.user?.contactDetails?.email,
      name: data?.user?.name,
      workspace: (data as { customer?: { name?: string } } | undefined)?.customer?.name,
      roleIds,
      teamIds,
      loading: isLoading,
      error,
    }
  }, [data, isLoading, error, mimic])
}
