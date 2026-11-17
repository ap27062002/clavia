import type { ReviewClause } from '../logic/reviewClauses'
import type { RunWatch } from './store'
import { beginSessionRun, clearSessionWatch, failSessionRun, finishSessionRun, getSession, showSessionProgress } from './store'

/** How often a run whose answer was lost looks for the review it wrote. */
export const POLL_INTERVAL_MS = 5 * 1000

/** How often a running review looks for the clauses it has scored so far. */
export const PROGRESS_INTERVAL_MS = 3 * 1000

/**
 * How long, from its start, a run waits for its review before it gives up. A short playbook takes 80
 * to 110 seconds on orbit, but a 58-clause one took 6 to 7 minutes on QA (LB-897), and the pane
 * gave up at 4 while the run went on writing: this is half again its slowest run.
 */
export const RUN_TIMEOUT_MS = 10 * 60 * 1000

export const RUN_TIMED_OUT = 'The playbook analysis did not finish in time. Try again.'
export const NO_CLAUSES_FOUND = 'The analysis found no clauses to review in this document.'
export const NOTHING_JUDGED = 'The analysis could not judge this document against the playbook. Run it again.'

/**
 * True when the request never got an answer: the connection was cut, which happens to every
 * run longer than about a minute. The browser then rejects with a `TypeError` ("Failed to
 * fetch"), or a gateway answers 502, 503 or 504. A gateway's answer is lost whatever its body: QA's
 * gateway sends its own HTML page with a 504, and that counted as the run failing, so the whole
 * list was swapped for "Couldn't run the playbook: <html>…" (LB-897). A run the server failed or
 * refused answers with another status and a body, and the app's own errors are plain `Error`s:
 * neither is lost.
 *
 * The platform can also stop waiting before the run ends, and answer in words: "rpc call to
 * service WorkflowService and method executeWorkflowNode timedout". The run goes on and still
 * writes its review (yoda-dev, 17 Nov: the pane failed while the run finished in 3m54s), so that
 * answer is lost too.
 */
export function isLostAnswer(error: unknown): boolean {
  const failure = error as { name?: string; status?: number; payload?: unknown; message?: unknown } | null
  if (!failure) return false
  if (typeof failure.status === 'number' && GATEWAY_STATUSES.has(failure.status)) return true
  // a gateway's own page with no status on the error: its words say which gateway answer it is
  if (isGatewayPage(failure.payload) || isGatewayPage(failure.message)) return true
  if (isCallTimeout(failure)) return true
  if (failure.payload) return false
  if (typeof failure.status === 'number') return false
  return error instanceof TypeError || failure.name === 'TimeoutError'
}

const isGatewayPage = (text: unknown) =>
  typeof text === 'string' && /^\s*</.test(text) && /\b50[234]\b|gateway/i.test(text)

const GATEWAY_STATUSES = new Set([502, 503, 504])

// the platform's own words when it stops waiting for the run, wherever the error carries them
const CALL_TIMEOUT = /\brpc call\b.*\btimed ?out\b|\bDEADLINE_EXCEEDED\b/i

function isCallTimeout(failure: { payload?: unknown; message?: unknown }): boolean {
  const payload = failure.payload as { message?: unknown; errorMessage?: unknown; rootCauseMessage?: unknown } | null
  const words = [failure.message, failure.payload, payload?.message, payload?.errorMessage, payload?.rootCauseMessage]
  return words.some((text) => typeof text === 'string' && CALL_TIMEOUT.test(text))
}

/** The two ways a run gets its clauses. */
export interface RunSteps {
  /** Runs the review and reads the contract and clauses it answers with. */
  analyse: () => Promise<ReviewClause[]>
  /** The clauses this run wrote, or nothing while they have not all landed yet. */
  findWritten: () => Promise<ReviewClause[] | undefined>
  /**
   * The clauses this run has written so far, while it runs. The review writes them batch by batch
   * (LB-266), so the pane shows each verdict as it lands instead of all at the end.
   */
  findProgress?: () => Promise<ReviewClause[] | undefined>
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
  let isOver = false
  const fail = (message: string) => {
    isOver = true
    // the clauses shown so far are not a review: take them back so the failure shows
    showSessionProgress(key, watch.playbookId, [])
    failSessionRun(key, watch.playbookId, message)
    clearSessionWatch(key)
  }
  const finish = (clauses: ReviewClause[]) => {
    isOver = true
    if (clauses.length === 0) fail(NO_CLAUSES_FOUND)
    // the automation can still write its clauses when it cannot read the model's answer, every
    // clause "unscored": shown as is, that reads as a playbook nobody ran, so it is a failure
    else if (clauses.every((clause) => clause.position === 'unscored')) fail(NOTHING_JUDGED)
    else finishSessionRun(key, watch.playbookId, clauses)
  }

  void watchProgress()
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

  // until the run ends, shows the clauses it has written so far; a failed look is skipped
  async function watchProgress() {
    if (!steps.findProgress) return
    while (!isOver && isCurrent()) {
      await wait(PROGRESS_INTERVAL_MS)
      if (isOver || !isCurrent()) return
      try {
        const clauses = await steps.findProgress()
        if (!isOver && isCurrent() && clauses?.length) showSessionProgress(key, watch.playbookId, clauses)
      } catch {
        // the next look may land
      }
    }
  }
}
