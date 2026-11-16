// Who counts as legal, and who may do what on a request — read from the signed-in person's
// app roles and teams.
//
// NO MEMBER RECORD (dec 2026-11-02, Harshal Kotti): `OBJ_lb_member` is not read any more.
// People are the app's platform users. Every field that once held a member key — a routing
// rule's `assign_to`, a playbook's `owner`, a contract's `requester`, a clause's
// `decided_by`, an activity's `who`, a version's `by`, a deal's `owner` — holds a platform
// user id, named through `usePeople` and `personName` in `./intakeRecords`.

/**
 * The app roles that count as legal for Open in Word: Legal, and the two Admin roles. All three are
 * the Clavia Legal App's own roles (app-7d0745e1e831), so they keep their ids when the app moves to
 * another environment by changeset. Never a tenant-wide role: those differ per environment
 * (prd-work/findings, F-2026-11-17-597393). Legal Document | SharePoint checks the caller's
 * app roles against the same ids, by id only.
 */
export const LEGAL_ROLE_IDS: ReadonlySet<string> = new Set([
  '6ae6e7c2bb03e47586493e1f', // Legal
  '6ae5d9479bb47a32e2e92165', // Admin (the app's Admin role)
  '6ae6e7c19bb47a32e2e9219a', // Admin (the app's Teams by Roles Admin)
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
 * The Admin app roles: a legal admin, for Email with Outlook. Both are the Clavia Legal App's own
 * roles, same id on every environment; never a tenant-wide Admin role. The same ids Legal Email |
 * Create checks the caller's app roles against; the member record is not read.
 */
export const ADMIN_ROLE_IDS: ReadonlySet<string> = new Set([
  '6ae5d9479bb47a32e2e92165', // Admin (the app's Admin role)
  '6ae6e7c19bb47a32e2e9219a', // Admin (the app's Teams by Roles Admin)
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
 * On the Legal team: the team picks what an open request looks like
 * (legal-request.r.roles-widen-who-may-read, dec.2026-11-01.teams-and-roles-decide-visibility).
 * Legal gets the legal view; anyone else, Non-Legal, gets the requester view. The TEAM, not the
 * Legal role: the role is Open in Word's test (`isLegalUser`), and a user can hold it off the team.
 */
export function onLegalTeam(me: { teamIds?: readonly string[] }): boolean {
  return (me.teamIds ?? []).includes(LEGAL_TEAM_ID)
}

/**
 * Which view an open request draws for the signed-in person (LB-442): `wait` while the session
 * is read, `legal` for the Legal team, `requester` for anyone else. `unknown` when the session
 * read failed and nothing is known of the person: an error, never taken as Non-Legal. No person
 * and no error is still `wait` (a paused read). A failed refetch beside a session already read
 * keeps the teams it read.
 */
export function requestView(me: {
  loading: boolean
  error?: unknown
  userId?: string
  teamIds?: readonly string[]
}): 'wait' | 'legal' | 'requester' | 'unknown' {
  if (me.loading) return 'wait'
  if (onLegalTeam(me)) return 'legal'
  // No person read yet and no error: the read is still on its way, only paused (react-query
  // pauses a retry in a hidden tab and any read while offline, and then reports not loading).
  // Still waiting, never Non-Legal.
  if (!me.userId) return me.error ? 'unknown' : 'wait'
  return 'requester'
}

/**
 * The Admin role of the app's Teams by Roles model (Admin, Senior, Junior), on orbit. Also one of
 * the two `ADMIN_ROLE_IDS`; `isLegalAdmin` asks for it together with the Legal team.
 */
export const TEAM_ADMIN_ROLE_ID = '6ae6e7c19bb47a32e2e9219a'

/**
 * A legal admin for a request (dec.2026-11-02.who-may-change-a-request): on the Legal team AND
 * holding the Admin role of the Teams by Roles model. Both, not either: an Admin who is not on
 * the Legal team is not a legal admin, and neither is a Legal team member without the Admin role.
 * The Legal ROLE is not the team: a user can hold it without being on the team.
 */
export function isLegalAdmin(me: { roleIds?: readonly string[]; teamIds?: readonly string[] }): boolean {
  return onLegalTeam(me) && (me.roleIds ?? []).includes(TEAM_ADMIN_ROLE_ID)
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

/**
 * Who is asked about a Word tag of someone off the deal team ("Tagged in Word: <name> is not on the
 * deal team", ../clavia/intake/wordTagPrompt): legal admins and the request's assignee, nobody else
 * (q.legal-comment-word-tag-who-is-asked, Apoorva Ankit 2026-11-14: "Lawyer admin and assignee").
 * The same people as `canWorkRequest` (the assignee, or a legal admin by `isLegalAdmin`: the Legal
 * team's Admin), plus a holder of an Admin role (`ADMIN_ROLE_IDS`, as `canEmail` counts one). The
 * assignee is asked only while they are legal (the Legal or an Admin role, or on the Legal team).
 * The app's helpers hold these ids in code; none reads Settings `legalAccess` overrides.
 * Another lawyer reads the thread as it is, with no prompt. This only decides what a screen draws;
 * the gated read gives nobody outside legal the list.
 */
export function asksAboutWordTags(
  me: { userId?: string; roleIds?: readonly string[]; teamIds?: readonly string[] },
  assigneeUserId: string | undefined | null,
): boolean {
  if (isLegalAdmin(me) || (me.roleIds ?? []).some((id) => ADMIN_ROLE_IDS.has(id))) return true
  const legal = isLegalUser(me.roleIds) || onLegalTeam(me)
  return legal && canWorkRequest(me, assigneeUserId)
}

/** Who may assign a request (same answer): a legal admin only. */
export function canAssign(me: { roleIds?: readonly string[]; teamIds?: readonly string[] }): boolean {
  return isLegalAdmin(me)
}

