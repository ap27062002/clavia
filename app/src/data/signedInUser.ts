// Who is signed in, and which member row is them.
//
// THIS REPLACES A STORED FLAG. Until LB-106 the signed-in member was found with
// `members.find((m) => m.is_current_user === true)` — a per-viewer question answered by a
// per-row fact. One row answered it for everybody, and on this tenant that row is
// `roger-bennett`: every user of the app was Roger. "Assigned to Me" showed Roger's work
// and "Following" showed what Roger follows, to whoever was looking, and both read as
// working.
//
// So the person is resolved from the PLATFORM SESSION instead, and matched to a member row
// the same way the `Legal Intake | …` automations' authority gate matches them (LB-84), and
// the same way the superseded `LB | intake.resolve_actor` did before it: by
// `platform_user_id`, falling back to the email. Keeping the two resolutions identical is
// the point — if the screens and the gate disagreed about who you are, the gate would judge
// one person while the screens attributed to another.
//
// NOT EVERY SESSION RESOLVES, and that is a real state rather than an edge case. Only 4 of
// the 24 member rows carry a `platform_user_id`; the other 20 are `@lumen.io` fixtures with
// no platform account behind them, so no real session can ever match them. A session that
// resolves to nobody gets `undefined`, and the callers must narrow to nothing rather than
// widening to everyone — which is what `requestWhere` already does.

import { useMemo } from 'react'
import { useGetApiUserContext } from '@unifyapps/app-builder-sdk/hooks/user'

/**
 * The least a row needs for the match below. Deliberately structural rather than importing
 * `IntakeMember`: `intakeRecords` imports this module, so naming its type here would close
 * a cycle.
 */
export interface MemberIdentity {
  platform_user_id?: string
  email?: string
}

/** The signed-in person as the platform reports them. */
export interface SignedInUser {
  /** the platform user id — compared against `platform_user_id` and `submitter.userId` */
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
 * Ids the platform uses to mean "nobody". `resolve_actor` rejected exactly these three, and
 * it matters: a row whose `platform_user_id` was left as `"0"` would otherwise match every
 * unauthenticated session and hand it that member's rights.
 */
const NOT_A_USER = new Set(['', '0', '-1'])

const lower = (s: string | undefined) => (s ?? '').trim().toLowerCase()

/**
 * The member row for a signed-in user, or `undefined` when none is theirs.
 *
 * Pure, and exported for its own sake: this is the one piece of LB-106 that can be tested
 * without a browser, and it is the piece that was wrong.
 *
 * Order matters. `platform_user_id` is checked FIRST because it is the identity the
 * automations stamp attribution with and the one `legal_request.submitter.userId` holds, so
 * a row carrying it is a positive statement about who this person is. The email is only a
 * fallback, for the rows that have no id yet.
 */
export function resolveSignedInMember<T extends MemberIdentity>(
  members: readonly T[],
  userId: string | undefined,
  email: string | undefined,
): T | undefined {
  const id = (userId ?? '').trim()
  if (!NOT_A_USER.has(id)) {
    const byId = members.find((m) => {
      const stored = (m.platform_user_id ?? '').trim()
      return !NOT_A_USER.has(stored) && stored === id
    })
    if (byId) return byId
  }
  const mail = lower(email)
  if (!mail) return undefined
  return members.find((m) => lower(m.email) === mail)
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
  return useMemo(
    () => ({
      userId: data?.user?.id,
      email: data?.user?.contactDetails?.email,
      name: data?.user?.name,
      workspace: (data as { customer?: { name?: string } } | undefined)?.customer?.name,
      roleIds: data?.user?.roleIds ?? [],
      teamIds: (data?.user as { userGroups?: string[] } | undefined)?.userGroups ?? [],
      loading: isLoading,
      error,
    }),
    [data, isLoading, error],
  )
}
