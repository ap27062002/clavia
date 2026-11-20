// Who counts as legal, and who may do what on a request — read from the signed-in person's
// app roles against the settings row's `legalAccess` (./access,
// dec.2026-11-19.side-and-level-roles-given-by-six-teams). No role id and no team id is held in
// this code, and none is a fallback: an empty or unreadable setting refuses every gate.
//
// NO MEMBER RECORD (dec 2026-11-02, Harshal Kotti): `OBJ_lb_member` is not read any more.
// People are the app's platform users. Every field that once held a member key — a routing
// rule's `assign_to`, a playbook's `owner`, a contract's `requester`, a clause's
// `decided_by`, an activity's `who`, a version's `by`, a deal's `owner` — holds a platform
// user id, named through `usePeople` and `personName` in `./intakeRecords`.

import * as side from './access'
import type { LegalAccess } from './access'

/**
 * The person a gate asks about: their platform role ids and this tenant's `legalAccess`
 * (`useSignedInUser` gives both). With no `access`, or an empty one, every gate below refuses.
 * Teams are not read: side and level are the two roles one of the six teams gives.
 */
export interface AccessViewer {
  userId?: string
  roleIds?: readonly string[]
  access?: LegalAccess
}

/**
 * On the Legal side: holds a Legal access side role, at any level
 * (legal-request.r.a-person-is-one-team-and-one-role). The one "is legal" test of every screen:
 * Open in Word (legal-document.open-in-editor.r.who-may), the Repository, New Playbook, the
 * Review screen's controls, writing comments, which view a request draws. A Non-Legal Admin and
 * a share Admin are not on the Legal side. The server refuses anyone else; this only decides
 * which controls a screen draws.
 */
export function isLegalUser(me: AccessViewer): boolean {
  return side.isLegalSide(me.roleIds, me.access)
}

/**
 * A legal admin (actor.legal-admin): the Legal access side role AND the Admin level role, both
 * read from `legalAccess`. A Non-Legal Admin, a Legal Senior or Junior, and anyone holding only
 * a share Admin role on one chat, playbook or document are not legal admins.
 */
export function isLegalAdmin(me: AccessViewer): boolean {
  return side.isLegalAdmin(me.roleIds, me.access)
}

/**
 * Who may email from a request (legal-email.create.r.who-may): the person it is assigned to,
 * or a legal admin. The server refuses anyone else; this only decides whether the Outlook
 * icon is drawn.
 */
export function canEmail(me: AccessViewer, assigneeUserId: string | undefined | null): boolean {
  if (me.userId && assigneeUserId && me.userId === assigneeUserId) return true
  return isLegalAdmin(me)
}

/**
 * Which view an open request draws for the signed-in person (LB-442,
 * legal-request.r.roles-widen-who-may-read): `wait` while the session or the settings are
 * read, `legal` for the Legal side, `requester` for anyone else. `unknown` when the session read
 * failed and nothing is known of the person, or the settings read failed: an error, never taken
 * as Non-Legal, and never as Legal either. No person and no error is still `wait` (a paused
 * read). A failed refetch beside a session already read keeps the roles it read.
 */
export function requestView(
  me: AccessViewer & { loading: boolean; error?: unknown; accessLoading?: boolean; accessError?: unknown },
): 'wait' | 'legal' | 'requester' | 'unknown' {
  if (me.loading || me.accessLoading) return 'wait'
  if (isLegalUser(me)) return 'legal'
  // No person read yet and no error: the read is still on its way, only paused (react-query
  // pauses a retry in a hidden tab and any read while offline, and then reports not loading).
  // Still waiting, never Non-Legal.
  if (!me.userId) return me.error ? 'unknown' : 'wait'
  if (me.accessError) return 'unknown'
  return 'requester'
}

/**
 * Who may move a request's status, mark it completed and change its due date
 * (q.legal-activity-update-field-who-may-change-status-assignee-done, answered 2026-11-02): the
 * person it is assigned to, or a legal admin. Nobody else, not another lawyer and not the
 * requester. This only decides which controls a screen offers.
 */
export function canWorkRequest(me: AccessViewer, assigneeUserId: string | undefined | null): boolean {
  if (me.userId && assigneeUserId && me.userId === assigneeUserId) return true
  return isLegalAdmin(me)
}

/**
 * Who is asked about a Word tag of someone off the deal team ("Tagged in Word: <name> is not on the
 * deal team", ../clavia/intake/wordTagPrompt): legal admins and the request's assignee, nobody else
 * (q.legal-comment-word-tag-who-is-asked, Apoorva Ankit 2026-11-14: "Lawyer admin and assignee";
 * legal-comment.sync-comment.r.only-legal-reads-who-a-word-tag-left-off-the-deal-team). The
 * assignee is asked only while they are on the Legal side. A Non-Legal Admin and a share Admin
 * are not asked. Another lawyer reads the thread as it is, with no prompt. This only decides what
 * a screen draws; the gated read gives nobody outside legal the list.
 */
export function asksAboutWordTags(me: AccessViewer, assigneeUserId: string | undefined | null): boolean {
  if (isLegalAdmin(me)) return true
  return isLegalUser(me) && canWorkRequest(me, assigneeUserId)
}

/** Who may assign a request (same answer): a legal admin only. */
export function canAssign(me: AccessViewer): boolean {
  return isLegalAdmin(me)
}
