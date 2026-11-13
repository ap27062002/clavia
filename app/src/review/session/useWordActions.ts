import { useMemo } from 'react'
import type { DocumentHost } from '@/documentHost/types'
import type { ClauseRecords, EngineOutcome } from '@/word/engine/types'
import { clearsRecord } from '@/word/engine/undo/messages'
import { applyCardStateFor, unappliedCodesIn } from '@/word/unapplied/unapplied'
import type { ReviewClause } from '../logic/reviewClauses'
import { toEngineClause } from '../logic/reviewClauses'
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

  const applySuggestion = useEventCallback(async (clauseId: string, mode: ApplyMode) => {
    const clause = findClause(clauseId)
    if (!clause) return false
    const before = records
    const outcome = await host.apply({
      clause: toEngineClause(clause),
      records: before,
      mode: mode === 'untracked' ? 'untracked' : 'tracked',
    })
    return settleApply(outcome, before)
  })

  const undoSuggestion = useEventCallback(async (clauseId: string) => {
    const clause = findClause(clauseId)
    if (!clause) return false
    const before = records
    const outcome = await host.undo({ clause: toEngineClause(clause), records: before })
    settle(outcome, before)
    // the same rule that keeps the record keeps the card saying "Applied"
    return clearsRecord(outcome.code)
  })

  const commentSuggestion = useEventCallback(
    async (clauseId: string, text: string, isApplied: boolean) => {
      const clause = findClause(clauseId)
      if (!clause || !text.trim()) return false
      const before = records
      const outcome = await host.apply({
        clause: toEngineClause(clause),
        records: before,
        mode: 'tracked+comment',
        commentText: text,
      })
      return settleApply(keepApplyTrace(outcome, before, { clauseId, wasApplied: isApplied }), before)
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

  const putWordingOnSelection = useEventCallback((wording: string, clauseText?: string) =>
    host.applyToSelection(wording, clauseText),
  )

  return {
    appliedClauseIds,
    unappliedCodes,
    applySuggestion,
    undoSuggestion,
    canUndo,
    commentSuggestion,
    acceptOrUndo,
    getAcceptState,
    putWordingOnSelection,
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
