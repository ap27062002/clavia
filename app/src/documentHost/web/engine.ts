// The web host's writes in the Word engine's own words (LB-551): `apply`, `undo`, `accept` and
// `undoAccept` take the clause and the records exactly as the Word engine does and answer its
// codes, so the shared review screen's cards, banners and Undo behave on a request document as
// they do in Word (legal-document.run-playbook.r.same-as-word: "the same states and behaviour,
// with no change").
//
// What a web write keeps for its undo rides on the clause's record as `web` (./write.ts `Applied`):
// each block written, its markdown before and after, its ids now.

import { acceptRecordKey, type ClauseRecord, type ClauseRecords, type EngineClause, type EngineLevel, type EngineOutcome } from '@/word/engine/types'
import { resolveInputs, resolveMode } from '@/word/engine/apply/plan/inputs'
import { CODE_LEVEL, type ApplyCode } from '@/word/engine/apply/outcome/messages'
import { ACCEPT_LEVELS, type AcceptCode } from '@/word/engine/accept/messages'
import { UNDO_LEVELS, type UndoCode, type UndoOutcome } from '@/word/engine/undo/messages'
import { VIEW_ONLY_REASON } from '@/clavia/intake/documentEditing'
import { COMMENT_WRITING } from '@/clavia/intake/commentWriting'

import type { ApplyArgs, ClauseArgs, HostResult } from '../types'
import { locateClause } from './locate'
import { readWebDoc, UNREADABLE, type CallDoc, type WebDocument } from './read'
import { FIXED, NO_CHANGE, NOT_FOUND, TWICE } from './replace'
import { COMMENT_WRITING_OFF, NOTHING_TO_UNDO, UNDO_CHANGED, UNDO_GONE, UNDO_PART, newWordsOf, webComment, webUndo, type ChangeComment } from './undo'
import { CHANGED_SINCE, PART_WRITTEN, webReplace, type Applied, type Writer } from './write'

/** Why the document on show cannot take an apply (out for signature, signed), or null. */
export type Locked = () => string | null

interface WebEngineOptions {
  callDoc: CallDoc
  changeComment: ChangeComment
  doc: Pick<WebDocument, 'artifactId' | 'id' | 'version'>
  me: () => Writer
  locked: Locked
  /** writing on comments (clavia/intake/commentWriting); off (Phase 1), an apply that carries a comment writes nothing */
  writing?: boolean
}

/** The Word engine's apply code for what a web write answered. */
export function applyCodeFor(result: HostResult): ApplyCode {
  if (result.ok) return 'done'
  if (result.unanswered) return 'unconfirmed'
  switch (result.error) {
    case NOT_FOUND:
      return 'not-found'
    case TWICE:
      return 'ambiguous'
    case FIXED:
      return 'read-only'
    case NO_CHANGE:
      return 'no-change'
    case PART_WRITTEN:
      return 'partial'
    case CHANGED_SINCE:
      return 'save-problem'
    case UNREADABLE:
      return 'error'
    default:
      return 'error'
  }
}

/** The Word engine's undo code for what a web undo answered. */
export function undoCodeFor(result: HostResult): UndoCode {
  if (result.ok) return 'reverted'
  if (result.error === NOTHING_TO_UNDO) return 'nothing'
  if (result.error === UNDO_GONE) return 'not-found'
  if (result.error === UNDO_CHANGED || result.error === UNDO_PART) return 'unsafe'
  return 'error'
}

const record = (code: string, level: EngineLevel, reason: string, extra: Record<string, unknown> = {}): ClauseRecord => ({
  status: code,
  level,
  code,
  reason,
  diag: '',
  ...extra,
})

const without = (records: ClauseRecords, key: string): ClauseRecords => {
  const next = { ...records }
  delete next[key]
  return next
}

/** A tracked change's marks taken as the document now reads: inserted words kept, struck ones gone. */
export function acceptAll(md: string): string {
  return md.replace(/<del\b[^>]*>[\s\S]*?<\/del>/gi, '').replace(/<ins\b[^>]*>([\s\S]*?)<\/ins>/gi, '$1')
}

export function webEngine({ callDoc, changeComment, doc, me, locked, writing = COMMENT_WRITING }: WebEngineOptions) {
  const replace = webReplace(callDoc, doc, me)
  const comment = webComment(changeComment, doc, writing)
  const undoWrite = webUndo(callDoc, doc)

  async function apply({ clause, records, mode, commentText }: ApplyArgs): Promise<EngineOutcome> {
    const exit = (code: ApplyCode, reason: string, extra: Record<string, unknown> = {}): EngineOutcome => ({
      code,
      level: CODE_LEVEL[code],
      records: { ...records, [clause.id]: record(code, CODE_LEVEL[code], reason, { titleAtApply: clause.title, ...extra }) },
    })
    const lockedBy = locked()
    if (lockedBy) return exit('read-only', lockedBy)
    const inputs = resolveInputs(clause)
    if (!inputs.originalText) return exit('no-original', 'The analysis gave no wording to find this clause by.')
    if (!inputs.updatedText && !inputs.hasEdit) return exit('no-proposal', 'There is no suggested wording to apply.')
    const flags = resolveMode(mode, commentText, clause.rationale)
    // Phase 1: comments are read only, so an apply that carries one writes nothing, words or comment
    if (flags.wantComment && !writing) return exit('read-only', COMMENT_WRITING_OFF)
    const earlier = records[clause.id]
    const earlierWrite = earlier?.level === 'success' ? (earlier.web as Applied | undefined) : undefined
    // a comment on a clause already applied writes no words: the comment goes on what was put in
    if (flags.wantComment && earlierWrite) {
      const added = await comment(newWordsOf(earlierWrite, inputs.updatedText), flags.commentText, clause.title)
      if (!added.ok) return { code: 'error', level: 'error', records }
      return {
        code: 'comment-only',
        level: CODE_LEVEL['comment-only'],
        records: { ...records, [clause.id]: { ...earlier, commentText: flags.commentText, commentOutcome: true } },
      }
    }
    const result = await replace(inputs.originalText, inputs.updatedText, { tracked: flags.track })
    const code = applyCodeFor(result)
    const written = (result.data as Applied | null) ?? undefined
    if (!result.ok && code !== 'partial') {
      // nothing is in the document: the card says why, and Apply stays
      return exit(code, result.error ?? '')
    }
    let commentOutcome: boolean | undefined
    if (result.ok && flags.wantComment && written) {
      const added = await comment(newWordsOf(written, inputs.updatedText), flags.commentText, clause.title)
      commentOutcome = added.ok
    }
    const doneCode: ApplyCode = code === 'done' && !flags.track ? 'done-untracked' : code
    return exit(doneCode, result.error ?? '', {
      tracked: flags.track,
      web: written,
      commentOutcome,
      commentText: commentOutcome ? flags.commentText : undefined,
    })
  }

  async function undo({ clause, records }: ClauseArgs): Promise<UndoOutcome> {
    // the document is view only (DOCUMENT_EDITING off): nothing is written, the record stays
    if (locked() === VIEW_ONLY_REASON) {
      return { code: 'unsafe', level: UNDO_LEVELS.unsafe, reason: VIEW_ONLY_REASON, diag: '', rejected: 0, removed: 0, acceptedGone: 0, records }
    }
    const applied = records[clause.id]?.web as Applied | undefined
    const result = await undoWrite(applied)
    const code = undoCodeFor(result)
    const gone = code === 'reverted' || code === 'nothing'
    return {
      code,
      level: UNDO_LEVELS[code],
      reason: result.error ?? '',
      diag: '',
      rejected: result.ok ? (applied?.written.length ?? 0) : 0,
      removed: 0,
      acceptedGone: 0,
      records: gone ? without(records, clause.id) : records,
    }
  }

  /** Accepts every tracked change in the clause's paragraphs, guarded; its undo puts them back. */
  async function accept({ clause, records }: ClauseArgs): Promise<EngineOutcome> {
    const key = acceptRecordKey(clause.id)
    const exit = (code: AcceptCode, reason: string, extra: Record<string, unknown> = {}): EngineOutcome => ({
      code,
      level: ACCEPT_LEVELS[code],
      records: code === 'done' || code === 'nothing' ? { ...records, [key]: record(code, ACCEPT_LEVELS[code], reason, extra) } : records,
    })
    const lockedBy = locked()
    if (lockedBy) return exit('read-only', lockedBy)
    if (!doc.artifactId) return exit('error', UNREADABLE)
    const original = resolveInputs(clause).originalText || clause.clauseText || ''
    let read: Awaited<ReturnType<typeof readWebDoc>>
    try {
      read = await readWebDoc(callDoc, doc.artifactId)
    } catch (e) {
      return exit('error', e instanceof Error ? e.message : UNREADABLE)
    }
    if (!read) return exit('error', UNREADABLE)
    const found = locateClause(read.blocks, original)
    if (!found.ok) return exit('not-found', found.reason)
    const touched = read.blocks.filter((b) => found.blockIds.includes(b.id) && /<(ins|del)\b/i.test(b.md))
    if (!touched.length) return exit('nothing', 'There are no tracked changes in this clause.')
    if (touched.some((b) => b.fixed)) return exit('read-only', FIXED)
    const edits = touched.map((b) => ({ id: b.id, before: b.md, after: acceptAll(b.md), hash: b.hash }))
    let answer: Record<string, unknown>
    try {
      answer = await callDoc({
        method: 'POST',
        path: `/api/doc/${doc.artifactId}/ops`,
        body: {
          readRevision: read.revision,
          ops: edits.map((e) => ({ op: 'replace', target: { kind: 'blocks', ids: [e.id] }, with: { kind: 'markdown', content: e.after }, ifRev: read.revision, ifHash: e.hash })),
        },
      })
    } catch (e) {
      return exit('error', e instanceof Error ? e.message : 'The document service did not answer.')
    }
    const results = Array.isArray(answer.results) ? (answer.results as Record<string, unknown>[]) : []
    const ok = results.filter((r) => r?.ok === true).length
    if (ok === 0) return exit('mismatch', CHANGED_SINCE)
    const written = edits.flatMap((e, i) => {
      const r = results[i]
      if (r?.ok !== true) return []
      const ids = Array.isArray(r.newIds) ? (r.newIds as string[]) : [e.id]
      return [{ id: e.id, ids, before: e.before, after: e.after }]
    })
    const web: Applied = {
      revision: typeof answer.revision === 'number' ? answer.revision : read.revision,
      tracked: false,
      at: '',
      written,
      artifactId: doc.artifactId,
    }
    return exit(ok === edits.length ? 'done' : 'partial', ok === edits.length ? '' : PART_WRITTEN, { web })
  }

  async function undoAccept({ records, clause }: ClauseArgs): Promise<EngineOutcome> {
    const key = acceptRecordKey(clause.id)
    // the document is view only (DOCUMENT_EDITING off): nothing is written, the record stays
    if (locked() === VIEW_ONLY_REASON) return { code: 'read-only', level: 'error', records }
    const applied = records[key]?.web as Applied | undefined
    if (!applied) return { code: 'no-record', level: 'info', records: without(records, key) }
    const result = await undoWrite(applied)
    if (result.ok) return { code: 'restored', level: 'success', records: without(records, key) }
    return { code: result.error === UNDO_GONE ? 'nothing' : 'changed', level: 'warning', records }
  }

  const hasUndoableAccept = (records: ClauseRecords, clauseId: string) => Boolean(records[acceptRecordKey(clauseId)]?.web)

  return { apply, undo, accept, undoAccept, hasUndoableAccept }
}

export type WebEngine = ReturnType<typeof webEngine>
export type { EngineClause }
