// Undoing an apply on a request's live document (LB-549), and Apply with comment.
//
// UNDO puts each block the apply wrote back, guarded like the apply:
//   - a block still exactly as the apply left it gets its old markdown back;
//   - a block someone has typed into since, on a TRACKED apply, loses only this apply's own
//     marks (the `<ins>`/`<del>` carrying its `data-at`): its insertions go, its struck words come
//     back, and the other person's words stay — as rejecting the change in Word would;
//   - anything else (an untracked apply whose words were changed since, a block that is gone or
//     was split) is refused with the reason. An undo never overwrites words it did not write.
//
// APPLY WITH COMMENT is the tracked apply, then a comment through `Legal Intake | Change Comment`
// on the new words, the kind of comment the Comments pane draws (pm:answers.md, LB-542: "the
// comment becomes a thread in the Comments tab on the new words").

import type { LegalChangeCommentInput } from '@/data/automationTypes'
import { isConflict } from '@/data/liveDoc'
import { idsWritten } from '@/data/liveDocMd'
import { COMMENT_WRITING } from '@/clavia/intake/commentWriting'

import type { HostResult } from '../types'
import { blockText } from './docText'
import { readWebDoc, UNREADABLE, type CallDoc, type WebDocument } from './read'
import { type Applied, type WrittenBlock, type Writer, webReplace } from './write'

export const UNDO_CHANGED = 'That paragraph was changed after the suggestion was applied, so it was not undone. Change it by hand, or run the review again.'
export const UNDO_GONE = 'That paragraph is no longer in the document, so there is nothing to undo.'
export const UNDO_PART = 'Only part of the change was undone: someone changed the rest since. Check the document.'
export const NOTHING_TO_UNDO = 'There is nothing to undo.'

/** A block's markdown with one apply's tracked marks taken back, or null when none are there. */
export function rejectOwn(md: string, at: string): string | null {
  const mine = `data-at="${at}"`
  const ins = new RegExp(`<ins\\b[^>]*${mine}[^>]*>[\\s\\S]*?</ins>`, 'g')
  const del = new RegExp(`<del\\b[^>]*${mine}[^>]*>([\\s\\S]*?)</del>`, 'g')
  if (!ins.test(md) && !del.test(md)) return null
  return md.replace(ins, '').replace(del, '$1')
}

/** What one block goes back to, or why it cannot. */
function backTo(block: WrittenBlock, now: { md: string } | undefined, applied: Applied): { md: string } | { reason: string } {
  if (!now) return { reason: UNDO_GONE }
  if (now.md === block.after) return { md: block.before }
  if (applied.tracked) {
    const md = rejectOwn(now.md, applied.at)
    if (md !== null) return { md }
  }
  return { reason: UNDO_CHANGED }
}

export function webUndo(callDoc: CallDoc, doc: Pick<WebDocument, 'artifactId'>) {
  return async (applied: Applied | null | undefined): Promise<HostResult> => {
    if (!applied?.written.length) return { ok: false, error: NOTHING_TO_UNDO, data: null }
    // the doc the apply went into, not the one on show now (LB-561: each version has its own)
    const artifactId = applied.artifactId || doc.artifactId
    if (!artifactId) return { ok: false, error: UNREADABLE, data: null }
    let read: Awaited<ReturnType<typeof readWebDoc>>
    try {
      read = await readWebDoc(callDoc, artifactId)
    } catch (e) {
      return { ok: false, error: e instanceof Error ? e.message : UNREADABLE, data: null }
    }
    if (!read) return { ok: false, error: UNREADABLE, data: null }
    const byId = new Map(read.blocks.map((b) => [b.id, b]))
    const plan: { block: WrittenBlock; id: string; md: string; hash: string }[] = []
    for (const block of applied.written) {
      // a block the service split into several on the apply cannot be put back as one
      const id = block.ids.length === 1 ? block.ids[0] : undefined
      const now = id ? byId.get(id) : undefined
      const back = backTo(block, now, applied)
      if ('reason' in back) return { ok: false, error: back.reason, data: null }
      plan.push({ block, id: id!, md: back.md, hash: now!.hash })
    }
    let answer: Record<string, unknown>
    try {
      answer = await callDoc({
        method: 'POST',
        path: `/api/doc/${artifactId}/ops`,
        body: {
          readRevision: read.revision,
          ops: plan.map((p) => ({
            op: 'replace',
            target: { kind: 'blocks', ids: [p.id] },
            with: { kind: 'markdown', content: p.md },
            ifRev: read.revision,
            ifHash: p.hash,
          })),
        },
      })
    } catch (e) {
      return { ok: false, error: e instanceof Error ? e.message : 'The document service did not answer.', data: null, unanswered: true }
    }
    const results = Array.isArray(answer.results) ? (answer.results as Record<string, unknown>[]) : []
    const undone: string[] = []
    const refused: string[] = []
    plan.forEach((p, i) => {
      const r = results[i] ?? {}
      if (r.ok === true) undone.push(...idsWritten(r, p.id))
      else refused.push(typeof r.refused === 'string' ? r.refused : 'no_answer')
    })
    if (!refused.length) return { ok: true, error: null, data: { undone } }
    if (undone.length) return { ok: false, error: UNDO_PART, data: { undone } }
    return { ok: false, error: refused.every(isConflict) ? UNDO_CHANGED : `The document refused the undo (${refused[0]}).`, data: null }
  }
}

/** One call to `Legal Intake | Change Comment`, as `useChangeComment().changeComment` makes it. */
export type ChangeComment = (input: LegalChangeCommentInput) => Promise<unknown>

/** Why no comment is written while comment writing is off (Phase 1, clavia/intake/commentWriting). */
export const COMMENT_WRITING_OFF = 'Comments are read only here for now.'

/**
 * A comment on these words of the request document, the kind the Comments pane shows. Nothing is
 * written while comment writing is off (Phase 1), even with DOCUMENT_EDITING on.
 */
export function webComment(changeComment: ChangeComment, doc: Pick<WebDocument, 'id' | 'version'>, writing: boolean = COMMENT_WRITING) {
  return async (anchorText: string, text: string, clause?: string): Promise<HostResult> => {
    if (!writing) return { ok: false, error: COMMENT_WRITING_OFF, data: null }
    const words = text.trim()
    if (!words) return { ok: false, error: 'Write the comment first.', data: null }
    try {
      const data = await changeComment({
        op: 'add',
        documentId: doc.id,
        version: doc.version,
        // the automation keeps 400 characters of a quote; cut here so the pane looks for what it keeps
        quote: anchorText.trim().slice(0, 400).trim() || undefined,
        clause,
        text: words,
      })
      return { ok: true, error: null, data }
    } catch (e) {
      return { ok: false, error: e instanceof Error ? e.message : 'The comment could not be added.', data: null }
    }
  }
}

/**
 * The words an apply put in, as the comment's anchor: the longest of its insertions as the page
 * reads it, so the Comments pane finds and marks them. An untracked apply has no marks: the
 * suggestion's words are what the page now reads.
 */
export function newWordsOf(applied: Applied, newText: string): string {
  if (!applied.tracked) return newText
  const ins = new RegExp(`<ins\\b[^>]*data-at="${applied.at}"[^>]*>([\\s\\S]*?)</ins>`, 'g')
  const found = applied.written.flatMap((w) => [...w.after.matchAll(ins)].map((m) => blockText(m[1]).text.trim()))
  return found.sort((a, b) => b.length - a.length)[0] || newText
}

export const COMMENT_NOT_ADDED = 'The change was written, but the comment could not be added'

/** Apply with comment: the tracked apply, then the comment on its new words. Neither while comment writing is off. */
export function webApplyWithComment(
  callDoc: CallDoc,
  changeComment: ChangeComment,
  doc: Pick<WebDocument, 'artifactId' | 'id' | 'version'>,
  me: () => Writer,
  writing: boolean = COMMENT_WRITING,
) {
  const replace = webReplace(callDoc, doc, me)
  const comment = webComment(changeComment, doc, writing)
  return async (oldText: string, newText: string, commentText: string, clause?: string): Promise<HostResult> => {
    if (!writing) return { ok: false, error: COMMENT_WRITING_OFF, data: null }
    if (!commentText.trim()) return { ok: false, error: 'Write the comment first.', data: null }
    const applied = await replace(oldText, newText, { tracked: true })
    if (!applied.ok) return applied
    const written = applied.data as Applied
    const added = await comment(newWordsOf(written, newText), commentText, clause)
    // the words are in either way: the result carries the apply, so Undo still works
    if (!added.ok) return { ok: false, error: `${COMMENT_NOT_ADDED}: ${added.error}`, data: written }
    return { ok: true, error: null, data: { ...written, comment: added.data } }
  }
}
