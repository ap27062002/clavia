import { useMemo } from 'react'
import type { DocumentHost } from '@/documentHost/types'
import type { ClauseRecords, EngineOutcome } from '@/word/engine/types'
import { clearsRecord } from '@/word/engine/undo/messages'
import { applyCardStateFor, unappliedCodesIn } from '@/word/unapplied/unapplied'
import type { ReviewClause } from '../logic/reviewClauses'
import { afterAddUndone, selectedOption, toAddEngineClause, toEngineClause } from '../logic/reviewClauses'
import { type AcceptButtonState, acceptStateOf, appliedIn, appliedWithoutTracking, keepApplyTrace } from '../logic/wordRecords'
import type { ApplyMode } from '../types'
import { useEventCallback } from './useEventCallback'

interface Options {
  /** The document the writes go into (the Word host in the add-in; LB-544). */
  host: DocumentHost
  clauses: ReviewClause[]
  /** What this playbook's Word actions have left in the document so far. */
  records: ClauseRecords
  /** Hands the store what one action started from and what it answered. */
  onRecordsSettled: (before: ClauseRecords, after: ClauseRecords) => void
}

/** What an accept or its undo answered, in words, when it did not simply work. */
export interface AcceptResult {
  ok: boolean
  message?: string
}

/**
 * Everything the pane writes into the document, through its host (the Word engine in the add-in).
 * The records are the only place an applied clause is written down: the applied set is read from them.
 */
export function useWordActions({ host, clauses, records, onRecordsSettled }: Options) {
  const settle = useEventCallback((outcome: EngineOutcome, before: ClauseRecords) => {
    onRecordsSettled(before, outcome.records)
    return outcome.level !== 'error'
  })

  // did the document take the apply? An apply the engine declined answers at info level with
  // nothing written, so the level alone is not enough
  const settleApply = useEventCallback((outcome: EngineOutcome, before: ClauseRecords) => {
    settle(outcome, before)
    return applyCardStateFor(outcome.code) === undefined
  })

  const findClause = (clauseId: string) => clauses.find((clause) => clause.id === clauseId)

  /**
   * The engine clause an apply writes: the clause itself, or for a missing clause (LB-632) the
   * paragraph it goes after with the wording as a new paragraph. Undefined when there is nowhere to
   * add it. `added` is kept on the record, so the Undo finds the same paragraphs after a reload.
   */
  const engineClauseFor = async (clause: ReviewClause) => {
    if (!clause.addAt) return { engine: toEngineClause(clause) }
    const wording = selectedOption(clause)?.wording.trim()
    const point = wording && host.addPoint ? await host.addPoint(clause.addAt) : undefined
    if (!wording || !point) return undefined
    const text = `${point.prefix ?? ''}${wording}`
    return {
      engine: toAddEngineClause(clause, point.after, text, point.index),
      // the place too: the words of the paragraph before may sit in more than one place (LB-895, LB-896)
      added: { addAfter: point.after, addText: text, addIndex: point.index },
    }
  }

  /** The engine clause of what an add wrote, from its record (LB-632); undefined for any other apply. */
  const addedEngineClause = (clause: ReviewClause, record: ClauseRecords[string] | undefined) =>
    typeof record?.addAfter === 'string' && typeof record.addText === 'string'
      ? toAddEngineClause(clause, record.addAfter, record.addText, typeof record.addIndex === 'number' ? record.addIndex : undefined)
      : undefined

  /** The records an add left, with what it added, for its Undo (LB-632). */
  const withAdded = (outcome: EngineOutcome, clauseId: string, added: Record<string, string | number> | undefined): EngineOutcome => {
    const record = outcome.records[clauseId]
    return added && record ? { ...outcome, records: { ...outcome.records, [clauseId]: { ...record, ...added } } } : outcome
  }

  const applySuggestion = useEventCallback(async (clauseId: string, mode: ApplyMode) => {
    const clause = findClause(clauseId)
    if (!clause) return false
    const target = await engineClauseFor(clause)
    if (!target) return false
    const before = records
    const outcome = await host.apply({
      clause: target.engine,
      records: before,
      mode: mode === 'untracked' ? 'untracked' : 'tracked',
    })
    return settleApply(withAdded(outcome, clauseId, target.added), before)
  })

  const undoSuggestion = useEventCallback(async (clauseId: string) => {
    const clause = findClause(clauseId)
    if (!clause) return false
    const before = records
    // an added clause is undone from what its record says was added (LB-632)
    const engine = addedEngineClause(clause, before[clauseId]) ?? toEngineClause(clause)
    const undone = await host.undo({ clause: engine, records: before })
    // a clause added straight after this one now follows what this one followed (LB-632)
    const outcome = clearsRecord(undone.code) ? { ...undone, records: afterAddUndone(undone.records, before[clauseId]) } : undone
    settle(outcome, before)
    // the same rule that keeps the record keeps the card saying "Applied"
    return clearsRecord(outcome.code)
  })

  const commentSuggestion = useEventCallback(
    async (clauseId: string, text: string, isApplied: boolean) => {
      const clause = findClause(clauseId)
      if (!clause || !text.trim()) return false
      const before = records
      const added = addedEngineClause(clause, before[clauseId])
      // a comment on an added clause goes on what was added; a first add with comment finds its place
      const target = added ? { engine: added, added: undefined } : await engineClauseFor(clause)
      if (!target) return false
      const outcome = await host.apply({
        clause: target.engine,
        records: before,
        mode: 'tracked+comment',
        commentText: text,
      })
      return settleApply(withAdded(keepApplyTrace(outcome, before, { clauseId, wasApplied: isApplied }), clauseId, target.added), before)
    },
  )

  const acceptOrUndo = useEventCallback(async (clauseId: string): Promise<AcceptResult> => {
    const clause = findClause(clauseId)
    if (!clause) return { ok: false }
    const engineClause = toEngineClause(clause)
    const before = records
    if (host.hasUndoableAccept(before, clauseId)) {
      const outcome = await host.undoAccept({ clause: engineClause, records: before })
      settle(outcome, before)
      return resultOf(outcome.level, 'undo')
    }
    const outcome = await host.accept({ clause: engineClause, records: before })
    settle(outcome, before)
    return resultOf(outcome.level, 'accept')
  })

  // a fresh function each render on purpose: the button follows the records
  const getAcceptState = (clauseId: string): AcceptButtonState | undefined => {
    const clause = findClause(clauseId)
    return clause ? acceptStateOf(clause, records) : undefined
  }

  // an apply without tracking is permanent: it offers no Undo (LB-636)
  const canUndo = (clauseId: string) => !appliedWithoutTracking(records, clauseId)

  const appliedClauseIds = useMemo(() => appliedIn(records), [records])
  // the other side of the same records: applies that changed nothing, and why
  const unappliedCodes = useMemo(() => unappliedCodesIn(records), [records])

  return {
    appliedClauseIds,
    unappliedCodes,
    applySuggestion,
    undoSuggestion,
    canUndo,
    commentSuggestion,
    acceptOrUndo,
    getAcceptState,
  }
}

function resultOf(level: EngineOutcome['level'], what: 'accept' | 'undo'): AcceptResult {
  if (level === 'success' || level === 'info') return { ok: true }
  if (level === 'warning') {
    return {
      ok: true,
      message:
        what === 'accept'
          ? 'Some of the changes could not be taken. Check this clause in Word.'
          : 'The clause may not be fully back as it was. Check it in Word.',
    }
  }
  return {
    ok: false,
    message:
      what === 'accept'
        ? 'Word could not accept the changes on this clause. Nothing was changed.'
        : 'Word could not put this clause back. Check it in Word.',
  }
}
