// Who counts as legal, and who may do what on a request — read from the signed-in person's
// app roles and teams.
//
// NO MEMBER RECORD (dec 2026-11-02, Harshal Kotti): `OBJ_lb_member` is not read any more.
// People are the app's platform users. Every field that once held a member key — a routing
// rule's `assign_to`, a playbook's `owner`, a contract's `requester`, a clause's
// `decided_by`, an activity's `who`, a version's `by`, a deal's `owner` — holds a platform
// user id, named through `usePeople` and `personName` in `./intakeRecords`.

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

