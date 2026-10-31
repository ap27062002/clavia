import { skipToken, useQuery } from '@tanstack/react-query'
import { useEffect, useMemo, useSyncExternalStore } from 'react'

import { failureMessage } from '@/data/callable'
import {
  type OpenDocument,
  isAnalysisSetUp,
  useAnalysePlaybook,
  useRefinePlaybookClause,
  useWordPlaybookLibrary,
} from '@/data/wordPlaybooks'
import type { PlaybookBridge } from '@/word/bridge/types'
import type { ClauseRecords } from '@/word/engine/types'
import { useWordBridge } from '@/word/useWordBridge'

import { toLibraryRows, toPlaybookSummary } from '../logic/libraryRows'
import { recallRecommendation, rememberRecommendation, toDocumentKey } from '../logic/recommendationMemory'
import { getReview } from '../logic/reviewBag'
import type { ReviewClause } from '../logic/reviewClauses'
import { chooseOption, rewordOption, selectedOption } from '../logic/reviewClauses'
import { findPlaybookClause, playbookClauses } from '../logic/storedPlaybook'
import { type PlaybookRow, playbookIdsOf, toPlaybookRows } from '../logic/toPlaybookRows'
import { runPlaybook } from './run'
import {
  EMPTY_SESSION,
  chooseSessionPlaybook,
  claimSession,
  editSessionClause,
  getSession,
  setSessionDismissed,
  settleSessionRecords,
  subscribeToSessions,
} from './store'
import { useEventCallback } from './useEventCallback'
import { useWordActions } from './useWordActions'

const NO_CLAUSES: ReviewClause[] = []
const NO_RECORDS: ClauseRecords = {}
const NO_IDS: ReadonlySet<string> = new Set<string>()
const NO_ROWS: PlaybookRow[] = []

/** The open document as plain text, with its tracked changes. */
export async function readDocument(bridge: PlaybookBridge): Promise<OpenDocument> {
  const [document, tracked] = await Promise.all([bridge.documentText(), bridge.trackedChanges()])
  const documentText = (document.data as { text?: unknown } | null)?.text
  if (!document.ok || typeof documentText !== 'string') {
    throw new Error('Could not read the document from Word. Make sure a document is open and try again.')
  }
  const changes = (tracked.data as { changes?: unknown } | null)?.changes
  return { documentText, trackedChanges: Array.isArray(changes) ? changes : [] }
}

function useSession(key: string) {
  useEffect(() => {
    claimSession(key)
  }, [key])
  return useSyncExternalStore(
    subscribeToSessions,
    () => getSession(key),
    () => EMPTY_SESSION,
  )
}

/**
 * The playbook the analysis picks for the open document. Re-read when the pane comes back into
 * focus, since the reader may have opened another contract. Remembered per contract, so a
 * reopened pane shows it at once. A failure only means no recommendation.
 */
function useRecommendedPlaybook(bridge: PlaybookBridge, recommend: (document: OpenDocument) => Promise<string | undefined>) {
  const canAsk = bridge.available && isAnalysisSetUp
  const { data: document, isError } = useQuery({
    queryKey: ['word-playbook', 'open-document'],
    queryFn: () => readDocument(bridge),
    enabled: canAsk,
    staleTime: 0,
    refetchOnWindowFocus: true,
    retry: false,
  })
  const current = isError ? undefined : document
  const documentKey = current ? toDocumentKey(current.documentText) : undefined
  const recommendation = useQuery({
    queryKey: ['word-playbook', 'recommended', documentKey],
    queryFn:
      canAsk && current
        ? async () => {
            const remembered = recallRecommendation(current.documentText)
            if (remembered) return remembered
            const name = await recommend(current)
            if (name) rememberRecommendation(current.documentText, name)
            return name ?? null
          }
        : skipToken,
    staleTime: Infinity,
    retry: false,
  })
  return recommendation.data ?? undefined
}

/** What Edit with AI answered. */
export interface RefineResult {
  ok: boolean
  message?: string
}

/**
 * Everything the pane shows and does: the library, the chosen playbook, the run, and the writes
 * into Word. The state lives in the session store, so leaving the tab keeps it.
 */
export function useReviewSession(sessionKey: string) {
  const bridge = useWordBridge()
  const library = useWordPlaybookLibrary(playbookIdsOf)
  const { analyse, recommend } = useAnalysePlaybook()
  const refine = useRefinePlaybookClause()
  const recommendedName = useRecommendedPlaybook(bridge, recommend)
  const session = useSession(sessionKey)
  const { playbookId, reviews, runCount, watched } = session

  const rows = useMemo(
    () => (library.artifacts ? toPlaybookRows(library.artifacts, library.playbooks ?? []) : NO_ROWS),
    [library.artifacts, library.playbooks],
  )
  const chosenRow = rows.find((row) => row.id === playbookId)
  const clauses = playbookId ? reviews[playbookId] : undefined
  const records = (playbookId && session.recordsByPlaybook[playbookId]) || NO_RECORDS
  const dismissed = (playbookId && session.dismissedByPlaybook[playbookId]) || NO_IDS

  const word = useWordActions({
    clauses: clauses ?? NO_CLAUSES,
    records,
    onRecordsSettled: useEventCallback((before: ClauseRecords, after: ClauseRecords) => {
      if (playbookId) settleSessionRecords(sessionKey, playbookId, before, after)
    }),
  })

  const beginRun = (row: PlaybookRow) => {
    void runPlaybook(
      sessionKey,
      { playbookId: row.id, artifactId: row.artifactId, expectedCount: playbookClauses(row).length },
      async () => analyse(await readDocument(bridge), row.artifactId),
      (error) => failureMessage(error, 'The playbook analysis did not finish. Try again.'),
    )
  }

  // a playbook already reviewed, or being reviewed now, is shown rather than run again
  const runPlaybookById = useEventCallback((nextPlaybookId: string) => {
    const row = rows.find((candidate) => candidate.id === nextPlaybookId)
    chooseSessionPlaybook(sessionKey, nextPlaybookId)
    const isRunning = getSession(sessionKey).watched?.playbookId === nextPlaybookId
    if (row && !isRunning && !reviews[nextPlaybookId]?.length) beginRun(row)
  })
  // opening is not running: the playbook's own clauses are worth reading on their own
  const openPlaybook = useEventCallback((nextPlaybookId: string) => {
    chooseSessionPlaybook(sessionKey, nextPlaybookId)
  })
  const rerun = useEventCallback(() => {
    if (chosenRow) beginRun(chosenRow)
  })
  const setDismissed = useEventCallback((ids: ReadonlySet<string>) => {
    if (playbookId) setSessionDismissed(sessionKey, playbookId, ids)
  })

  const editClause = (clauseId: string, edit: (clause: ReviewClause) => ReviewClause) => {
    if (playbookId) editSessionClause(sessionKey, playbookId, clauseId, edit)
  }
  const changePosition = useEventCallback((clauseId: string, optionId: string) => {
    editClause(clauseId, (clause) => chooseOption(clause, optionId))
  })
  const editWithAi = useEventCallback(async (clauseId: string, instruction: string): Promise<RefineResult> => {
    const clause = clauses?.find((candidate) => candidate.id === clauseId)
    const option = clause && selectedOption(clause)
    if (!clause || !option || !chosenRow) return { ok: false, message: 'There is no wording to edit here.' }
    try {
      const refined = await refine({
        id: chosenRow.artifactId,
        clauseId: clause.id,
        provisionName: clause.title,
        clauseText: clause.clauseText ?? '',
        updatedClauseText: option.wording,
        userQuery: instruction,
      })
      editClause(clauseId, (held) => rewordOption(held, refined.wording, refined.diffHtml))
      return { ok: true }
    } catch (error) {
      return { ok: false, message: failureMessage(error, 'Edit with AI did not work. Try again.') }
    }
  })
  const getPlaybookClause = useEventCallback((clauseId: string) => {
    const title = clauses?.find((clause) => clause.id === clauseId)?.title
    return (
      findPlaybookClause(chosenRow, title) ??
      playbookClauses(chosenRow).find((clause) => clause.id === clauseId)
    )
  })

  const playbooks = useMemo(
    () => toLibraryRows(rows, { recommendedName, reviews }).map(toPlaybookSummary),
    [rows, recommendedName, reviews],
  )
  const isRunning = Boolean(playbookId && watched?.playbookId === playbookId)
  const review = useMemo(() => getReview({ clauses, chosenRow, playbookId }), [clauses, chosenRow, playbookId])
  const runFailure =
    playbookId && session.failedPlaybookId === playbookId && !isRunning
      ? (session.failedMessage ?? 'The playbook analysis did not finish.')
      : undefined
  const canWrite = bridge.available

  return {
    playbooks,
    isLoading: library.loading,
    loadError: library.error ? failureMessage(library.error, 'The playbooks could not be loaded.') : undefined,
    reloadLibrary: library.refetch,
    review,
    /** Changes with each run, so the pane's per-review state starts fresh. */
    reviewKey: `${playbookId ?? ''}:${String(runCount)}`,
    isRunning,
    runFailure,
    /** Runs need Word: outside it there is no document to read. */
    onRunPlaybook: canWrite ? runPlaybookById : undefined,
    onOpenPlaybook: openPlaybook,
    onRerun: canWrite && chosenRow ? rerun : undefined,
    onChangePosition: changePosition,
    onEditWithAi: editWithAi,
    getPlaybookClause,
    appliedClauseIds: word.appliedClauseIds,
    unappliedCodes: word.unappliedCodes,
    dismissedClauseIds: dismissed,
    onDismissedChange: setDismissed,
    canWrite,
    word,
    goToClause: (text: string) => bridge.goto(text),
  }
}

export type ReviewSessionView = ReturnType<typeof useReviewSession>
