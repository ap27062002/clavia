/**
 * Who may change a request's deal team, as the screen shows it (LB-1021).
 *
 * legal-activity.legal-intake-change-deal-team.r.the-deal-team-adds-and-the-assignee-or-a-legal-requester-removes,
 * dec.2026-11-23.who-changes-the-deal-team-and-what-a-removal-takes-away:
 *   * ADD: the person the request is assigned to, or anybody already on its deal team.
 *   * REMOVE: the person it is assigned to, or the person who raised it when they are on the legal side.
 *     A legal admin who is neither does not remove.
 *   * Nobody removes the person who raised it.
 *
 * `Legal Intake | Change Deal Team` refuses the same callers; this only greys the controls so the
 * screen does not offer what the call will refuse. A person is matched on id OR email, as
 * `maySeeRequesterView` does: a request raised from Slack or email may hold the requester's email
 * with no user id.
 */
export interface DealTeamViewer {
  userId?: string
  email?: string
  /** on the legal side (the Legal access role) */
  legal: boolean
}

export interface DealTeamRequest {
  assignee_user_id?: string
  submitter_user_id?: string
  submitter_email?: string
  deal_team?: { user_id?: string; email?: string }[]
}

const lc = (s: string) => s.trim().toLowerCase()

function same(me: DealTeamViewer, userId?: string, email?: string): boolean {
  return (
    (!!me.userId?.trim() && !!userId?.trim() && me.userId.trim() === userId.trim()) ||
    (!!me.email?.trim() && !!email?.trim() && lc(me.email) === lc(email))
  )
}

export function dealTeamPowers(me: DealTeamViewer, r: DealTeamRequest): { mayAdd: boolean; mayRemove: boolean } {
  const assignee = same(me, r.assignee_user_id)
  // by id only, as Change Deal Team checks it: a member stored by email alone is not let in there
  const onTeam = (r.deal_team ?? []).some((p) => same({ ...me, email: undefined }, p?.user_id))
  const legalRequester = me.legal && same(me, r.submitter_user_id, r.submitter_email)
  return { mayAdd: assignee || onTeam, mayRemove: assignee || legalRequester }
}
