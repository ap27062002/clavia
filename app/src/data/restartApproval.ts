// Asking to start an approval again after editing (LB-460, legal-document.edit-in-place.r.
// leaving-after-edits-asks-to-restart-an-approval): a person who typed into a version that is
// waiting for approval, and then leaves it, is asked "v<n> is waiting for approval from <names>.
// You edited it. Restart the approval?" with Restart approval and Keep it. Restart approval
// withdraws the waiting ask (the approvers are told) and asks the same people again on the same
// version, both through `Legal Document | Approval`; Keep it changes nothing.
//
// What is here needs no browser: whether to ask, the words, the calls to make, and the
// questions kept in this browser when the page could not ask (the tab closed, the reader went to
// another page): they are asked the next time this person opens the request.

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

const PREFIX = 'clavia.restartApproval.'
/** A kept question older than this is dropped, never asked. */
export const KEEP_MS = 30 * 24 * 60 * 60 * 1000

/** Where a question that could not be asked on the page is kept, per person, document and version; its value is `editedAt`. */
export const restartKey = (userId: string, e: Pick<EditedVersion, 'docId' | 'version'>) => `${PREFIX}${userId}.${e.docId}.${e.version}`

/** The questions kept for this person, from the stored keys and their values (`editedAt`). */
export function keptRestarts(entries: [string, string | null][], userId: string): EditedVersion[] {
  const mine = `${PREFIX}${userId}.`
  return entries.flatMap(([k, v]) => {
    if (!k.startsWith(mine)) return []
    const m = /^(.+)\.(\d+)$/.exec(k.slice(mine.length))
    const at = Number(v)
    return m ? [{ docId: m[1], version: Number(m[2]), editedAt: Number.isFinite(at) && at > 0 ? at : 0 }] : []
  })
}

/**
 * What to do with the kept questions when a request is opened. `look` says, for one, whether its
 * document is on another request (`other`), its versions are not read yet or do not reach that
 * version yet (`unknown`), or what waits on it (a pending ask, or null). The first that should be
 * asked is asked; ones too old, with nothing waiting, or covered by a later ask are forgotten;
 * `wait` says some could not be decided yet, so the decision is made again once they can.
 */
export function sortKept(
  kept: EditedVersion[],
  now: number,
  look: (e: EditedVersion) => 'other' | 'unknown' | PendingAsk | null,
  legal: boolean,
): { ask?: { e: EditedVersion; pending: PendingAsk }; forget: EditedVersion[]; wait: boolean } {
  const out: { ask?: { e: EditedVersion; pending: PendingAsk }; forget: EditedVersion[]; wait: boolean } = { forget: [], wait: false }
  for (const e of kept) {
    if (!e.editedAt || now - e.editedAt > KEEP_MS) {
      out.forget.push(e)
      continue
    }
    const seen = look(e)
    if (seen === 'other') continue
    if (seen === 'unknown') {
      out.wait = true
      continue
    }
    if (!out.ask && seen && shouldAskRestart({ legal, edited: e, docId: e.docId, version: e.version, pending: seen })) out.ask = { e, pending: seen }
    else if (!seen || !shouldAskRestart({ legal, edited: e, docId: e.docId, version: e.version, pending: seen })) out.forget.push(e)
  }
  return out
}
