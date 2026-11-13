// Asking to start an approval again after editing (LB-460, legal-document.edit-in-place.r.
// leaving-after-edits-asks-to-restart-an-approval): a person who typed into a version that is
// waiting for approval, and then leaves it, is asked "v<n> is waiting for approval from <names>.
// You edited it. Restart the approval?" with Restart approval and Keep it. Restart approval
// withdraws the waiting ask (the approvers are told) and asks the same people again on the same
// version, both through `Legal Document | Approval`; Keep it changes nothing.
//
// What is here needs no browser: whether to ask, the words, the calls to make, and the marks
// stored on the version entry when the page could not ask (the tab closed, the reader went to
// another page, LB-561): they are asked the next time this person opens the request.

import type { LegalDocumentApprovalInput } from '@/data/automationTypes'

/** An approval waiting on a version, as `pendingApproval` reads it. */
export interface PendingAsk {
  days?: number
  levels: { rule: 'any' | 'all'; who: string[] }[]
  /** the people not yet answered at the level being asked now */
  waiting?: string[]
  rules?: string[]
  /** when it was asked (epoch ms) */
  asked?: number
  /** who asked: the decision goes back to them, so asking again keeps them */
  by?: string
}

/**
 * The version a person typed into: its document, its stored place in the document's list
 * (1-based, what `Legal Document | Approval` names a version by), and when the words were last
 * saved (epoch ms).
 */
export interface EditedVersion {
  docId: string
  version: number
  editedAt: number
}

/**
 * Whether to ask: the person may edit (legal), they typed into this very version, it has an
 * approval waiting, and that approval was asked before their words were saved. One asked since
 * (by them in another tab, or by anyone) already covers what the version says now.
 */
export function shouldAskRestart(a: { legal: boolean; edited: EditedVersion | null; docId: string; version: number; pending?: PendingAsk }): boolean {
  const { legal, edited, pending } = a
  if (!legal || !edited || edited.docId !== a.docId || edited.version !== a.version || !pending?.levels.length) return false
  return pending.asked == null || pending.asked < edited.editedAt
}

/** The ask to make again: the same levels with the same rule and people, the same days and rules. */
export function restartPlan(p: PendingAsk): NonNullable<LegalDocumentApprovalInput['plan']> {
  return {
    levels: p.levels.map((l) => ({ rule: l.rule, who: [...l.who] })),
    ...(p.days ? { days: p.days } : {}),
    ...(p.rules?.length ? { rules: [...p.rules] } : {}),
  }
}

/**
 * The two calls Restart approval makes, in order: withdraw the waiting ask on the version (the
 * approvers are told), then ask the same people again on it, in the original asker's name, so
 * the decision still goes back to them.
 */
export function restartCalls(documentId: string, version: number, p: PendingAsk): LegalDocumentApprovalInput[] {
  return [
    { documentId, op: 'withdraw', version },
    { documentId, op: 'ask', version, plan: restartPlan(p), ...(p.by ? { by: p.by } : {}) },
  ]
}

/** What to say when the withdraw went through but asking again did not. */
export const restartHalfDone = (label: string, why: string) =>
  `The approval of ${label} was withdrawn, but it could not be asked again: ${why} Ask for approval again on ${label}.`

/** Names as a person says them: "Roger", "Roger and Priya", "Roger, Priya and Ana". */
export function namesLine(names: string[]): string {
  const n = [...new Set(names.filter(Boolean))]
  if (n.length <= 1) return n[0] ?? 'the approvers'
  return `${n.slice(0, -1).join(', ')} and ${n[n.length - 1]}`
}

/** The question's words (legal-document.edit-in-place.t.restart-approval), split into the line and the ask. */
export function restartQuestion(label: string, p: PendingAsk): { line: string; ask: string } {
  // who it is waiting on now; everyone it asked when that cannot be read
  const who = p.waiting?.length ? p.waiting : p.levels.flatMap((l) => l.who)
  return { line: `${label} is waiting for approval from ${namesLine(who)}. You edited it.`, ask: 'Restart the approval?' }
}

/** A version as the page reads it for its stored "ask at next open" marks (LB-561). */
export interface MarkedVersion {
  docId: string
  /** its stored place in the document's list, from 1 */
  version: number
  /** how the page names it ("v3") */
  label: string
  pending?: PendingAsk
  /** the user ids marked on it (`versions[i].askRestart`) */
  askRestart?: string[]
}

/**
 * What to do with this person's stored marks when they open a request (LB-561, legal-document.
 * edit-in-place.r.restart-approval-after-a-closed-tab, Sujal Aggarwal's answer: a per-person,
 * per-version mark on the version entry). Their mark on a version whose approval still waits is
 * asked; the first such is asked now and the rest at the next opening. The server drops a mark
 * once the approval stops waiting or is asked again, so a mark on a version with nothing waiting
 * (read before the server dropped it) is passed over unasked.
 */
export function marksToAsk(
  versions: MarkedVersion[],
  userId: string | undefined,
  legal: boolean,
  now: number,
): { e: EditedVersion; pending: PendingAsk; label: string } | null {
  if (!userId || !legal) return null
  for (const v of versions) {
    if (!v.pending?.levels.length || !v.askRestart?.includes(userId)) continue
    // the mark keeps no time: it stands for words saved since the approval was asked (an ask made
    // since drops it), so it reads as saved now
    return { e: { docId: v.docId, version: v.version, editedAt: now }, pending: v.pending, label: v.label }
  }
  return null
}
