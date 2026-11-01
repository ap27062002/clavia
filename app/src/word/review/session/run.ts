import type { ReviewClause } from '../logic/reviewClauses'
import type { RunWatch } from './store'
import { beginSessionRun, clearSessionWatch, failSessionRun, finishSessionRun, getSession } from './store'

/** How often a run whose answer was lost looks for the review it wrote. */
export const POLL_INTERVAL_MS = 5 * 1000

/**
 * How long, from its start, a run waits for its review before it gives up. The analysis takes 80 to
 * 110 seconds on orbit, so this is more than twice its slowest run.
 */
export const RUN_TIMEOUT_MS = 4 * 60 * 1000

export const RUN_TIMED_OUT = 'The playbook analysis did not finish in time. Try again.'
export const NO_CLAUSES_FOUND = 'The analysis found no clauses to review in this document.'
export const NOTHING_JUDGED = 'The analysis could not judge this document against the playbook. Run it again.'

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

/** The two ways a run gets its clauses. */
export interface RunSteps {
  /** Runs the review and reads the contract and clauses it answers with. */
  analyse: () => Promise<ReviewClause[]>
  /** The clauses this run wrote, or nothing while they have not all landed yet. */
  findWritten: () => Promise<ReviewClause[] | undefined>
}

const wait = (ms: number) =>
  new Promise<void>((resolve) => {
    setTimeout(resolve, ms)
  })

/**
 * Runs one playbook over the document and writes the answer into the session.
 *
 * It lives outside React, so leaving the tab mid-run does not lose the answer. The analysis
 * outlasts orbit's gateway, which cuts the request at about 60 seconds while the run goes on and
 * still writes its review (one OBJ_lb_contract and its review clauses). So when the answer is
 * lost the run stays open and looks for that review every `POLL_INTERVAL_MS` (`findWritten`),
 * until it lands, a newer run starts, or `RUN_TIMEOUT_MS` after the start. A refusal or a real error ends the run at once.
 *
 * A run that a newer run replaced writes nothing.
 */
export async function runPlaybook(
  key: string,
  watch: RunWatch,
  steps: RunSteps,
  describeFailure: (error: unknown) => string,
): Promise<void> {
  beginSessionRun(key, watch)
  const runCount = getSession(key).runCount
  const isCurrent = () => getSession(key).runCount === runCount
  const fail = (message: string) => {
    failSessionRun(key, watch.playbookId, message)
    clearSessionWatch(key)
  }
  const finish = (clauses: ReviewClause[]) => {
    if (clauses.length === 0) fail(NO_CLAUSES_FOUND)
    // the automation can still write its clauses when it cannot read the model's answer, every
    // clause "unscored": shown as is, that reads as a playbook nobody ran, so it is a failure
    else if (clauses.every((clause) => clause.position === 'unscored')) fail(NOTHING_JUDGED)
    else finishSessionRun(key, watch.playbookId, clauses)
  }

  try {
    const clauses = await steps.analyse()
    if (isCurrent()) finish(clauses)
    return
  } catch (error) {
    if (!isCurrent()) return
    if (!isLostAnswer(error)) {
      fail(describeFailure(error))
      return
    }
  }

  const deadline = watch.startedAt + RUN_TIMEOUT_MS
  while (Date.now() < deadline) {
    await wait(Math.min(POLL_INTERVAL_MS, Math.max(deadline - Date.now(), 0)))
    if (!isCurrent()) return
    try {
      const clauses = await steps.findWritten()
      if (!isCurrent()) return
      if (clauses) {
        finish(clauses)
        return
      }
    } catch {
      // one failed look is not the run failing: the review may still land before the deadline
    }
  }
  if (isCurrent()) fail(RUN_TIMED_OUT)
}
