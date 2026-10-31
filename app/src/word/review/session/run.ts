import type { AnalysisIssue } from '@/data/wordPlaybooks'
import type { RunWatch } from './store'
import { addSessionIssues, beginSessionRun, clearSessionWatch, failSessionRun, getSession } from './store'

/** How long a run whose answer was lost keeps waiting for streamed clauses. */
export const STREAM_WAIT_MS = 15 * 60 * 1000

/**
 * True when the request never got an answer: the connection was cut, which happens to every
 * run longer than about a minute. The browser then rejects with a `TypeError` ("Failed to
 * fetch"), or a gateway answers 502, 503 or 504 with no body. A run the server failed or
 * refused answers with a body, and the app's own errors are plain `Error`s: neither is lost.
 */
export function isLostAnswer(error: unknown): boolean {
  const failure = error as { name?: string; status?: number; payload?: unknown } | null
  if (!failure || failure.payload) return false
  if (typeof failure.status === 'number') return GATEWAY_STATUSES.has(failure.status)
  return error instanceof TypeError || failure.name === 'TimeoutError'
}

const GATEWAY_STATUSES = new Set([502, 503, 504])

/**
 * Runs one playbook over the document and writes the answer into the session.
 *
 * It lives outside React, so leaving the tab mid-run does not lose the answer. Clauses also
 * arrive one by one through `useClauseStream` while the run is watched. When the request's
 * answer is lost, the run stays watched: it ends when every clause has streamed in (see
 * `addSessionIssues`), when the next run starts, or after `STREAM_WAIT_MS`.
 *
 * A run that a newer run replaced writes nothing.
 */
export async function runPlaybook(
  key: string,
  watch: RunWatch,
  analyse: () => Promise<AnalysisIssue[]>,
  describeFailure: (error: unknown) => string,
): Promise<void> {
  beginSessionRun(key, watch)
  const runCount = getSession(key).runCount
  const isCurrent = () => getSession(key).runCount === runCount
  try {
    const issues = await analyse()
    if (!isCurrent()) return
    addSessionIssues(key, watch.playbookId, issues)
    if (!getSession(key).reviews[watch.playbookId]?.length) {
      failSessionRun(key, watch.playbookId, 'The analysis found no clauses to review in this document.')
    }
    clearSessionWatch(key)
  } catch (error) {
    if (!isCurrent()) return
    if (isLostAnswer(error)) {
      setTimeout(() => {
        if (!isCurrent() || !getSession(key).watched) return
        failSessionRun(key, watch.playbookId, describeFailure(error))
        clearSessionWatch(key)
      }, STREAM_WAIT_MS)
      return
    }
    failSessionRun(key, watch.playbookId, describeFailure(error))
    clearSessionWatch(key)
  }
}
