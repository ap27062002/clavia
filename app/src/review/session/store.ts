import type { ClauseRecords } from '@/word/engine/types'
import { onlyThisRun } from '../logic/mergeRecords'
import type { ReviewClause } from '../logic/reviewClauses'
import { updateClause } from '../logic/reviewClauses'

// The pane's session, kept outside React. Leaving the Playbook tab unmounts the pane but not this,
// so a run still in flight, the Word records and the dismissed list are all there on the way back.
// Nothing is saved: reloading the pane starts clean.

/** The run in flight: which playbook, and when it started. */
export interface RunWatch {
  playbookId: string
  /** When the run started, in epoch ms: the progress estimate counts from it. */
  startedAt: number
}

export interface ReviewSession {
  playbookId?: string
  /** Goes up with each run; the pane's per-review state is keyed on it. */
  runCount: number
  /** Each playbook reviewed this session, so opening it again does not run it again. */
  reviews: Record<string, ReviewClause[]>
  /** What each playbook's applies, undos and accepts left in the document. */
  recordsByPlaybook: Record<string, ClauseRecords>
  /** Proposals the reader put away. Applied clauses are read from the records instead. */
  dismissedByPlaybook: Record<string, ReadonlySet<string>>
  /**
   * The document as each playbook's last run here read it: an apply to a clause whose paragraph
   * no longer reads so is refused (B1.11). A review opened later, not run here, has none.
   */
  readingByPlaybook?: Record<string, string>
  watched?: RunWatch
  /** The playbook whose last run failed, and why, in words for the reader. */
  failedPlaybookId?: string
  failedMessage?: string
}

export const EMPTY_SESSION: ReviewSession = {
  runCount: 0,
  reviews: {},
  recordsByPlaybook: {},
  dismissedByPlaybook: {},
}

/** How many sessions are kept. A fifth drops the one touched longest ago. */
export const MAX_SESSIONS = 4

const sessions = new Map<string, ReviewSession>()
const listeners = new Set<() => void>()

const NO_CLAUSES: ReviewClause[] = []
const NO_RECORDS: ClauseRecords = {}
const NO_IDS: ReadonlySet<string> = new Set<string>()

function notify() {
  listeners.forEach((listener) => {
    listener()
  })
}

export function subscribeToSessions(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function getSession(key: string): ReviewSession {
  return sessions.get(key) ?? EMPTY_SESSION
}

function writeSession(key: string, next: ReviewSession) {
  // taken out and put back, so the map's order is the order sessions were last touched
  sessions.delete(key)
  sessions.set(key, next)
  dropOldest(key)
  notify()
}

function dropOldest(keep: string) {
  while (sessions.size > MAX_SESSIONS) {
    const [oldest] = sessions.keys()
    if (oldest === undefined || oldest === keep) return
    sessions.delete(oldest)
  }
}

/** Marks a session as in use by a mounting pane. */
export function claimSession(key: string) {
  const held = sessions.get(key)
  sessions.delete(key)
  sessions.set(key, held ?? EMPTY_SESSION)
  if (sessions.size > MAX_SESSIONS) {
    dropOldest(key)
    notify()
  }
}

/** Tests only: the map outlives the test that filled it. */
export function resetSessions() {
  sessions.clear()
  notify()
}

export function sessionKeys(): string[] {
  return [...sessions.keys()]
}

export function chooseSessionPlaybook(key: string, playbookId: string) {
  const session = getSession(key)
  if (session.playbookId === playbookId) return
  writeSession(key, { ...session, playbookId })
}

/** Keeps the document a run read, for the applies that follow it (B1.11). */
export function keepSessionReading(key: string, playbookId: string, text: string) {
  const session = getSession(key)
  writeSession(key, { ...session, readingByPlaybook: { ...session.readingByPlaybook, [playbookId]: text } })
}

/** Puts a finished run's clauses into the session, whole, and ends the run. */
export function finishSessionRun(key: string, playbookId: string, clauses: ReviewClause[]) {
  const session = getSession(key)
  const { watched: _ended, ...rest } = session
  const isFailed = session.failedPlaybookId === playbookId
  writeSession(key, {
    ...(session.watched?.playbookId === playbookId ? rest : session),
    reviews: { ...session.reviews, [playbookId]: clauses },
    failedPlaybookId: isFailed ? undefined : session.failedPlaybookId,
    failedMessage: isFailed ? undefined : session.failedMessage,
  })
}

/**
 * Shows what a run has scored so far, while it is still running: the review writes each batch of
 * clauses as it is judged (LB-266), and each verdict lands on the row that was waiting for it.
 * Ignored once that run has ended or another playbook's run is the one watched.
 */
export function showSessionProgress(key: string, playbookId: string, clauses: ReviewClause[]) {
  const session = getSession(key)
  if (session.watched?.playbookId !== playbookId) return
  writeSession(key, { ...session, reviews: { ...session.reviews, [playbookId]: clauses } })
}

/** Records that a run stopped. Refused where a clause of that playbook already arrived. */
export function failSessionRun(key: string, playbookId: string, message: string) {
  const session = getSession(key)
  if (session.reviews[playbookId]?.length) return
  writeSession(key, { ...session, failedPlaybookId: playbookId, failedMessage: message })
}

export function editSessionClause(
  key: string,
  playbookId: string,
  clauseId: string,
  edit: (clause: ReviewClause) => ReviewClause,
) {
  const session = getSession(key)
  const current = session.reviews[playbookId] ?? NO_CLAUSES
  writeSession(key, {
    ...session,
    reviews: { ...session.reviews, [playbookId]: updateClause(current, clauseId, edit) },
  })
}

/** Folds what one Word action left behind into the live records (see `onlyThisRun`). */
export function settleSessionRecords(
  key: string,
  playbookId: string,
  before: ClauseRecords,
  after: ClauseRecords,
) {
  const session = getSession(key)
  const live = session.recordsByPlaybook[playbookId] ?? NO_RECORDS
  writeSession(key, {
    ...session,
    recordsByPlaybook: { ...session.recordsByPlaybook, [playbookId]: onlyThisRun(live, before, after) },
  })
}

export function setSessionDismissed(key: string, playbookId: string, dismissed: ReadonlySet<string>) {
  const session = getSession(key)
  const held = session.dismissedByPlaybook[playbookId] ?? NO_IDS
  if (sameIds(held, dismissed)) return
  writeSession(key, {
    ...session,
    dismissedByPlaybook: { ...session.dismissedByPlaybook, [playbookId]: dismissed },
  })
}

function sameIds(held: ReadonlySet<string>, incoming: ReadonlySet<string>) {
  if (held === incoming) return true
  if (held.size !== incoming.size) return false
  return [...incoming].every((id) => held.has(id))
}

/**
 * Opens a run: the playbook starts empty, and the earlier review's records and dismissals go with
 * it. The new run has written nothing into the document yet.
 */
export function beginSessionRun(key: string, watch: RunWatch) {
  const session = getSession(key)
  const { playbookId } = watch
  writeSession(key, {
    ...session,
    playbookId,
    runCount: session.runCount + 1,
    reviews: { ...session.reviews, [playbookId]: NO_CLAUSES },
    recordsByPlaybook: { ...session.recordsByPlaybook, [playbookId]: NO_RECORDS },
    dismissedByPlaybook: { ...session.dismissedByPlaybook, [playbookId]: NO_IDS },
    watched: watch,
    failedPlaybookId: undefined,
    failedMessage: undefined,
  })
}

export function clearSessionWatch(key: string) {
  const session = getSession(key)
  if (!session.watched) return
  const { watched: _ended, ...rest } = session
  writeSession(key, rest)
}
