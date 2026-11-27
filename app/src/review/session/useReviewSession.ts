import { useEffect, useMemo, useSyncExternalStore } from 'react'

import { failureMessage } from '@/data/callable'
import { useSignedInUser } from '@/data/signedInUser'
import { isReviewWritten, usePlaybookReview, useRefinePlaybookClause } from '@/data/wordPlaybooks'
import { useDocumentHost } from '@/documentHost/context'
import type { DocumentHost } from '@/documentHost/types'
import type { ClauseRecords } from '@/word/engine/types'

import { documentIdentity, runSource } from '../logic/documentHash'
import { hostName } from '../logic/hostWords'
import { toLibraryRows, toPlaybookSummary } from '../logic/libraryRows'
import type { PlaybookRow } from '../logic/livePlaybooks'
import { getReview } from '../logic/reviewBag'
import type { ReviewClause } from '../logic/reviewClauses'
import { chooseOption, rewordOption, selectedOption } from '../logic/reviewClauses'
import { toReviewClausesFromRows } from '../logic/reviewClauseRows'
import { withPlaybookOptions, withPlaybookOptionsAll } from '../logic/playbookOptions'
import { matchPlaybookClause } from '../logic/storedPlaybook'
import { useChosenPlaybookClauses, usePlaybookLibrary } from './usePlaybookLibrary'
import { runPlaybook } from './run'
import { mayRerun, onRunPressed } from './runGate'
import {
  EMPTY_SESSION,
  chooseSessionPlaybook,
  claimSession,
  editSessionClause,
  getSession,
  keepSessionReading,
  setSessionDismissed,
  settleSessionRecords,
  subscribeToSessions,
} from './store'
import { useEventCallback } from './useEventCallback'
import { goToClauseIn } from './goToClause'
import { useWordActions } from './useWordActions'

const NO_CLAUSES: ReviewClause[] = []
const NO_RECORDS: ClauseRecords = {}
const NO_IDS: ReadonlySet<string> = new Set<string>()

/** The open document as plain text. */
export async function readDocumentText(host: Pick<DocumentHost, 'readText' | 'kind'>): Promise<string> {
  const document = await host.readText()
  const documentText = (document.data as { text?: unknown } | null)?.text
  if (!document.ok || typeof documentText !== 'string') {
    // the web host says why in its own words ("Can't read this document."); Word's is the open file
    const plain = `Could not read the document from ${hostName(host.kind)}. Make sure a document is open and try again.`
    throw new Error(
      host.kind === 'web'
        ? document.error || "Can't read this document."
        : // Google says why it refused (an API switched off, a permission the add-on lacks), and
          // only that names what to fix; Word's own words stay as they were
          host.kind === 'google' && document.error
          ? `${plain} Google Docs said: ${document.error}`
          : plain,
    )
  }
  return documentText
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

/** What Edit with AI answered. */
export interface RefineResult {
  ok: boolean
  message?: string
}

/**
 * Everything the pane shows and does: the library, the chosen playbook, the run, and the writes
 * into Word. The state lives in the session store, so leaving the tab keeps it.
 */
/** Why Run and Re-run are off while a run goes in the pane (legal-document.run-playbook.r.one-run-at-a-time). */
export const RUN_GOING = 'A playbook is running in this pane. Run another when it finishes.'

export function useReviewSession(sessionKey: string) {
  const host = useDocumentHost()
  const library = usePlaybookLibrary()
  const { review: reviewDocument, readReview, findReview } = usePlaybookReview()
  const refine = useRefinePlaybookClause()
  const { userId } = useSignedInUser()
  const session = useSession(sessionKey)
  const { playbookId, reviews, runCount, watched } = session

  const { rows } = library
  const chosenRow = rows.find((row) => row.id === playbookId)
  const chosenClauses = useChosenPlaybookClauses(chosenRow)
  const storedClauses = playbookId ? reviews[playbookId] : undefined
  // a yellow or red clause the analysis wrote no wording for proposes the playbook's own (LB-247)
  const clauses = useMemo(() => withPlaybookOptionsAll(storedClauses, chosenClauses), [storedClauses, chosenClauses])
  const records = (playbookId && session.recordsByPlaybook[playbookId]) || NO_RECORDS
  const dismissed = (playbookId && session.dismissedByPlaybook[playbookId]) || NO_IDS

  const word = useWordActions({
    host,
    clauses: clauses ?? NO_CLAUSES,
    records,
    // the document as this playbook's run read it: a clause changed since is not written over (B1.11)
    documentAtRun: playbookId ? session.readingByPlaybook?.[playbookId] : undefined,
    onRecordsSettled: useEventCallback((before: ClauseRecords, after: ClauseRecords) => {
      if (playbookId) settleSessionRecords(sessionKey, playbookId, before, after)
    }),
  })

  // The review takes the playbook's KEY (`row.id`), and names the document by its hash.
  const beginRun = (row: PlaybookRow) => {
    const startedAt = Date.now()
    // known once the document is read; a run that never got that far has nothing to look for
    let documentHash: string | undefined
    // the words the run read, to find a clause it sent no wording for (LB-841)
    let readText: string | undefined
    // a request document's run is stored as `request` (LB-550), and is looked for as one
    let runFrom: 'word' | 'request' = 'word'
    void runPlaybook(
      sessionKey,
      { playbookId: row.id, startedAt },
      {
        analyse: async () => {
          const documentText = await readDocumentText(host)
          readText = documentText
          keepSessionReading(sessionKey, row.id, documentText)
          const document = host.source()
          const identity = await documentIdentity(documentText, document)
          documentHash = identity.document_hash
          const named = runSource(document)
          runFrom = named.source ?? 'word'
          const contractKey = await reviewDocument({ documentText, playbook_key: row.id, ...identity, ...named })
          const written = await readReview(contractKey)
          if (!written) throw new Error('The review was written but could not be read. Run the playbook again.')
          return toReviewClausesFromRows(written.clauses, documentText)
        },
        // with no signed-in user there is no contract to tell apart, so the run waits out its time
        findWritten: async () => {
          if (!userId || !documentHash) return undefined
          const written = await findReview({ documentHash, playbookKey: row.id, userId, since: startedAt, source: runFrom })
          return written && isReviewWritten(written, startedAt) ? toReviewClausesFromRows(written.clauses, readText) : undefined
        },
        // the rows this run has written so far: each batch lands as it is judged (LB-266)
        findProgress: async () => {
          if (!userId || !documentHash) return undefined
          const written = await findReview({ documentHash, playbookKey: row.id, userId, since: startedAt, source: runFrom })
          const landed = written?.clauses.filter((clause) => (clause.modifiedTime ?? startedAt) >= startedAt)
          return landed?.length ? toReviewClausesFromRows(landed, readText) : undefined
        },
      },
      (error) => failureMessage(error, 'The playbook review did not finish. Try again.'),
    )
  }

  // a playbook already reviewed, or being reviewed now, is shown rather than run again
  // one run at a time in a pane (legal-document.run-playbook.r.one-run-at-a-time): a second Run
  // while one goes started a new run and dropped the first, which went on on the server (B4.1)
  const runPlaybookById = useEventCallback((nextPlaybookId: string) => {
    const row = rows.find((candidate) => candidate.id === nextPlaybookId)
    const pressed = onRunPressed(getSession(sessionKey).watched, nextPlaybookId, Boolean(reviews[nextPlaybookId]?.length))
    if (pressed === 'refuse') return
    chooseSessionPlaybook(sessionKey, nextPlaybookId)
    if (row && pressed === 'start') beginRun(row)
  })
  // opening is not running: the playbook's own clauses are worth reading on their own
  const openPlaybook = useEventCallback((nextPlaybookId: string) => {
    chooseSessionPlaybook(sessionKey, nextPlaybookId)
  })
  const rerun = useEventCallback(() => {
    if (chosenRow && mayRerun(getSession(sessionKey).watched)) beginRun(chosenRow)
  })
  const setDismissed = useEventCallback((ids: ReadonlySet<string>) => {
    if (playbookId) setSessionDismissed(sessionKey, playbookId, ids)
  })

  // the edit sees the clause as the pane shows it, the playbook's wordings included, and keeps them
  const editClause = (clauseId: string, edit: (clause: ReviewClause) => ReviewClause) => {
    if (playbookId) {
      editSessionClause(sessionKey, playbookId, clauseId, (held) => edit(withPlaybookOptions(held, chosenClauses)))
    }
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
        // Edit with AI reads the Legal Brain playbook by its key; `id` is the old Enterprise
        // Brain lookup, kept for a playbook imported from there
        playbook_key: chosenRow.id,
        id: chosenRow.sourceArtifactId ?? '',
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
    const clause = clauses?.find((candidate) => candidate.id === clauseId)
    return (
      (clause && matchPlaybookClause(chosenClauses, clause)) ??
      chosenClauses.find((candidate) => candidate.id === clauseId)
    )
  })

  const playbooks = useMemo(
    () => toLibraryRows(rows, reviews).map(toPlaybookSummary),
    [rows, reviews],
  )
  const isRunning = Boolean(playbookId && watched?.playbookId === playbookId)
  const review = useMemo(
    () => getReview({ clauses, chosenRow, playbookClauses: chosenClauses, playbookId }),
    [clauses, chosenRow, chosenClauses, playbookId],
  )
  const runFailure =
    playbookId && session.failedPlaybookId === playbookId && !isRunning
      ? (session.failedMessage ?? 'The playbook review did not finish.')
      : undefined
  // reading and running need the document; writing also needs it to take an edit (LB-542 0B)
  const canWrite = host.available && !host.writeBlocked?.()
  // why, in the page's own words, when the host says (LB-542 0B; since the PM's 9 Nov rulings:
  // "Out for signature or signed, so it is read only."); the Word pane has no such line
  const cannotWriteWhy = (host.available && host.writeBlocked?.()) || undefined

  return {
    playbooks,
    isLoading: library.loading,
    loadError: library.error ? failureMessage(library.error, 'The playbooks could not be loaded.') : undefined,
    reloadLibrary: library.refetch,
    review,
    /** Changes with each run, so the pane's per-review state starts fresh. */
    reviewKey: `${playbookId ?? ''}:${String(runCount)}`,
    isRunning,
    /** When the run on screen started, for the progress estimate. */
    runStartedAt: isRunning ? watched?.startedAt : undefined,
    runFailure,
    /** Runs need Word: outside it there is no document to read. */
    // a run only reads the document: on the web it runs while writing is off (a version out for
    // signature or signed); in Word the two are the same test (LB-542 0B)
    onRunPlaybook: host.available ? runPlaybookById : undefined,
    /** Why Run and Re-run are off: a run is going in this pane (B4.1); undefined when they are on. */
    runGoingWhy: watched ? RUN_GOING : undefined,
    /** why a run cannot start here, in words; the Word pane's own line when absent */
    cannotRunWhy:
      host.kind === 'web' && !host.available
        ? "Can't read this document. Upload it again as a new version to review it here."
        : host.kind === 'google' && !host.available
          ? 'Open this pane inside Google Docs to run a playbook on your document.'
          : undefined,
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
    cannotWriteWhy,
    /** the document can find where a missing clause goes, so its card offers Add (LB-632) */
    canAdd: Boolean(host.addPoint),
    word,
    /**
     * Brings a clause into view in the document. A missing clause has no words there: its title
     * marked whatever text mentioned it (LB-895), so it goes to where it would be added, or nowhere
     * (one the playbook wants left out has no place to go).
     */
    goToClause: (clauseId: string, text: string) =>
      goToClauseIn(host, clauses?.find((candidate) => candidate.id === clauseId), text),
  }
}

export type ReviewSessionView = ReturnType<typeof useReviewSession>

