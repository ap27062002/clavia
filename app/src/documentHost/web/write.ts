// The web document host's write (LB-548): `replace(oldText, newText, { tracked })` reads the
// document, works out the edit (./replace.ts) and sends it as one call of guarded ops.
//
// What comes back is what an undo needs: each block written, its words before and after, and
// the ids the service gave it (a replace can give a block a new id, data/liveDocMd `idsWritten`).

import { isConflict } from '@/data/liveDoc'
import { idsWritten, type TcAuthor } from '@/data/liveDocMd'

import type { HostResult } from '../types'
import { readWebDoc, UNREADABLE, type CallDoc, type WebDocument } from './read'
import { planReplace, type BlockEdit } from './replace'

/** The signed-in person, as their tracked change names them. */
export interface Writer {
  userId?: string
  name?: string
}

/** One block the apply wrote: what it held, what it holds now, and its id(s) now. */
export interface WrittenBlock extends BlockEdit {
  ids: string[]
}

/** What a written apply hands back, for its undo. */
export interface Applied {
  revision: number
  tracked: boolean
  /** the time on the marks (`data-at`): which tracked marks are this apply's */
  at: string
  written: WrittenBlock[]
  /**
   * the editable doc it went into (LB-561): each version has its own, so an Undo goes back to this
   * one even when another version is on show by then (legal-document.undo-suggestion.k.version-switched)
   */
  artifactId?: string
}

export const CHANGED_SINCE = 'Someone changed this clause since it was read. Nothing was overwritten. Run the review again to see it as it is now.'
export const PART_WRITTEN = 'Only part of the change was written: someone changed the rest since it was read. Undo it, or run the review again.'

export function webReplace(callDoc: CallDoc, doc: Pick<WebDocument, 'artifactId'>, me: () => Writer, now: () => number = Date.now) {
  return async (oldText: string, newText: string, options: { tracked: boolean }): Promise<HostResult> => {
    if (!doc.artifactId) return { ok: false, error: UNREADABLE, data: null }
    let read: Awaited<ReturnType<typeof readWebDoc>>
    try {
      read = await readWebDoc(callDoc, doc.artifactId)
    } catch (e) {
      return { ok: false, error: e instanceof Error ? e.message : UNREADABLE, data: null }
    }
    if (!read) return { ok: false, error: UNREADABLE, data: null }
    const who = me()
    const at = String(now())
    const author: TcAuthor = {
      by: who.userId && /^\d+$/.test(who.userId) ? who.userId : undefined,
      name: who.name,
      at,
      kind: 'person',
    }
    const plan = planReplace({ blocks: read.blocks, revision: read.revision, oldText, newText, tracked: options.tracked, author })
    if (!plan.ok) return { ok: false, error: plan.reason, data: null }
    let answer: Record<string, unknown>
    try {
      answer = await callDoc({
        method: 'POST',
        path: `/api/doc/${doc.artifactId}/ops`,
        body: { readRevision: read.revision, ops: plan.ops },
      })
    } catch (e) {
      // the write was sent and never answered: it may still have landed, so this is "not known"
      return { ok: false, error: e instanceof Error ? e.message : 'The document service did not answer.', data: null, unanswered: true }
    }
    const results = Array.isArray(answer.results) ? (answer.results as Record<string, unknown>[]) : []
    const written: WrittenBlock[] = []
    const refused: string[] = []
    plan.edits.forEach((edit, i) => {
      const r = results[i] ?? {}
      if (r.ok === true) written.push({ ...edit, ids: idsWritten(r, edit.id) })
      else refused.push(typeof r.refused === 'string' ? r.refused : 'no_answer')
    })
    const applied: Applied = {
      revision: typeof answer.revision === 'number' ? answer.revision : read.revision,
      tracked: options.tracked,
      at,
      written,
      artifactId: doc.artifactId,
    }
    if (!refused.length) return { ok: true, error: null, data: applied }
    if (written.length) return { ok: false, error: PART_WRITTEN, data: applied }
    return { ok: false, error: refused.every(isConflict) ? CHANGED_SINCE : `The document refused the change (${refused[0]}).`, data: null }
  }
}
